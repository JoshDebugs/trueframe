import { env, features } from "./env";

/** Lazily-constructed Stripe client (only when configured). */
let _stripe: any = null;
export async function stripe() {
  if (!features.stripe) throw new Error("Stripe not configured");
  if (_stripe) return _stripe;
  const Stripe = (await import("stripe")).default;
  _stripe = new Stripe(env.stripe.secret, { apiVersion: "2024-06-20" as any });
  return _stripe;
}

export function priceIdForPack(packKey: string): string | undefined {
  return (env.stripe.prices as Record<string, string>)[packKey] || undefined;
}
