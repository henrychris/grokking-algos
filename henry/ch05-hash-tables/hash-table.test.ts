import { test, expect } from "bun:test";
import { HashTable } from "./hash-table";

test("set/get/overwrite", () => {
  const t = new HashTable<number>(2); // tiny on purpose: forces collisions
  t.set("a", 1);
  t.set("b", 2);
  t.set("a", 3);
  expect(t.get("a")).toBe(3);
  expect(t.get("b")).toBe(2);
  expect(t.get("zzz")).toBeUndefined();
  expect(t.size).toBe(2);
});

test("delete", () => {
  const t = new HashTable<number>(2);
  t.set("a", 1);
  expect(t.delete("a")).toBe(true);
  expect(t.delete("a")).toBe(false);
  expect(t.has("a")).toBe(false);
  expect(t.size).toBe(0);
});

test("survives resize", () => {
  const t = new HashTable<number>(2);
  for (let i = 0; i < 1000; i++) t.set(`key${i}`, i);
  for (let i = 0; i < 1000; i++) expect(t.get(`key${i}`)).toBe(i);
  expect(t.size).toBe(1000);
});