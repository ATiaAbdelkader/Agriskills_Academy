import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const myReferral = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db
      .query("referrals")
      .withIndex("by_referrer", (q) => q.eq("referrerId", userId))
      .first();
  },
});

export const stats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const referral = await ctx.db
      .query("referrals")
      .withIndex("by_referrer", (q) => q.eq("referrerId", userId))
      .first();
    if (!referral) return null;
    return {
      code: referral.code,
      uses: referral.uses,
      rewardPointsEarned: referral.rewardPointsEarned,
    };
  },
});

export const createReferral = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to create a referral code.");

    const existing = await ctx.db
      .query("referrals")
      .withIndex("by_referrer", (q) => q.eq("referrerId", userId))
      .first();
    if (existing) return existing;

    const code = `AGRI${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    return await ctx.db.insert("referrals", {
      referrerId: userId,
      code,
      uses: 0,
      rewardPointsEarned: 0,
      active: true,
      createdAt: Date.now(),
    });
  },
});

export const applyReferral = mutation({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to use a referral code.");

    const referral = await ctx.db
      .query("referrals")
      .withIndex("by_code", (q) => q.eq("code", args.code))
      .first();
    if (!referral || !referral.active) throw new Error("Invalid referral code");
    if (referral.referrerId === userId) throw new Error("Cannot refer yourself");
    if (referral.refereeId === userId) throw new Error("Referral code already used");

    await ctx.db.patch(referral._id, {
      uses: referral.uses + 1,
      rewardPointsEarned: referral.rewardPointsEarned + 50,
      refereeId: userId,
    });

    // Award referrer 50 points
    const stats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", referral.referrerId))
      .first();
    if (stats) {
      await ctx.db.patch(stats._id, { points: stats.points + 50 });
    }

    // Award referee 25 points
    const refStats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (refStats) {
      await ctx.db.patch(refStats._id, { points: refStats.points + 25 });
    }

    return { referrerReward: 50, refereeReward: 25 };
  },
});
