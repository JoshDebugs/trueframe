import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { env, features } from "@/lib/env";
import { getPack, REFRESH_PLAN } from "@/lib/pricing";
import { grantCredits } from "@/lib/credits";
import { stripe, priceIdForPack } from "@/lib/stripe";
import { track, EVENTS } from "@/lib/analytics";
import { sendEmail, receiptEmail } from "@/lib/email";
import { formatUsd } from "@/lib/pricing";

export const runtime = "nodejs";

const schema = z.object({ item: z.string() }); // pack key or "refresh"

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "UNAUTHENTICATED", login: "/login?next=/pricing" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid item" }, { status: 400 });

  const item = parsed.data.item;
  const isRefresh = item === "refresh";
  const pack = getPack(item);
  if (!isRefresh && !pack) return NextResponse.json({ error: "Unknown item" }, { status: 400 });

  await track(EVENTS.CHECKOUT_STARTED, { userId: user.id, props: { item } });

  // ---- DEMO MODE: simulate a successful purchase instantly ----
  if (!features.stripe) {
    if (isRefresh) {
      await prisma.subscription.create({
        data: { userId: user.id, plan: "refresh", status: "ACTIVE" },
      });
      await grantCredits(user.id, REFRESH_PLAN.credits, "purchase:refresh", { type: "subscription", id: "demo" });
      await track(EVENTS.SUBSCRIPTION_STARTED, { userId: user.id });
    } else if (pack) {
      const order = await prisma.order.create({
        data: {
          userId: user.id,
          packKey: pack.key,
          amountCents: pack.priceCents,
          creditsGranted: pack.credits,
          status: "PAID",
          paidAt: new Date(),
          stripeSessionId: `demo_${Date.now()}_${Math.floor(Math.random() * 1e6)}`,
        },
      });
      await grantCredits(user.id, pack.credits, `purchase:${pack.key}`, { type: "order", id: order.id });
      await track(EVENTS.PURCHASE_COMPLETED, { userId: user.id, props: { pack: pack.key, demo: true } });
      if (user.email) {
        const tmpl = receiptEmail(pack.name, formatUsd(pack.priceCents), pack.credits);
        await sendEmail({ to: user.email, subject: tmpl.subject, html: tmpl.html, text: tmpl.text });
      }
    }
    return NextResponse.json({ url: `${env.appUrl}/dashboard?purchased=${item}` });
  }

  // ---- LIVE MODE: real Stripe Checkout ----
  const priceId = isRefresh ? env.stripe.prices.refresh : priceIdForPack(item);
  if (!priceId) return NextResponse.json({ error: "Price not configured" }, { status: 500 });

  const client = await stripe();
  const session = await client.checkout.sessions.create({
    mode: isRefresh ? "subscription" : "payment",
    customer_email: user.email ?? undefined,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${env.appUrl}/dashboard?purchased=${item}`,
    cancel_url: `${env.appUrl}/pricing?canceled=1`,
    metadata: { userId: user.id, item },
    allow_promotion_codes: true,
  });

  if (!isRefresh && pack) {
    await prisma.order.create({
      data: {
        userId: user.id,
        packKey: pack.key,
        amountCents: pack.priceCents,
        creditsGranted: pack.credits,
        status: "PENDING",
        stripeSessionId: session.id,
      },
    });
  }

  return NextResponse.json({ url: session.url });
}
