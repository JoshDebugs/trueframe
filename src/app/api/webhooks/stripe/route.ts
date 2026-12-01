import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { env, features } from "@/lib/env";
import { stripe } from "@/lib/stripe";
import { grantCredits } from "@/lib/credits";
import { getPack, REFRESH_PLAN, formatUsd } from "@/lib/pricing";
import { track, EVENTS } from "@/lib/analytics";
import { sendEmail, receiptEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!features.stripe) return NextResponse.json({ ok: true, skipped: "demo" });

  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();
  let event: any;
  try {
    const client = await stripe();
    event = client.webhooks.constructEvent(raw, sig!, env.stripe.webhookSecret);
  } catch (e) {
    console.error("stripe signature failed", e);
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.userId as string | undefined;
        const item = session.metadata?.item as string | undefined;
        if (!userId || !item) break;

        if (item === "refresh") {
          await prisma.subscription.create({
            data: {
              userId,
              plan: "refresh",
              status: "ACTIVE",
              stripeSubscriptionId: session.subscription as string,
              stripeCustomerId: session.customer as string,
            },
          });
          await grantCredits(userId, REFRESH_PLAN.credits, "purchase:refresh", {
            type: "subscription",
            id: session.subscription as string,
          });
          await track(EVENTS.SUBSCRIPTION_STARTED, { userId });
        } else {
          const pack = getPack(item);
          const order = await prisma.order.findUnique({ where: { stripeSessionId: session.id } });
          if (order && order.status !== "PAID" && pack) {
            await prisma.order.update({
              where: { id: order.id },
              data: { status: "PAID", paidAt: new Date(), stripePaymentId: session.payment_intent as string },
            });
            await grantCredits(userId, pack.credits, `purchase:${pack.key}`, { type: "order", id: order.id });
            await track(EVENTS.PURCHASE_COMPLETED, { userId, props: { pack: pack.key } });
            const user = await prisma.user.findUnique({ where: { id: userId } });
            if (user?.email) {
              const tmpl = receiptEmail(pack.name, formatUsd(pack.priceCents), pack.credits);
              await sendEmail({ to: user.email, subject: tmpl.subject, html: tmpl.html, text: tmpl.text });
            }
          }
        }
        break;
      }

      case "invoice.paid": {
        // Recurring Refresh renewal — grant the monthly credits.
        const invoice = event.data.object;
        if (invoice.billing_reason === "subscription_cycle") {
          const sub = await prisma.subscription.findFirst({
            where: { stripeSubscriptionId: invoice.subscription as string },
          });
          if (sub) {
            await grantCredits(sub.userId, REFRESH_PLAN.credits, "renewal:refresh", {
              type: "subscription",
              id: sub.id,
            });
          }
        }
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object;
        await prisma.subscription.updateMany({
          where: { stripeSubscriptionId: sub.id },
          data: { status: "CANCELED" },
        });
        break;
      }
    }
  } catch (e) {
    console.error("webhook handler error", e);
    return NextResponse.json({ error: "handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
