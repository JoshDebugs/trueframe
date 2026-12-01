"use client";

import { signIn, signOut } from "next-auth/react";

export function SignInButton({ className, label = "Sign in" }: { className?: string; label?: string }) {
  return (
    <button className={className ?? "btn-ghost"} onClick={() => signIn(undefined, { callbackUrl: "/dashboard" })}>
      {label}
    </button>
  );
}

export function SignOutButton({ className }: { className?: string }) {
  return (
    <button className={className ?? "btn-ghost"} onClick={() => signOut({ callbackUrl: "/" })}>
      Sign out
    </button>
  );
}
