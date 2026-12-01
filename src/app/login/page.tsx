"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Wordmark } from "@/components/Logo";
import { Loader2, Mail } from "lucide-react";

function LoginInner() {
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";
  const checkEmail = params.get("check") === "1";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function emailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await signIn("email", { email, callbackUrl: next });
    setLoading(false);
  }

  return (
    <div className="container-tf flex min-h-[70vh] items-center justify-center py-16">
      <div className="card w-full max-w-md p-8">
        <div className="flex justify-center"><Wordmark /></div>
        <h1 className="mt-6 text-center text-2xl font-bold text-ink">Sign in</h1>
        <p className="mt-1 text-center text-sm text-ink-muted">
          Access your headshots, orders, and refunds.
        </p>

        {checkEmail ? (
          <div className="mt-6 rounded-xl bg-true-50 p-4 text-center text-sm text-true-800 ring-1 ring-true-200">
            Check your email for a sign-in link. (In demo mode, the link is printed to the server console.)
          </div>
        ) : (
          <>
            <button
              onClick={() => signIn("google", { callbackUrl: next })}
              className="btn-ghost mt-6 w-full"
            >
              Continue with Google
            </button>
            <div className="my-5 flex items-center gap-3 text-xs text-ink-muted">
              <div className="h-px flex-1 bg-black/10" /> or <div className="h-px flex-1 bg-black/10" />
            </div>
            <form onSubmit={emailSignIn}>
              <label className="label">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="input mt-1"
              />
              <button type="submit" disabled={loading} className="btn-primary mt-3 w-full">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                Email me a sign-in link
              </button>
            </form>
          </>
        )}
        <p className="mt-6 text-center text-xs text-ink-muted">
          By continuing you agree to our Terms and Privacy.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-tf py-24 text-center text-ink-muted">Loading…</div>}>
      <LoginInner />
    </Suspense>
  );
}
