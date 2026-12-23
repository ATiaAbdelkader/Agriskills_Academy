/**
 * Smoke tests for the cn() Tailwind class merger used by every component —
 * conditional classes must resolve, and conflicting utilities must collapse
 * to the last one.
 */
import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("drops falsy inputs (conditional classes)", () => {
    const showB = false;
    expect(cn("a", showB && "b", undefined, null, "c")).toBe("a c");
  });

  it("resolves later conflicting utilities to the winner", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-red-500", "text-green-600")).toBe("text-green-600");
  });

  it("keeps non-conflicting utilities from the same group", () => {
    expect(cn("p-2", "px-4")).toBe("p-2 px-4");
  });

  it("merges nested arrays and objects", () => {
    expect(cn(["a", { b: true, c: false }], "d")).toBe("a b d");
  });

  it("returns an empty string for empty input", () => {
    expect(cn()).toBe("");
  });
});
