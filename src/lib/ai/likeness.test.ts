import { describe, it, expect } from "vitest";
import { cosineSimilarity, evaluateGate, setPassRate } from "./likeness";

describe("cosineSimilarity", () => {
  it("is 1 for identical vectors", () => {
    expect(cosineSimilarity([1, 2, 3], [1, 2, 3])).toBeCloseTo(1, 6);
  });
  it("is 0 for orthogonal vectors", () => {
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0, 6);
  });
  it("is -1 for opposite vectors", () => {
    expect(cosineSimilarity([1, 1], [-1, -1])).toBeCloseTo(-1, 6);
  });
  it("handles empty/degenerate input safely", () => {
    expect(cosineSimilarity([], [1, 2])).toBe(0);
    expect(cosineSimilarity([0, 0], [0, 0])).toBe(0);
  });
});

describe("evaluateGate", () => {
  const base = { threshold: 0.62, maxRetries: 3 };
  it("passes when similarity meets threshold", () => {
    const d = evaluateGate({ similarity: 0.8, attempt: 0, ...base });
    expect(d.passed).toBe(true);
    expect(d.shouldRetry).toBe(false);
  });
  it("retries when below threshold and retries remain", () => {
    const d = evaluateGate({ similarity: 0.4, attempt: 1, ...base });
    expect(d.passed).toBe(false);
    expect(d.shouldRetry).toBe(true);
    expect(d.forcedAccept).toBe(false);
  });
  it("force-accepts when retries are exhausted", () => {
    const d = evaluateGate({ similarity: 0.4, attempt: 3, ...base });
    expect(d.passed).toBe(false);
    expect(d.shouldRetry).toBe(false);
    expect(d.forcedAccept).toBe(true);
  });
});

describe("setPassRate", () => {
  it("computes fraction passing", () => {
    expect(setPassRate([{ passedGate: true }, { passedGate: false }, { passedGate: true }, { passedGate: true }])).toBe(0.75);
  });
  it("is 0 for empty set", () => {
    expect(setPassRate([])).toBe(0);
  });
});
