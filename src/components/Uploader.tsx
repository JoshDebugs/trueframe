"use client";

import { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";

export interface UploadedFile {
  key: string;
  url: string;
}

export function Uploader({
  purpose,
  min = 1,
  max = 15,
  onChange,
}: {
  purpose: string;
  min?: number;
  max?: number;
  onChange?: (files: UploadedFile[]) => void;
}) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setError(null);
    setUploading(true);
    try {
      const form = new FormData();
      form.append("purpose", purpose);
      Array.from(list)
        .slice(0, max - files.length)
        .forEach((f) => form.append("files", f));
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      const next = [...files, ...data.keys.map((key: string, i: number) => ({ key, url: data.urls[i] }))];
      setFiles(next);
      onChange?.(next);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function remove(key: string) {
    const next = files.filter((f) => f.key !== key);
    setFiles(next);
    onChange?.(next);
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {files.map((f) => (
          <div key={f.key} className="group relative aspect-square overflow-hidden rounded-lg ring-1 ring-black/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt="upload" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => remove(f.key)}
              className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white opacity-0 transition group-hover:opacity-100"
              aria-label="Remove"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        {files.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-black/15 text-ink-muted hover:border-true-400 hover:text-true-600"
          >
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
            <span className="text-[11px]">Add</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <p className="mt-2 text-xs text-ink-muted">
        {files.length}/{max} photos · need at least {min}. Clear, front-facing selfies work best.
      </p>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
