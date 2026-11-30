import { describe, expect, test } from "bun:test";
import { hashFn } from "./samples";

// Run with: bun test
// Spec (book): map each letter to a prime (a=2, b=3, ...), sum them, mod hash size (10).

describe("hashFn", () => {
  test("book example: bag -> 3 + 2 + 17 = 22 % 10 = 2", () => {
    expect(hashFn("bag")).toBe(2);
  });

  test("z maps to 101 (not 10): z -> 101 % 10 = 1", () => {
    expect(hashFn("z")).toBe(1);
  });

  test("is case-insensitive", () => {
    expect(hashFn("Bag")).toBe(2);
    expect(hashFn("BAG")).toBe(2);
  });

  test("always returns a valid slot index in [0, 10)", () => {
    for (const w of ["apple", "banana", "cat", "zzzzzz", "hash", "table"]) {
      const h = hashFn(w) as number;
      expect(Number.isInteger(h)).toBe(true);
      expect(h).toBeGreaterThanOrEqual(0);
      expect(h).toBeLessThan(10);
    }
  });

  test.each(["a1", "a b", "!"])("non-letter input %p returns null", (input) => {
    expect(hashFn(input)).toBeNull();
  });
});
