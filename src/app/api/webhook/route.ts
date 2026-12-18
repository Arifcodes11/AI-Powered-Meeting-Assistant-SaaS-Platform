import { and, eq, not } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import type {
  MessageNewEvent,
  CallEndedEvent,
  CallTranscriptionReadyEvent,
  CallRecordingReadyEvent,
  CallSessionParticipantLeftEvent,
  CallSessionStartedEvent,
} from "@stream-io/node-sdk";
import { db } from "@/db";
import { agents, meetings } from "@/db/schema";
import { getStreamVideo, isStreamVideoConfigured } from "@/lib/stream-video";
import { getStreamChat, isStreamChatConfigured } from "@/lib/stream-chat";
import { generateAiText } from "@/lib/ai-text";
import { inngest } from "@/inngest/client";
import { generateAvatarUri } from "@/lib/avatar";
import { z } from "zod";
import { timingSafeEqual } from "node:crypto";
import {
  checkRateLimit,
  isAllowedStreamFileUrl,
  logError,
} from "@/lib/security";

const MAX_WEBHOOK_BYTES = 1_000_000;
const MAX_QUESTION_CHARS = 2_000;

const payloadSchema = z
  .object({ type: z.string().max(100) })
  .passthrough();

function timingSafeStringEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

function meetingIdFromCallCid(callCid: unknown): string | null {
  if (typeof callCid !== "string") return null;
  const id = callCid.split(":")[1];
  return id && id.length <= 64 ? id : null;
}

/**
 * Stream webhook receiver. Point BOTH Stream apps at this URL:
 *   Stream Video app  ->  https://<your-domain>/api/webhook
 *   Stream Chat app   ->  https://<your-domain>/api/webhook
 * (Video events drive the call lifecycle; Chat `message.new` events drive
 * the post-meeting Q&A agent. If you use one Stream app for both products,
 * the two key pairs are simply the same values.)
 *
 * Every request is authenticated before any handling: the `x-api-key`
 * header must match a configured Stream app key AND the `x-signature`
 * header must verify against that app's secret. Video and Chat may be
 * separate Stream apps with different secrets, so the signature is checked
 * against each configured secret.
 */
function verifySignature(body: string, signature: string): boolean {
  if (isStreamVideoConfigured()) {
    try {
      if (getStreamVideo().verifyWebhook(body, signature)) return true;
    } catch {
      // fall through to the Chat secret
    }
  }
  if (isStreamChatConfigured()) {
    try {
      if (getStreamChat().verifyWebhook(body, signature)) return true;
    } catch {
      // invalid signature
    }
  }
  return false;
}

export async function POST(req: NextRequest) {
  if (!isStreamVideoConfigured() && !isStreamChatConfigured()) {
    return NextResponse.json(
      { error: "Stream is not configured on this deployment" },
      { status: 503 }
    );
  }

  const signature = req.headers.get("x-signature");
  const apiKey = req.headers.get("x-api-key");

  if (!signature || !apiKey) {
    return NextResponse.json(
      { error: "Missing signature or API key" },
      { status: 400 }
    );
  }

  const knownApiKeys = [
    process.env.NEXT_PUBLIC_STREAM_VIDEO_API_KEY,
    process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY,
  ].filter((k): k is string => Boolean(k));
  if (!knownApiKeys.some((k) => timingSafeStringEqual(k, apiKey))) {
    return NextResponse.json({ error: "Unknown API key" }, { status: 401 });
  }

  const declaredLength = Number(req.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_WEBHOOK_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }
  const body = await req.text();
  if (body.length > MAX_WEBHOOK_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  if (!verifySignature(body, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = payloadSchema.parse(JSON.parse(body)) as Record<
      string,
      unknown
    >;
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const eventType = payload.type;

  if (eventType === "call.session_started") {
    const event = payload as unknown as CallSessionStartedEvent;
    const meetingId = event.call.custom?.meetingId;

    if (!meetingId) {
      return NextResponse.json({ error: "Missing meetingId" }, { status: 400 });
    }

    const [existingMeeting] = await db
      .select()
      .from(meetings)
      .where(
        and(
          eq(meetings.id, meetingId),
          not(eq(meetings.status, "completed")),
          not(eq(meetings.status, "active")),
          not(eq(meetings.status, "cancelled")),
          not(eq(meetings.status, "processing"))
        )
      );

    if (!existingMeeting) {
      return NextResponse.json({ error: "Meeting not found" }, { status: 404 });
    }
    await db
      .update(meetings)
      .set({
        status: "active",
        startedAt: new Date(),
      })
      .where(eq(meetings.id, existingMeeting.id));

    const [existingAgent] = await db
      .select()
      .from(agents)
      .where(eq(agents.id, existingMeeting.agentId));

    if (!existingAgent) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    }

    const streamVideo = getStreamVideo();
    const call = streamVideo.video.call("default", meetingId);

    try {
      await streamVideo.upsertUsers([
        {
          id: existingAgent.id,
          name: existingAgent.name,
          role: "user",
          image: generateAvatarUri({
            seed: existingAgent.name,
            variant: "botttsNeutral",
          }),
        },
      ]);

      if (process.env.OPENAI_API_KEY) {
        // The live voice agent uses OpenAI Realtime through Stream. This is
        // the one feature a free Gemini key cannot cover: without a paid
        // OpenAI key the call, recording, transcript, summary and Q&A still
        // work, but no AI voice joins the call.
        const realtimeClient = await streamVideo.video.connectOpenAi({
          call,
          openAiApiKey: process.env.OPENAI_API_KEY,
          agentUserId: existingAgent.id,
        });
        realtimeClient.updateSession({
          instructions: existingAgent.instructions,
        });
      } else {
        console.log(
          "OPENAI_API_KEY not set: meeting runs without the live voice agent."
        );
      }
    } catch (error) {
      logError("webhook.connect-agent", error);
      // Continue with the meeting even if agent connection fails.
    }
  } else if (eventType === "call.session_participant_left") {
    const event = payload as unknown as CallSessionParticipantLeftEvent;
    const meetingId = meetingIdFromCallCid(event.call_cid);

    if (!meetingId) {
      return NextResponse.json({ error: "Missing meetingId" }, { status: 400 });
    }

    // Only end the call when the human leaves. If the AI agent disconnects
    // (or the meeting is already finished), leave the call alone.
    const [existingMeeting] = await db
      .select()
      .from(meetings)
      .where(eq(meetings.id, meetingId));
    const leavingUserId = event.participant?.user?.id;
    if (
      existingMeeting &&
      existingMeeting.status === "active" &&
      leavingUserId !== existingMeeting.agentId
    ) {
      const call = getStreamVideo().video.call("default", meetingId);
      await call.end();
    }
  } else if (eventType === "call.session_ended") {
    const event = payload as unknown as CallEndedEvent;
    const meetingId = event.call.custom?.meetingId;

    if (!meetingId) {
      return NextResponse.json({ error: "Missing meetingId" }, { status: 400 });
    }
    await db
      .update(meetings)
      .set({
        status: "processing",
        endedAt: new Date(),
      })
      .where(and(eq(meetings.id, meetingId), eq(meetings.status, "active")));
  } else if (eventType === "call.transcription_ready") {
    const event = payload as unknown as CallTranscriptionReadyEvent;
    const meetingId = meetingIdFromCallCid(event.call_cid); // call_cid:<id>

    const transcriptUrl = event.call_transcription?.url;
    if (!meetingId || !transcriptUrl || !isAllowedStreamFileUrl(transcriptUrl)) {
      return NextResponse.json({ error: "Invalid transcript" }, { status: 400 });
    }
    const [current] = await db
      .select()
      .from(meetings)
      .where(eq(meetings.id, meetingId));
    if (!current) {
      return NextResponse.json({ error: "Meeting not found" }, { status: 404 });
    }
    // Idempotency: Stream may redeliver. Same transcript already processed
    // (or processing) must not re-trigger AI summarization.
    if (
      current.transcriptUrl === transcriptUrl &&
      (current.status === "completed" || current.status === "processing")
    ) {
      return NextResponse.json({ status: "ok", duplicate: true });
    }
    const [updatedMeeting] = await db
      .update(meetings)
      .set({ transcriptUrl, status: "processing" })
      .where(eq(meetings.id, meetingId))
      .returning();
    await inngest.send({
      name: "meetings/processing",
      data: {
        meetingId: updatedMeeting.id,
        transcriptUrl: updatedMeeting.transcriptUrl,
      },
    });
  } else if (eventType === "call.recording_ready") {
    const event = payload as unknown as CallRecordingReadyEvent;
    const meetingId = meetingIdFromCallCid(event.call_cid); // call_cid:<id>

    // BUG FIX: this used to write the recording URL into transcriptUrl,
    // clobbering the transcript. The schema has a dedicated column.
    const recordingUrl = event.call_recording?.url;
    if (!meetingId || !recordingUrl || !isAllowedStreamFileUrl(recordingUrl)) {
      return NextResponse.json({ error: "Invalid recording" }, { status: 400 });
    }
    await db
      .update(meetings)
      .set({ recordingUrl })
      .where(eq(meetings.id, meetingId));
  } else if (eventType === "message.new") {
    const event = payload as unknown as MessageNewEvent;

    const userId = event.user?.id;
    const channelId = event.channel_id;
    const text = event.message?.text;

    if (
      !userId ||
      !channelId ||
      channelId.length > 64 ||
      !text ||
      text.length > MAX_QUESTION_CHARS
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    const [existingMeeting] = await db
      .select()
      .from(meetings)
      .where(and(eq(meetings.id, channelId), eq(meetings.status, "completed")));

    if (!existingMeeting) {
      return NextResponse.json({ error: "Meeting not found" }, { status: 404 });
    }

    const [existingAgent] = await db
      .select()
      .from(agents)
      .where(eq(agents.id, existingMeeting.agentId));

    if (!existingAgent) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    }

    // Only the meeting owner may ask the AI (prevents summary leakage and
    // AI-cost abuse by anyone who can post to the channel), and never
    // reply to the agent's own messages.
    if (userId === existingMeeting.userId && userId !== existingAgent.id) {
      if (!checkRateLimit(`qa:${userId}`, 20, 60_000)) {
        return NextResponse.json({ status: "ok", rateLimited: true });
      }
      const streamChat = getStreamChat();
      const channel = streamChat.channel("messaging", channelId);
      await channel.watch();

      const instructions = `
You are an AI assistant helping the user revisit a recently completed meeting.
Below is a summary of the meeting, generated from the transcript:

${existingMeeting.summary ?? "(no summary available)"}

The following are your original instructions from the live meeting assistant. Please continue to follow these behavioral guidelines as you assist the user:

${existingAgent.instructions}

The user may ask questions about the meeting, request clarifications, or ask for follow-up actions.
Always base your responses on the meeting summary above.

You also have access to the recent conversation history between you and the user. Use the context of previous messages to provide relevant, coherent, and helpful responses. If the user's question refers to something discussed earlier, make sure to take that into account and maintain continuity in the conversation.

If the summary does not contain enough information to answer a question, politely let the user know.

Be concise, helpful, and focus on providing accurate information from the meeting and the ongoing conversation.
      `.trim();

      const previousMessages = channel.state.messages
        .slice(-5)
        .filter((msg) => msg.text && msg.text.trim() !== "")
        .map((message) => ({
          role:
            message.user?.id === existingAgent.id
              ? ("assistant" as const)
              : ("user" as const),
          content: message.text || "",
        }));

      // Text Q&A runs on a free Gemini key when available, else OpenAI,
      // else a clear placeholder (see src/lib/ai-text.ts).
      let replyText: string | null = null;
      try {
        replyText = await generateAiText({
          system: instructions,
          messages: [...previousMessages, { role: "user", content: text }],
        });
      } catch (error) {
        logError("webhook.qa", error);
      }
      if (!replyText) {
        replyText =
          "AI answers are not configured on this deployment yet. " +
          "Set GEMINI_API_KEY (free from Google AI Studio) or OPENAI_API_KEY " +
          "to enable meeting Q&A.";
      }

      const avatarUrl = generateAvatarUri({
        seed: existingAgent.name,
        variant: "botttsNeutral",
      });

      await streamChat.upsertUser({
        id: existingAgent.id,
        name: existingAgent.name,
        image: avatarUrl,
      });

      await channel.sendMessage({
        text: replyText,
        user: {
          id: existingAgent.id,
          name: existingAgent.name,
          image: avatarUrl,
        },
      });
    }
  }

  return NextResponse.json({ status: "ok" });
}
