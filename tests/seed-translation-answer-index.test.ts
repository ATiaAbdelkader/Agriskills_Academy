/**
 * Translated course quiz keys must match the English source.
 *
 * The translation action must read raw course content (not learner-sanitized
 * payloads with answerIndex -1), and the reader must always take structure
 * and answerIndex from the live English module, even when a cached
 * translation has stale keys. This test checks every seeded quiz question.
 */
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api, internal } from "../src/convex/_generated/api";
import schema from "../src/convex/schema";
import type { ContentBlock, CourseModule } from "../src/convex/schema";
import {
  applyModuleTranslation,
  flattenModule,
  mergeModule,
} from "../src/lib/course-translation";

const modules = import.meta.glob([
  "../src/convex/_generated/**/*.ts",
  "../src/convex/courses.ts",
  "../src/convex/extra_course_*.ts",
  "../src/convex/contentTranslations.ts",
]);

type SeedCourse = {
  _id: string;
  slug: string;
  content: ContentBlock[];
  modules?: CourseModule[];
};

function modulesOf(course: SeedCourse): CourseModule[] {
  return course.modules && course.modules.length > 0
    ? course.modules
    : [{ title: "Course content", content: course.content }];
}

function driftAnswerKeys(module: CourseModule): void {
  for (const block of module.content) {
    if (block.type !== "quiz") continue;
    for (const question of block.questions) {
      question.answerIndex = (question.answerIndex + 1) % question.options.length;
    }
  }
}

describe("seed course translations keep English quiz answer keys", () => {
  it("preserves every seeded answerIndex in the raw source query and display overlay", async () => {
    const t = convexTest(schema as never, modules as never);
    await t.mutation(api.courses.seed, {});

    const courses = (await t.run(async (ctx) =>
      ctx.db.query("courses" as never).collect(),
    )) as unknown as SeedCourse[];

    expect(courses).toHaveLength(90);

    let totalQuestions = 0;
    const problems: string[] = [];

    for (const course of courses) {
      const raw = (await t.query(
        internal.contentTranslations.getCourseForTranslation,
        { courseId: course._id },
      )) as unknown as SeedCourse | null;
      if (!raw) {
        problems.push(`${course.slug}: raw translation source missing`);
        continue;
      }
      const sourceModules = modulesOf(course);
      const rawModules = modulesOf(raw);
      if (rawModules.length !== sourceModules.length) {
        problems.push(`${course.slug}: raw module count changed`);
      }

      for (const [mi, mod] of sourceModules.entries()) {
        const rawMod = rawModules[mi];
        const translations = Object.fromEntries(
          flattenModule(mod).lines.map((line) => [
            line.path,
            `[xx] ${line.text}`,
          ]),
        );
        const translated = mergeModule(mod, translations).doc;
        // Simulate a stale or sanitized cached translation: every key drifts.
        driftAnswerKeys(translated);
        const displayed = applyModuleTranslation(mod, translated);

        for (const [bi, sourceBlock] of mod.content.entries()) {
          if (sourceBlock.type !== "quiz") continue;
          const rawBlock = rawMod?.content[bi];
          const displayBlock = displayed.content[bi];
          const quizWhere = `${course.slug} / ${mod.title} / block ${bi}`;
          if (rawBlock?.type !== "quiz") {
            problems.push(`${quizWhere}: raw quiz block missing`);
            continue;
          }
          if (displayBlock?.type !== "quiz") {
            problems.push(`${quizWhere}: displayed quiz block missing`);
            continue;
          }

          for (const [qi, sourceQuestion] of sourceBlock.questions.entries()) {
            totalQuestions += 1;
            const where = `${quizWhere} / question ${qi + 1}`;
            const rawQuestion = rawBlock.questions[qi];
            const displayQuestion = displayBlock.questions[qi];

            if (
              !rawQuestion ||
              rawQuestion.answerIndex !== sourceQuestion.answerIndex
            ) {
              problems.push(
                `${where}: raw translation source answerIndex drifted`,
              );
            }
            if (!displayQuestion) {
              problems.push(`${where}: displayed question missing`);
              continue;
            }
            if (displayQuestion.answerIndex !== sourceQuestion.answerIndex) {
              problems.push(
                `${where}: displayed answerIndex ${displayQuestion.answerIndex} != ${sourceQuestion.answerIndex}`,
              );
            }
            if (displayQuestion.options.length !== sourceQuestion.options.length) {
              problems.push(`${where}: displayed option count drifted`);
            }
            if (displayQuestion.question !== `[xx] ${sourceQuestion.question}`) {
              problems.push(`${where}: translated question text not applied`);
            }
          }
        }
      }
    }

    expect(totalQuestions).toBeGreaterThan(2000);
    expect(problems).toEqual([]);
  });
});
