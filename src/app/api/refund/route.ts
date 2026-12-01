import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { features } from "@/lib/env";
import { stripe } from "@/lib/stripe";
import { clawbackForRefund } from "@/lib/credits";
import { track, EVENTS } from "@/lib/analytics";

export const runtime = "nodejs";

const schema = z.object({
  orderId: z.string(),
  reason: z.string().max(1000).optional(),
});

/**
 * The honest refund (our wedge): the customer can have viewed/downloaded every
 * result and still get their money back. We process it immediately rather than
 * gatekeeping. Abuse is capped elsewhere (rate of refunds per email/card).
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const order = await prisma.order.findFirst({
    where: { id: parsed.data.orderId, userId: user.id },
  });
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  if (order.status === "REFUNDED") return NextResponse.json({ ok: true, alreadyRefunded: true });
  if (order.status !== "PAID") return NextResponse.json({ error: "Order not refundable" }, { status: 400 });

  const refund = await prisma.refundRequest.create({
    data: { userId: user.id, orderId: order.id, reason: parsed.data.reason, status: "REQUESTED" },
  });

  // Process the money refund.
  if (features.stripe && order.stripePaymentId) {
    try {
      const client = await stripe();
      await client.refunds.create({ payment_intent: order.stripePaymentId });
    } catch (e) {
      console.error("stripe refund failed", e);
      return NextResponse.json({ error: "Refund could not be processed; we'll handle it manually." }, { status: 500 });
    }
  }

  await prisma.$transaction([
    prisma.order.update({ where: { id: order.id }, data: { status: "REFUNDED" } }),
    prisma.refundRequest.update({
      where: { id: refund.id },
      data: { status: "PROCESSED", resolvedAt: new Date() },
    }),
  ]);

  await clawbackForRefund(user.id, order.id, order.creditsGranted);
  await track(EVENTS.REFUND_REQUESTED, { userId: user.id, props: { orderId: order.id } });

  return NextResponse.json({ ok: true });
}
