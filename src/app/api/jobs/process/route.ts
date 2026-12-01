import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { processQueued } from "@/lib/jobs";

export const runtime = "nodejs";
export const maxDuration = 300;

/**
 * Cron worker. Drains queued generation jobs. Protected by CRON_SECRET (passed
 * as ?secret= or Authorization: Bearer). Wire to Vercel Cron / external cron.
 */
async function handle(req: NextRequest) {
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret") || req.headers.get("authorization")?.replace("Bearer ", "");
  if (secret !== env.cronSecret) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const limit = Number(url.searchParams.get("limit") || "5");
  const result = await processQueued(Number.isFinite(limit) ? limit : 5);
  return NextResponse.json(result);
}

export async function GET(req: NextRequest) {
  return handle(req);
}
export async function POST(req: NextRequest) {
  return handle(req);
}
