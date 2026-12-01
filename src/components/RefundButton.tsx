"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function RefundButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function refund() {
    if (!confirm("Request a full refund for this order? You'll keep nothing charged — that's our promise.")) return;
    const reason = window.prompt("Anything we could've done better? (optional)") || undefined;
    setLoading(true);
    try {
      const res = await fetch("/api/refund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, reason }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Refund failed");
      router.refresh();
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={refund} disabled={loading} className="text-sm font-medium text-ink-muted underline hover:text-ink">
      {loading ? <Loader2 className="inline h-3.5 w-3.5 animate-spin" /> : "Request refund"}
    </button>
  );
}
