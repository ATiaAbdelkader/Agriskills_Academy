import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const listByModule = query({
  args: { courseId: v.id("courses"), moduleIndex: v.number() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("moduleDiscussions")
      .withIndex("by_course_module", (q: any) =>
        q.eq("courseId", args.courseId).eq("moduleIndex", args.moduleIndex)
      )
      .collect();
  },
});

export const askQuestion = mutation({
  args: {
    courseId: v.id("courses"),
    moduleIndex: v.number(),
    authorName: v.string(),
    question: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to ask a question.");

    const profile = await ctx.db.get(userId);
    const authorName =
      profile?.name?.trim() || args.authorName.trim() || "Student";

    return await ctx.db.insert("moduleDiscussions", {
      courseId: args.courseId,
      moduleIndex: args.moduleIndex,
      userId,
      authorName: authorName.slice(0, 80),
      question: args.question.slice(0, 1000),
      upvotes: 0,
      answerCount: 0,
      resolved: false,
      createdAt: Date.now(),
    });
  },
});

export const reply = mutation({
  args: {
    parentReplyId: v.id("moduleDiscussions"),
    courseId: v.id("courses"),
    moduleIndex: v.number(),
    authorName: v.string(),
    question: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to reply.");

    const parent = await ctx.db.get(args.parentReplyId);
    if (!parent) throw new Error("Discussion not found");
    await ctx.db.patch(args.parentReplyId, {
      answerCount: (parent.answerCount ?? 0) + 1,
    });

    const profile = await ctx.db.get(userId);
    const authorName =
      profile?.name?.trim() || args.authorName.trim() || "Student";

    return await ctx.db.insert("moduleDiscussions", {
      courseId: args.courseId,
      moduleIndex: args.moduleIndex,
      userId,
      authorName: authorName.slice(0, 80),
      question: args.question.slice(0, 1000),
      parentReplyId: args.parentReplyId,
      upvotes: 0,
      answerCount: 0,
      resolved: false,
      createdAt: Date.now(),
    });
  },
});

export const upvote = mutation({
  args: { discussionId: v.id("moduleDiscussions") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to upvote.");
    const doc = await ctx.db.get(args.discussionId);
    if (!doc) return;
    if (doc.userId === userId) throw new Error("Cannot upvote your own post");
    await ctx.db.patch(args.discussionId, { upvotes: doc.upvotes + 1 });
  },
});

export const markResolved = mutation({
  args: { discussionId: v.id("moduleDiscussions") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in.");
    const doc = await ctx.db.get(args.discussionId);
    if (!doc) return;
    const profile = await ctx.db.get(userId);
    const isAdmin = profile?.role === "admin";
    if (!isAdmin && doc.userId !== userId) {
      throw new Error("Only the author or an admin can resolve this.");
    }
    await ctx.db.patch(args.discussionId, { resolved: true });
    if (isAdmin && doc.userId !== userId) {
      await ctx.db.insert("auditLogs", {
        actorId: userId,
        action: "discussion.resolve",
        targetType: "discussion",
        targetId: args.discussionId,
        createdAt: Date.now(),
      });
    }
  },
});
