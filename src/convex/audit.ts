import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

/** Record an admin action. Admin-only. */
export const log = mutation({
  args: {
    action: v.string(),
    targetType: v.string(),
    targetId: v.optional(v.string()),
    details: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const callerId = await getAuthUserId(ctx);
    if (!callerId) throw new Error("Not signed in.");
    const caller = await ctx.db.get(callerId);
    if (caller?.role !== "admin") throw new Error("Administrator access required.");
    await ctx.db.insert("auditLogs", {
      actorId: callerId,
      action: args.action,
      targetType: args.targetType,
      targetId: args.targetId,
      details: args.details,
      createdAt: Date.now(),
    });
  },
});

/** Recent admin audit entries (admin-only). */
export const list = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const callerId = await getAuthUserId(ctx);
    if (!callerId) return [];
    const caller = await ctx.db.get(callerId);
    if (caller?.role !== "admin") return [];
    const limit = Math.min(args.limit ?? 50, 200);
    return await ctx.db
      .query("auditLogs")
      .withIndex("by_created")
      .order("desc")
      .take(limit);
  },
});
