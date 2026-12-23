import type { ContentBlock, CourseModule } from "../convex/schema";

/**
 * Strip quiz answer keys from a course before it reaches a learner.
 *
 * `answerIndex` ships inside every quiz question in the stored course
 * document, so returning the raw document hands the correct answers to
 * anyone who opens devtools. Learners get a sentinel `-1` (never a valid
 * option index) and no model answer; the real grading stays server-side in
 * `quizzes.submitQuiz`, which reveals the correct indexes only *after* an
 * attempt is submitted. Admins (the only editors, via ContentEditor) keep
 * the full document.
 */
export function sanitizeBlocksForLearner(
  blocks: ContentBlock[],
): ContentBlock[] {
  return blocks.map((block) => {
    if (block.type !== "quiz") return block;
    return {
      ...block,
      questions: block.questions.map((question) => {
        const clean = { ...question, answerIndex: -1 };
        delete clean.modelAnswer;
        return clean;
      }),
    };
  });
}

export function sanitizeModulesForLearner(
  modules: CourseModule[] | undefined,
): CourseModule[] | undefined {
  if (!modules) return modules;
  return modules.map((mod) => ({
    ...mod,
    content: sanitizeBlocksForLearner(mod.content),
  }));
}

/** Course-shaped value with every quiz answer key removed. */
export function sanitizeCourseForLearner<
  T extends { content: ContentBlock[]; modules?: CourseModule[] },
>(course: T): T {
  return {
    ...course,
    content: sanitizeBlocksForLearner(course.content),
    modules: sanitizeModulesForLearner(course.modules),
  };
}
