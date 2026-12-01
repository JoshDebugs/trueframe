import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lightweight state endpoint the dashboard polls for training/generation progress. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const [dbUser, model, jobs, deliveredImages] = await Promise.all([
    prisma.user.findUnique({ where: { id: user.id }, select: { credits: true } }),
    prisma.personModel.findFirst({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.generationJob.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 12,
      select: { id: true, styleKey: true, status: true, deliveredCount: true, requestedCount: true },
    }),
    prisma.image.count({ where: { userId: user.id, delivered: true } }),
  ]);

  return NextResponse.json({
    credits: dbUser?.credits ?? 0,
    model: model ? { id: model.id, status: model.status } : null,
    jobs,
    deliveredImages,
  });
}
