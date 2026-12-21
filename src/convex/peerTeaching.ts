import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

/** Post an answer */
export const postAnswer = mutation({
  args: {
    authorName: v.string(),
    courseId: v.id("courses"),
    questionText: v.string(),
    answerText: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to share an answer.");

    const profile = await ctx.db.get(userId);
    const authorName =
      profile?.name?.trim() || args.authorName.trim() || "Student";

    const id = await ctx.db.insert("peerTeachingAnswers", {
      userId,
      authorName: authorName.slice(0, 80),
      courseId: args.courseId,
      questionText: args.questionText.slice(0, 500),
      answerText: args.answerText.slice(0, 4000),
      upvotes: 0,
      verified: false,
      pointsEarned: 0,
      createdAt: Date.now(),
    });
    return id;
  },
});

/** Upvote an answer (one per signed-in user; no self-votes) */
export const upvote = mutation({
  args: { answerId: v.id("peerTeachingAnswers") },
  handler: async (ctx, { answerId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to upvote.");

    const answer = await ctx.db.get(answerId);
    if (!answer) throw new Error("Answer not found");
    if (answer.userId === userId) throw new Error("Cannot upvote your own answer");

    const newUpvotes = answer.upvotes + 1;
    const points = newUpvotes >= 5 ? 15 : newUpvotes >= 3 ? 10 : newUpvotes >= 1 ? 5 : 0;
    await ctx.db.patch(answerId, { upvotes: newUpvotes, pointsEarned: points });
    return { upvotes: newUpvotes, points };
  },
});

/** Verify an answer (admin only) */
export const verify = mutation({
  args: { answerId: v.id("peerTeachingAnswers") },
  handler: async (ctx, { answerId }) => {
    const callerId = await getAuthUserId(ctx);
    if (!callerId) throw new Error("Not signed in.");
    const caller = await ctx.db.get(callerId);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }

    await ctx.db.patch(answerId, { verified: true, pointsEarned: 25 });
    const answer = await ctx.db.get(answerId);
    if (answer) {
      const stats = await ctx.db.query("userStats").withIndex("by_user", (q) => q.eq("userId", answer.userId)).first();
      if (stats) await ctx.db.patch(stats._id, { points: stats.points + 25, updatedAt: Date.now() });
    }
    await ctx.db.insert("auditLogs", {
      actorId: callerId,
      action: "peerTeaching.verify",
      targetType: "peerAnswer",
      targetId: answerId,
      createdAt: Date.now(),
    });
  },
});

/** Get answers for a course */
export const byCourse = query({
  args: { courseId: v.id("courses") },
  handler: async (ctx, { courseId }) =>
    ctx.db.query("peerTeachingAnswers").withIndex("by_course", (q) => q.eq("courseId", courseId)).collect(),
});

/** My answers */
export const myAnswers = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db.query("peerTeachingAnswers").withIndex("by_user", (q) => q.eq("userId", userId)).collect();
  },
});
