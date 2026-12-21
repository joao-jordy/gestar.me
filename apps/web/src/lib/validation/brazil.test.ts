import { describe, expect, it } from "vitest";
import { isValidCpf, normalizeCep, normalizeCpf } from "./brazil";

describe("Brazilian identifiers", () => {
  it("accepts a valid CPF and rejects an invalid/repeated CPF", () => {
    expect(isValidCpf("52998224725")).toBe(true);
    expect(isValidCpf("11111111111")).toBe(false);
    expect(isValidCpf("52998224724")).toBe(false);
  });

  it("normalizes CPF and CEP formatting", () => {
    expect(normalizeCpf("52998224725")).toBe("529.982.247-25");
    expect(normalizeCep("01001000")).toBe("01001-000");
  });
});
