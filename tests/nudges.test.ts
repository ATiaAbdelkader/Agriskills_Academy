/**
 * Nudge summary tests: nudgeSummary must count the same nudges that
 * myNudges shows, including the 2-day streak gap with no streak nudge.
 */
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api } from "../src/convex/_generated/api";
import schema from "../src/convex/schema";

const modules = import.meta.glob([
  "../src/convex/_generated/**/*.ts",
  "../src/convex/nudges.ts",
]);

const DAY_MS = 24 * 60 * 60 * 1000;

/** UTC date string for `daysAgo` days before now, shifted 1 minute back. */
function dateDaysAgo(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * DAY_MS - 60_000)
    .toISOString()
    .slice(0, 10);
}

async function makeUser(daysAgo: number) {
  const t = convexTest(schema as never, modules as never);
  const userId = await t.run(async (ctx) =>
    ctx.db.insert("users", { name: "Student", isAnonymous: false }),
  );
  await t.run(async (ctx) =>
    ctx.db.insert("userStats", {
      userId,
      points: 0,
      streakDays: 3,
      bestStreak: 5,
      lastActiveDate: dateDaysAgo(daysAgo),
      quizPasses: 0,
      coursesCompleted: 0,
      bookingsCount: 0,
      attendedCount: 0,
      reviewsCount: 0,
      badges: [],
      updatedAt: Date.now(),
    }),
  );
  return t.withIdentity({ subject: userId });
}

describe("nudgeSummary", () => {
  it("does not count a streak nudge when 2 days were missed", async () => {
    const asUser = await makeUser(2);
    const nudges = await asUser.query(api.nudges.myNudges, {});
    const summary = await asUser.query(api.nudges.nudgeSummary, {});

    expect(nudges.some((n) => n.type === "streak" || n.type === "break")).toBe(false);
    expect(summary.total).toBe(nudges.length);
    expect(summary.high).toBe(nudges.filter((n) => n.priority === "high").length);
  });

  it("counts the streak nudge when 1 day was missed", async () => {
    const asUser = await makeUser(1);
    const nudges = await asUser.query(api.nudges.myNudges, {});
    const summary = await asUser.query(api.nudges.nudgeSummary, {});

    expect(nudges.some((n) => n.id === "streak-continue")).toBe(true);
    expect(summary.total).toBe(nudges.length);
    expect(summary.high).toBe(nudges.filter((n) => n.priority === "high").length);
  });

  it("counts the streak nudge when 3 days were missed", async () => {
    const asUser = await makeUser(3);
    const nudges = await asUser.query(api.nudges.myNudges, {});
    const summary = await asUser.query(api.nudges.nudgeSummary, {});

    expect(nudges.some((n) => n.id === "streak-recover")).toBe(true);
    expect(summary.total).toBe(nudges.length);
    expect(summary.high).toBe(nudges.filter((n) => n.priority === "high").length);
  });
});
