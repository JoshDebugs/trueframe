import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our refund promise — full refund if it's not you",
  description:
    "Trueframe's honest refund: view and download every photo, and if your AI headshots don't look like you, get a full refund within 14 days. No voided-on-download tricks.",
};

export default function RefundPolicy() {
  return (
    <div className="container-tf max-w-3xl py-16">
      <span className="chip"><ShieldCheck className="h-3.5 w-3.5" /> The honest refund</span>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Our promise</h1>
      <p className="mt-4 text-lg text-ink-soft">
        Most AI headshot tools void your refund the moment you download a single image — so you can&apos;t
        even check the quality without losing your money back. We think that&apos;s backwards.
      </p>

      <div className="mt-8 space-y-6 text-ink-soft">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">See everything. Decide freely.</h2>
          <p className="mt-2">
            You can view <b>every</b> headshot we make for you, in full resolution, and download them all.
            Looking at and downloading your photos does <b>not</b> void your refund.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">If it&apos;s not you, you get every cent back.</h2>
          <p className="mt-2">
            If your headshots don&apos;t genuinely look like you, request a full refund within <b>14 days</b>
            {" "}of your order, right from your dashboard. We&apos;ll refund 100% — no support runaround, no
            "store credit," no questions designed to wear you down.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">Why we can afford to be this generous.</h2>
          <p className="mt-2">
            Our likeness gate rejects and regenerates any photo that doesn&apos;t look enough like you before
            you ever see it. We&apos;re confident in the result — so the refund is easy to offer. The only
            limit: to keep things fair for everyone, we may decline repeat refunds from the same person
            used as a way to get free work.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link href="/pricing" className="btn-primary">See pricing</Link>
      </div>
    </div>
  );
}
