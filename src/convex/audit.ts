import { internalMutation, mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

const auditArgs = {
  actorId: v.optional(v.id("users")),
  action: v.string(),
  targetType: v.string(),
  targetId: v.optional(v.string()),
  details: v.optional(v.string()),
};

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

/**
 * Internal helper for actions (for example Stripe refunds) that cannot write
 * to the database directly. The caller passes the actor id it already checked.
 */
export const record = internalMutation({
  args: auditArgs,
  handler: async (ctx, args) => {
    await ctx.db.insert("auditLogs", {
      ...args,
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
    const logs = await ctx.db
      .query("auditLogs")
      .withIndex("by_created")
      .order("desc")
      .take(limit);
    return await Promise.all(
      logs.map(async (log) => {
        const actor = log.actorId ? await ctx.db.get(log.actorId) : null;
        return {
          ...log,
          actorName:
            actor?.name?.trim() ||
            (actor?.email ? actor.email.split("@")[0] : null) ||
            (log.actorId ? "Former admin" : "System"),
        };
      }),
    );
  },
});
