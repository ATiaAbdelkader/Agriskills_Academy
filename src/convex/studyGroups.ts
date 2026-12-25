import { mutation, query, type MutationCtx, type QueryCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { courseId: v.optional(v.id("courses")) },
  handler: async (ctx, args) => {
    if (args.courseId) {
      return await ctx.db
        .query("studyGroups")
        .withIndex("by_course", (q) => q.eq("courseId", args.courseId))
        .collect();
    }
    return await ctx.db.query("studyGroups").collect();
  },
});

async function isMember(ctx: MutationCtx | QueryCtx, groupId: Id<"studyGroups">, userId: Id<"users">): Promise<boolean> {
  const membership = await ctx.db
    .query("studyGroupMembers")
    .withIndex("by_group", (q) => q.eq("groupId", groupId))
    .filter((q) => q.eq(q.field("userId"), userId))
    .first();
  return membership !== null;
}

export const myGroups = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const memberships = await ctx.db
      .query("studyGroupMembers")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
    const groups = await Promise.all(
      memberships.map((m) => ctx.db.get(m.groupId))
    );
    return groups.filter(Boolean);
  },
});

export const getMessages = query({
  args: { groupId: v.id("studyGroups") },
  handler: async (ctx, args) => {
    const group = await ctx.db.get(args.groupId);
    if (!group) return [];
    const userId = await getAuthUserId(ctx);
    if (!group.isPublic) {
      if (!userId || !(await isMember(ctx, args.groupId, userId))) {
        return [];
      }
    }
    return await ctx.db
      .query("studyGroupMessages")
      .withIndex("by_group", (q) => q.eq("groupId", args.groupId))
      .order("desc")
      .take(100);
  },
});

export const create = mutation({
  args: {
    creatorName: v.string(),
    name: v.string(),
    description: v.string(),
    courseId: v.optional(v.id("courses")),
    maxMembers: v.number(),
    isPublic: v.boolean(),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const creatorId = await getAuthUserId(ctx);
    if (!creatorId) throw new Error("Sign in to create a study group.");

    const profile = await ctx.db.get(creatorId);
    const creatorName =
      profile?.name?.trim() || args.creatorName.trim() || "Student";

    const groupId = await ctx.db.insert("studyGroups", {
      name: args.name.slice(0, 120),
      description: args.description.slice(0, 1000),
      courseId: args.courseId,
      creatorId,
      creatorName: creatorName.slice(0, 80),
      maxMembers: Math.min(Math.max(args.maxMembers, 2), 200),
      isPublic: args.isPublic,
      tags: args.tags,
      memberCount: 1,
      createdAt: Date.now(),
    });
    await ctx.db.insert("studyGroupMembers", {
      groupId,
      userId: creatorId,
      name: creatorName.slice(0, 80),
      role: "owner",
      joinedAt: Date.now(),
    });
    return groupId;
  },
});

export const join = mutation({
  args: {
    groupId: v.id("studyGroups"),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to join a study group.");

    const group = await ctx.db.get(args.groupId);
    if (!group) throw new Error("Group not found");
    if (group.memberCount >= group.maxMembers) throw new Error("Group is full");

    const existing = await ctx.db
      .query("studyGroupMembers")
      .withIndex("by_group", (q) => q.eq("groupId", args.groupId))
      .filter((q) => q.eq(q.field("userId"), userId))
      .first();
    if (existing) {
      throw new Error("Already a member");
    }

    const profile = await ctx.db.get(userId);
    const memberName = profile?.name?.trim() || args.name.trim() || "Student";

    await ctx.db.insert("studyGroupMembers", {
      groupId: args.groupId,
      userId,
      name: memberName.slice(0, 80),
      role: "member",
      joinedAt: Date.now(),
    });
    await ctx.db.patch(args.groupId, { memberCount: group.memberCount + 1 });
  },
});

export const sendMessage = mutation({
  args: {
    groupId: v.id("studyGroups"),
    authorName: v.string(),
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to send a message.");
    if (!(await isMember(ctx, args.groupId, userId))) {
      throw new Error("Join the group before posting.");
    }

    const profile = await ctx.db.get(userId);
    const authorName =
      profile?.name?.trim() || args.authorName.trim() || "Student";

    return await ctx.db.insert("studyGroupMessages", {
      groupId: args.groupId,
      userId,
      authorName: authorName.slice(0, 80),
      text: args.text.slice(0, 2000),
      createdAt: Date.now(),
    });
  },
});
