import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import type { MutationCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { BADGE_DEFS } from "../lib/badges";
import {
  MAX_STREAK_FREEZES,
  STREAK_FREEZE_COST,
} from "../lib/gamification-constants";

/**
 * Gamification for the academy: students earn points for real study actions
 * (passing module quizzes, completing courses, attending sessions, leaving
 * reviews) and build streaks by studying on consecutive days. Badges are
 * derived from lifetime counters, so they are always consistent with the
 * underlying activity — nothing needs to be manually awarded.
 */

/** Point values for each action, so the frontend can show "what earns points". */
export const POINTS = {
  quizPass: 10,
  courseCompleted: 50,
  attended: 20,
  booking: 5,
  review: 5,
  planCompleted: 30,
  // Practice-surface actions (labs carry their own per-lab reward).
  microLesson: 2,
  farmHarvest: 15,
} as const;

/** Badge catalog (shared with the dashboard via src/lib/badges.ts). */
export { BADGE_DEFS };

type Activity = {
  points?: number;
  quizPass?: boolean;
  courseCompleted?: boolean;
  booking?: boolean;
  attended?: boolean;
  review?: boolean;
};

/** Default and presets for the daily XP goal shown as a ring on the dashboard. */
export const DEFAULT_DAILY_GOAL_XP = 20;

/** "YYYY-MM-DD" in UTC — streaks count study days, not timezones. */
function dayKey(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

/** Monday of the week (UTC) as "YYYY-MM-DD" — the weekly league bucket. */
function weekKey(ts: number): string {
  const d = new Date(ts);
  const daysSinceMonday = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - daysSinceMonday);
  return d.toISOString().slice(0, 10);
}

/** Weekly league tiers, lowest to highest. */
export const LEAGUE_TIERS = [
  "seedling",
  "sprout",
  "sapling",
  "grove",
  "harvest",
] as const;
type LeagueTier = (typeof LEAGUE_TIERS)[number];

/** How many students promote/demote each week per tier group. */
const LEAGUE_PROMOTE = 5;
const LEAGUE_DEMOTE = 5;

function computeBadges(s: {
  quizPasses: number;
  coursesCompleted: number;
  bestStreak: number;
  attendedCount: number;
  bookingsCount: number;
  reviewsCount: number;
}): string[] {
  const badges: string[] = [];
  if (s.quizPasses >= 1) badges.push("first_pass");
  if (s.quizPasses >= 10) badges.push("quiz_master");
  if (s.quizPasses >= 25) badges.push("quiz_legend");
  if (s.coursesCompleted >= 1) badges.push("first_course");
  if (s.coursesCompleted >= 3) badges.push("scholar");
  if (s.coursesCompleted >= 6) badges.push("graduate");
  if (s.bestStreak >= 3) badges.push("streak_3");
  if (s.bestStreak >= 7) badges.push("streak_7");
  if (s.bestStreak >= 14) badges.push("streak_14");
  if (s.attendedCount >= 1) badges.push("attendee");
  if (s.attendedCount >= 5) badges.push("regular");
  if (s.bookingsCount >= 1) badges.push("first_booking");
  if (s.reviewsCount >= 1) badges.push("reviewer");
  return badges;
}

/**
 * Record study activity for a user: applies points, advances the streak, and
 * recomputes badges. Called from the mutations that own each action (quiz
 * pass, course completion, attendance, booking, review, plan completion).
 * Never throws — gamification must not block the underlying action.
 */
export async function recordActivity(
  ctx: MutationCtx,
  userId: Id<"users">,
  activity: Activity,
): Promise<void> {
  try {
    const now = Date.now();
    const today = dayKey(now);
    const existing = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    const base = existing ?? {
      userId,
      points: 0,
      streakDays: 0,
      bestStreak: 0,
      lastActiveDate: undefined as string | undefined,
      streakFreezes: 0,
      dailyGoalXp: undefined as number | undefined,
      dailyXp: 0,
      dailyXpDate: undefined as string | undefined,
      weeklyXp: 0,
      weeklyXpWeek: undefined as string | undefined,
      leagueTier: undefined as string | undefined,
      quizPasses: 0,
      coursesCompleted: 0,
      bookingsCount: 0,
      attendedCount: 0,
      reviewsCount: 0,
      badges: [] as string[],
      updatedAt: now,
    };

    // Streak: activity today keeps it, activity yesterday extends it,
    // anything else restarts at 1. A single missed day can be bridged by
    // spending one held streak freeze instead of losing the streak.
    const DAY_MS = 24 * 60 * 60 * 1000;
    let streakDays = base.streakDays;
    let streakFreezes = base.streakFreezes ?? 0;
    if (base.lastActiveDate !== today) {
      const yesterday = dayKey(now - DAY_MS);
      const dayBefore = dayKey(now - 2 * DAY_MS);
      if (base.lastActiveDate === yesterday) {
        streakDays += 1;
      } else if (
        base.lastActiveDate === dayBefore &&
        streakDays > 0 &&
        streakFreezes > 0
      ) {
        streakFreezes -= 1;
        streakDays += 1;
      } else {
        streakDays = 1;
      }
    }
    const bestStreak = Math.max(base.bestStreak, streakDays);

    const quizPasses = base.quizPasses + (activity.quizPass ? 1 : 0);
    const coursesCompleted =
      base.coursesCompleted + (activity.courseCompleted ? 1 : 0);
    const bookingsCount = base.bookingsCount + (activity.booking ? 1 : 0);
    const attendedCount = base.attendedCount + (activity.attended ? 1 : 0);
    const reviewsCount = base.reviewsCount + (activity.review ? 1 : 0);

    const fields = {
      userId,
      points: base.points + (activity.points ?? 0),
      streakDays,
      bestStreak,
      lastActiveDate: today,
      streakFreezes,
      // Daily XP resets when the stored day isn't today.
      dailyXp:
        (base.dailyXpDate === today ? (base.dailyXp ?? 0) : 0) +
        (activity.points ?? 0),
      dailyXpDate: today,
      weeklyXp:
        (base.weeklyXpWeek === weekKey(now) ? (base.weeklyXp ?? 0) : 0) +
        (activity.points ?? 0),
      weeklyXpWeek: weekKey(now),
      quizPasses,
      coursesCompleted,
      bookingsCount,
      attendedCount,
      reviewsCount,
      badges: computeBadges({
        quizPasses,
        coursesCompleted,
        bestStreak,
        attendedCount,
        bookingsCount,
        reviewsCount,
      }),
      updatedAt: now,
    };

    if (existing) {
      await ctx.db.patch(existing._id, fields);
    } else {
      await ctx.db.insert("userStats", fields);
    }
  } catch {
    // Never let a gamification write fail the underlying study action.
  }
}

/** The signed-in student's own gamification stats + leaderboard rank. */
export const myStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return null;
    }
    const stats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (!stats) {
      return {
        points: 0,
        streakDays: 0,
        bestStreak: 0,
        streakFreezes: 0,
        todayActive: false,
        atRisk: false,
        dailyXp: 0,
        dailyGoalXp: DEFAULT_DAILY_GOAL_XP,
        quizPasses: 0,
        coursesCompleted: 0,
        bookingsCount: 0,
        attendedCount: 0,
        reviewsCount: 0,
        badges: [],
        rank: null,
      };
    }
    const all = await ctx.db.query("userStats").collect();
    const sorted = [...all].sort((a, b) => b.points - a.points);
    const rank = sorted.findIndex((s) => s.userId === userId) + 1;
    const todayActive = stats.lastActiveDate === dayKey(Date.now());
    const today = dayKey(Date.now());
    const dailyGoalXp = stats.dailyGoalXp ?? DEFAULT_DAILY_GOAL_XP;
    return {
      points: stats.points,
      streakDays: stats.streakDays,
      bestStreak: stats.bestStreak,
      streakFreezes: stats.streakFreezes ?? 0,
      todayActive,
      atRisk: stats.streakDays > 0 && !todayActive,
      dailyXp: stats.dailyXpDate === today ? (stats.dailyXp ?? 0) : 0,
      dailyGoalXp,
      quizPasses: stats.quizPasses,
      coursesCompleted: stats.coursesCompleted,
      bookingsCount: stats.bookingsCount,
      attendedCount: stats.attendedCount,
      reviewsCount: stats.reviewsCount,
      badges: stats.badges,
      rank: rank > 0 ? rank : null,
    };
  },
});

/**
 * Spend points on a streak freeze. Held freezes are spent automatically by
 * recordActivity when exactly one day was missed, so the streak survives.
 */
export const buyStreakFreeze = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Sign in to buy a streak freeze.");
    }
    const stats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (!stats) {
      throw new Error("Study something first to earn points.");
    }
    const freezes = stats.streakFreezes ?? 0;
    if (freezes >= MAX_STREAK_FREEZES) {
      throw new Error(`You already hold ${MAX_STREAK_FREEZES} streak freezes.`);
    }
    if (stats.points < STREAK_FREEZE_COST) {
      throw new Error(`You need ${STREAK_FREEZE_COST} points to buy a freeze.`);
    }
    await ctx.db.patch(stats._id, {
      points: stats.points - STREAK_FREEZE_COST,
      streakFreezes: freezes + 1,
      updatedAt: Date.now(),
    });
    return freezes + 1;
  },
});

/** Choose the daily XP goal (5-200). Creates a stats row if none exists yet. */
export const setDailyGoal = mutation({
  args: { xp: v.number() },
  handler: async (ctx, { xp }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Sign in to set a daily goal.");
    }
    const goal = Math.max(5, Math.min(200, Math.round(xp)));
    const stats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (!stats) {
      await ctx.db.insert("userStats", {
        userId,
        points: 0,
        streakDays: 0,
        bestStreak: 0,
        quizPasses: 0,
        coursesCompleted: 0,
        bookingsCount: 0,
        attendedCount: 0,
        reviewsCount: 0,
        badges: [],
        dailyGoalXp: goal,
        updatedAt: Date.now(),
      });
      return goal;
    }
    await ctx.db.patch(stats._id, { dailyGoalXp: goal, updatedAt: Date.now() });
    return goal;
  },
});

/** Rows shown in a league table. */
const LEAGUE_GROUP_SIZE = 15;

/** This week's league standings within the caller's tier. */
export const weeklyLeague = query({
  args: {},
  handler: async (ctx) => {
    const week = weekKey(Date.now());
    const userId = await getAuthUserId(ctx);
    const me = userId
      ? await ctx.db
          .query("userStats")
          .withIndex("by_user", (q) => q.eq("userId", userId))
          .first()
      : null;
    const myTier = (me?.leagueTier ?? "seedling") as LeagueTier;
    const tierIndex = LEAGUE_TIERS.indexOf(myTier);
    const all = await ctx.db.query("userStats").collect();
    const group = all
      .filter((s) => ((s.leagueTier ?? "seedling") as LeagueTier) === myTier)
      .map((s) => ({
        userId: s.userId,
        xp: s.weeklyXpWeek === week ? (s.weeklyXp ?? 0) : 0,
        points: s.points,
        streak: s.streakDays,
      }))
      .sort((a, b) => b.xp - a.xp);
    const rows = await Promise.all(
      group.slice(0, LEAGUE_GROUP_SIZE).map(async (row, i) => {
        const user = await ctx.db.get(row.userId);
        return {
          rank: i + 1,
          name:
            user?.name?.trim() ||
            (user?.email ? user.email.split("@")[0] : "Student"),
          xp: row.xp,
          points: row.points,
          streak: row.streak,
          isMe: row.userId === userId,
        };
      }),
    );
    return {
      tier: myTier,
      tierIndex,
      tierCount: LEAGUE_TIERS.length,
      week,
      rows,
      myRank: rows.find((r) => r.isMe)?.rank ?? null,
      total: group.length,
      promoteCount: LEAGUE_PROMOTE,
      demoteCount: LEAGUE_DEMOTE,
    };
  },
});

/**
 * Weekly cron (Monday 00:00 UTC): promote the top and demote the bottom of
 * each tier group, then reset the weekly XP counters. Groups with fewer than
 * 10 members don't move so a nearly-empty league can't promote everyone.
 */
export const rotateLeagues = internalMutation({
  args: {},
  handler: async (ctx) => {
    const week = weekKey(Date.now());
    const all = await ctx.db.query("userStats").collect();
    const groups = new Map<string, typeof all>();
    for (const stats of all) {
      const tier = (stats.leagueTier ?? "seedling") as LeagueTier;
      const list = groups.get(tier) ?? [];
      list.push(stats);
      groups.set(tier, list);
    }
    for (const [tier, members] of groups) {
      const tierIndex = LEAGUE_TIERS.indexOf(tier as LeagueTier);
      const sorted = [...members].sort(
        (a, b) => (b.weeklyXp ?? 0) - (a.weeklyXp ?? 0),
      );
      const competing = sorted.length >= 10;
      await Promise.all(
        sorted.map((stats, i) => {
          let nextTier: string = tier;
          if (competing) {
            if (i < LEAGUE_PROMOTE && tierIndex < LEAGUE_TIERS.length - 1) {
              nextTier = LEAGUE_TIERS[tierIndex + 1];
            } else if (
              i >= sorted.length - LEAGUE_DEMOTE &&
              tierIndex > 0
            ) {
              nextTier = LEAGUE_TIERS[tierIndex - 1];
            }
          }
          return ctx.db.patch(stats._id, {
            leagueTier: nextTier,
            weeklyXp: 0,
            weeklyXpWeek: week,
            updatedAt: Date.now(),
          });
        }),
      );
    }
  },
});

/** Top students by points, plus the caller's own rank. */
export const leaderboard = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("userStats").collect();
    const sorted = [...all].sort((a, b) => b.points - a.points).slice(0, 10);
    const rows = await Promise.all(
      sorted.map(async (stats, index) => {
        const user = await ctx.db.get(stats.userId);
        return {
          rank: index + 1,
          points: stats.points,
          streakDays: stats.streakDays,
          badges: stats.badges,
          name:
            user?.name?.trim() ||
            (user?.email ? user.email.split("@")[0] : "Student"),
        };
      }),
    );
    const userId = await getAuthUserId(ctx);
    const myIndex = userId ? sorted.findIndex((s) => s.userId === userId) : -1;
    const myStatsRow = userId
      ? await ctx.db
          .query("userStats")
          .withIndex("by_user", (q) => q.eq("userId", userId))
          .first()
      : null;
    return {
      rows,
      myRank: myIndex >= 0 ? myIndex + 1 : null,
      myPoints: myStatsRow?.points ?? 0,
    };
  },
});
