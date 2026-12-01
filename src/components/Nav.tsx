import Link from "next/link";
import type { SessionUser } from "@/lib/auth";
import { Wordmark } from "./Logo";
import { SignInButton, SignOutButton } from "./AuthButtons";

export function Nav({ user }: { user: SessionUser | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-sand-50/80 backdrop-blur">
      <div className="container-tf flex h-16 items-center justify-between">
        <Link href="/" aria-label="Trueframe home">
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          <Link href="/#how" className="hover:text-ink">How it works</Link>
          <Link href="/#representation" className="hover:text-ink">Built for every face</Link>
          <Link href="/pricing" className="hover:text-ink">Pricing</Link>
          <Link href="/refund-policy" className="hover:text-ink">Our promise</Link>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link href="/dashboard" className="btn-ghost hidden sm:inline-flex">Dashboard</Link>
              <SignOutButton className="btn-ghost" />
            </>
          ) : (
            <>
              <SignInButton className="btn-ghost hidden sm:inline-flex" />
              <Link href="/#preview" className="btn-primary">Try free</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
