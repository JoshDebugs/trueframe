import Link from "next/link";
import { PreviewWidget } from "@/components/PreviewWidget";
import { PACK_LIST, formatUsd } from "@/lib/pricing";
import { STYLE_LIST } from "@/lib/ai/styles";
import { env } from "@/lib/env";
import {
  ShieldCheck,
  Sparkles,
  Users,
  Camera,
  Check,
  Star,
  Wand2,
  RefreshCw,
} from "lucide-react";

export default function Home() {
  return (
    <div>
      {env.mode === "demo" && (
        <div className="bg-ink px-4 py-2 text-center text-xs text-white/90">
          Demo mode — generation & checkout are simulated. Add your API keys (see README) to go live.
        </div>
      )}

      {/* HERO */}
      <section className="container-tf grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
        <div>
          <span className="chip"><Sparkles className="h-3.5 w-3.5" /> Built for every face</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.07] tracking-tight text-ink sm:text-5xl">
            AI headshots that <span className="text-true-600">actually look like you</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Studio-quality headshots from your selfies — tuned for every skin tone, hair texture, and
            face. Every photo passes our likeness check before you see it. And if it&apos;s not you, you get
            a full refund — even after you download.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="#preview" className="btn-primary">Try free — no card</Link>
            <Link href="/pricing" className="btn-ghost">See pricing</Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-true-600" /> Honest refund</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-true-600" /> Likeness-checked</span>
            <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-true-600" /> Every skin tone & hair type</span>
          </div>
        </div>
        <div id="preview" className="scroll-mt-24">
          <PreviewWidget />
        </div>
      </section>

      {/* REPRESENTATION — the wedge */}
      <section id="representation" className="scroll-mt-24 bg-white py-16">
        <div className="container-tf grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="chip">The problem nobody fixes</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink">
              Most AI headshots don&apos;t look like you. Especially if you&apos;re not a white man.
            </h2>
            <p className="mt-4 text-ink-soft">
              A 2024 study of leading AI headshot tools found their outputs were <b>82% white</b> and
              <b> 93% male</b>. Women with long or textured hair, and people with darker skin, get the
              worst likeness — lightened skin, altered features, a stranger&apos;s face.
            </p>
            <p className="mt-4 text-ink-soft">
              Trueframe is built differently. We tune for accurate skin tone, undertone, and hair
              texture, and an automatic <b>likeness gate</b> quietly rejects and regenerates any photo
              that doesn&apos;t look enough like you — so you only ever see the real ones.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              "Accurate skin tone & undertone",
              "Coily, curly, straight — all hair",
              "No skin lightening, ever",
              "Likeness score on every photo",
            ].map((t) => (
              <div key={t} className="card flex items-start gap-3 p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-true-600" />
                <span className="text-sm font-medium text-ink">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="container-tf scroll-mt-24 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { icon: Camera, title: "Upload your selfies", body: "8–15 casual photos. We train a private model of just you — different angles, lighting, expressions." },
            { icon: Wand2, title: "We generate & check", body: "Hundreds of options across professional styles. Each one is scored against you; off-likeness shots are regenerated automatically." },
            { icon: RefreshCw, title: "Download what you love", body: "Pick your favorites in high resolution. Not you? Full refund, even after you download. No hoops." },
          ].map((s, i) => (
            <div key={s.title} className="card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-true-50 text-true-600">
                <s.icon className="h-6 w-6" />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-wide text-true-600">Step {i + 1}</div>
              <h3 className="mt-1 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STYLES */}
      <section className="bg-white py-16">
        <div className="container-tf">
          <h2 className="text-center text-3xl font-bold tracking-tight text-ink">Every style you need for work</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
            Corporate, creative, healthcare, real estate and more — the same you, consistent across the whole set.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STYLE_LIST.map((s) => (
              <div key={s.key} className="card p-4">
                <div className="text-sm font-semibold text-ink">{s.name}</div>
                <div className="mt-1 text-xs text-ink-muted">{s.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFUND */}
      <section className="container-tf py-16">
        <div className="card flex flex-col items-center gap-4 bg-true-500 p-10 text-center text-white">
          <ShieldCheck className="h-10 w-10" />
          <h2 className="text-2xl font-bold">See every photo. Full refund if it&apos;s not you.</h2>
          <p className="max-w-2xl text-white/90">
            Other tools void your refund the second you download a single image. We don&apos;t. View
            everything, download everything, and if these headshots aren&apos;t you, get every cent back
            within 14 days. That&apos;s the whole promise.
          </p>
          <Link href="/refund-policy" className="btn bg-white text-true-700 hover:bg-sand-50">Read the promise</Link>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="container-tf py-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink">Simple, honest pricing</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PACK_LIST.map((p) => (
            <div key={p.key} className={`card p-6 ${p.highlight ? "ring-2 ring-true-500" : ""}`}>
              {p.badge && <span className="chip mb-3">{p.badge}</span>}
              <div className="text-lg font-bold text-ink">{p.name}</div>
              <div className="mt-1 text-3xl font-extrabold text-ink">{formatUsd(p.priceCents)}</div>
              <div className="text-sm text-ink-muted">{p.credits} headshots</div>
              <p className="mt-2 text-sm text-ink-soft">{p.tagline}</p>
              <Link href="/pricing" className={`${p.highlight ? "btn-primary" : "btn-ghost"} mt-5 w-full`}>
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-ink-muted">
          Want fresh looks every month? Add <b>Refresh</b> for {formatUsd(900)}/mo. <Link href="/pricing" className="text-true-700 underline">See all plans →</Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="container-tf py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink">Questions</h2>
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-black/5">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none font-semibold text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="#preview" className="btn-primary">Try your free preview</Link>
        </div>
      </section>
    </div>
  );
}

const FAQ = [
  { q: "Will they actually look like me?", a: "That's the whole point. We train a model on your selfies and run every output through a likeness check — anything that doesn't look enough like you is regenerated before you ever see it. And if you're still not happy, you get a full refund." },
  { q: "Do you work for darker skin tones and textured hair?", a: "Yes — this is exactly why we built Trueframe. We tune for accurate skin tone, undertone, and all hair textures, and we never lighten skin or alter features." },
  { q: "How many photos should I upload?", a: "Between 8 and 15 clear, front-facing selfies with varied angles, lighting, and expressions give the best results. For the free preview, even one works." },
  { q: "What's the refund policy, really?", a: "View every photo, download every photo, and if it's not you, request a full refund within 14 days — no questions, no voided-on-download tricks." },
  { q: "What happens to my photos?", a: "They're used only to create your headshots and are yours to delete anytime. We don't sell or train public models on your images." },
];
