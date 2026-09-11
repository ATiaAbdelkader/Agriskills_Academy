import { internalMutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Cached AI course-content translations (gap #1 from PLATFORM_RATING.md).
 * The AI action lives in contentTranslationsAi.ts ("use node"); this file
 * holds the reactive read + the write endpoints only mutations can provide.
 */

/** All cached translations for one course in one locale. */
export const getForCourse = query({
  args: { courseId: v.id("courses"), locale: v.string() },
  handler: async (ctx, { courseId, locale }) => {
    return ctx.db
      .query("contentTranslations")
      .withIndex("by_course_locale", (q) =>
        q.eq("courseId", courseId).eq("locale", locale),
      )
      .collect();
  },
});

/** How much of a course is already translated (cache-coverage badge). */
export const coverage = query({
  args: { courseId: v.id("courses"), locale: v.string() },
  handler: async (ctx, { courseId, locale }) => {
    const rows = await ctx.db
      .query("contentTranslations")
      .withIndex("by_course_locale", (q) =>
        q.eq("courseId", courseId).eq("locale", locale),
      )
      .collect();
    return {
      hasCourseMeta: rows.some((r) => r.scope === "course"),
      moduleScopes: rows.filter((r) => r.scope.startsWith("module:")).length,
    };
  },
});

/** Internal write used by the AI action after a successful translation. */
export const putInternal = internalMutation({
  args: {
    courseId: v.id("courses"),
    locale: v.string(),
    scope: v.string(),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    module: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("contentTranslations")
      .withIndex("by_course_locale", (q) =>
        q.eq("courseId", args.courseId).eq("locale", args.locale),
      )
      .filter((q) => q.eq(q.field("scope"), args.scope))
      .first();
    const doc = {
      courseId: args.courseId,
      locale: args.locale,
      scope: args.scope,
      title: args.title,
      description: args.description,
      category: args.category,
      module: args.module,
    };
    if (existing) {
      await ctx.db.patch(existing._id, doc);
      return existing._id;
    }
    return ctx.db.insert("contentTranslations", doc);
  },
});
