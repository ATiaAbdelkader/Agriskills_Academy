/**
 * Combined coverage contract for the two competency registries.
 *
 * `course-competencies.ts` (hand-written, 21 courses) and
 * `course-competencies-batch.ts` (batch-generated, 58 courses) are merged in
 * the Competency Passport. The registries MUST stay disjoint — an overlap
 * would silently shadow one definition — and every entry must be
 * display-ready. Together they should cover the majority of the catalog.
 */
import { describe, expect, it } from "vitest";
import {
  courseCompetencies,
  getCompetencyCourses,
  getTotalCompetencies,
} from "./course-competencies";
import {
  batchCourseCompetencies,
  getBatchCompetencyCourses,
  getBatchCourseCompetencies,
  getBatchTotalCompetencies,
} from "./course-competencies-batch";

const VALID_CATEGORIES = ["knowledge", "skill", "attitude", "practical"];
const VALID_METHODS = [
  "quiz",
  "demonstration",
  "portfolio",
  "peer_review",
  "simulation",
  "fieldwork",
  "teaching",
  "self_assessment",
];

function assertDisplayReady(registryName: string, registry: Record<string, Array<Record<string, unknown>>>) {
  for (const [courseSlug, defs] of Object.entries(registry)) {
    expect(defs.length, `${registryName}:${courseSlug} must define ≥1 competency`).toBeGreaterThan(0);
    for (const def of defs) {
      expect(def.title, `${registryName}:${courseSlug} title`).toBeTruthy();
      expect(String(def.description).trim().length, `${registryName}:${courseSlug} description`).toBeGreaterThan(0);
      expect(VALID_CATEGORIES, `${registryName}:${courseSlug} category`).toContain(def.category);
      for (const method of def.methods as string[]) {
        expect(VALID_METHODS, `${registryName}:${courseSlug} method`).toContain(method);
      }
      expect(def.targetLevel, `${registryName}:${courseSlug} targetLevel`).toBeGreaterThanOrEqual(1);
      expect(def.targetLevel, `${registryName}:${courseSlug} targetLevel`).toBeLessThanOrEqual(5);
    }
  }
}

describe("registry integrity", () => {
  it("the two registries never overlap on a course slug", () => {
    const a = new Set(Object.keys(courseCompetencies));
    const b = new Set(Object.keys(batchCourseCompetencies));
    const overlap = [...a].filter((slug) => b.has(slug));
    expect(overlap, `overlapping courses would be shadowed in the passport`).toEqual([]);
  });

  it("every hand-written registry entry is display-ready", () => {
    assertDisplayReady("course-competencies", courseCompetencies as never);
  });

  it("every batch registry entry is display-ready", () => {
    assertDisplayReady("course-competencies-batch", batchCourseCompetencies as never);
  });

  it("combined registries cover a large share of the catalog", () => {
    const total = getCompetencyCourses().length + getBatchCompetencyCourses().length;
    expect(total).toBeGreaterThanOrEqual(75);
    expect(getTotalCompetencies() + getBatchTotalCompetencies()).toBeGreaterThan(250);
  });
});

describe("batch accessors", () => {
  it("returns [] for unmapped courses (no crash)", () => {
    expect(getBatchCourseCompetencies("no-such-course")).toEqual([]);
  });

  it("builds stable ids and stamps the courseId on every entry", () => {
    const slug = getBatchCompetencyCourses()[0];
    const first = getBatchCourseCompetencies(slug);
    const second = getBatchCourseCompetencies(slug);
    expect(first.length).toBeGreaterThan(0);
    expect(first.map((c) => c.id)).toEqual(second.map((c) => c.id));
    expect(first.every((c) => c.courseId === slug)).toBe(true);
  });
});
