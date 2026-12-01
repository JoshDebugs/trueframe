import Link from "next/link";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-white">
      <div className="container-tf grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Wordmark />
          <p className="mt-3 max-w-sm text-sm text-ink-muted">
            AI headshots that actually look like you — built for every skin tone, hair texture, and
            face. See every photo. Full refund if it&apos;s not you, even after you download.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">Product</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li><Link href="/pricing" className="hover:text-ink">Pricing</Link></li>
            <li><Link href="/#how" className="hover:text-ink">How it works</Link></li>
            <li><Link href="/#preview" className="hover:text-ink">Free preview</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">Trust</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li><Link href="/refund-policy" className="hover:text-ink">Refund promise</Link></li>
            <li><Link href="/terms" className="hover:text-ink">Terms</Link></li>
            <li><Link href="/privacy" className="hover:text-ink">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-tf border-t border-black/5 py-6 text-xs text-ink-muted">
        © {new Date().getFullYear()} Trueframe. Your photos are yours — delete anytime.
      </div>
    </footer>
  );
}
