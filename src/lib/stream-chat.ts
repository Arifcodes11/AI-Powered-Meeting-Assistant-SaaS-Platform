import "server-only";
import { StreamChat } from "stream-chat";

/**
 * Lazy Stream Chat client.
 *
 * `StreamChat.getInstance(undefined, undefined)` throws at import time,
 * which previously crashed `next build` ("Failed to collect page data for
 * /api/webhook") whenever the Stream keys were missing. Constructing the
 * client on first use keeps the app bootable and surfaces a clear error
 * only where chat is actually used.
 */
let client: StreamChat | undefined;

export const isStreamChatConfigured = (): boolean =>
  Boolean(
    process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY &&
      process.env.STREAM_CHAT_SECRET_KEY
  );

export const getStreamChat = (): StreamChat => {
  if (!client) {
    const apiKey = process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY;
    const secret = process.env.STREAM_CHAT_SECRET_KEY;
    if (!apiKey || !secret) {
      throw new Error(
        "Stream Chat is not configured. Set NEXT_PUBLIC_STREAM_CHAT_API_KEY " +
          "and STREAM_CHAT_SECRET_KEY (see .env.example)."
      );
    }
    client = StreamChat.getInstance(apiKey, secret);
  }
  return client;
};
