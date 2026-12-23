import { describe, expect, it } from "vitest";
import { fnv1a64, sealOf } from "./seal";

describe("seal", () => {
  it("matches the published FNV-1a 64-bit test vectors", () => {
    expect(fnv1a64("")).toBe("cbf29ce484222325");
    expect(fnv1a64("a")).toBe("af63dc4c8601ec8c");
    expect(fnv1a64("foobar")).toBe("85944171f73967e8");
  });

  it("never changes: anyone's saved seal must still match", () => {
    expect(sealOf("Ved Chauhan").hash).toBe(fnv1a64("ved chauhan"));
    expect(sealOf("Ved Chauhan")).toEqual(sealOf("  ved   CHAUHAN "));
    expect(sealOf("Ved Chauhan").ticks).not.toEqual(sealOf("Ved Chauhar").ticks);
  });

  it("draws one tick per bit, and the ticks read back to the hash", () => {
    const { hash, ticks } = sealOf("Ada Lovelace");
    expect(ticks).toHaveLength(64);
    const bits = ticks.map((t) => (t.long ? "1" : "0")).join("");
    expect(BigInt(`0b${bits}`).toString(16).padStart(16, "0")).toBe(hash);
  });

  it("handles names in any script, and no name at all", () => {
    expect(sealOf("વેદ").initial).toBe("વ");
    expect(sealOf("José").hash).toBe(sealOf("Jose\u0301").hash);
    expect(sealOf("").ticks).toHaveLength(64);
  });
});
