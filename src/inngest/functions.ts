import { eq, inArray } from "drizzle-orm";
import JSONL from "jsonl-parse-stringify";
import { db } from "@/db";
import { agents, meetings, user } from "@/db/schema";
import { inngest } from "@/inngest/client";
import { generateAiText } from "@/lib/ai-text";
import {
  EMPTY_INSIGHTS,
  INSIGHTS_SYSTEM_PROMPT,
  parseMeetingInsights,
} from "@/lib/meeting-insights";
import type { StreamTranscriptItem } from "@/modules/meetings/types";
import { fetchTranscriptText, logError } from "@/lib/security";

const SUMMARIZER_SYSTEM_PROMPT = `
You are an expert summarizer. You write readable, concise, simple content. You are given a transcript of a meeting and you need to summarize it.

Use the following markdown structure for every output:

### Overview
Provide a detailed, engaging summary of the session's content. Focus on major features, user workflows, and any key takeaways. Write in a narrative style, using full sentences. Highlight unique or powerful aspects of the product, platform, or discussion.

### Notes
Break down key content into thematic sections with timestamp ranges. Each section should summarize key points, actions, or demos in bullet format.

Example:
#### Section Name
- Main point or demo shown here
- Another key insight or interaction
- Follow-up tool or explanation provided

#### Next Section
- Feature X automatically does Y
- Mention of integration with Z
`.trim();

const NO_AI_SUMMARY =
  "### Overview\n" +
  "AI summaries are not configured on this deployment yet. Set " +
  "GEMINI_API_KEY (free from Google AI Studio) or OPENAI_API_KEY and " +
  "re-run processing to generate a summary. The full transcript is " +
  "available below.";

/**
 * Post-meeting processing: fetch the Stream transcript, resolve speaker
 * names, generate the summary, extract action items / decisions / a
 * follow-up email, and mark the meeting completed.
 *
 * Summarization is TEXT AI: a free GEMINI_API_KEY covers it fully, with
 * OPENAI_API_KEY as fallback (see src/lib/ai-text.ts). With neither key the
 * meeting still completes with an explanatory placeholder instead of being
 * stuck in "processing" forever. Only the live voice agent needs paid
 * OpenAI (Realtime via Stream) - see src/app/api/webhook/route.ts.
 */
export const meetingsProcessing = inngest.createFunction(
  { id: "meetings/processing" },
  { event: "meetings/processing" },
  async ({ event, step }) => {
    const response = await step.run("fetch-transcript", async () => {
      // Only fetch the transcript URL stored for this meeting by the
      // signature-verified webhook, and only from Stream file hosts.
      const [meeting] = await db
        .select({ transcriptUrl: meetings.transcriptUrl })
        .from(meetings)
        .where(eq(meetings.id, event.data.meetingId));
      if (!meeting?.transcriptUrl) {
        throw new Error("Meeting transcript not found");
      }
      return fetchTranscriptText(meeting.transcriptUrl);
    });

    const transcript = await step.run("parse-transcript", async () => {
      return JSONL.parse<StreamTranscriptItem>(response);
    });

    const transcriptWithSpeakers = await step.run("add-speakers", async () => {
      const speakerIds = [
        ...new Set(transcript.map((item) => item.speaker_id)),
      ];

      // inArray() with an empty list generates invalid SQL; an empty
      // transcript (nobody spoke) must not fail the whole function.
      if (speakerIds.length === 0) {
        return transcript.map((item) => ({
          ...item,
          user: { name: "unknown" },
        }));
      }

      const userSpeakers = await db
        .select()
        .from(user)
        .where(inArray(user.id, speakerIds));

      const agentSpeakers = await db
        .select()
        .from(agents)
        .where(inArray(agents.id, speakerIds));

      const speakers = [...userSpeakers, ...agentSpeakers];

      return transcript.map((item) => {
        const speaker = speakers.find(
          (speaker) => speaker.id === item.speaker_id
        );
        return {
          ...item,
          user: {
            name: speaker?.name ?? "unknown",
          },
        };
      });
    });

    const summary = await step.run("summarize", async () => {
      if (transcriptWithSpeakers.length === 0) {
        return "### Overview\nNo speech was transcribed for this meeting, so there is nothing to summarize.";
      }
      try {
        const text = await generateAiText({
          system: SUMMARIZER_SYSTEM_PROMPT,
          messages: [
            {
              role: "user",
              content: JSON.stringify(transcriptWithSpeakers),
            },
          ],
        });
        return text ?? NO_AI_SUMMARY;
      } catch (error) {
        // Complete the meeting with a clear placeholder rather than leaving
        // it stuck in "processing" when the AI provider errors.
        logError("inngest.summarize", error);
        return (
          "### Overview\n" +
          "Summary generation failed (the AI provider returned an error). " +
          "The full transcript is available below."
        );
      }
    });

    const insights = await step.run("extract-insights", async () => {
      if (transcriptWithSpeakers.length === 0) {
        return EMPTY_INSIGHTS;
      }
      try {
        const text = await generateAiText({
          system: INSIGHTS_SYSTEM_PROMPT,
          messages: [
            {
              role: "user",
              content:
                `Meeting summary:\n${summary}\n\n` +
                `Transcript:\n${JSON.stringify(transcriptWithSpeakers)}`,
            },
          ],
        });
        // null (no AI key) and unparseable replies both yield empty
        // insights; the meeting still completes with its summary.
        return parseMeetingInsights(text);
      } catch (error) {
        logError("inngest.insights", error);
        return EMPTY_INSIGHTS;
      }
    });

    await step.run("save-results", async () => {
      await db
        .update(meetings)
        .set({
          summary,
          actionItems: insights.actionItems,
          decisions: insights.decisions,
          followUpEmail: insights.followUpEmail,
          status: "completed",
        })
        .where(eq(meetings.id, event.data.meetingId));
    });
  }
);
