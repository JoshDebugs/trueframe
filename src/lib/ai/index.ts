import { features } from "../env";
import type { AIProvider } from "./types";
import { mockProvider } from "./mock";
import { replicateProvider } from "./replicate";

/**
 * Returns the active AI provider. Uses Replicate when AI is fully configured
 * (live mode + token), otherwise the mock so the app always runs.
 */
export function getProvider(): AIProvider {
  return features.ai ? replicateProvider : mockProvider;
}

export * from "./types";
export { cosineSimilarity, evaluateGate, setPassRate } from "./likeness";
export { STYLES, STYLE_LIST, getStyle, buildPrompt, stylesForPack } from "./styles";
