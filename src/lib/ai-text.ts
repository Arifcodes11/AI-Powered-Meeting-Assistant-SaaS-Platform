import "server-only";
import OpenAI from "openai";
import { getGeminiModel, isGeminiConfigured } from "./gemini";

export interface AiTextMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Single entry point for text AI (meeting summaries, post-meeting Q&A).
 *
 * Provider order:
 *   1. Gemini (GEMINI_API_KEY) - free tier from Google AI Studio, so the
 *      whole text-AI feature set works at zero cost.
 *   2. OpenAI (OPENAI_API_KEY) - paid; only used when no Gemini key is set.
 *
 * Returns `null` when neither key is configured so callers can show a clear
 * "AI not configured" placeholder instead of crashing. Throws only when a
 * configured provider actually errors, so callers can log/retry/fall back.
 *
 * Note: the live voice agent that joins calls is separate - it uses OpenAI
 * Realtime via Stream (`connectOpenAi` in src/app/api/webhook/route.ts) and
 * cannot be served by a Gemini key.
 */
export const isAiTextConfigured = (): boolean =>
  isGeminiConfigured() || Boolean(process.env.OPENAI_API_KEY);

export const generateAiText = async ({
  system,
  messages,
}: {
  system: string;
  messages: AiTextMessage[];
}): Promise<string | null> => {
  if (isGeminiConfigured()) {
    const chat = getGeminiModel().startChat({
      history: messages.slice(0, -1).map((message) => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content }],
      })),
      generationConfig: {
        temperature: 0.3,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 4000,
      },
      systemInstruction: system,
    });
    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage?.content ?? "");
    return result.response.text();
  }

  if (process.env.OPENAI_API_KEY) {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      // Override with OPENAI_MODEL. gpt-4o-mini and friends shut down
      // 2027-01-14; gpt-6-luna is OpenAI's named cheapest replacement.
      model: process.env.OPENAI_MODEL ?? "gpt-6-luna",
      messages: [
        { role: "system", content: system },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],
    });
    return response.choices[0]?.message?.content ?? null;
  }

  return null;
};
