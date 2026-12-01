import { prisma } from "./db";

/**
 * Minimal server-side event log. Powers the funnel metrics described in
 * docs/marketing/analytics-metrics.md without a third-party dependency.
 * Swap/extend to PostHog/GA later; the call sites stay the same.
 */
export async function track(
  name: string,
  opts: { userId?: string; anonId?: string; props?: Record<string, unknown> } = {}
): Promise<void> {
  try {
    await prisma.event.create({
      data: {
        name,
        userId: opts.userId,
        anonId: opts.anonId,
        props: (opts.props as any) ?? undefined,
      },
    });
  } catch {
    // analytics must never break a user flow
  }
}

export const EVENTS = {
  PREVIEW_STARTED: "preview_started",
  PREVIEW_DELIVERED: "preview_delivered",
  EMAIL_CAPTURED: "email_captured",
  CHECKOUT_STARTED: "checkout_started",
  PURCHASE_COMPLETED: "purchase_completed",
  TRAINING_STARTED: "training_started",
  GENERATION_STARTED: "generation_started",
  GENERATION_DELIVERED: "generation_delivered",
  REFUND_REQUESTED: "refund_requested",
  SUBSCRIPTION_STARTED: "subscription_started",
} as const;
