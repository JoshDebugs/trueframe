import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { STYLE_LIST } from "@/lib/ai/styles";
import { formatUsd } from "@/lib/pricing";
import { env } from "@/lib/env";
import { StudioPanel } from "@/components/StudioPanel";
import { RefundButton } from "@/components/RefundButton";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const styles = STYLE_LIST.map((s) => ({ key: s.key, name: s.name, description: s.description }));

  return (
    <div className="container-tf py-12">
      {env.mode === "demo" && (
        <div className="mb-6 rounded-xl bg-ink px-4 py-2 text-center text-xs text-white/90">
          Demo mode — training is instant, generation produces sample images, and purchases are simulated.
        </div>
      )}

      <h1 className="text-2xl font-bold text-ink">Welcome{user.name ? `, ${user.name.split(" ")[0]}` : ""} 👋</h1>
      <p className="mt-1 text-ink-soft">Train your model, generate your headshots, and manage your orders.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <StudioPanel styles={styles} perStyleDefault={20} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Orders */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">Your orders</h2>
            {orders.length === 0 ? (
              <div className="mt-3 text-sm text-ink-muted">
                No orders yet. <Link href="/pricing" className="text-true-700 underline">See pricing →</Link>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-black/5">
                {orders.map((o) => (
                  <li key={o.id} className="flex items-center justify-between py-3">
                    <div>
                      <div className="text-sm font-semibold capitalize text-ink">{o.packKey}</div>
                      <div className="text-xs text-ink-muted">
                        {formatUsd(o.amountCents)} · {o.creditsGranted} credits ·{" "}
                        <span className={o.status === "REFUNDED" ? "text-red-600" : "text-true-700"}>
                          {o.status.toLowerCase()}
                        </span>
                      </div>
                    </div>
                    {o.status === "PAID" && <RefundButton orderId={o.id} />}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Promise reminder */}
          <div className="card bg-true-500 p-6 text-white">
            <h3 className="font-bold">Our promise to you</h3>
            <p className="mt-1 text-sm text-white/90">
              See every photo. If your headshots aren&apos;t you, request a full refund right here —
              even after you&apos;ve downloaded them.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
