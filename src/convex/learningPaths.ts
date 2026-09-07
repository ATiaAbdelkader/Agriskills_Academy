import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Learning Paths: curated sequences of courses that guide students
 * through a specific learning journey (e.g., "Beginner Track",
 * "Farm Management Track").
 */

/** Predefined learning paths for the academy. All slugs are verified
 * against the seedCatalog — a dead slug here renders as an empty path. */
const LEARNING_PATHS = [
  {
    id: "beginner",
    title: "Agricultural Foundations",
    description: "Start here if you're new to agriculture. Build core knowledge in soil, staple crops, scouting, and weather.",
    icon: "🌱",
    color: "term-green",
    courseSlugs: [
      "welcome-to-agriskills-academy",
      "soil-health-essentials",
      "staple-crop-production-maize-rice-cereals",
      "seasonal-scouting-pests-disease-thresholds",
      "irrigation-water-management",
      "agrometeorology-weather-risk",
    ],
    estimatedWeeks: 10,
    difficulty: "beginner",
  },
  {
    id: "farm-management",
    title: "Farm Business Management",
    description: "Learn to run a profitable farm. Covers agribusiness strategy, economics, records, and cooperative organization.",
    icon: "📊",
    color: "term-amber",
    courseSlugs: [
      "agribusiness-fundamentals",
      "business-model-canvas-in-agriculture",
      "agricultural-economics-market-strategy",
      "farm-record-keeping-digital-accounting",
      "farmer-cooperatives-producer-organizations",
    ],
    estimatedWeeks: 10,
    difficulty: "intermediate",
  },
  {
    id: "sustainable",
    title: "Sustainable Agriculture",
    description: "Master practices that restore soil, cycle nutrients, and manage climate risk while staying productive.",
    icon: "♻️",
    color: "term-green",
    courseSlugs: [
      "organic-agriculture-practices",
      "climate-smart-agriculture",
      "regenerative-agriculture-carbon-farming",
      "silvopasture-agroforestry",
      "agroecology-permaculture-design",
      "agrometeorology-weather-risk",
    ],
    estimatedWeeks: 12,
    difficulty: "intermediate",
  },
  {
    id: "livestock",
    title: "Livestock & Animal Science",
    description: "Comprehensive training in animal husbandry — from poultry and small ruminants to a managed dairy herd.",
    icon: "🐄",
    color: "term-amber",
    courseSlugs: [
      "livestock-nutrition-feed-science",
      "poultry-science-egg-production",
      "sheep-goat-production",
      "cattle-dairy-herd-management",
      "milk-dairy-processing",
    ],
    estimatedWeeks: 12,
    difficulty: "intermediate",
  },
  {
    id: "advanced",
    title: "Advanced Agricultural Technology",
    description: "Explore precision agriculture, IoT sensing, ML yield prediction, computer vision, drones, and farm robotics.",
    icon: "🤖",
    color: "term-green",
    courseSlugs: [
      "iot-soil-sensing-smart-data-collection",
      "ai-crop-recommendation-systems",
      "plant-disease-detection-with-deep-learning",
      "smart-agriculture-system-architecture",
      "machine-learning-pipeline-for-agriculture",
      "ai-powered-crop-monitoring",
      "computer-vision-for-pest-disease-detection",
      "drone-technology-in-agriculture",
      "agricultural-robotics-automation",
    ],
    estimatedWeeks: 20,
    difficulty: "advanced",
  },
  {
    id: "horticulture",
    title: "Horticulture & Garden Design",
    description: "Master garden design, plant propagation, and nursery management for beautiful, productive spaces.",
    icon: "🌸",
    color: "term-green",
    courseSlugs: [
      "garden-design-layout",
      "plant-propagation-nursery-management",
      "composting-soil-amendments",
      "beekeeping-pollination-services",
    ],
    estimatedWeeks: 10,
    difficulty: "beginner",
  },
  {
    id: "post-harvest",
    title: "Post-Harvest & Farm Operations",
    description: "Handle, store, and transport produce efficiently. Master machinery, water systems, and food safety.",
    icon: "🚜",
    color: "term-amber",
    courseSlugs: [
      "post-harvest-handling-storage",
      "farm-equipment-machinery-basics",
      "water-harvesting-irrigation-systems",
      "good-agricultural-practices-food-safety",
      "farm-machinery-operation-safety",
    ],
    estimatedWeeks: 10,
    difficulty: "intermediate",
  },
];

/** Get all available learning paths with course details. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const courses = await ctx.db.query("courses").collect();
    const courseBySlug = new Map(courses.map((c) => [c.slug, c]));

    return LEARNING_PATHS.map((path) => ({
      ...path,
      courses: path.courseSlugs
        .map((slug) => {
          const course = courseBySlug.get(slug);
          if (!course) return null;
          return {
            _id: course._id,
            title: course.title,
            slug: course.slug,
            description: course.description,
            category: course.category,
            durationMinutes: course.durationMinutes,
            priceCents: course.priceCents,
            published: course.published,
          };
        })
        .filter(Boolean),
      totalCourses: path.courseSlugs.length,
      availableCourses: path.courseSlugs.filter((slug) => {
        const course = courseBySlug.get(slug);
        return course?.published;
      }).length,
    }));
  },
});

/** Get a single learning path by ID. */
export const get = query({
  args: { pathId: v.string() },
  handler: async (ctx, { pathId }) => {
    const path = LEARNING_PATHS.find((p) => p.id === pathId);
    if (!path) return null;

    const courses = await ctx.db.query("courses").collect();
    const courseBySlug = new Map(courses.map((c) => [c.slug, c]));

    return {
      ...path,
      courses: path.courseSlugs
        .map((slug) => {
          const course = courseBySlug.get(slug);
          if (!course) return null;
          return {
            _id: course._id,
            title: course.title,
            slug: course.slug,
            description: course.description,
            category: course.category,
            durationMinutes: course.durationMinutes,
            priceCents: course.priceCents,
            published: course.published,
          };
        })
        .filter(Boolean),
    };
  },
});

/** Get the signed-in student's progress across all learning paths. */
export const myProgress = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const progress = await ctx.db
      .query("progress")
      .withIndex("by_user_course", (q) => q.eq("userId", userId))
      .collect();

    const completedSlugs = new Set<string>();
    const startedSlugs = new Set<string>();

    const courses = await ctx.db.query("courses").collect();
    const slugByCourseId = new Map(courses.map((c) => [c._id, c.slug]));

    for (const p of progress) {
      const slug = slugByCourseId.get(p.courseId);
      if (!slug) continue;
      if (p.status === "completed") {
        completedSlugs.add(slug);
      } else {
        startedSlugs.add(slug);
      }
    }

    return LEARNING_PATHS.map((path) => {
      const completedInPath = path.courseSlugs.filter((s) => completedSlugs.has(s)).length;
      const startedInPath = path.courseSlugs.filter((s) => startedSlugs.has(s)).length;
      const percent = Math.round((completedInPath / path.courseSlugs.length) * 100);

      return {
        pathId: path.id,
        title: path.title,
        icon: path.icon,
        completedCourses: completedInPath,
        totalCourses: path.courseSlugs.length,
        startedCourses: startedInPath,
        percent,
        status: percent === 100 ? "completed" : startedInPath > 0 ? "in-progress" : "not-started",
      };
    });
  },
});

/** Recommended next path based on completed courses. */
export const recommended = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return LEARNING_PATHS[0]; // Default to beginner path
    }

    const progress = await ctx.db
      .query("progress")
      .withIndex("by_user_course", (q) => q.eq("userId", userId))
      .collect();

    const courses = await ctx.db.query("courses").collect();
    const slugByCourseId = new Map(courses.map((c) => [c._id, c.slug]));
    const completedSlugs = new Set(
      progress
        .filter((p) => p.status === "completed")
        .map((p) => slugByCourseId.get(p.courseId))
        .filter(Boolean) as string[]
    );

    // Find the first path that's not completed
    for (const path of LEARNING_PATHS) {
      const allCompleted = path.courseSlugs.every((s) => completedSlugs.has(s));
      if (!allCompleted) {
        return path;
      }
    }

    return null; // All paths completed!
  },
});
