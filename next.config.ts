import type { NextConfig } from "next";

/**
 * Security headers for every route.
 *
 * CSP notes (must not break Stream video/chat):
 * - Stream Video/Chat APIs + websockets: *.stream-io-api.com,
 *   *.stream-io-video.com (SFU), *.stream-io-cdn.com (media/avatars)
 * - Recordings/transcripts are signed S3/CloudFront URLs: *.amazonaws.com,
 *   *.cloudfront.net (media-src / connect-src)
 * - Avatars are DiceBear data: URIs; OAuth avatars come over https:
 * - Next.js needs 'unsafe-inline' for its inline bootstrap/styles without
 *   a nonce middleware; script sources are otherwise locked to 'self'.
 * - camera/microphone are allowed for our own origin only (video calls).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob: https://*.stream-io-cdn.com https://*.amazonaws.com https://*.cloudfront.net",
  "worker-src 'self' blob:",
  "connect-src 'self' https://*.stream-io-api.com wss://*.stream-io-api.com https://*.stream-io-video.com wss://*.stream-io-video.com https://*.stream-io-cdn.com https://*.amazonaws.com https://*.cloudfront.net",
  "frame-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(self), microphone=(self), display-capture=(self), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
