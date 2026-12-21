import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";


async function mustBeAdmin(ctx: any): Promise<void> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
}

export const getActive = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("certificateTemplates")
      .withIndex("by_active", (q) => q.eq("active", true))
      .first();
  },
});

export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("certificateTemplates").collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    primaryColor: v.string(),
    accentColor: v.string(),
    logoUrl: v.optional(v.string()),
    borderStyle: v.union(
      v.literal("classic"),
      v.literal("modern"),
      v.literal("botanical"),
      v.literal("minimal")
    ),
    fontFamily: v.string(),
  },
  handler: async (ctx, args) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);
    // Deactivate all existing templates first
    const existing = await ctx.db.query("certificateTemplates").collect();
    for (const t of existing) {
      await ctx.db.patch(t._id, { active: false });
    }
    const templateId = await ctx.db.insert("certificateTemplates", {
      ...args,
      active: true,
    });
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "certTemplate.create",
      targetType: "certTemplate",
      targetId: templateId,
      details: args.name,
      createdAt: Date.now(),
    });
    return templateId;
  },
});

export const update = mutation({
  args: {
    templateId: v.id("certificateTemplates"),
    name: v.optional(v.string()),
    primaryColor: v.optional(v.string()),
    accentColor: v.optional(v.string()),
    logoUrl: v.optional(v.string()),
    borderStyle: v.optional(
      v.union(
        v.literal("classic"),
        v.literal("modern"),
        v.literal("botanical"),
        v.literal("minimal")
      )
    ),
    fontFamily: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);
    const { templateId, ...fields } = args;
    const filtered = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== undefined)
    );
    await ctx.db.patch(templateId, filtered);
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "certTemplate.update",
      targetType: "certTemplate",
      targetId: templateId,
      createdAt: Date.now(),
    });
  },
});

// Seed default template
export const seedTemplate = mutation({
  args: {},
  handler: async (ctx) => {
    const __uid = await getAuthUserId(ctx);
    if (__uid) {
      const __u = await ctx.db.get(__uid);
      if (__u?.role !== "admin") {
        const __existing = await ctx.db.query("certificateTemplates").first();
        if (__existing) throw new Error("Administrator access required.");
      }
    }
    const existing = await ctx.db.query("certificateTemplates").first();
    if (existing) return "already seeded";
    return await ctx.db.insert("certificateTemplates", {
      name: "Classic Green",
      primaryColor: "#2d5016",
      accentColor: "#8bc34a",
      borderStyle: "classic",
      fontFamily: "serif",
      active: true,
    });
  },
});
