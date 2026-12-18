import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { polar, checkout, portal } from "@polar-sh/better-auth";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { polarClient } from "./polar";

/**
 * Public base URL of the deployment, e.g. https://meetzo.vercel.app.
 * BETTER_AUTH_URL wins; on Vercel the platform-provided production domain
 * comes next so a stale NEXT_PUBLIC_APP_URL cannot pin auth to an old
 * domain after a rename. NEXT_PUBLIC_APP_URL is the final fallback.
 * Locally this stays undefined and Better Auth infers
 * http://localhost:3000 from the request.
 */
const baseURL =
  process.env.BETTER_AUTH_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ??
  process.env.NEXT_PUBLIC_APP_URL;

/**
 * Origins allowed to call the auth API. Without this, production sign-up /
 * sign-in from the deployed domain is rejected as an untrusted origin.
 * Vercel preview deployments get a unique domain per deploy (VERCEL_URL),
 * so include it too when present.
 */
const trustedOrigins = [
  baseURL,
  "https://meetzo.vercel.app",
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  // Localhost is only a trusted origin outside production.
  ...(process.env.NODE_ENV === "production"
    ? []
    : ["http://localhost:3000"]),
].filter((origin): origin is string => Boolean(origin));

/**
 * Social providers are OPTIONAL and only registered when BOTH the client id
 * and secret are present. Registering a provider with `undefined`
 * credentials makes Better Auth warn on every boot and the sign-in button
 * fail at click time; email/password auth works with no OAuth apps at all.
 * Callback URLs to register with the providers:
 *   GitHub: <baseURL>/api/auth/callback/github
 *   Google: <baseURL>/api/auth/callback/google
 */
const socialProviders = {
  ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
    ? {
        github: {
          clientId: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
        },
      }
    : {}),
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {}),
};

export const auth = betterAuth({
  // Required in production: generate with `openssl rand -base64 32`.
  // Better Auth also reads BETTER_AUTH_SECRET from the environment itself;
  // passing it explicitly keeps the requirement visible in one place.
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL,
  trustedOrigins: [...new Set(trustedOrigins)],
  plugins: [
    // Polar billing is optional: only register the plugin when a token is
    // configured, otherwise the app runs free-plan-only (see lib/polar.ts).
    ...(process.env.POLAR_ACCESS_TOKEN
      ? [
          polar({
            client: polarClient,
            createCustomerOnSignUp: true,
            use: [
              checkout({
                authenticatedUsersOnly: true,
                successUrl: "/upgrade",
              }),
              portal(),
            ],
          }),
        ]
      : []),
  ],
  socialProviders,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    maxPasswordLength: 128,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // refresh at most once a day
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  // Built-in brute-force protection for auth endpoints (per IP).
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60 * 60, max: 10 },
      "/forget-password": { window: 60 * 60, max: 5 },
    },
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
    cookiePrefix: "meetzo",
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
    },
  }),
});
