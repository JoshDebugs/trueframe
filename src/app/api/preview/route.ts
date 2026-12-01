import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generatePreview } from "@/lib/preview";

export const runtime = "nodejs";
export const maxDuration = 120;

const schema = z.object({
  email: z.string().email(),
  keys: z.array(z.string()).min(1).max(6),
  styleKey: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }
  try {
    const result = await generatePreview({
      email: parsed.data.email,
      uploadKeys: parsed.data.keys,
      styleKey: parsed.data.styleKey,
    });
    return NextResponse.json(result);
  } catch (e) {
    console.error("preview error", e);
    return NextResponse.json({ error: "Could not generate preview" }, { status: 500 });
  }
}
