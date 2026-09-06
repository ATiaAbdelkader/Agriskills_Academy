/**
 * Unit tests for the admin CSV export helper — quoting rules are the whole
 * game: unquoted safe cells, quoted cells containing separators/quotes, and
 * Excel-safe doubled quotes inside quoted cells.
 */
import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

describe("toCsv", () => {
  it("returns an empty string for no rows", () => {
    expect(toCsv([])).toBe("");
  });

  it("emits headers from the union of row keys in first-appearance order", () => {
    const csv = toCsv([
      { b: 1, a: 2 },
      { a: 3, c: 4 },
    ]);
    const [header] = csv.split("\r\n");
    expect(header).toBe("b,a,c");
  });

  it("serializes one row per line with CRLF endings", () => {
    const csv = toCsv([
      { name: "Ana", score: 90 },
      { name: "Bo", score: 85 },
    ]);
    expect(csv).toBe("name,score\r\nAna,90\r\nBo,85");
  });

  it("leaves simple cells unquoted", () => {
    const csv = toCsv([{ x: "plain" }]);
    expect(csv).toBe("x\r\nplain");
  });

  it("quotes cells containing commas, quotes, or newlines", () => {
    const csv = toCsv([
      { a: 'has "quotes"', b: "has,comma", c: "has\nnewline" },
    ]);
    // Every separator-bearing cell is quoted; inner quotes are doubled.
    expect(csv).toBe('a,b,c\r\n"has ""quotes""","has,comma","has\nnewline"');
  });

  it("renders null and undefined cells as empty strings", () => {
    const csv = toCsv([{ a: null, b: undefined, c: 0 }]);
    expect(csv).toBe("a,b,c\r\n,,0");
  });

  it("stringifies non-string primitives (numbers, booleans)", () => {
    const csv = toCsv([{ n: 42, flag: true }]);
    expect(csv).toBe("n,flag\r\n42,true");
  });
});
