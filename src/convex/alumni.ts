import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

/** Create or update the signed-in user's alumni profile */
export const upsertProfile = mutation({
  args: {
    name: v.string(),
    graduationYear: v.number(),
    completedCourses: v.array(v.string()),
    expertise: v.array(v.string()),
    bio: v.string(),
    availableForMentoring: v.boolean(),
    linkedinUrl: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to create an alumni profile.");

    const existing = await ctx.db.query("alumniProfiles").withIndex("by_user", (q) => q.eq("userId", userId)).first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        name: args.name.slice(0, 80),
        graduationYear: args.graduationYear,
        completedCourses: args.completedCourses,
        expertise: args.expertise,
        bio: args.bio.slice(0, 1000),
        availableForMentoring: args.availableForMentoring,
        linkedinUrl: args.linkedinUrl,
        location: args.location,
      });
      return existing._id;
    }
    return await ctx.db.insert("alumniProfiles", {
      userId,
      name: args.name.slice(0, 80),
      graduationYear: args.graduationYear,
      completedCourses: args.completedCourses,
      expertise: args.expertise,
      bio: args.bio.slice(0, 1000),
      availableForMentoring: args.availableForMentoring,
      linkedinUrl: args.linkedinUrl,
      location: args.location,
      createdAt: Date.now(),
    });
  },
});

/** The signed-in user's own alumni profile */
export const myProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db.query("alumniProfiles").withIndex("by_user", (q) => q.eq("userId", userId)).first();
  },
});

/** Get an alumni profile (public directory lookup) */
export const getProfile = query({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) =>
    ctx.db.query("alumniProfiles").withIndex("by_user", (q) => q.eq("userId", userId)).first(),
});

/** List alumni (public directory) */
export const directory = query({
  args: { year: v.optional(v.number()), availableOnly: v.optional(v.boolean()) },
  handler: async (ctx, { year, availableOnly }) => {
    let results = year
      ? await ctx.db.query("alumniProfiles").withIndex("by_year", (q) => q.eq("graduationYear", year)).collect()
      : await ctx.db.query("alumniProfiles").collect();
    if (availableOnly) results = results.filter((r) => r.availableForMentoring);
    return results;
  },
});
