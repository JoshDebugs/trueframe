import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { publicUrl } from "@/lib/storage";
import { ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PreviewPage({ params }: { params: { id: string } }) {
  const lead = await prisma.previewLead.findUnique({ where: { id: params.id } });
  if (!lead) return notFound();

  const keys = (lead.resultKeys as unknown as string[]) || [];
  const urls = keys.map(publicUrl);

  return (
    <div className="container-tf py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Your free preview</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">Here&apos;s a taste of your headshots</h1>
        <p className="mt-2 text-ink-soft">
          These are watermarked previews. Your full set is high-resolution, across every style — and
          fully refundable if it&apos;s not you.
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-4">
        {urls.length === 0 ? (
          <div className="col-span-2 card p-10 text-center text-ink-muted">
            Your preview is still being generated. Refresh in a moment.
          </div>
        ) : (
          urls.map((url, i) => (
            <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`preview ${i + 1}`} className="h-full w-full object-cover" />
              <span className="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white">
                preview · watermarked
              </span>
            </div>
          ))
        )}
      </div>

      <div className="mx-auto mt-8 max-w-2xl text-center">
        <Link href="/pricing" className="btn-primary">Get my full set →</Link>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 text-true-600" /> Full refund if it&apos;s not you — even after download.
        </p>
      </div>
    </div>
  );
}
