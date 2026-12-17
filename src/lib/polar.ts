import { Polar } from "@polar-sh/sdk";

/**
 * Polar billing is OPTIONAL. Without POLAR_ACCESS_TOKEN the app runs on the
 * free plan only: the Better Auth Polar plugin is not registered (see
 * src/lib/auth.ts) and this mock client reports "no subscription, no
 * products" so premium checks and the upgrade page degrade gracefully.
 *
 * POLAR_SERVER selects the Polar environment: "sandbox" (default, free test
 * mode - https://sandbox.polar.sh) or "production" (https://polar.sh).
 * The access token must come from the matching environment.
 */
const createMockPolarClient = () => {
  return {
    customers: {
      getStateExternal: async () => ({ activeSubscriptions: [] }),
    },
    products: {
      get: async () => ({}),
      list: async () => ({ result: { items: [] } }),
    },
  };
};

export const isPolarConfigured = (): boolean =>
  Boolean(process.env.POLAR_ACCESS_TOKEN);

export const polarClient = process.env.POLAR_ACCESS_TOKEN
  ? new Polar({
      accessToken: process.env.POLAR_ACCESS_TOKEN,
      server:
        process.env.POLAR_SERVER === "production" ? "production" : "sandbox",
    })
  : (createMockPolarClient() as unknown as Polar);
