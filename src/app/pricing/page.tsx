import type { Metadata } from "next";
import Link from "next/link";
import { PACK_LIST, REFRESH_PLAN, formatUsd } from "@/lib/pricing";
import { BuyButton } from "@/components/BuyButton";
import { Check, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — honest, one-time, no auto-renew traps",
  description:
    "Trueframe pricing: $19 Starter, $39 Studio, $59 Series — one-time, plus an optional $9/mo Refresh. Full refund if it's not you, even after download.",
};

export default function PricingPage() {
  return (
    <div className="container-tf py-16">
      <div className="text-center">
        <span className="chip">No subscriptions you can&apos;t cancel. No refund traps.</span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Simple, honest pricing</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Pay once for your headshots. Costs cents to make, so we keep it fair — and back every order
          with a full refund if it&apos;s not you.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PACK_LIST.map((p) => (
          <div key={p.key} className={`card flex flex-col p-7 ${p.highlight ? "ring-2 ring-true-500" : ""}`}>
            {p.badge && <span className="chip mb-3 self-start">{p.badge}</span>}
            <h2 className="text-xl font-bold text-ink">{p.name}</h2>
            <p className="text-sm text-ink-muted">{p.tagline}</p>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-ink">{formatUsd(p.priceCents)}</span>
              <span className="mb-1 text-sm text-ink-muted">one-time</span>
            </div>
            <ul className="mt-5 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-true-600" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <BuyButton item={p.key} className={`${p.highlight ? "btn-primary" : "btn-dark"} w-full`}>
                Get {p.name} — {formatUsd(p.priceCents)}
              </BuyButton>
            </div>
          </div>
        ))}
      </div>

      {/* Refresh subscription */}
      <div className="mt-8 card flex flex-col items-start gap-5 p-7 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-ink">{REFRESH_PLAN.name}</h3>
            <span className="chip">Keep your profile current</span>
          </div>
          <p className="mt-1 max-w-xl text-sm text-ink-soft">
            {REFRESH_PLAN.credits} fresh headshots every month in new seasonal and trending styles —
            perfect for creators and anyone who keeps their LinkedIn current. Cancel in one click.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-3xl font-extrabold text-ink">{formatUsd(REFRESH_PLAN.priceCents)}</div>
            <div className="text-xs text-ink-muted">/month</div>
          </div>
          <BuyButton item="refresh" className="btn-primary">Start Refresh</BuyButton>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-sm text-ink-muted">
        <ShieldCheck className="h-4 w-4 text-true-600" />
        Every purchase is covered by our promise.{" "}
        <Link href="/refund-policy" className="text-true-700 underline">Read it →</Link>
      </div>
    </div>
  );
}
