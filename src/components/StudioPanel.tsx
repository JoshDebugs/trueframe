"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Uploader, type UploadedFile } from "./Uploader";
import { Loader2, Sparkles, Wand2, CheckCircle2 } from "lucide-react";

interface Style {
  key: string;
  name: string;
  description: string;
}
interface MeState {
  credits: number;
  model: { id: string; status: string } | null;
  jobs: { id: string; styleKey: string; status: string; deliveredCount: number; requestedCount: number }[];
  deliveredImages: number;
}

export function StudioPanel({ styles, perStyleDefault = 20 }: { styles: Style[]; perStyleDefault?: number }) {
  const router = useRouter();
  const [me, setMe] = useState<MeState | null>(null);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [selected, setSelected] = useState<string[]>([styles[0]?.key].filter(Boolean) as string[]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const res = await fetch("/api/me", { cache: "no-store" });
    if (res.ok) setMe(await res.json());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Poll while anything is in progress.
  useEffect(() => {
    const active =
      me?.model?.status === "TRAINING" ||
      me?.model?.status === "PENDING" ||
      me?.jobs?.some((j) => j.status === "QUEUED" || j.status === "RUNNING" || j.status === "GATING");
    if (!active) return;
    const t = setInterval(refresh, 4000);
    return () => clearInterval(t);
  }, [me, refresh]);

  async function train() {
    setError(null);
    if (files.length < 4) return setError("Upload at least 4 selfies (8–15 is best).");
    setBusy(true);
    setMsg("Training your private model…");
    try {
      const res = await fetch("/api/train", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keys: files.map((f) => f.key) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Training failed");
      await refresh();
      setMsg(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function generate() {
    setError(null);
    if (selected.length === 0) return setError("Pick at least one style.");
    setBusy(true);
    setMsg("Generating and likeness-checking your headshots…");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ styleKeys: selected, perStyle: perStyleDefault }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      await refresh();
      if (data.processedInline) {
        router.push("/dashboard/gallery");
      }
      setMsg(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const modelReady = me?.model?.status === "READY";
  const training = me?.model?.status === "TRAINING" || me?.model?.status === "PENDING";
  const credits = me?.credits ?? 0;
  const totalRequested = selected.length * perStyleDefault;

  return (
    <div className="card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">Your studio</h2>
        <span className="chip">{credits} credits</span>
      </div>

      {/* Step 1: train */}
      {!me ? (
        <div className="flex items-center gap-2 text-ink-muted"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : !me.model ? (
        <div>
          <div className="mb-2 text-sm font-semibold text-ink">Step 1 — Upload your selfies</div>
          <p className="mb-3 text-sm text-ink-muted">8–15 clear, front-facing photos with varied lighting & expressions.</p>
          <Uploader purpose="training" min={4} max={15} onChange={setFiles} />
          <button onClick={train} disabled={busy} className="btn-primary mt-4 w-full">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            Train my model
          </button>
        </div>
      ) : training ? (
        <div className="rounded-xl bg-true-50 p-5 text-center ring-1 ring-true-200">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-true-600" />
          <div className="mt-2 font-semibold text-true-800">Training your model…</div>
          <p className="mt-1 text-sm text-true-700">
            This can take a few minutes. You can leave — we&apos;ll email you when it&apos;s ready.
          </p>
        </div>
      ) : (
        <div>
          {/* Step 2: generate */}
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
            {modelReady && <CheckCircle2 className="h-4 w-4 text-true-600" />} Step 2 — Choose your styles
          </div>
          <div className="grid grid-cols-2 gap-2">
            {styles.map((s) => {
              const on = selected.includes(s.key);
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() =>
                    setSelected((cur) => (on ? cur.filter((k) => k !== s.key) : [...cur, s.key]))
                  }
                  className={`rounded-xl p-3 text-left text-sm ring-1 transition ${
                    on ? "bg-true-50 ring-true-400" : "bg-white ring-black/10 hover:ring-true-300"
                  }`}
                >
                  <div className="font-semibold text-ink">{s.name}</div>
                  <div className="text-xs text-ink-muted">{s.description}</div>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-ink-soft">
            <span>{perStyleDefault} per style · {totalRequested} headshots</span>
            <span className={credits < totalRequested ? "text-red-600" : "text-true-700"}>
              uses {totalRequested} / {credits} credits
            </span>
          </div>
          {credits < totalRequested ? (
            <a href="/pricing" className="btn-dark mt-3 w-full">Get more credits</a>
          ) : (
            <button onClick={generate} disabled={busy} className="btn-primary mt-3 w-full">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Generate {totalRequested} headshots
            </button>
          )}
        </div>
      )}

      {/* progress / jobs */}
      {me && me.jobs.length > 0 && (
        <div className="mt-5 border-t border-black/5 pt-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">Recent jobs</div>
          <ul className="space-y-1.5 text-sm">
            {me.jobs.slice(0, 5).map((j) => (
              <li key={j.id} className="flex items-center justify-between">
                <span className="text-ink-soft">{j.styleKey}</span>
                <span className="text-xs text-ink-muted">
                  {j.status === "DONE" ? `✓ ${j.deliveredCount} ready` : j.status.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
          {me.deliveredImages > 0 && (
            <a href="/dashboard/gallery" className="btn-ghost mt-3 w-full">View gallery ({me.deliveredImages})</a>
          )}
        </div>
      )}

      {msg && <p className="mt-3 text-sm text-true-700">{msg}</p>}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
