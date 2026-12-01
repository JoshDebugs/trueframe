import { NextRequest, NextResponse } from "next/server";
import { getObject, putObject, guessContentType } from "@/lib/storage";

export const runtime = "nodejs";

// Serve a stored object (local-disk storage in demo mode).
export async function GET(_req: NextRequest, { params }: { params: { key: string[] } }) {
  const key = params.key.join("/");
  const obj = await getObject(key);
  if (!obj) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(obj.bytes as any, {
    headers: {
      "Content-Type": obj.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

// Local-mode ingest target for presigned-style uploads (raw body).
export async function POST(req: NextRequest, { params }: { params: { key: string[] } }) {
  const key = params.key.join("/");
  const buf = Buffer.from(await req.arrayBuffer());
  const contentType = req.headers.get("content-type") || guessContentType(key);
  await putObject(key, buf, contentType);
  return NextResponse.json({ ok: true, key });
}
