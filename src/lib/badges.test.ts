/**
 * Contract tests for the shared badge catalog. `BADGE_DEFS` is consumed by
 * both the Convex badge computation (ids must match what the backend awards)
 * and the dashboard rendering (labels/blurbs must be display-ready).
 */
import { describe, expect, it } from "vitest";
import { BADGE_DEFS } from "./badges";

describe("BADGE_DEFS", () => {
  it("defines the full expected badge id set", () => {
    expect(Object.keys(BADGE_DEFS).sort()).toEqual(
      [
        "first_pass",
        "quiz_master",
        "quiz_legend",
        "first_course",
        "scholar",
        "graduate",
        "streak_3",
        "streak_7",
        "streak_14",
        "attendee",
        "regular",
        "first_booking",
        "reviewer",
      ].sort(),
    );
  });

  it("gives every badge a non-empty label and blurb", () => {
    for (const [id, def] of Object.entries(BADGE_DEFS)) {
      expect(def.label.trim().length, `${id} label`).toBeGreaterThan(0);
      expect(def.blurb.trim().length, `${id} blurb`).toBeGreaterThan(0);
    }
  });

  it("keeps labels unique (no two badges share a display name)", () => {
    const labels = Object.values(BADGE_DEFS).map((d) => d.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
