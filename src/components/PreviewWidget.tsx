"use client";

import { useState } from "react";
import { Uploader, type UploadedFile } from "./Uploader";
import { Sparkles, Loader2, ShieldCheck } from "lucide-react";

export function PreviewWidget() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ urls: string[] } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (files.length < 1) return setError("Add at least one selfie.");
    if (!/.+@.+\..+/.test(email)) return setError("Enter a valid email.");
    setLoading(true);
    try {
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, keys: files.map((f) => f.key) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult({ urls: data.urls });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div className="card p-6">
        <div className="mb-4 flex items-center gap-2 text-true-700">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">Your free preview</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {result.urls.map((url, i) => (
            <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`preview ${i + 1}`} className="h-full w-full object-cover" />
              <span className="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white">
                preview · watermarked
              </span>
            </div>
          ))}
        </div>
        <a href="/pricing" className="btn-primary mt-5 w-full">Get my full set →</a>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 text-true-600" /> Full refund if it&apos;s not you — even after download.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6">
      <div className="mb-1 text-lg font-bold text-ink">Try it free</div>
      <p className="mb-4 text-sm text-ink-muted">
        Upload a selfie or two. We&apos;ll make 2 sample headshots — no card needed.
      </p>
      <Uploader purpose="preview" min={1} max={4} onChange={setFiles} />
      <div className="mt-4">
        <label className="label">Where should we send your preview?</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="input mt-1"
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary mt-4 w-full">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
        {loading ? "Making your preview…" : "Generate free preview"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-muted">
        We use your photos only to make your headshots. Delete anytime.
      </p>
    </form>
  );
}
