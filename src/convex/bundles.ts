import { mutation, query, type QueryCtx } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import type { Doc } from "./_generated/dataModel";

type SeedBundle = {
  title: string;
  description: string;
  priceCents: number;
  regularCents: number;
  courseSlugs: string[];
  couponCode: string;
  order: number;
};

// Curated packs. `priceCents` is what the pack costs together; `regularCents`
// is the sum of the included courses booked separately. Booking any included
// course with the bundle's coupon code applies the discount at checkout.
const seedBundles: SeedBundle[] = [
  {
    title: "Business Track",
    description:
      "Run the farm like a business: agribusiness fundamentals, a working Business Model Canvas, and project management for agriculture from scope to handover.",
    priceCents: 15900,
    regularCents: 18700,
    courseSlugs: [
      "agribusiness-fundamentals",
      "business-model-canvas-in-agriculture",
      "managing-an-agriculture-project",
    ],
    couponCode: "BUSINESS15",
    order: 1,
  },
  {
    title: "Crop Care Core",
    description:
      "The three courses every field decision rests on: soil health, reading your soil tests, and scouting pests with real thresholds.",
    priceCents: 12500,
    regularCents: 14700,
    courseSlugs: [
      "soil-health-essentials",
      "reading-soil-tests-and-building-a-fertility-plan",
      "seasonal-scouting-pests-disease-and-thresholds",
    ],
    couponCode: "CROPCARE15",
    order: 2,
  },
];

/** Published bundles with their included courses joined and resolved. */
async function withCourses(ctx: QueryCtx, bundle: Doc<"bundles">) {
  const courses = await ctx.db.query("courses").collect();
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  return {
    ...bundle,
    courses: bundle.courseSlugs
      .map((slug) => bySlug.get(slug))
      .filter((course): course is Doc<"courses"> => course !== undefined),
  };
}


async function mustBeAdmin(ctx: any): Promise<void> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    const bundles = await ctx.db
      .query("bundles")
      .withIndex("by_order")
      .order("asc")
      .collect();
    const visible = bundles.filter((b) => b.published);
    return Promise.all(visible.map((bundle) => withCourses(ctx, bundle)));
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const bundle = await ctx.db
      .query("bundles")
      .withIndex("by_slug")
      .filter((q) => q.eq(q.field("slug"), slug))
      .first();
    if (!bundle || !bundle.published) {
      return null;
    }
    return withCourses(ctx, bundle);
  },
});

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Idempotent seed: inserts any missing bundle without touching existing rows. */
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // Gate: only admins (or unauthenticated cron/bootstrap) may re-run seeding
    // once data exists. Idempotent insert-if-missing, so non-admins are blocked
    // from triggering it on a populated catalog.
    const __uid = await getAuthUserId(ctx);
    if (__uid) {
      const __u = await ctx.db.get(__uid);
      if (__u?.role !== "admin") {
        const __existing = await ctx.db.query("bundles").take(1);
        if (__existing.length > 0) throw new Error("Administrator access required.");
      }
    }
    let inserted = 0;
    for (const bundle of seedBundles) {
      const slug = slugify(bundle.title);
      const existing = await ctx.db
        .query("bundles")
        .withIndex("by_slug")
        .filter((q) => q.eq(q.field("slug"), slug))
        .first();
      if (existing) {
        continue;
      }
      await ctx.db.insert("bundles", {
        ...bundle,
        slug,
        published: true,
      });
      inserted += 1;
    }
    return { seeded: inserted > 0, count: inserted };
  },
});

// ---------------------------------------------------------------------------
// Admin — bundle management
// ---------------------------------------------------------------------------

export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    priceCents: v.number(),
    courseSlugs: v.array(v.string()),
    couponCode: v.string(),
  },
  handler: async (ctx, args) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);
    const count = await ctx.db.query("bundles").collect();
    const courses = await ctx.db.query("courses").collect();
    const bySlug = new Map(courses.map((c) => [c.slug, c]));
    const regularCents = args.courseSlugs.reduce(
      (sum, slug) => sum + (bySlug.get(slug)?.priceCents ?? 0),
      0,
    );
    const bundleId = await ctx.db.insert("bundles", {
      ...args,
      slug: slugify(args.title),
      regularCents,
      published: false,
      order: count.length + 1,
    });
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "bundle.create",
      targetType: "bundle",
      targetId: bundleId,
      details: args.title,
      createdAt: Date.now(),
    });
    return bundleId;
  },
});

export const update = mutation({
  args: {
    id: v.id("bundles"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    priceCents: v.optional(v.number()),
    courseSlugs: v.optional(v.array(v.string())),
    couponCode: v.optional(v.string()),
    published: v.optional(v.boolean()),
  },
  handler: async (ctx, { id, ...patch }) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);
    const bundle = await ctx.db.get(id);
    if (!bundle) {
      throw new Error("Bundle not found.");
    }
    const fields: Record<string, unknown> = {};
    if (patch.title !== undefined) {
      fields.title = patch.title;
      fields.slug = slugify(patch.title);
    }
    if (patch.description !== undefined) fields.description = patch.description;
    if (patch.priceCents !== undefined) fields.priceCents = patch.priceCents;
    if (patch.courseSlugs !== undefined) {
      fields.courseSlugs = patch.courseSlugs;
      const courses = await ctx.db.query("courses").collect();
      const bySlug = new Map(courses.map((c) => [c.slug, c]));
      fields.regularCents = patch.courseSlugs.reduce(
        (sum, slug) => sum + (bySlug.get(slug)?.priceCents ?? 0),
        0,
      );
    }
    if (patch.couponCode !== undefined) fields.couponCode = patch.couponCode;
    if (patch.published !== undefined) fields.published = patch.published;
    await ctx.db.patch(id, fields);
    const auditAction =
      patch.published === true
        ? "bundle.publish"
        : patch.published === false
          ? "bundle.unpublish"
          : "bundle.update";
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: auditAction,
      targetType: "bundle",
      targetId: id,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("bundles") },
  handler: async (ctx, { id }) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);
    await ctx.db.delete(id);
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "bundle.remove",
      targetType: "bundle",
      targetId: id,
      createdAt: Date.now(),
    });
    return id;
  },
});
