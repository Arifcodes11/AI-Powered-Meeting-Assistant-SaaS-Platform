import { z } from "zod";
import JSONL from "jsonl-parse-stringify";
import {
  and,
  desc,
  count,
  eq,
  getTableColumns,
  ilike,
  or,
  sql,
  inArray,
} from "drizzle-orm";
import { db } from "@/db";
import { agents, meetings, user } from "@/db/schema";
import { createTRPCRouter, premiumProcedure, protectedProcedure } from "@/trpc/init";
import { TRPCError } from "@trpc/server";

import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  MIN_PAGE_SIZE,
} from "@/constants";

import { meetingsInsertSchema, meetingsUpdateSchema } from "../schemas";
import { MeetingStatus, StreamTranscriptItem } from "../types";
import { getStreamVideo } from "@/lib/stream-video";
import { generateAvatarUri } from "@/lib/avatar";
import { getStreamChat } from "@/lib/stream-chat";
import {
  checkRateLimit,
  escapeLike,
  fetchTranscriptText,
  logError,
} from "@/lib/security";

const idSchema = z.string().min(1).max(64);

/** The caller must own the meeting before any Stream token is minted. */
async function requireOwnedMeeting(meetingId: string, userId: string) {
  const [meeting] = await db
    .select()
    .from(meetings)
    .where(and(eq(meetings.id, meetingId), eq(meetings.userId, userId)));
  if (!meeting) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Meeting not found" });
  }
  return meeting;
}

export const meetingsRouter = createTRPCRouter({
  generateChatToken: protectedProcedure
    .input(z.object({ meetingId: idSchema }))
    .mutation(async ({ ctx, input }) => {
      await requireOwnedMeeting(input.meetingId, ctx.auth.user.id);
      if (!checkRateLimit(`chat-token:${ctx.auth.user.id}`, 30, 60_000)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many requests" });
      }
      const streamChat = getStreamChat();
      const token = streamChat.createToken(ctx.auth.user.id);
      await streamChat.upsertUser({
        id: ctx.auth.user.id,
        name: ctx.auth.user.name,
        role: "user",
      });
      return token;
    }),
  getTranscript: protectedProcedure
    .input(z.object({ id: idSchema }))
    .query(async ({ input, ctx }) => {
      const [existingMeeting] = await db
        .select()
        .from(meetings)
        .where(
          and(eq(meetings.id, input.id), eq(meetings.userId, ctx.auth.user.id))
        );
      if (!existingMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found",
        });
      }
      if (!existingMeeting.transcriptUrl) {
        return [];
      }
      const transcript = await fetchTranscriptText(
        existingMeeting.transcriptUrl
      )
        .then((text) => JSONL.parse<StreamTranscriptItem>(text))
        .catch(() => [] as StreamTranscriptItem[]);

      const speakerIds = [
        ...new Set(transcript.map((item) => item.speaker_id)),
      ];

      const userSpeakers = await db
        .select()
        .from(user)
        .where(inArray(user.id, speakerIds))
        .then((users) =>
          users.map((user) => ({
            ...user,
            image:
              user.image ??
              generateAvatarUri({ seed: user.name, variant: "initials" }),
          }))
        );
      const agentSpeakers = await db
        .select()
        .from(agents)
        .where(inArray(agents.id, speakerIds))
        .then((agents) =>
          agents.map((agent) => ({
            ...agent,
            image: generateAvatarUri({
              seed: agent.name,
              variant: "botttsNeutral",
            }),
          }))
        );

      const speakers = [...userSpeakers, ...agentSpeakers];

      const transriptWithSpeakers = transcript.map((item) => {
        const speaker = speakers.find(
          (speaker) => speaker.id === item.speaker_id
        );

        if (!speaker) {
          return {
            ...item,
            user: {
              name: "unknown",
              image: generateAvatarUri({
                seed: "Unknown",
                variant: "initials",
              }),
            },
          };
        }

        return {
          ...item,
          user: {
            name: speaker.name,
            image: speaker.image,
          },
        };
      });
      return transriptWithSpeakers;
    }),
  generateToken: protectedProcedure
    .input(z.object({ meetingId: idSchema }))
    .mutation(async ({ ctx, input }) => {
      await requireOwnedMeeting(input.meetingId, ctx.auth.user.id);
      if (!checkRateLimit(`video-token:${ctx.auth.user.id}`, 30, 60_000)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many requests" });
      }
      const streamVideo = getStreamVideo();
      await streamVideo.upsertUsers([
        {
          id: ctx.auth.user.id,
          name: ctx.auth.user.name,
          role: "user",
          image:
            ctx.auth.user.image ??
            generateAvatarUri({ seed: ctx.auth.user.name, variant: "initials" }),
        },
      ]);
      const expirationTime = Math.floor(Date.now() / 1000) + 3600;
      const issuedAt = Math.floor(Date.now() / 1000) - 60;
      return streamVideo.generateUserToken({
        user_id: ctx.auth.user.id,
        exp: expirationTime,
        validity_in_seconds: issuedAt,
      });
    }),
  remove: protectedProcedure
    .input(z.object({ id: idSchema }))
    .mutation(async ({ ctx, input }) => {
      const [removedMeeting] = await db
        .delete(meetings)
        .where(
          and(eq(meetings.id, input.id), eq(meetings.userId, ctx.auth.user.id))
        )
        .returning();

      if (!removedMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "meeting not found",
        });
      }

      return removedMeeting;
    }),
  update: protectedProcedure
    .input(meetingsUpdateSchema)
    .mutation(async ({ ctx, input }) => {
      // The replacement agent must also belong to the caller.
      const [ownedAgent] = await db
        .select({ id: agents.id })
        .from(agents)
        .where(
          and(eq(agents.id, input.agentId), eq(agents.userId, ctx.auth.user.id))
        );
      if (!ownedAgent) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Agent not found" });
      }
      const [updatedMeeting] = await db
        .update(meetings)
        .set({ name: input.name, agentId: input.agentId })
        .where(
          and(eq(meetings.id, input.id), eq(meetings.userId, ctx.auth.user.id))
        )
        .returning();

      if (!updatedMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found",
        });
      }
      return updatedMeeting;
      // You can handle updatedAgent, e.g. return or throw error if not found
    }),
  toggleActionItem: protectedProcedure
    .input(
      z.object({
        meetingId: idSchema,
        actionItemId: idSchema,
        done: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [existingMeeting] = await db
        .select()
        .from(meetings)
        .where(
          and(
            eq(meetings.id, input.meetingId),
            eq(meetings.userId, ctx.auth.user.id)
          )
        );
      if (!existingMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found",
        });
      }

      const actionItems = existingMeeting.actionItems ?? [];
      if (!actionItems.some((item) => item.id === input.actionItemId)) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Action item not found",
        });
      }

      const [updatedMeeting] = await db
        .update(meetings)
        .set({
          actionItems: actionItems.map((item) =>
            item.id === input.actionItemId
              ? { ...item, done: input.done }
              : item
          ),
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(meetings.id, input.meetingId),
            eq(meetings.userId, ctx.auth.user.id)
          )
        )
        .returning();

      return updatedMeeting;
    }),
  create: premiumProcedure("meetings")
    .input(meetingsInsertSchema)
    .mutation(async ({ input, ctx }) => {
      if (!checkRateLimit(`meeting-create:${ctx.auth.user.id}`, 20, 60_000)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many requests" });
      }
      // Fail fast with a clear error if Stream Video is not configured,
      // before writing anything to the database.
      const streamVideo = getStreamVideo();

      // The agent must exist AND belong to the caller; otherwise a user
      // could attach someone else's agent (and its instructions) to a call.
      const [existingAgent] = await db
        .select()
        .from(agents)
        .where(
          and(eq(agents.id, input.agentId), eq(agents.userId, ctx.auth.user.id))
        );
      if (!existingAgent) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Agent not found",
        });
      }

      const [createdMeeting] = await db
        .insert(meetings)
        .values({
          ...input,
          userId: ctx.auth.user.id,
        })
        .returning();

      try {
        const call = streamVideo.video.call("default", createdMeeting.id);
        await call.create({
          data: {
            created_by_id: ctx.auth.user.id,
            custom: {
              meetingId: createdMeeting.id,
              meetingName: createdMeeting.name,
            },
            settings_override: {
              transcription: {
                language: "en",
                mode: "auto-on",
                closed_caption_mode: "auto-on",
              },
              recording: {
                mode: "auto-on",
                quality: "1080p",
              },
            },
          },
        });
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
      } catch (error) {
        // Don't leave an orphan "upcoming" meeting with no Stream call.
        await db.delete(meetings).where(eq(meetings.id, createdMeeting.id));
        logError("meetings.create", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Could not create the meeting call. Please try again.",
        });
      }

      return createdMeeting;
    }),
  getOne: protectedProcedure
    .input(z.object({ id: idSchema }))
    .query(async ({ input, ctx }) => {
      const [existingMeeting] = await db
        .select({
          ...getTableColumns(meetings),
          agent: agents,
          duration: sql<number>`EXTRACT(EPOCH FROM(ended_at - started_at))`.as(
            "duration"
          ),
        })
        .from(meetings)
        .innerJoin(agents, eq(meetings.agentId, agents.id))
        .where(
          and(eq(meetings.id, input.id), eq(meetings.userId, ctx.auth.user.id))
        );
      if (!existingMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found",
        });
      }

      return existingMeeting;
    }),
  getMany: protectedProcedure
    .input(
      z.object({
        page: z.number().int().min(1).max(1000).default(DEFAULT_PAGE),
        pageSize: z
          .number()
          .min(MIN_PAGE_SIZE)
          .max(MAX_PAGE_SIZE)
          .default(DEFAULT_PAGE_SIZE),
        search: z.string().max(100).nullish(),
        // The filter hook sends "" for "no agent selected"; treat it as unset.
        agentId: z
          .string()
          .max(64)
          .nullish()
          .transform((value) => value || undefined),
        status: z
          .enum([
            MeetingStatus.Upcoming,
            MeetingStatus.Active,
            MeetingStatus.Completed,
            MeetingStatus.Processing,
            MeetingStatus.Cancelled,
          ])
          .nullish(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { search, page, pageSize, status, agentId } = input;
      const data = await db
        .select({
          ...getTableColumns(meetings),
          agent: agents,
          duration: sql<number>`EXTRACT(EPOCH FROM(ended_at - started_at))`.as(
            "duration"
          ),
        })
        .from(meetings)
        .innerJoin(agents, eq(meetings.agentId, agents.id))
        .where(
          and(
            eq(meetings.userId, ctx.auth.user.id),
            search
              ? or(
                  ilike(meetings.name, `%${escapeLike(search)}%`),
                  ilike(meetings.summary, `%${escapeLike(search)}%`)
                )
              : undefined,
            status ? eq(meetings.status, status) : undefined,
            agentId ? eq(meetings.agentId, agentId) : undefined
          )
        )
        .orderBy(desc(meetings.createdAt), desc(meetings.id))
        .limit(pageSize)
        .offset((page - 1) * pageSize);

      const [total] = await db
        .select({ count: count() })
        .from(meetings)
        .innerJoin(agents, eq(meetings.agentId, agents.id))
        .where(
          and(
            eq(meetings.userId, ctx.auth.user.id),
            search
              ? or(
                  ilike(meetings.name, `%${escapeLike(search)}%`),
                  ilike(meetings.summary, `%${escapeLike(search)}%`)
                )
              : undefined,
            status ? eq(meetings.status, status) : undefined,
            agentId ? eq(meetings.agentId, agentId) : undefined
          )
        );

      const totalPages = Math.ceil(total.count / pageSize);
      return {
        items: data,
        total: total.count,
        totalPages,
      };
    }),
});

