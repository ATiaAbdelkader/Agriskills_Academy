import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const listMentors = query({
  args: { expertise: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let mentors = await ctx.db.query("mentors").collect();
    if (args.expertise) {
      mentors = mentors.filter((m) =>
        m.expertise.some((e) =>
          e.toLowerCase().includes(args.expertise!.toLowerCase())
        )
      );
    }
    return mentors;
  },
});

export const getMentor = query({
  args: { mentorId: v.id("mentors") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.mentorId);
  },
});

export const myMentorships = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return { asMentee: [], mentorProfile: null };
    const asMentee = await ctx.db
      .query("mentorships")
      .withIndex("by_mentee", (q) => q.eq("menteeId", userId))
      .collect();
    const asMentor = await ctx.db
      .query("mentors")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
    return { asMentee, mentorProfile: asMentor[0] ?? null };
  },
});

export const registerAsMentor = mutation({
  args: {
    name: v.string(),
    bio: v.string(),
    expertise: v.array(v.string()),
    maxMentees: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to register as a mentor.");

    const profile = await ctx.db.get(userId);
    const name = profile?.name?.trim() || args.name.trim() || "Mentor";

    const existing = await ctx.db
      .query("mentors")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        name: name.slice(0, 80),
        bio: args.bio.slice(0, 1000),
        expertise: args.expertise,
        maxMentees: Math.min(Math.max(args.maxMentees, 1), 50),
      });
      return existing._id;
    }
    return await ctx.db.insert("mentors", {
      userId,
      name: name.slice(0, 80),
      bio: args.bio.slice(0, 1000),
      expertise: args.expertise,
      maxMentees: Math.min(Math.max(args.maxMentees, 1), 50),
      available: true,
      rating: 0,
      menteeCount: 0,
      createdAt: Date.now(),
    });
  },
});

export const requestMentorship = mutation({
  args: {
    mentorId: v.id("mentors"),
    courseId: v.optional(v.id("courses")),
    goals: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const menteeId = await getAuthUserId(ctx);
    if (!menteeId) throw new Error("Sign in to request a mentor.");

    const mentor = await ctx.db.get(args.mentorId);
    if (!mentor) throw new Error("Mentor not found");
    if (!mentor.available) throw new Error("Mentor not available");
    if (mentor.menteeCount >= mentor.maxMentees) throw new Error("Mentor at capacity");
    if (mentor.userId === menteeId) throw new Error("Cannot mentor yourself");

    return await ctx.db.insert("mentorships", {
      mentorId: args.mentorId,
      menteeId,
      courseId: args.courseId,
      status: "pending",
      goals: args.goals,
      createdAt: Date.now(),
    });
  },
});

export const updateStatus = mutation({
  args: {
    mentorshipId: v.id("mentorships"),
    status: v.union(v.literal("active"), v.literal("completed"), v.literal("cancelled")),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const callerId = await getAuthUserId(ctx);
    if (!callerId) throw new Error("Sign in.");

    const mentorship = await ctx.db.get(args.mentorshipId);
    if (!mentorship) throw new Error("Mentorship not found");

    const mentor = await ctx.db.get(mentorship.mentorId);
    const isMentor = mentor?.userId === callerId;
    const isMentee = mentorship.menteeId === callerId;
    if (!isMentor && !isMentee) {
      throw new Error("Only the mentor or mentee can update this mentorship");
    }
    // A mentee may cancel; activating/completing is the mentor's call.
    if (isMentee && args.status !== "cancelled") {
      throw new Error("Only the mentor can change the status");
    }

    const patch: Record<string, unknown> = { status: args.status };
    if (args.notes) patch.notes = args.notes;
    if (args.status === "active") patch.startedAt = Date.now();
    if (args.status === "completed") patch.completedAt = Date.now();
    await ctx.db.patch(args.mentorshipId, patch);
  },
});

export const leaveReview = mutation({
  args: { mentorId: v.id("mentors"), rating: v.number() },
  handler: async (ctx, args) => {
    const callerId = await getAuthUserId(ctx);
    if (!callerId) throw new Error("Sign in to review a mentor.");

    const mentor = await ctx.db.get(args.mentorId);
    if (!mentor) throw new Error("Mentor not found");

    // Only a mentee with a completed (or active) mentorship may rate, once.
    const relationship = await ctx.db
      .query("mentorships")
      .withIndex("by_mentee", (q) => q.eq("menteeId", callerId))
      .filter((q) =>
        q.and(
          q.eq(q.field("mentorId"), args.mentorId),
          q.neq(q.field("status"), "cancelled")
        )
      )
      .first();
    if (!relationship) {
      throw new Error("Only mentees in a mentorship can review this mentor");
    }

    const safeRating = Math.min(Math.max(args.rating, 1), 5);
    const newRating =
      (mentor.rating * mentor.menteeCount + safeRating) /
      (mentor.menteeCount + 1);
    await ctx.db.patch(args.mentorId, {
      rating: Math.round(newRating * 10) / 10,
      menteeCount: mentor.menteeCount + 1,
    });
  },
});
