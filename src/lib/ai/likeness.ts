/**
 * The likeness gate — Trueframe's core differentiator.
 *
 * Every generated image is compared (via a face embedding) against the user's
 * reference selfie. Outputs whose cosine similarity is below the threshold are
 * rejected and silently regenerated, so the customer only ever sees photos that
 * actually look like them. This is pure, deterministic, and unit-tested; the
 * embeddings themselves come from the AI provider.
 */

export function dot(a: number[], b: number[]): number {
  const n = Math.min(a.length, b.length);
  let s = 0;
  for (let i = 0; i < n; i++) s += a[i] * b[i];
  return s;
}

export function norm(a: number[]): number {
  return Math.sqrt(dot(a, a));
}

/** Cosine similarity in [-1, 1]. Returns 0 for degenerate/empty vectors. */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (!a?.length || !b?.length) return 0;
  const na = norm(a);
  const nb = norm(b);
  if (na === 0 || nb === 0) return 0;
  return dot(a, b) / (na * nb);
}

export interface GateInput {
  similarity: number;
  threshold: number;
  attempt: number; // 0-based attempt index
  maxRetries: number;
}

export interface GateDecision {
  passed: boolean;
  shouldRetry: boolean;
  // When we exhaust retries we deliver the best-so-far rather than nothing,
  // but flag it so support/quality can review and the refund promise covers it.
  forcedAccept: boolean;
}

/**
 * Decide whether an output passes, should be regenerated, or must be accepted
 * because we've exhausted retries.
 */
export function evaluateGate(input: GateInput): GateDecision {
  const { similarity, threshold, attempt, maxRetries } = input;
  if (similarity >= threshold) {
    return { passed: true, shouldRetry: false, forcedAccept: false };
  }
  if (attempt < maxRetries) {
    return { passed: false, shouldRetry: true, forcedAccept: false };
  }
  return { passed: false, shouldRetry: false, forcedAccept: true };
}

/**
 * Aggregate quality of a delivered set: fraction that genuinely passed the gate.
 * Used for analytics + as a trip-wire (low pass rate => investigate / proactively
 * refund) so refunds stay rare and trust stays high.
 */
export function setPassRate(scores: { passedGate: boolean }[]): number {
  if (scores.length === 0) return 0;
  const passed = scores.filter((s) => s.passedGate).length;
  return passed / scores.length;
}
