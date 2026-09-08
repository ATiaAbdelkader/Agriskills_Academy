import { describe, it, expect } from "vitest";
import {
  parseVisionDiagnosis,
  extractJsonObject,
  matchRelatedCourse,
  DEFAULT_RELATED_COURSE,
} from "./visionDiagnosis";

const SLUGS = ["crop-protection", "pest-management", "soil-science", "soil-health"] as const;

describe("extractJsonObject", () => {
  it("extracts a bare JSON object", () => {
    expect(extractJsonObject('{"a":1}')).toEqual({ a: 1 });
  });

  it("extracts JSON wrapped in markdown fences and commentary", () => {
    const raw = 'Sure! Here is the analysis:\n```json\n{"diagnosis":"aphids","confidence":80}\n```\nHope that helps.';
    expect(extractJsonObject(raw)).toEqual({ diagnosis: "aphids", confidence: 80 });
  });

  it("handles braces inside strings", () => {
    expect(extractJsonObject('{"treatment":"use {powdery} spray"}')).toEqual({
      treatment: "use {powdery} spray",
    });
  });

  it("returns null for prose without any object", () => {
    expect(extractJsonObject("The leaves look yellow, consider fertilizer.")).toBeNull();
  });

  it("returns null for an unterminated object", () => {
    expect(extractJsonObject('{"diagnosis": "blight"')).toBeNull();
  });
});

describe("matchRelatedCourse", () => {
  it("maps a matching category to its slug", () => {
    expect(matchRelatedCourse("pest management", SLUGS)).toBe("pest-management");
    expect(matchRelatedCourse("soil health", SLUGS)).toBe("soil-health");
  });

  it("falls back to the default course when nothing matches", () => {
    expect(matchRelatedCourse("quantum physics", SLUGS)).toBe(DEFAULT_RELATED_COURSE);
    expect(matchRelatedCourse(undefined, SLUGS)).toBe(DEFAULT_RELATED_COURSE);
  });

  it("stays inside the caller's slug list when the default is absent", () => {
    expect(matchRelatedCourse("quantum physics", ["soil-science"])).toBe("soil-science");
    expect(matchRelatedCourse(undefined, ["soil-science", "pest-management"])).toBe("soil-science");
  });

  it("is deterministic on ties (earliest match wins)", () => {
    expect(matchRelatedCourse("crop", SLUGS)).toBe("crop-protection");
  });
});

describe("parseVisionDiagnosis", () => {
  it("parses a well-formed model reply", () => {
    const raw = JSON.stringify({
      diagnosis: "Early blight",
      confidence: 88,
      severity: "medium",
      treatment: "Remove affected leaves and apply copper fungicide.",
      relatedCourseCategory: "crop protection",
    });
    const parsed = parseVisionDiagnosis(raw, SLUGS);
    expect(parsed.diagnosis).toBe("Early blight");
    expect(parsed.confidence).toBe(88);
    expect(parsed.severity).toBe("medium");
    expect(parsed.treatment).toContain("copper fungicide");
    expect(parsed.relatedCourseSlug).toBe("crop-protection");
  });

  it("clamps out-of-range confidence and coerces unknown severity", () => {
    const raw = JSON.stringify({ diagnosis: "x", confidence: 250, severity: "catastrophic" });
    const parsed = parseVisionDiagnosis(raw, SLUGS);
    expect(parsed.confidence).toBe(100);
    expect(parsed.severity).toBe("medium");
  });

  it("defaults missing fields instead of throwing", () => {
    const parsed = parseVisionDiagnosis("{}", SLUGS);
    expect(parsed.diagnosis).toContain("Needs review");
    expect(parsed.confidence).toBe(45);
    expect(parsed.severity).toBe("medium");
    expect(parsed.treatment.length).toBeGreaterThan(0);
    expect(SLUGS).toContain(parsed.relatedCourseSlug);
  });

  it("keeps prose replies as the assessment instead of failing", () => {
    const parsed = parseVisionDiagnosis("This looks like nitrogen deficiency on older leaves.", SLUGS);
    expect(parsed.diagnosis).toContain("nitrogen deficiency");
    expect(parsed.confidence).toBe(45);
  });

  it("truncates pathological input rather than storing it whole", () => {
    const raw = JSON.stringify({ diagnosis: "y".repeat(500), treatment: "z".repeat(5000) });
    const parsed = parseVisionDiagnosis(raw, SLUGS);
    expect(parsed.diagnosis.length).toBeLessThanOrEqual(140);
    expect(parsed.treatment.length).toBeLessThanOrEqual(1200);
  });
});
