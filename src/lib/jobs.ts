import { prisma } from "./db";
import { env, features } from "./env";
import { getProvider } from "./ai";
import { buildPrompt, getStyle } from "./ai/styles";
import { NEGATIVE_PROMPT } from "./ai/styles";
import { cosineSimilarity, evaluateGate } from "./ai/likeness";
import {
  putObject,
  newKey,
  publicUrl,
  fetchBytes,
  getObject,
} from "./storage";
import { buildZip } from "./zip";
import { consumeCredits, getBalance } from "./credits";
import { track, EVENTS } from "./analytics";
import { sendEmail, resultsReadyEmail } from "./email";

/**
 * Create a per-user identity model from uploaded selfies and kick off training
 * (LoRA in live mode; instant-ready in demo). Also computes the reference face
 * embedding the likeness gate compares against.
 */
export async function startTraining(
  userId: string,
  uploadKeys: string[],
  triggerWord = "the subject"
) {
  const provider = getProvider();

  const model = await prisma.personModel.create({
    data: {
      userId,
      provider: provider.name,
      status: "PENDING",
      triggerWord,
      trainingPhotos: {
        create: uploadKeys.map((storageKey) => ({ storageKey })),
      },
    },
  });

  // Reference embedding from the first selfie (used by the gate).
  let refEmbedding: number[] = [];
  try {
    refEmbedding = await provider.embedFace(publicUrl(uploadKeys[0]));
  } catch {
    refEmbedding = [];
  }

  const imageUrls = uploadKeys.map((k) => publicUrl(k));

  // In live mode, bundle selfies into a zip for the LoRA trainer.
  let zipUrl: string | undefined;
  if (features.ai) {
    try {
      const entries = [];
      for (let i = 0; i < uploadKeys.length; i++) {
        const obj = await getObject(uploadKeys[i]);
        if (obj) {
          const ext = obj.contentType.includes("png") ? "png" : "jpg";
          entries.push({ name: `img_${i}.${ext}`, data: obj.bytes });
        }
      }
      if (entries.length) {
        const zipBytes = buildZip(entries);
        const zipKey = newKey(`training/${model.id}`, "zip");
        await putObject(zipKey, zipBytes, "application/zip");
        zipUrl = publicUrl(zipKey);
      }
    } catch (e) {
      console.error("zip build failed, falling back to instant conditioning", e);
    }
  }

  const handle = await provider.trainPersonModel({ userId, triggerWord, imageUrls, zipUrl });

  await prisma.personModel.update({
    where: { id: model.id },
    data: {
      status: handle.status === "ready" ? "READY" : "TRAINING",
      providerTrainId: handle.providerTrainId,
      providerModelRef: handle.modelRef,
      refEmbedding: refEmbedding as any,
      readyAt: handle.status === "ready" ? new Date() : null,
    },
  });

  await track(EVENTS.TRAINING_STARTED, { userId, props: { modelId: model.id } });
  return prisma.personModel.findUnique({ where: { id: model.id } });
}

/** Poll a training run and flip the model to READY when done. */
export async function ensureModelReady(modelId: string): Promise<boolean> {
  const model = await prisma.personModel.findUnique({ where: { id: modelId } });
  if (!model) return false;
  if (model.status === "READY") return true;
  if (model.status === "FAILED") return false;
  if (!model.providerTrainId) return false;

  const provider = getProvider();
  const status = await provider.pollTraining(model.providerTrainId);
  if (status.status === "ready") {
    await prisma.personModel.update({
      where: { id: modelId },
      data: { status: "READY", providerModelRef: status.modelRef ?? model.providerModelRef, readyAt: new Date() },
    });
    return true;
  }
  if (status.status === "failed") {
    await prisma.personModel.update({ where: { id: modelId }, data: { status: "FAILED" } });
    return false;
  }
  return false;
}

/** Create generation jobs for a shoot: one job per style theme. */
export async function createShoot(opts: {
  userId: string;
  modelId: string;
  styleKeys: string[];
  perStyle: number;
}) {
  const jobs = [];
  for (const styleKey of opts.styleKeys) {
    const job = await prisma.generationJob.create({
      data: {
        userId: opts.userId,
        modelId: opts.modelId,
        styleKey,
        requestedCount: opts.perStyle,
        status: "QUEUED",
        provider: getProvider().name,
      },
    });
    jobs.push(job);
  }
  await track(EVENTS.GENERATION_STARTED, {
    userId: opts.userId,
    props: { jobs: jobs.length, perStyle: opts.perStyle },
  });
  return jobs;
}

/**
 * Process a single generation job: generate, run the likeness gate (reject +
 * regenerate below threshold, force-accept best after retries), store, deliver,
 * and consume one credit per delivered headshot. Bounded and idempotent-ish.
 */
export async function processJob(jobId: string): Promise<{ status: string; delivered: number }> {
  const job = await prisma.generationJob.findUnique({
    where: { id: jobId },
    include: { model: { include: { trainingPhotos: true } } },
  });
  if (!job) return { status: "missing", delivered: 0 };
  if (job.status === "DONE" || job.status === "FAILED") {
    return { status: job.status, delivered: job.deliveredCount };
  }
  if (!job.model) {
    await failJob(jobId, "no model attached");
    return { status: "FAILED", delivered: 0 };
  }

  // Model must be trained before we can generate.
  const ready = await ensureModelReady(job.modelId!);
  if (!ready) {
    // leave queued; worker will revisit
    await prisma.generationJob.update({ where: { id: jobId }, data: { status: "QUEUED" } });
    return { status: "waiting_for_model", delivered: job.deliveredCount };
  }

  await prisma.generationJob.update({ where: { id: jobId }, data: { status: "RUNNING" } });

  const provider = getProvider();
  const style = getStyle(job.styleKey);
  const model = job.model;
  const ref = (model.refEmbedding as unknown as number[]) || [];
  const referenceImageUrls = model.trainingPhotos.map((p) => publicUrl(p.storageKey));
  const modelRef = model.providerModelRef || "instant";
  const threshold = env.likeness.threshold;
  const maxRetries = env.likeness.maxRetries;

  let delivered = job.deliveredCount;
  let attempts = job.attempts;

  try {
    for (let slot = delivered; slot < job.requestedCount; slot++) {
      // Reserve one credit before spending generation budget.
      const paid = await consumeCredits(job.userId, 1, "generate", { type: "job", id: job.id });
      if (!paid) {
        // out of credits — deliver what we have
        break;
      }

      let best: { key: string; url: string; score: number; passed: boolean } | null = null;

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        attempts++;
        const prompt = buildPrompt(job.styleKey, model.triggerWord, slot * 7 + attempt);
        const results = await provider.generate({
          modelRef,
          prompt,
          negativePrompt: NEGATIVE_PROMPT,
          count: 1,
          seed: slot * 131 + attempt,
          referenceImageUrls,
        });
        const g = results[0];
        if (!g) continue;

        const ext = g.contentType.includes("svg") ? "svg" : g.contentType.includes("jpeg") ? "jpg" : "png";
        const key = newKey(`results/${job.id}`, ext);
        const bytes = g.bytes ?? (await fetchBytes(g.url!)).bytes;
        await putObject(key, bytes, g.contentType);
        const url = publicUrl(key);

        let score = 1;
        if (ref.length) {
          const emb = await provider.embedFace(url);
          score = cosineSimilarity(ref, emb);
        }

        const decision = evaluateGate({ similarity: score, threshold, attempt, maxRetries });
        if (!best || score > best.score) best = { key, url, score, passed: decision.passed };
        if (decision.passed || decision.forcedAccept) break;
      }

      if (best) {
        await prisma.image.create({
          data: {
            jobId: job.id,
            userId: job.userId,
            storageKey: best.key,
            styleKey: job.styleKey,
            likenessScore: best.score,
            passedGate: best.passed,
            delivered: true,
            watermarked: false,
          },
        });
        delivered++;
        await prisma.generationJob.update({
          where: { id: job.id },
          data: { deliveredCount: delivered, attempts },
        });
      }
    }

    await prisma.generationJob.update({
      where: { id: job.id },
      data: { status: "DONE", attempts, finishedAt: new Date() },
    });

    await track(EVENTS.GENERATION_DELIVERED, {
      userId: job.userId,
      props: { jobId: job.id, delivered, style: job.styleKey },
    });

    // Notify when the whole batch for this user has no more running jobs.
    await maybeNotifyUserDone(job.userId);

    return { status: "DONE", delivered };
  } catch (e) {
    console.error("processJob error", e);
    await failJob(jobId, (e as Error).message);
    return { status: "FAILED", delivered };
  }
}

async function failJob(jobId: string, error: string) {
  await prisma.generationJob.update({
    where: { id: jobId },
    data: { status: "FAILED", error: error.slice(0, 500), finishedAt: new Date() },
  });
}

async function maybeNotifyUserDone(userId: string) {
  const pending = await prisma.generationJob.count({
    where: { userId, status: { in: ["QUEUED", "RUNNING", "GATING"] } },
  });
  if (pending > 0) return;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const count = await prisma.image.count({ where: { userId, delivered: true } });
  if (user?.email && count > 0) {
    const tmpl = resultsReadyEmail(`${env.appUrl}/dashboard/gallery`, count);
    await sendEmail({ to: user.email, subject: tmpl.subject, html: tmpl.html, text: tmpl.text });
  }
}

/** Drain queued/running jobs (called by the cron worker + local worker script). */
export async function processQueued(limit = 5): Promise<{ processed: number }> {
  const jobs = await prisma.generationJob.findMany({
    where: { status: { in: ["QUEUED", "RUNNING"] } },
    orderBy: { createdAt: "asc" },
    take: limit,
  });
  for (const job of jobs) {
    await processJob(job.id);
  }
  return { processed: jobs.length };
}
