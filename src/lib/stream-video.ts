import "server-only";
import { StreamClient } from "@stream-io/node-sdk";

/**
 * Lazy Stream Video client.
 *
 * The client is only constructed on first use so that importing this module
 * (which happens during `next build` page-data collection and on routes that
 * never touch Stream) cannot crash the whole app when the Stream keys are
 * not configured yet. When the keys ARE set, behaviour is identical to
 * constructing the client eagerly.
 */
let client: StreamClient | undefined;

export const isStreamVideoConfigured = (): boolean =>
  Boolean(
    process.env.NEXT_PUBLIC_STREAM_VIDEO_API_KEY &&
      process.env.STREAM_VIDEO_SECRET_KEY
  );

export const getStreamVideo = (): StreamClient => {
  if (!client) {
    const apiKey = process.env.NEXT_PUBLIC_STREAM_VIDEO_API_KEY;
    const secret = process.env.STREAM_VIDEO_SECRET_KEY;
    if (!apiKey || !secret) {
      throw new Error(
        "Stream Video is not configured. Set NEXT_PUBLIC_STREAM_VIDEO_API_KEY " +
          "and STREAM_VIDEO_SECRET_KEY (see .env.example)."
      );
    }
    client = new StreamClient(apiKey, secret);
  }
  return client;
};
