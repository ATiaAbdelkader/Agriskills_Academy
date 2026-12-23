/**
 * Seeded course quiz integrity and answer-position balance tests.
 *
 * Runs the real seed mutation in convex-test and inspects every seeded quiz
 * question. Each question needs an in-range answerIndex, and the correct
 * answers must use every option position without concentrating on one of
 * them. This guards the catalog against answer-position bias returning
 * through future content edits.
 */
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api } from "../src/convex/_generated/api";
import schema from "../src/convex/schema";

const modules = import.meta.glob([
  "../src/convex/_generated/**/*.ts",
  "../src/convex/courses.ts",
  "../src/convex/extra_course_*.ts",
]);

type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
};

type ContentBlock = {
  type: string;
  title?: string;
  questions?: QuizQuestion[];
};

type SeedCourse = {
  slug: string;
  modules?: { title: string; content: ContentBlock[] }[];
  content?: ContentBlock[];
};

const MIN_POSITION_SHARE = 0.15;
const MAX_POSITION_SHARE = 0.35;

describe("seeded course quiz answer keys", () => {
  it("has a valid answer index for every question and spreads answers across option positions", async () => {
    const t = convexTest(schema as never, modules as never);
    await t.mutation(api.courses.seed, {});

    const courses = (await t.run(async (ctx) =>
      ctx.db.query("courses" as never).collect(),
    )) as unknown as SeedCourse[];

    expect(courses).toHaveLength(90);

    let totalQuestions = 0;
    const countsByOptionCount = new Map<number, number[]>();
    const problems: string[] = [];

    for (const course of courses) {
      const courseModules =
        course.modules && course.modules.length > 0
          ? course.modules
          : [{ title: "Course content", content: course.content ?? [] }];
      for (const mod of courseModules) {
        for (const block of mod.content ?? []) {
          if (block.type !== "quiz") continue;
          for (const [index, question] of (block.questions ?? []).entries()) {
            totalQuestions += 1;
            const where = `${course.slug} / ${mod.title} / ${
              block.title ?? "quiz"
            } / question ${index + 1}`;
            const optionCount = question.options.length;
            if (optionCount < 2) {
              problems.push(`${where}: has ${optionCount} options`);
            }
            if (
              !Number.isInteger(question.answerIndex) ||
              question.answerIndex < 0 ||
              question.answerIndex >= optionCount
            ) {
              problems.push(
                `${where}: answerIndex ${question.answerIndex} is outside 0..${optionCount - 1}`,
              );
              continue;
            }
            let counts = countsByOptionCount.get(optionCount);
            if (!counts) {
              counts = Array.from({ length: optionCount }, () => 0);
              countsByOptionCount.set(optionCount, counts);
            }
            counts[question.answerIndex] += 1;
          }
        }
      }
    }

    expect(problems).toEqual([]);
    expect(totalQuestions).toBeGreaterThan(0);

    for (const [optionCount, counts] of countsByOptionCount) {
      const groupTotal = counts.reduce((sum, count) => sum + count, 0);
      const label = `${optionCount}-option questions`;
      for (let position = 0; position < optionCount; position += 1) {
        const share = counts[position] / groupTotal;
        expect(
          counts[position],
          `${label}: position ${position} is never used`,
        ).toBeGreaterThan(0);
        expect(
          share,
          `${label}: position ${position} share ${counts[position]}/${groupTotal}`,
        ).toBeGreaterThanOrEqual(MIN_POSITION_SHARE);
        expect(
          share,
          `${label}: position ${position} share ${counts[position]}/${groupTotal}`,
        ).toBeLessThanOrEqual(MAX_POSITION_SHARE);
      }
    }
  });
});
