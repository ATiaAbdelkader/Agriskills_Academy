import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

/** Get all available micro-credentials */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const creds = await ctx.db.query("microCredentials").withIndex("by_active", (q) => q.eq("active", true)).collect();
    const allComps = await ctx.db.query("competencies").collect();
    const compMap = new Map(allComps.map((c) => [c._id, c.name]));
    return creds.map((c) => ({
      ...c,
      competencyNames: c.requiredCompetencies.map((id) => compMap.get(id) ?? "Unknown"),
    }));
  },
});

/** The signed-in user's earned micro-credentials */
export const myCredentials = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const earned = await ctx.db.query("userMicroCredentials").withIndex("by_user", (q) => q.eq("userId", userId)).collect();
    const credIds = earned.map((e) => e.credentialId);
    const creds = await Promise.all(credIds.map((id) => ctx.db.get(id)));
    return earned.map((e, i) => ({ ...e, credential: creds[i] }));
  },
});

/** Auto-check and award micro-credentials for the signed-in user */
export const checkAndAward = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Sign in to earn credentials.");

    const creds = await ctx.db.query("microCredentials").withIndex("by_active", (q) => q.eq("active", true)).collect();
    const userComps = await ctx.db.query("userCompetencies").withIndex("by_user", (q) => q.eq("userId", userId)).collect();
    const compLevelMap = new Map(userComps.map((uc) => [uc.competencyId, uc.level]));
    const alreadyEarned = await ctx.db.query("userMicroCredentials").withIndex("by_user", (q) => q.eq("userId", userId)).collect();
    const earnedSet = new Set(alreadyEarned.map((e) => e.credentialId));
    const newAwards: string[] = [];

    for (const cred of creds) {
      if (earnedSet.has(cred._id)) continue;
      const meetsAll = cred.requiredCompetencies.every(
        (compId) => (compLevelMap.get(compId) ?? 0) >= cred.requiredLevel
      );
      if (meetsAll) {
        await ctx.db.insert("userMicroCredentials", {
          userId,
          credentialId: cred._id,
          earnedAt: Date.now(),
          verified: true,
        });
        newAwards.push(cred.name);
        // Bonus points
        const stats = await ctx.db.query("userStats").withIndex("by_user", (q) => q.eq("userId", userId)).first();
        if (stats) await ctx.db.patch(stats._id, { points: stats.points + 100, updatedAt: Date.now() });
      }
    }
    return { newAwards };
  },
});

/** Seed micro-credentials */
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const __uid = await getAuthUserId(ctx);
    if (__uid) {
      const __u = await ctx.db.get(__uid);
      if (__u?.role !== "admin") {
        const __existing = await ctx.db.query("microCredentials").take(1);
        if (__existing.length > 0) throw new Error("Administrator access required.");
      }
    }
    const existing = await ctx.db.query("microCredentials").take(1);
    if (existing.length > 0) return { seeded: false };

    const allComps = await ctx.db.query("competencies").collect();
    const compByName = new Map(allComps.map((c) => [c.name, c._id]));

    const creds = [
      {
        name: "Soil Health Specialist",
        category: "Soil",
        description: "Mastered soil analysis, fertility, and composting",
        icon: "🪱",
        color: "#8B5A2B",
        requiredCompetencies: ["Soil Analysis", "Plant Nutrition", "Composting"],
        requiredLevel: 3,
        active: true,
      },
      {
        name: "Water Steward",
        category: "Water",
        description: "Efficient irrigation and water conservation",
        icon: "💧",
        color: "#1E7FA3",
        requiredCompetencies: ["Irrigation Systems", "Water Conservation"],
        requiredLevel: 3,
        active: true,
      },
      {
        name: "Precision Ag Operator",
        category: "AgTech",
        description: "Proficient in IoT, data analysis, and AI for farming",
        icon: "📡",
        color: "#2E7D32",
        requiredCompetencies: ["IoT & Sensors", "Data Analysis", "AI & Machine Learning"],
        requiredLevel: 2,
        active: true,
      },
      {
        name: "Agri-Business Manager",
        category: "Business",
        description: "Skilled in markets, finance, and planning",
        icon: "📊",
        color: "#B8860B",
        requiredCompetencies: ["Market Analysis", "Farm Financial Planning"],
        requiredLevel: 3,
        active: true,
      },
    ];

    for (const cred of creds) {
      const missing = cred.requiredCompetencies.filter((name) => !compByName.has(name));
      if (missing.length > 0) continue; // skip creds whose competencies haven't been seeded yet

      await ctx.db.insert("microCredentials", {
        name: cred.name,
        description: cred.description,
        category: cred.category,
        icon: cred.icon,
        color: cred.color,
        requiredCompetencies: cred.requiredCompetencies.map((name) => compByName.get(name)!),
        requiredLevel: cred.requiredLevel,
        active: cred.active,
        createdAt: Date.now(),
      });
    }
    return { seeded: true };
  },
});
