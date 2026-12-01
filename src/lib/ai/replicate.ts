/**
 * Replicate provider (production) running Flux.
 *
 * Two identity strategies are supported:
 *  1. LoRA fine-tune (best fidelity): `trainPersonModel` kicks off a training
 *     run on REPLICATE_FLUX_TRAINER from a zip of the user's selfies; generation
 *     runs against the resulting model version.
 *  2. Instant conditioning (no training, faster/cheaper): set the model ref to
 *     "instant" and pass referenceImageUrls; generation runs a PuLID/InstantID-
 *     style Flux model that conditions on the reference faces at inference.
 *
 * The likeness gate uses REPLICATE_FACE_EMBED_MODEL to embed faces.
 *
 * NOTE: model input shapes vary by exact model version on Replicate. The inputs
 * below match the common Flux trainer + flux-dev shapes; adjust the `input`
 * objects if you pin different model versions.
 */

import { env } from "../env";
import type {
  AIProvider,
  GenerateOptions,
  GeneratedImage,
  TrainHandle,
  TrainOptions,
  TrainStatus,
} from "./types";

let _client: any = null;
async function client() {
  if (_client) return _client;
  const Replicate = (await import("replicate")).default;
  _client = new Replicate({ auth: env.replicate.token });
  return _client;
}

function destinationFor(userId: string): `${string}/${string}` {
  const owner = env.replicate.modelOwner || "trueframe";
  const name = `tf-${userId.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24)}`;
  return `${owner}/${name}` as `${string}/${string}`;
}

export const replicateProvider: AIProvider = {
  name: "replicate",

  async trainPersonModel(opts: TrainOptions): Promise<TrainHandle> {
    // Instant strategy: no training; resolved at generation time.
    if (!opts.zipUrl) {
      return { providerTrainId: `instant-${opts.userId}`, status: "ready", modelRef: "instant" };
    }

    const c = await client();
    const destination = destinationFor(opts.userId);

    // Ensure the destination model exists (idempotent best-effort).
    try {
      const [owner, name] = destination.split("/");
      await c.models.create(owner, name, {
        visibility: "private",
        hardware: "gpu-t4",
      });
    } catch {
      // already exists — fine
    }

    const [trainerOwner, trainerRest] = env.replicate.trainer.split("/");
    const [trainerName, trainerVersion] = (trainerRest || "").split(":");

    const training = await c.trainings.create(
      trainerOwner,
      trainerName,
      trainerVersion || "latest",
      {
        destination,
        input: {
          input_images: opts.zipUrl,
          trigger_word: opts.triggerWord,
          steps: 1000,
          lora_rank: 16,
          autocaption: true,
        },
      }
    );

    return {
      providerTrainId: training.id,
      status: "training",
      modelRef: destination,
    };
  },

  async pollTraining(providerTrainId: string): Promise<TrainStatus> {
    if (providerTrainId.startsWith("instant-")) {
      return { status: "ready", modelRef: "instant" };
    }
    const c = await client();
    const t = await c.trainings.get(providerTrainId);
    if (t.status === "succeeded") {
      // Output typically includes the resolved version ref.
      const version =
        (t.output && (t.output.version || t.output.weights)) ||
        (t.version ? `${t.version}` : undefined);
      return { status: "ready", modelRef: version };
    }
    if (t.status === "failed" || t.status === "canceled") {
      return { status: "failed", error: t.error ? String(t.error) : "training failed" };
    }
    return { status: "training" };
  },

  async generate(opts: GenerateOptions): Promise<GeneratedImage[]> {
    const c = await client();

    let modelRef: string;
    let input: Record<string, unknown>;

    if (opts.modelRef === "instant") {
      // Instant identity model (PuLID/InstantID-style). Configure via env if you
      // pin a specific one; default to the flux model with an ip-adapter image.
      modelRef = env.replicate.fluxModel;
      input = {
        prompt: opts.prompt,
        num_outputs: Math.min(opts.count, 4),
        aspect_ratio: "4:5",
        output_format: "png",
        ...(opts.referenceImageUrls?.[0] ? { image: opts.referenceImageUrls[0] } : {}),
      };
    } else {
      modelRef = opts.modelRef;
      input = {
        prompt: opts.prompt,
        num_outputs: Math.min(opts.count, 4),
        aspect_ratio: "4:5",
        output_format: "png",
        ...(opts.seed ? { seed: opts.seed } : {}),
      };
    }

    const output = await c.run(modelRef as `${string}/${string}`, { input });
    const urls = normalizeOutput(output);
    return urls.map((url) => ({ url, contentType: "image/png" }));
  },

  async embedFace(imageUrlOrKey: string): Promise<number[]> {
    const c = await client();
    try {
      const output = await c.run(env.replicate.faceEmbedModel as `${string}/${string}`, {
        input: { image: imageUrlOrKey },
      });
      // Models return either an array of floats or { embedding: [...] }.
      if (Array.isArray(output) && typeof output[0] === "number") return output as number[];
      if (output && Array.isArray((output as any).embedding)) return (output as any).embedding;
      if (Array.isArray(output) && Array.isArray(output[0])) return output[0] as number[];
      return [];
    } catch {
      return [];
    }
  },
};

function normalizeOutput(output: unknown): string[] {
  if (!output) return [];
  if (typeof output === "string") return [output];
  if (Array.isArray(output)) {
    return output
      .map((o) => (typeof o === "string" ? o : (o as any)?.url?.() ?? (o as any)?.url ?? null))
      .filter(Boolean) as string[];
  }
  const single = (output as any)?.url ?? null;
  return single ? [single] : [];
}
