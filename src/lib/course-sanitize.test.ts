/**
 * Learner-sanitization contract: quiz answer keys must never reach the
 * client in a course payload (grading is server-side), while all other
 * content passes through untouched.
 */
import { describe, expect, it } from "vitest";
import type { ContentBlock } from "../convex/schema";
import { sanitizeCourseForLearner } from "./course-sanitize";

const quiz: ContentBlock = {
  type: "quiz",
  title: "Check",
  passPercent: 70,
  questions: [
    {
      question: "Best watering pattern?",
      options: ["Daily splash", "Deep and infrequent"],
      answerIndex: 1,
      modelAnswer: "Deep and infrequent lets roots grow down.",
    },
    {
      question: "Why test soil?",
      options: ["To guide fertilizer"],
      answerIndex: 0,
      open: true,
      modelAnswer: "reference answer for the grader",
    },
  ],
};

const course = {
  title: "Soil basics",
  content: [{ type: "paragraph", text: "Hello" } as ContentBlock, quiz],
  modules: [
    {
      title: "Module 1",
      objectives: ["Test soil"],
      content: [quiz],
    },
  ],
};

describe("sanitizeCourseForLearner", () => {
  it("replaces every answerIndex with the -1 sentinel", () => {
    const clean = sanitizeCourseForLearner(course);
    const quizBlock = clean.content[1];
    if (quizBlock.type !== "quiz") throw new Error("expected quiz block");
    expect(quizBlock.questions.map((q) => q.answerIndex)).toEqual([-1, -1]);
    const moduleQuiz = clean.modules?.[0]?.content[0];
    if (moduleQuiz?.type !== "quiz") throw new Error("expected module quiz");
    expect(moduleQuiz.questions.map((q) => q.answerIndex)).toEqual([-1, -1]);
  });

  it("removes model answers but keeps question text, options and open flags", () => {
    const clean = sanitizeCourseForLearner(course);
    const quizBlock = clean.content[1];
    if (quizBlock.type !== "quiz") throw new Error("expected quiz block");
    for (const q of quizBlock.questions) {
      expect(q.modelAnswer).toBeUndefined();
    }
    expect(quizBlock.questions[0]?.question).toBe("Best watering pattern?");
    expect(quizBlock.questions[0]?.options).toEqual([
      "Daily splash",
      "Deep and infrequent",
    ]);
    expect(quizBlock.questions[0]?.open).toBeUndefined();
    expect(quizBlock.questions[1]?.open).toBe(true);
    expect(quizBlock.title).toBe("Check");
    expect(quizBlock.passPercent).toBe(70);
  });

  it("leaves non-quiz content and course identity untouched", () => {
    const clean = sanitizeCourseForLearner(course);
    expect(clean.title).toBe("Soil basics");
    expect(clean.content[0]).toEqual({ type: "paragraph", text: "Hello" });
    expect(clean.modules?.[0]?.objectives).toEqual(["Test soil"]);
  });

  it("does not mutate the source course", () => {
    sanitizeCourseForLearner(course);
    const quizBlock = course.content[1];
    if (quizBlock?.type !== "quiz") throw new Error("expected quiz block");
    expect(quizBlock.questions[0]?.answerIndex).toBe(1);
    expect(quizBlock.questions[0]?.modelAnswer).toContain("roots grow down");
  });
});
