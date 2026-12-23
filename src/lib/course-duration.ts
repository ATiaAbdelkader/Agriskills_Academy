const WORDS_PER_MINUTE = 200;
const MINUTES_PER_QUESTION = 0.5;
const MIN_DURATION_MINUTES = 5;

/**
 * Estimate a course duration from its content: word count divided by reading
 * speed, plus 30 seconds per quiz question, rounded to the nearest minute.
 */
export function estimateCourseDuration(
  wordCount: number,
  questionCount: number,
): number {
  return Math.max(
    MIN_DURATION_MINUTES,
    Math.round(wordCount / WORDS_PER_MINUTE + questionCount * MINUTES_PER_QUESTION),
  );
}
