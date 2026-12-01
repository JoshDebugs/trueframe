import { describe, it, expect } from "vitest";
import { PACKS, PACK_LIST, getPack, formatUsd, REFRESH_PLAN } from "./pricing";

describe("pricing catalog", () => {
  it("has three packs with sane economics", () => {
    expect(PACK_LIST).toHaveLength(3);
    for (const p of PACK_LIST) {
      expect(p.priceCents).toBeGreaterThan(0);
      expect(p.credits).toBeGreaterThan(0);
      // price per headshot should stay well under a dollar (high margin vs cents COGS)
      expect(p.priceCents / p.credits).toBeLessThan(100);
    }
  });

  it("studio is the highlighted hero", () => {
    expect(PACKS.studio.highlight).toBe(true);
  });

  it("prices ascend starter < studio < series", () => {
    expect(PACKS.starter.priceCents).toBeLessThan(PACKS.studio.priceCents);
    expect(PACKS.studio.priceCents).toBeLessThan(PACKS.series.priceCents);
  });

  it("getPack resolves known keys and rejects unknown", () => {
    expect(getPack("studio")?.name).toBe("Studio");
    expect(getPack("nope")).toBeUndefined();
  });

  it("refresh is a recurring monthly plan", () => {
    expect(REFRESH_PLAN.interval).toBe("month");
    expect(REFRESH_PLAN.priceCents).toBe(900);
  });
});

describe("formatUsd", () => {
  it("drops cents for round dollars", () => {
    expect(formatUsd(1900)).toBe("$19");
    expect(formatUsd(3900)).toBe("$39");
  });
  it("keeps cents when present", () => {
    expect(formatUsd(1999)).toBe("$19.99");
  });
});
