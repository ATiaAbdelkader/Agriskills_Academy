/** Reading speed used to estimate course duration (words per minute). */
export const COURSE_WORDS_PER_MINUTE = 200;
/** Time allowed per quiz question (minutes). */
export const QUIZ_MINUTES_PER_QUESTION = 0.5;
/** Minimum duration for a course (minutes). */
export const MIN_COURSE_DURATION_MINUTES = 5;

/**
 * Estimate a course duration from its content: word count divided by reading
 * speed, plus 30 seconds per quiz question, rounded to the nearest minute.
 */
export function estimateCourseDuration(
  wordCount: number,
  questionCount: number,
): number {
  return Math.max(
    MIN_COURSE_DURATION_MINUTES,
    Math.round(
      wordCount / COURSE_WORDS_PER_MINUTE +
        questionCount * QUIZ_MINUTES_PER_QUESTION,
    ),
  );
}
