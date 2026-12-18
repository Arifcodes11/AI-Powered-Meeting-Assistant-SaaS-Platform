import "server-only";

/**
 * Small, dependency-free security helpers.
 *
 * The rate limiter is in-memory: on serverless each instance keeps its own
 * counters, so it is a cost/abuse brake, not a hard global quota. Auth
 * endpoints additionally use Better Auth's built-in limiter (see auth.ts).
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
      if (buckets.size >= MAX_BUCKETS) return false;
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}

/** Escape LIKE/ILIKE wildcards so user search text matches literally. */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

/** Log an error without dumping request payloads, secrets or PII. */
export function logError(context: string, error: unknown): void {
  const name = error instanceof Error ? error.name : "UnknownError";
  console.error(`[${context}] ${name}`);
}

/**
 * Hosts Stream serves signed transcript/recording files from (Stream-managed
 * storage is S3/CloudFront-backed). Anything else is refused so a stored
 * transcriptUrl can never turn the server into an SSRF proxy.
 */
const ALLOWED_FILE_HOST_SUFFIXES = [
  ".stream-io-api.com",
  ".stream-io-cdn.com",
  ".stream-io-video.com",
  ".getstream.io",
  ".amazonaws.com",
  ".cloudfront.net",
  ".storage.googleapis.com",
];

export function isAllowedStreamFileUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  if (url.username || url.password) return false;
  const host = url.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ||
    host.includes(":")
  ) {
    return false;
  }
  return ALLOWED_FILE_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

const MAX_TRANSCRIPT_BYTES = 5 * 1024 * 1024; // 5 MB of JSONL is plenty

/**
 * Fetch a Stream transcript with SSRF allowlist (re-checked on every
 * redirect), a timeout and a hard size cap.
 */
export async function fetchTranscriptText(rawUrl: string): Promise<string> {
  let url = rawUrl;
  for (let hop = 0; hop <= 3; hop += 1) {
    if (!isAllowedStreamFileUrl(url)) {
      throw new Error("Transcript URL host is not allowed");
    }
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
      headers: { accept: "text/plain, application/json" },
    });
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new Error("Transcript redirect without location");
      url = new URL(location, url).toString();
      continue;
    }
    if (!res.ok) {
      throw new Error(`Failed to fetch transcript: ${res.status}`);
    }
    const declared = Number(res.headers.get("content-length") ?? 0);
    if (declared > MAX_TRANSCRIPT_BYTES) {
      throw new Error("Transcript is too large");
    }
    const text = await res.text();
    if (text.length > MAX_TRANSCRIPT_BYTES) {
      throw new Error("Transcript is too large");
    }
    return text;
  }
  throw new Error("Too many transcript redirects");
}
