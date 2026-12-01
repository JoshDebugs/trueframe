import { NextRequest, NextResponse } from "next/server";
import { putObject, newKey } from "@/lib/storage";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 10 * 1024 * 1024; // 10MB/photo

/**
 * Accepts multipart form-data with one or more `files`. Stores them and returns
 * their keys + public URLs. Used for both training selfies and preview uploads.
 * Works in demo (local disk) and live (S3) modes.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  const form = await req.formData();
  const purpose = (form.get("purpose") as string) || "uploads";
  const files = form.getAll("files").filter((f): f is File => f instanceof File);

  if (files.length === 0) {
    return NextResponse.json({ error: "No files provided" }, { status: 400 });
  }
  if (files.length > 20) {
    return NextResponse.json({ error: "Too many files (max 20)" }, { status: 400 });
  }

  const ns = user?.id ? `${purpose}/${user.id}` : `${purpose}/anon`;
  const keys: string[] = [];
  const urls: string[] = [];

  for (const file of files) {
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json({ error: `Unsupported type: ${file.type}` }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File too large (max 10MB)" }, { status: 400 });
    }
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const key = newKey(ns, ext);
    const bytes = Buffer.from(await file.arrayBuffer());
    const { url } = await putObject(key, bytes, file.type);
    keys.push(key);
    urls.push(url);
  }

  return NextResponse.json({ keys, urls });
}
