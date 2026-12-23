/**
 * Seeded course duration accuracy test.
 *
 * Runs the real seed mutation in convex-test and checks every course duration
 * against its content length: 200 words/minute reading plus 0.5 minute per
 * quiz question, rounded, minimum 5 minutes. This guards the catalog against
 * inflated durations returning through content or seed edits.
 */
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api } from "../src/convex/_generated/api";
import schema from "../src/convex/schema";
import { estimateCourseDuration } from "../src/lib/course-duration";

const modules = import.meta.glob([
  "../src/convex/_generated/**/*.ts",
  "../src/convex/courses.ts",
  "../src/convex/extra_course_*.ts",
]);

type CourseSummary = {
  _id: string;
  order: number;
  slug: string;
  durationMinutes: number;
};

type ReviewStat = {
  _id: string;
  order: number;
  slug: string;
  wordCount: number;
  questionCount: number;
};

describe("seeded course durations", () => {
  it("matches reading time plus quiz time for every course", async () => {
    const t = convexTest(schema as never, modules as never);
    await t.mutation(api.courses.seed, {});

    const summaries = (await t.query(
      api.courses.list,
      {},
    )) as unknown as CourseSummary[];
    const stats = (await t.query(
      api.courses.reviewStats,
      {},
    )) as unknown as ReviewStat[];

    expect(summaries).toHaveLength(90);
    expect(stats).toHaveLength(90);

    const durationById = new Map(
      summaries.map((course) => [course._id, course.durationMinutes]),
    );
    const mismatches = stats.flatMap((stat) => {
      const expected = estimateCourseDuration(
        stat.wordCount,
        stat.questionCount,
      );
      const actual = durationById.get(stat._id);
      return actual === expected
        ? []
        : [
            `${stat.order}. ${stat.slug}: duration ${actual}, expected ${expected} (${stat.wordCount} words, ${stat.questionCount} questions)`,
          ];
    });

    expect(mismatches).toEqual([]);
    for (const course of summaries) {
      expect(
        course.durationMinutes,
        `${course.order}. ${course.slug} duration`,
      ).toBeLessThanOrEqual(180);
    }
  });
});
