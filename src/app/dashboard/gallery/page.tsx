import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { publicUrl } from "@/lib/storage";
import { getStyle } from "@/lib/ai/styles";
import { CheckCircle2, Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard/gallery");

  const images = await prisma.image.findMany({
    where: { userId: user.id, delivered: true },
    orderBy: { createdAt: "desc" },
  });

  // group by style
  const byStyle = new Map<string, typeof images>();
  for (const img of images) {
    const arr = byStyle.get(img.styleKey) ?? [];
    arr.push(img);
    byStyle.set(img.styleKey, arr);
  }

  return (
    <div className="container-tf py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Your headshots</h1>
          <p className="mt-1 text-ink-soft">{images.length} photos · all likeness-checked.</p>
        </div>
        <Link href="/dashboard" className="btn-ghost">← Studio</Link>
      </div>

      {images.length === 0 ? (
        <div className="mt-10 card p-12 text-center text-ink-muted">
          No headshots yet. Head to your <Link href="/dashboard" className="text-true-700 underline">studio</Link> to generate some.
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {Array.from(byStyle.entries()).map(([styleKey, imgs]) => (
            <section key={styleKey}>
              <h2 className="mb-3 text-lg font-semibold text-ink">{getStyle(styleKey).name}</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {imgs.map((img) => {
                  const url = publicUrl(img.storageKey);
                  return (
                    <div key={img.id} className="group card overflow-hidden">
                      <div className="relative aspect-[4/5]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt="headshot" className="h-full w-full object-cover" />
                        {img.passedGate && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-true-700">
                            <CheckCircle2 className="h-3 w-3" /> {(img.likenessScore * 100).toFixed(0)}% match
                          </span>
                        )}
                      </div>
                      <a
                        href={url}
                        download
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-ink-soft hover:text-true-700"
                      >
                        <Download className="h-4 w-4" /> Download
                      </a>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
