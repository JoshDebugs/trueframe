/**
 * Mock AI provider — lets the entire product run end-to-end with zero external
 * accounts. Training "completes" instantly; generation returns branded SVG
 * placeholder headshots; face embeddings are deterministic so the likeness gate
 * passes on the happy path. Swap in the Replicate provider for production.
 */

import crypto from "node:crypto";
import type {
  AIProvider,
  GenerateOptions,
  GeneratedImage,
  TrainHandle,
  TrainOptions,
  TrainStatus,
} from "./types";
import { getStyle } from "./styles";

function seedFrom(s: string): number {
  const h = crypto.createHash("sha256").update(s).digest();
  return h.readUInt32BE(0);
}

function hueFrom(s: string): number {
  return seedFrom(s) % 360;
}

// A deterministic, normalized 16-dim "embedding". For the mock we want any two
// to be highly similar (gate passes); real differentiation is tested in units.
function pseudoEmbedding(key: string): number[] {
  const base = Array.from({ length: 16 }, (_, i) => Math.cos((i + 1) * 0.7));
  const jitter = (seedFrom(key) % 1000) / 100000; // tiny
  return base.map((v, i) => v + (i % 2 === 0 ? jitter : -jitter));
}

function svgHeadshot(styleKey: string, label: string, seed: string): Buffer {
  const hue = hueFrom(seed);
  const hue2 = (hue + 40) % 360;
  const style = getStyle(styleKey);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="768" height="960" viewBox="0 0 768 960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="hsl(${hue},45%,28%)"/>
      <stop offset="100%" stop-color="hsl(${hue2},40%,16%)"/>
    </linearGradient>
    <radialGradient id="key" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.28)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
  </defs>
  <rect width="768" height="960" fill="url(#bg)"/>
  <rect width="768" height="960" fill="url(#key)"/>
  <g transform="translate(384,430)">
    <ellipse cx="0" cy="250" rx="220" ry="170" fill="hsl(${hue},35%,${38}%)"/>
    <circle cx="0" cy="0" r="150" fill="hsl(${hue},28%,72%)"/>
    <circle cx="0" cy="-10" r="120" fill="hsl(${hue},26%,78%)"/>
  </g>
  <text x="384" y="60" fill="rgba(255,255,255,0.9)" font-family="system-ui,Arial" font-size="34" font-weight="700" text-anchor="middle">Trueframe</text>
  <text x="384" y="98" fill="rgba(255,255,255,0.6)" font-family="system-ui,Arial" font-size="18" text-anchor="middle">demo headshot · ${escapeXml(style.name)}</text>
  <text x="384" y="912" fill="rgba(255,255,255,0.55)" font-family="system-ui,Arial" font-size="16" text-anchor="middle">${escapeXml(label)}</text>
</svg>`;
  return Buffer.from(svg, "utf8");
}

function escapeXml(s: string): string {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c] as string)
  );
}

export const mockProvider: AIProvider = {
  name: "mock",

  async trainPersonModel(opts: TrainOptions): Promise<TrainHandle> {
    return {
      providerTrainId: `mock-train-${crypto.randomUUID()}`,
      status: "ready", // instant in demo
      modelRef: `mock-model:${opts.userId}`,
    };
  },

  async pollTraining(providerTrainId: string): Promise<TrainStatus> {
    return { status: "ready", modelRef: `mock-model:${providerTrainId}` };
  },

  async generate(opts: GenerateOptions): Promise<GeneratedImage[]> {
    const out: GeneratedImage[] = [];
    // Derive the style label from the prompt for the placeholder caption.
    const styleKey = guessStyleFromPrompt(opts.prompt);
    for (let i = 0; i < opts.count; i++) {
      const seed = `${opts.modelRef}:${opts.seed ?? 0}:${i}:${opts.prompt.slice(0, 24)}`;
      out.push({
        bytes: svgHeadshot(styleKey, `${styleKey} · #${i + 1}`, seed),
        contentType: "image/svg+xml",
      });
    }
    return out;
  },

  async embedFace(imageUrlOrKey: string): Promise<number[]> {
    return pseudoEmbedding(imageUrlOrKey);
  },
};

function guessStyleFromPrompt(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes("medical") || p.includes("white coat")) return "healthcare";
  if (p.includes("suit")) return "corporate";
  if (p.includes("blazer")) return "business_casual";
  if (p.includes("editorial")) return "creative";
  if (p.includes("golden")) return "outdoor";
  if (p.includes("formal")) return "formal";
  return "corporate";
}
