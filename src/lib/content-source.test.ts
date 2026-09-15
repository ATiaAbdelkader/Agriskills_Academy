/**
 * Guards the source reader's assumptions: the extras must stay discoverable,
 * slugs must stay unique (so /content/:slug never becomes ambiguous), and the
 * catalog-only gap must stay visible rather than silently shrinking coverage.
 */
import { describe, expect, it } from "vitest";
import {
  catalogTotals,
  courseStats,
  getSourceCourse,
  slugify,
  sourceCourses,
} from "@/lib/content-source";

describe("content-source", () => {
  it("exposes the whole catalog, ordered", () => {
    expect(sourceCourses.length).toBe(90);
    const orders = sourceCourses.map((c) => c.order);
    expect([...orders].sort((a, b) => a - b)).toEqual(orders);
  });

  it("keeps the catalog-only courses explicit instead of dropping them", () => {
    const totals = catalogTotals();
    expect(totals.catalogOnly).toBe(9);
    expect(totals.courses - totals.catalogOnly).toBe(81);
    for (const course of sourceCourses) {
      if (course.origin === "catalog-only") {
        expect(course.modules).toHaveLength(0);
      } else {
        expect(course.modules.length).toBeGreaterThan(0);
      }
    }
  });

  it("never produces duplicate slugs", () => {
    const slugs = sourceCourses.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("derives slugs with the same rule the seeder uses", () => {
    expect(slugify("Sprayer Calibration & Safe Application")).toBe(
      "sprayer-calibration-safe-application"
    );
    expect(slugify("  Trailing  &  spaces  ")).toBe("trailing-spaces");
  });

  it("resolves a known course by slug", () => {
    const course = getSourceCourse("sprayer-calibration-safe-application");
    expect(course?.title).toBe("Sprayer Calibration & Safe Application");
    expect(course?.origin).toBe("source");
    expect(getSourceCourse("does-not-exist")).toBeUndefined();
  });

  it("counts content per course consistently with the totals", () => {
    const totals = catalogTotals();
    const summed = sourceCourses.reduce(
      (acc, course) => {
        const stats = courseStats(course);
        return {
          modules: acc.modules + stats.modules,
          quizzes: acc.quizzes + stats.quizzes,
          words: acc.words + stats.words,
        };
      },
      { modules: 0, quizzes: 0, words: 0 }
    );
    expect(summed.modules).toBe(totals.modules);
    expect(summed.quizzes).toBe(totals.quizzes);
    expect(summed.words).toBe(totals.words);
    expect(totals.modules).toBeGreaterThan(400);
    expect(totals.words).toBeGreaterThan(100_000);
  });

  it("reports quizzes and open questions per course", () => {
    const course = getSourceCourse("sprayer-calibration-safe-application");
    const stats = courseStats(course!);
    expect(stats.quizzes).toBeGreaterThan(0);
    expect(stats.questions).toBeGreaterThanOrEqual(stats.quizzes);
    expect(stats.openQuestions).toBeLessThanOrEqual(stats.questions);
  });
});
