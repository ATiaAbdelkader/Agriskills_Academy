import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const listByCourse = query({
  args: { courseId: v.id("courses"), status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let reviews = await ctx.db
      .query("peerReviews")
      .withIndex("by_course", (q) => q.eq("courseId", args.courseId))
      .collect();
    if (args.status) {
      reviews = reviews.filter((r) => r.status === args.status);
    }
    return reviews;
  },
});

export const mySubmissions = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query("peerReviews")
      .withIndex("by_author", (q) => q.eq("authorId", userId))
      .collect();
  },
});

export const pendingReviews = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const all = await ctx.db
      .query("peerReviews")
      .withIndex("by_status", (q) => q.eq("status", "submitted"))
      .collect();
    return all.filter((r) => r.authorId !== userId);
  },
});

export const submit = mutation({
  args: {
    authorName: v.string(),
    courseId: v.id("courses"),
    moduleId: v.number(),
    title: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const authorId = await getAuthUserId(ctx);
    if (!authorId) throw new Error("Sign in to submit work.");

    const profile = await ctx.db.get(authorId);
    const authorName =
      profile?.name?.trim() || args.authorName.trim() || "Student";

    return await ctx.db.insert("peerReviews", {
      authorId,
      authorName: authorName.slice(0, 80),
      courseId: args.courseId,
      moduleId: args.moduleId,
      title: args.title.slice(0, 200),
      content: args.content.slice(0, 4000),
      status: "submitted",
      createdAt: Date.now(),
    });
  },
});

export const claim = mutation({
  args: { reviewId: v.id("peerReviews") },
  handler: async (ctx, args) => {
    const reviewerId = await getAuthUserId(ctx);
    if (!reviewerId) throw new Error("Sign in to review.");

    const review = await ctx.db.get(args.reviewId);
    if (!review) throw new Error("Not found");
    if (review.status !== "submitted") throw new Error("Already claimed");
    if (review.authorId === reviewerId) {
      throw new Error("Cannot review your own work");
    }
    await ctx.db.patch(args.reviewId, { status: "under_review", reviewerId });
  },
});

export const grade = mutation({
  args: {
    reviewId: v.id("peerReviews"),
    reviewerName: v.string(),
    grade: v.number(),
    feedback: v.string(),
  },
  handler: async (ctx, args) => {
    const reviewerId = await getAuthUserId(ctx);
    if (!reviewerId) throw new Error("Sign in to grade.");

    const review = await ctx.db.get(args.reviewId);
    if (!review) throw new Error("Not found");
    if (review.reviewerId !== reviewerId) {
      throw new Error("Only the assigned reviewer can grade this work");
    }
    const safeGrade = Math.min(Math.max(Math.round(args.grade), 0), 100);

    await ctx.db.patch(args.reviewId, {
      status: "graded",
      reviewerId,
      reviewerName: args.reviewerName.slice(0, 80),
      grade: safeGrade,
      feedback: args.feedback.slice(0, 2000),
      reviewedAt: Date.now(),
    });
  },
});
