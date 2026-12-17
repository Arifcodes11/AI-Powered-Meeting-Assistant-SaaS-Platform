import { drizzle } from "drizzle-orm/neon-http";

/**
 * DATABASE_URL is required for the app to actually work (auth, meetings and
 * agents all read/write Postgres). It is intentionally NOT required just to
 * import this module or run `next build`: when it is missing we fall back to
 * a placeholder connection string so the build and static pages succeed, and
 * any real query fails at request time with a connection error. Set a real
 * Neon connection string before deploying (see .env.example).
 */
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn(
    "[db] DATABASE_URL is not set. The app will build and boot, but every " +
      "database query will fail until it is configured (see .env.example)."
  );
}

export const db = drizzle(
  databaseUrl ?? "postgresql://placeholder:placeholder@localhost/placeholder"
);
