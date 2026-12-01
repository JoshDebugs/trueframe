/** Shared AI provider types (kept separate so they can be imported anywhere). */

export interface TrainOptions {
  userId: string;
  triggerWord: string;
  // Public URLs of the user's uploaded training selfies.
  imageUrls: string[];
  // A public URL to a zip of the training images (required by LoRA trainers).
  zipUrl?: string;
}

export interface TrainHandle {
  providerTrainId: string;
  status: "training" | "ready" | "failed";
  modelRef?: string;
}

export interface TrainStatus {
  status: "training" | "ready" | "failed";
  modelRef?: string;
  error?: string;
}

export interface GenerateOptions {
  modelRef: string; // resolved per-user model/version, or "instant" for no-train conditioning
  prompt: string;
  negativePrompt?: string;
  count: number;
  seed?: number;
  // For instant-identity (no-train) models, the reference selfies to condition on.
  referenceImageUrls?: string[];
}

export interface GeneratedImage {
  // Exactly one of url/bytes is set depending on provider.
  url?: string;
  bytes?: Buffer;
  contentType: string;
}

export interface AIProvider {
  readonly name: string;
  /** Kick off per-user model training from selfies. */
  trainPersonModel(opts: TrainOptions): Promise<TrainHandle>;
  /** Poll a training run for completion. */
  pollTraining(providerTrainId: string): Promise<TrainStatus>;
  /** Generate `count` images for a prompt against a per-user model. */
  generate(opts: GenerateOptions): Promise<GeneratedImage[]>;
  /** Compute a face embedding for an image (used by the likeness gate). */
  embedFace(imageUrlOrKey: string): Promise<number[]>;
}
