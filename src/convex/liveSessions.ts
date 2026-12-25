import { mutation, query, type MutationCtx, type QueryCtx } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { courseId: v.optional(v.id("courses")) },
  handler: async (ctx, args) => {
    if (args.courseId) {
      return await ctx.db
        .query("liveSessions")
        .withIndex("by_course", (q) => q.eq("courseId", args.courseId!))
        .order("desc")
        .collect();
    }
    return await ctx.db.query("liveSessions").order("desc").collect();
  },
});

export const upcoming = query({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    return await ctx.db
      .query("liveSessions")
      .withIndex("by_startsAt", (q) => q.gte("startsAt", now))
      .order("asc")
      .collect();
  },
});

export const get = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.sessionId);
  },
});

export const rsvpCount = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const rsvps = await ctx.db
      .query("liveSessionRsvps")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();
    return {
      total: rsvps.length,
      attended: rsvps.filter((r) => r.status === "attended").length,
    };
  },
});

export const myRsvps = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query("liveSessionRsvps")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
  },
});

async function requireAdmin(ctx: MutationCtx | QueryCtx): Promise<Doc<"users">> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
  return caller as Doc<"users">;
}

export const create = mutation({
  args: {
    courseId: v.id("courses"),
    title: v.string(),
    description: v.optional(v.string()),
    instructorName: v.string(),
    startsAt: v.number(),
    durationMinutes: v.number(),
    capacity: v.number(),
    meetingUrl: v.optional(v.string()),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const caller = await requireAdmin(ctx);
    const instructorId = caller._id;
    const instructorName = caller?.name?.trim() || args.instructorName || "Instructor";

    const sessionId = await ctx.db.insert("liveSessions", {
      courseId: args.courseId,
      title: args.title.slice(0, 200),
      description: args.description,
      instructorId,
      instructorName: instructorName.slice(0, 80),
      startsAt: args.startsAt,
      durationMinutes: args.durationMinutes,
      capacity: Math.min(Math.max(args.capacity, 1), 1000),
      meetingUrl: args.meetingUrl,
      tags: args.tags,
      status: "scheduled",
      createdAt: Date.now(),
    });
    await ctx.db.insert("auditLogs", {
      actorId: caller._id,
      action: "liveSession.create",
      targetType: "liveSession",
      targetId: sessionId,
      details: args.title.slice(0, 200),
      createdAt: Date.now(),
    });
    return sessionId;
  },
});

export const rsvp = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to register.");

    const existing = await ctx.db
      .query("liveSessionRsvps")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();
    const session = await ctx.db.get(args.sessionId);
    if (!session) throw new Error("Session not found");
    if (existing.length >= session.capacity) throw new Error("Session is full");

    const alreadyRsvped = existing.find((r) => r.userId === userId);
    if (alreadyRsvped) throw new Error("Already registered");

    return await ctx.db.insert("liveSessionRsvps", {
      sessionId: args.sessionId,
      userId,
      status: "registered",
      createdAt: Date.now(),
    });
  },
});

export const markAttended = mutation({
  args: { sessionId: v.id("liveSessions"), userId: v.id("users") },
  handler: async (ctx, args) => {
    const caller = await requireAdmin(ctx);
    const rsvp = await ctx.db
      .query("liveSessionRsvps")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();
    const entry = rsvp.find((r) => r.userId === args.userId);
    if (entry) {
      await ctx.db.patch(entry._id, { status: "attended" });
    }
    await ctx.db.insert("auditLogs", {
      actorId: caller._id,
      action: "liveSession.markAttended",
      targetType: "liveSession",
      targetId: args.sessionId,
      details: args.userId,
      createdAt: Date.now(),
    });
  },
});

export const addRecording = mutation({
  args: { sessionId: v.id("liveSessions"), recordingUrl: v.string() },
  handler: async (ctx, args) => {
    const caller = await requireAdmin(ctx);
    await ctx.db.patch(args.sessionId, { recordingUrl: args.recordingUrl });
    await ctx.db.insert("auditLogs", {
      actorId: caller._id,
      action: "liveSession.addRecording",
      targetType: "liveSession",
      targetId: args.sessionId,
      createdAt: Date.now(),
    });
  },
});
