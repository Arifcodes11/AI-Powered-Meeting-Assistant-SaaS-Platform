import { Inngest } from "inngest";

/**
 * Inngest client. In production the SDK reads INNGEST_EVENT_KEY and
 * INNGEST_SIGNING_KEY from the environment automatically (free tier at
 * https://www.inngest.com). After deploying, sync the app from the Inngest
 * dashboard using https://<your-domain>/api/inngest so the
 * `meetings/processing` function is registered. Locally, run
 * `npx inngest-cli@latest dev` and no keys are needed.
 */
export const inngest = new Inngest({ id: "meetai" });
