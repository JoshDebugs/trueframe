import { describe, it, expect } from "vitest";
import { buildZip } from "./zip";

describe("buildZip", () => {
  it("produces a valid ZIP container with the right signatures", () => {
    const zip = buildZip([
      { name: "a.txt", data: Buffer.from("hello") },
      { name: "b.txt", data: Buffer.from("world!!") },
    ]);
    // local file header signature at start
    expect(zip.readUInt32LE(0)).toBe(0x04034b50);
    // end-of-central-directory signature near the end
    const eocd = zip.subarray(zip.length - 22);
    expect(eocd.readUInt32LE(0)).toBe(0x06054b50);
    // records two entries
    expect(eocd.readUInt16LE(10)).toBe(2);
    // non-trivial size
    expect(zip.length).toBeGreaterThan(40);
  });

  it("handles an empty entry list", () => {
    const zip = buildZip([]);
    expect(zip.readUInt32LE(0)).toBe(0x06054b50); // just the EOCD
    expect(zip.length).toBe(22);
  });
});
