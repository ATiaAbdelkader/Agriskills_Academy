import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const myWishlist = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query("wishlists")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
  },
});

export const isWishlisted = query({
  args: { courseId: v.id("courses") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return false;
    const item = await ctx.db
      .query("wishlists")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("courseId"), args.courseId))
      .first();
    return item ? true : false;
  },
});

export const toggle = mutation({
  args: { courseId: v.id("courses") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to save courses.");

    const existing = await ctx.db
      .query("wishlists")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("courseId"), args.courseId))
      .first();
    if (existing) {
      await ctx.db.delete(existing._id);
      return false;
    }
    await ctx.db.insert("wishlists", {
      userId,
      courseId: args.courseId,
      createdAt: Date.now(),
    });
    return true;
  },
});

export const recentReviews = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const reviews = await ctx.db.query("reviews").order("desc").take(args.limit ?? 20);
    const results = await Promise.all(
      reviews.map(async (r) => {
        const course = await ctx.db.get(r.courseId);
        const user = await ctx.db.get(r.userId);
        return {
          ...r,
          courseName: course?.title ?? "Unknown",
          courseSlug: course?.slug ?? "",
          userName: user?.name ?? "Anonymous",
          userImage: user?.image,
        };
      })
    );
    return results;
  },
});
