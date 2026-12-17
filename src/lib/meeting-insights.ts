import { nanoid } from "nanoid";
import { z } from "zod";
import type { MeetingActionItem } from "@/db/schema";

/**
 * Structured post-meeting insights extracted from the transcript by text AI
 * (Gemini free tier first, OpenAI fallback — see src/lib/ai-text.ts):
 * action items, decisions, and a ready-to-send follow-up email.
 *
 * This module is intentionally pure (no `server-only`, no provider SDKs) so
 * the parser can be unit-checked outside Next.js.
 */

export interface MeetingInsights {
  actionItems: MeetingActionItem[];
  decisions: string[];
  followUpEmail: string | null;
}

export const EMPTY_INSIGHTS: MeetingInsights = {
  actionItems: [],
  decisions: [],
  followUpEmail: null,
};

export const INSIGHTS_SYSTEM_PROMPT = `
You extract structured follow-ups from a meeting transcript. Reply with ONLY
a JSON object, no markdown, no code fences, no commentary, in exactly this
shape:

{"actionItems":[{"text":"...","owner":"...","dueDate":"..."}],"decisions":["..."],"followUpEmail":"..."}

Rules:
- actionItems: concrete tasks someone committed to. "text" is a short
  imperative task. "owner" is the person's name if stated, otherwise null.
  "dueDate" is the date or timeframe if stated (e.g. "2026-12-20" or
  "next Friday"), otherwise null. Do not invent owners or dates.
- decisions: decisions the group actually made, one short sentence each.
- followUpEmail: a short, professional follow-up email the meeting owner can
  send to participants, starting with "Subject: ..." then a greeting, a brief
  recap, the decisions and action items, and a polite sign-off. Use plain
  text with line breaks.
- If there are no action items or no decisions, use empty arrays. Never
  invent tasks or decisions that were not discussed.
`.trim();

const MAX_ACTION_ITEMS = 20;
const MAX_DECISIONS = 20;

const insightsSchema = z.object({
  actionItems: z
    .array(
      z.object({
        text: z.string().trim().min(1).max(300),
        owner: z.string().trim().max(80).nullish(),
        dueDate: z.string().trim().max(40).nullish(),
      })
    )
    .max(MAX_ACTION_ITEMS)
    .default([]),
  decisions: z
    .array(z.string().trim().min(1).max(300))
    .max(MAX_DECISIONS)
    .default([]),
  followUpEmail: z.string().trim().max(4000).nullish(),
});

/**
 * Defensively parse the model's reply into MeetingInsights.
 *
 * Handles code fences, surrounding prose, missing fields, oversized lists
 * and outright invalid JSON. Any failure returns EMPTY_INSIGHTS so meeting
 * processing always completes — insights are best-effort, never a blocker.
 */
export const parseMeetingInsights = (
  raw: string | null | undefined
): MeetingInsights => {
  if (!raw) return EMPTY_INSIGHTS;

  // Strip ```json fences, then take the outermost {...} block in case the
  // model added prose around the JSON despite instructions.
  const unfenced = raw.replace(/```(?:json)?/gi, "").trim();
  const start = unfenced.indexOf("{");
  const end = unfenced.lastIndexOf("}");
  if (start === -1 || end <= start) return EMPTY_INSIGHTS;

  let parsed: unknown;
  try {
    parsed = JSON.parse(unfenced.slice(start, end + 1));
  } catch {
    return EMPTY_INSIGHTS;
  }

  // Cap list lengths before validation so an over-eager model truncates
  // instead of failing the whole parse.
  if (parsed && typeof parsed === "object") {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.actionItems)) {
      obj.actionItems = obj.actionItems.slice(0, MAX_ACTION_ITEMS);
    }
    if (Array.isArray(obj.decisions)) {
      obj.decisions = obj.decisions.slice(0, MAX_DECISIONS);
    }
  }

  const result = insightsSchema.safeParse(parsed);
  if (!result.success) return EMPTY_INSIGHTS;

  return {
    actionItems: result.data.actionItems.map((item) => ({
      id: nanoid(),
      text: item.text,
      owner: item.owner?.trim() ? item.owner.trim() : null,
      dueDate: item.dueDate?.trim() ? item.dueDate.trim() : null,
      done: false,
    })),
    decisions: result.data.decisions,
    followUpEmail: result.data.followUpEmail?.trim()
      ? result.data.followUpEmail.trim()
      : null,
  };
};
