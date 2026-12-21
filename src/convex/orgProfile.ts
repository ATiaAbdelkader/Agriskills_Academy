import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Organization identity (gap #6, code side): the public issuer profile that
 * backs Open Badges assertions (/api/issuer), the verify page, and any
 * partner-facing material. Editable by admins only; a default profile is
 * returned until an admin customizes it, so nothing breaks before setup.
 */

export const DEFAULT_ORG_PROFILE = {
  key: "org" as const,
  name: "AgriSkills Academy",
  description:
    "Competency-based agriculture training academy issuing verified certificates of completion.",
  websiteUrl: undefined as string | undefined,
  email: undefined as string | undefined,
  phone: undefined as string | undefined,
  logoUrl: undefined as string | undefined,
  address: undefined as string | undefined,
  accreditation: undefined as string | undefined,
  partnerships: undefined as string[] | undefined,
};

/** The current organization profile (public). */
export const get = query({
  args: {},
  handler: async (ctx) => {
    const row = await ctx.db
      .query("orgProfile")
      .withIndex("by_key", (q) => q.eq("key", "org"))
      .first();
    return row ?? DEFAULT_ORG_PROFILE;
  },
});

const optionalString = (value: unknown, max: number) => {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, max) : undefined;
};

/** Create or update the organization profile. Admin-only. */
export const upsert = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    websiteUrl: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    logoUrl: v.optional(v.string()),
    address: v.optional(v.string()),
    accreditation: v.optional(v.string()),
    partnerships: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Sign in required.");
    }
    const user = await ctx.db.get(userId);
    if (user?.role !== "admin") {
      throw new Error("Administrator access required.");
    }

    const name = args.name.trim().slice(0, 120);
    const description = args.description.trim().slice(0, 500);
    if (!name || !description) {
      throw new Error("Name and description are required.");
    }
    const url = (raw: string | undefined, max: number) => {
      const value = optionalString(raw, max);
      if (!value) return undefined;
      if (!/^https?:\/\//i.test(value)) {
        throw new Error(`URLs must start with http:// or https:// (got "${value.slice(0, 40)}")`);
      }
      return value;
    };

    const partnerships = (args.partnerships ?? [])
      .map((p) => p.trim())
      .filter(Boolean)
      .slice(0, 10)
      .map((p) => p.slice(0, 200));

    const doc = {
      key: "org" as const,
      name,
      description: description.slice(0, 500),
      websiteUrl: url(args.websiteUrl, 300),
      email: optionalString(args.email, 200),
      phone: optionalString(args.phone, 40),
      logoUrl: url(args.logoUrl, 300),
      address: optionalString(args.address, 300),
      accreditation: optionalString(args.accreditation, 300),
      partnerships: partnerships.length > 0 ? partnerships : undefined,
    };

    const existing = await ctx.db
      .query("orgProfile")
      .withIndex("by_key", (q) => q.eq("key", "org"))
      .first();
    const profileId = existing
      ? (await ctx.db.patch(existing._id, doc), existing._id)
      : await ctx.db.insert("orgProfile", doc);
    await ctx.db.insert("auditLogs", {
      actorId: userId,
      action: "orgProfile.update",
      targetType: "orgProfile",
      targetId: profileId,
      details: name,
      createdAt: Date.now(),
    });
    return profileId;
  },
});
