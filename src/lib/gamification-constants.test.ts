/**
 * Contract tests for gamification constants. `POINTS` is duplicated between
 * this client lib and `src/convex/gamification.ts` (the Convex file can't be
 * imported into a node test), so the values are pinned here — a change must
 * be made in BOTH places and reflected in this test.
 */
import { describe, expect, it } from "vitest";
import { POINTS } from "./gamification-constants";

describe("POINTS", () => {
  it("pins the shared point economy (keep in sync with src/convex/gamification.ts)", () => {
    expect(POINTS).toEqual({
      quizPass: 10,
      courseCompleted: 50,
      attended: 20,
      booking: 5,
      review: 5,
      planCompleted: 30,
    });
  });

  it("only uses positive integer values", () => {
    for (const [activity, points] of Object.entries(POINTS)) {
      expect(Number.isInteger(points), `${activity} must be an integer`).toBe(true);
      expect(points, `${activity} must be positive`).toBeGreaterThan(0);
    }
  });

  it("rewards course completion above every smaller action", () => {
    expect(POINTS.courseCompleted).toBeGreaterThan(POINTS.quizPass);
    expect(POINTS.quizPass).toBeGreaterThanOrEqual(POINTS.booking);
  });
});
