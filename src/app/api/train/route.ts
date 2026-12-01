import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { startTraining } from "@/lib/jobs";

export const runtime = "nodejs";
export const maxDuration = 120;

const schema = z.object({
  keys: z.array(z.string()).min(4, "Upload at least 4 selfies").max(20),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }

  const model = await startTraining(user.id, parsed.data.keys);
  return NextResponse.json({ model });
}
