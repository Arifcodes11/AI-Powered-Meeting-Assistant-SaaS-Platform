import "server-only";
import { GoogleGenerativeAI, type GenerativeModel } from "@google/generative-ai";

/**
 * Lazy Gemini model.
 *
 * Importing this module must never crash when GEMINI_API_KEY is missing:
 * the client is created on first use and throws a clear, actionable error
 * only then. Callers that can degrade gracefully should check
 * `isGeminiConfigured()` first (see src/lib/ai-text.ts).
 *
 * The default model can be overridden with GEMINI_MODEL. Note that
 * gemini-1.5-flash (the previous hard-coded default) has been retired by
 * Google, so the default is a current free-tier Flash-Lite model.
 */
let model: GenerativeModel | undefined;

export const isGeminiConfigured = (): boolean =>
  Boolean(process.env.GEMINI_API_KEY);

export const getGeminiModel = (): GenerativeModel => {
  if (!model) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "Gemini is not configured. Set GEMINI_API_KEY (free key from " +
          "https://aistudio.google.com/apikey - see .env.example)."
      );
    }
    const gemini = new GoogleGenerativeAI(apiKey);
    model = gemini.getGenerativeModel({
      model: process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite",
    });
  }
  return model;
};
