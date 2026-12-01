import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { features } from "@/lib/env";
import { getBalance } from "@/lib/credits";
import { createShoot, processQueued } from "@/lib/jobs";
import { STYLES } from "@/lib/ai/styles";

export const runtime = "nodejs";
export const maxDuration = 300;

const schema = z.object({
  styleKeys: z.array(z.string()).min(1).max(8),
  perStyle: z.number().int().min(1).max(60),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const styleKeys = parsed.data.styleKeys.filter((k) => k in STYLES);
  if (styleKeys.length === 0) return NextResponse.json({ error: "No valid styles" }, { status: 400 });

  // Must have a trained model.
  const model = await prisma.personModel.findFirst({
    where: { userId: user.id, status: { in: ["READY", "TRAINING", "PENDING"] } },
    orderBy: { createdAt: "desc" },
  });
  if (!model) {
    return NextResponse.json({ error: "Upload your selfies first to train your model." }, { status: 400 });
  }

  const total = styleKeys.length * parsed.data.perStyle;
  const balance = await getBalance(user.id);
  if (balance < total) {
    return NextResponse.json(
      { error: `Not enough credits (${balance}) for ${total} headshots.`, balance, needed: total },
      { status: 402 }
    );
  }

  const jobs = await createShoot({
    userId: user.id,
    modelId: model.id,
    styleKeys,
    perStyle: parsed.data.perStyle,
  });

  // Demo: run inline so results appear immediately. Live: the cron worker drains the queue.
  let processedInline = false;
  if (!features.ai) {
    await processQueued(jobs.length + 2);
    processedInline = true;
  }

  return NextResponse.json({ jobs: jobs.map((j) => j.id), processedInline });
}
