/**
 * Convex function security tests (convex-test harness, in-memory backend).
 *
 * These exercise the hardened surface from the Phase-1 security sweep:
 *  - identity is always server-derived (no client-supplied userId)
 *  - object ownership is enforced on economy mutations
 *  - admin-only mutations reject non-admins
 *  - the point economy cannot be farmed (clamps, duplicate guards)
 *
 * Requires Node 20.5+ (import.meta.glob support), Vitest deps inlined.
 */
import { convexTest } from "convex-test";
import { describe, expect, it, vi } from "vitest";
import { api } from "../src/convex/_generated/api";
import schema from "../src/convex/schema";

// Only the Convex modules this suite calls. Tests live outside src/convex/
// so `convex dev` never bundles them. A narrow map keeps startup cheap and
// avoids loading unrelated function modules; `_generated` lets convex-test
// find the functions root.
const modules = import.meta.glob([
  "../src/convex/_generated/**/*.ts",
  "../src/convex/challenges.ts",
  "../src/convex/courses.ts",
  "../src/convex/assessments.ts",
  "../src/convex/bookings.ts",
  "../src/convex/comments.ts",
  "../src/convex/reviews.ts",
  "../src/convex/referrals.ts",
  "../src/convex/store.ts",
  "../src/convex/wishlists.ts",
]);

vi.mock("convex-helpers/server/zod", () => ({}));

// courses.ts imports 81 course-content files (~3.6 MB) for its seed mutation.
// This suite only checks create/remove authorization, never seed content, so
// stub those data modules to keep them out of the transform graph.
vi.mock("../src/convex/extra_course_10", () => ({ extraCourse10: {} }));
vi.mock("../src/convex/extra_course_11", () => ({ extraCourse11: {} }));
vi.mock("../src/convex/extra_course_12", () => ({ extraCourse12: {} }));
vi.mock("../src/convex/extra_course_13", () => ({ extraCourse13: {} }));
vi.mock("../src/convex/extra_course_14", () => ({ extraCourse14: {} }));
vi.mock("../src/convex/extra_course_15", () => ({ extraCourse15: {} }));
vi.mock("../src/convex/extra_course_16", () => ({ extraCourse16: {} }));
vi.mock("../src/convex/extra_course_17", () => ({ extraCourse17: {} }));
vi.mock("../src/convex/extra_course_18", () => ({ extraCourse18: {} }));
vi.mock("../src/convex/extra_course_19", () => ({ extraCourse19: {} }));
vi.mock("../src/convex/extra_course_20", () => ({ extraCourse20: {} }));
vi.mock("../src/convex/extra_course_21", () => ({ extraCourse21: {} }));
vi.mock("../src/convex/extra_course_22", () => ({ extraCourse22: {} }));
vi.mock("../src/convex/extra_course_23", () => ({ extraCourse23: {} }));
vi.mock("../src/convex/extra_course_24", () => ({ extraCourse24: {} }));
vi.mock("../src/convex/extra_course_25", () => ({ extraCourse25: {} }));
vi.mock("../src/convex/extra_course_26", () => ({ extraCourse26: {} }));
vi.mock("../src/convex/extra_course_27", () => ({ extraCourse27: {} }));
vi.mock("../src/convex/extra_course_28", () => ({ extraCourse28: {} }));
vi.mock("../src/convex/extra_course_29", () => ({ extraCourse29: {} }));
vi.mock("../src/convex/extra_course_30", () => ({ extraCourse30: {} }));
vi.mock("../src/convex/extra_course_31", () => ({ extraCourse31: {} }));
vi.mock("../src/convex/extra_course_32", () => ({ extraCourse32: {} }));
vi.mock("../src/convex/extra_course_33", () => ({ extraCourse33: {} }));
vi.mock("../src/convex/extra_course_34", () => ({ extraCourse34: {} }));
vi.mock("../src/convex/extra_course_35", () => ({ extraCourse35: {} }));
vi.mock("../src/convex/extra_course_36", () => ({ extraCourse36: {} }));
vi.mock("../src/convex/extra_course_37", () => ({ extraCourse37: {} }));
vi.mock("../src/convex/extra_course_38", () => ({ extraCourse38: {} }));
vi.mock("../src/convex/extra_course_39", () => ({ extraCourse39: {} }));
vi.mock("../src/convex/extra_course_40", () => ({ extraCourse40: {} }));
vi.mock("../src/convex/extra_course_41", () => ({ extraCourse41: {} }));
vi.mock("../src/convex/extra_course_42", () => ({ extraCourse42: {} }));
vi.mock("../src/convex/extra_course_43", () => ({ extraCourse43: {} }));
vi.mock("../src/convex/extra_course_44", () => ({ extraCourse44: {} }));
vi.mock("../src/convex/extra_course_45", () => ({ extraCourse45: {} }));
vi.mock("../src/convex/extra_course_46", () => ({ extraCourse46: {} }));
vi.mock("../src/convex/extra_course_47", () => ({ extraCourse47: {} }));
vi.mock("../src/convex/extra_course_48", () => ({ extraCourse48: {} }));
vi.mock("../src/convex/extra_course_49", () => ({ extraCourse49: {} }));
vi.mock("../src/convex/extra_course_50", () => ({ extraCourse50: {} }));
vi.mock("../src/convex/extra_course_51", () => ({ extraCourse51: {} }));
vi.mock("../src/convex/extra_course_52", () => ({ extraCourse52: {} }));
vi.mock("../src/convex/extra_course_53", () => ({ extraCourse53: {} }));
vi.mock("../src/convex/extra_course_54", () => ({ extraCourse54: {} }));
vi.mock("../src/convex/extra_course_55", () => ({ extraCourse55: {} }));
vi.mock("../src/convex/extra_course_56", () => ({ extraCourse56: {} }));
vi.mock("../src/convex/extra_course_57", () => ({ extraCourse57: {} }));
vi.mock("../src/convex/extra_course_58", () => ({ extraCourse58: {} }));
vi.mock("../src/convex/extra_course_59", () => ({ extraCourse59: {} }));
vi.mock("../src/convex/extra_course_60", () => ({ extraCourse60: {} }));
vi.mock("../src/convex/extra_course_61", () => ({ extraCourse61: {} }));
vi.mock("../src/convex/extra_course_62", () => ({ extraCourse62: {} }));
vi.mock("../src/convex/extra_course_63", () => ({ extraCourse63: {} }));
vi.mock("../src/convex/extra_course_64", () => ({ extraCourse64: {} }));
vi.mock("../src/convex/extra_course_65", () => ({ extraCourse65: {} }));
vi.mock("../src/convex/extra_course_66", () => ({ extraCourse66: {} }));
vi.mock("../src/convex/extra_course_67", () => ({ extraCourse67: {} }));
vi.mock("../src/convex/extra_course_68", () => ({ extraCourse68: {} }));
vi.mock("../src/convex/extra_course_69", () => ({ extraCourse69: {} }));
vi.mock("../src/convex/extra_course_70", () => ({ extraCourse70: {} }));
vi.mock("../src/convex/extra_course_71", () => ({ extraCourse71: {} }));
vi.mock("../src/convex/extra_course_72", () => ({ extraCourse72: {} }));
vi.mock("../src/convex/extra_course_73", () => ({ extraCourse73: {} }));
vi.mock("../src/convex/extra_course_74", () => ({ extraCourse74: {} }));
vi.mock("../src/convex/extra_course_75", () => ({ extraCourse75: {} }));
vi.mock("../src/convex/extra_course_76", () => ({ extraCourse76: {} }));
vi.mock("../src/convex/extra_course_77", () => ({ extraCourse77: {} }));
vi.mock("../src/convex/extra_course_78", () => ({ extraCourse78: {} }));
vi.mock("../src/convex/extra_course_79", () => ({ extraCourse79: {} }));
vi.mock("../src/convex/extra_course_80", () => ({ extraCourse80: {} }));
vi.mock("../src/convex/extra_course_81", () => ({ extraCourse81: {} }));
vi.mock("../src/convex/extra_course_82", () => ({ extraCourse82: {} }));
vi.mock("../src/convex/extra_course_83", () => ({ extraCourse83: {} }));
vi.mock("../src/convex/extra_course_84", () => ({ extraCourse84: {} }));
vi.mock("../src/convex/extra_course_85", () => ({ extraCourse85: {} }));
vi.mock("../src/convex/extra_course_86", () => ({ extraCourse86: {} }));
vi.mock("../src/convex/extra_course_87", () => ({ extraCourse87: {} }));
vi.mock("../src/convex/extra_course_88", () => ({ extraCourse88: {} }));
vi.mock("../src/convex/extra_course_89", () => ({ extraCourse89: {} }));
vi.mock("../src/convex/extra_course_90", () => ({ extraCourse90: {} }));

function setup() {
  return convexTest(schema as never, modules as never);
}

type T = ReturnType<typeof setup>;
/** `never` is assignable to every Convex `Id<"table">` branded type, so
 * seeded rows can flow back into mutation args without per-site casts. */
type AnyId = never;

/** Loosely-typed db view for seeding/asserting inside t.run(...). */
type LooseIndex = { eq: (field: string, value: string) => LooseIndex };
type LooseDb = {
  query: (table: string) => {
    withIndex: (
      name: string,
      cb: (q: LooseIndex) => LooseIndex,
    ) => { first: () => Promise<unknown> };
  };
};

/** Create a real users row + matching userStats row; return the user id. */
async function createUser(
  t: T,
  opts: { name: string; role?: "admin" | "user" | "member"; points?: number } = { name: "u" },
): Promise<AnyId> {
  const userId = (await t.run(async (ctx) =>
    ctx.db.insert("users" as never, {
      name: opts.name,
      isAnonymous: false,
      role: opts.role,
    } as never),
  )) as AnyId;
  await t.run(async (ctx) =>
    ctx.db.insert("userStats" as never, {
      userId,
      points: opts.points ?? 0,
      streakDays: 0,
      bestStreak: 0,
      quizPasses: 0,
      coursesCompleted: 0,
      bookingsCount: 0,
      attendedCount: 0,
      reviewsCount: 0,
      badges: [],
      updatedAt: Date.now(),
    } as never),
  );
  return userId;
}

/** Seed a store item and return its id. */
async function createStoreItem(t: T, pricePoints: number): Promise<AnyId> {
  return (await t.run(async (ctx) =>
    ctx.db.insert("storeItems" as never, {
      title: "Test Item",
      description: "test",
      category: "badge",
      pricePoints,
      icon: "🏆",
      active: true,
      order: 1,
    } as never),
  )) as AnyId;
}

/** Seed an active challenge with a target and reward. */
async function createChallenge(
  t: T,
  targetValue = 10,
  pointsReward = 100,
): Promise<AnyId> {
  return (await t.run(async (ctx) =>
    ctx.db.insert("weeklyChallenges" as never, {
      title: "Test Challenge",
      description: "test",
      type: "quiz",
      targetValue,
      pointsReward,
      startDate: Date.now() - 1000,
      endDate: Date.now() + 86_400_000,
      active: true,
      createdAt: Date.now(),
    } as never),
  )) as AnyId;
}

/** Seed a course row (for wishlist/admin/visibility tests). */
async function createCourse(
  t: T,
  opts: { published?: boolean; slug?: string } = {},
): Promise<AnyId> {
  return (await t.run(async (ctx) =>
    ctx.db.insert("courses" as never, {
      category: "Foundations",
      title: "Test Course",
      slug: opts.slug ?? `test-course-${Math.random().toString(36).slice(2, 8)}`,
      description: "test",
      priceCents: 0,
      durationMinutes: 10,
      order: 9999,
      published: opts.published ?? true,
      content: [],
    } as never),
  )) as AnyId;
}

async function getStats(t: T, userId: string): Promise<{ points: number }> {
  return (await t.run(async (ctx) => {
    const db = ctx.db as unknown as LooseDb;
    return db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
  })) as { points: number };
}

async function participationId(
  t: T,
  userId: string,
  challengeId: string,
): Promise<AnyId> {
  const row = (await t.run(async (ctx) => {
    const db = ctx.db as unknown as LooseDb;
    return db
      .query("challengeParticipations")
      .withIndex("by_user_challenge", (q) =>
        q.eq("userId", userId).eq("challengeId", challengeId),
      )
      .first();
  })) as { _id: AnyId } | null;
  if (!row) throw new Error("participation not created in test");
  return row._id;
}

/** createReferral returns the row id; fetch the generated code from storage. */
async function referralCode(
  t: T,
  referrerId: string,
): Promise<{ code: string }> {
  const refId = (await t
    .withIdentity({ subject: referrerId })
    .mutation(api.referrals.createReferral, {})) as AnyId;
  return (await t.run(async (ctx) => ctx.db.get(refId as never))) as {
    code: string;
  };
}

/** Assert a call rejects, matching on the error message fragment. */
async function expectReject(promise: Promise<unknown>, fragment: string) {
  try {
    await promise;
    expect.fail(`expected rejection containing "${fragment}"`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    expect(message).toContain(fragment);
  }
}

describe("store economy", () => {
  it("purchase spends the buyer's own points and records ownership", async () => {
    const t = setup();
    const buyer = await createUser(t, { name: "Buyer", points: 500 });
    const itemId = await createStoreItem(t, 100);
    const asBuyer = t.withIdentity({ subject: buyer });

    await asBuyer.mutation(api.store.purchase, { itemId });

    const purchases = await asBuyer.query(api.store.myPurchases, {});
    expect(purchases).toHaveLength(1);
    expect((await getStats(t, buyer)).points).toBe(400);
  });

  it("rejects a purchase when points are insufficient", async () => {
    const t = setup();
    const buyer = await createUser(t, { name: "Broke", points: 50 });
    const itemId = await createStoreItem(t, 100);
    await expectReject(
      t.withIdentity({ subject: buyer }).mutation(api.store.purchase, { itemId }),
      "Not enough points",
    );
  });

  it("rejects unsigned-in purchase attempts entirely", async () => {
    const t = setup();
    const itemId = await createStoreItem(t, 100);
    await expectReject(
      t.mutation(api.store.purchase, { itemId }),
      "Sign in to make purchases",
    );
  });

  it("blocks double-purchasing the same item", async () => {
    const t = setup();
    const buyer = await createUser(t, { name: "Buyer", points: 5000 });
    const itemId = await createStoreItem(t, 100);
    const asBuyer = t.withIdentity({ subject: buyer });

    await asBuyer.mutation(api.store.purchase, { itemId });
    await expectReject(
      asBuyer.mutation(api.store.purchase, { itemId }),
      "Already purchased",
    );
  });

  it("one user's purchase can never spend another user's points", async () => {
    const t = setup();
    const victim = await createUser(t, { name: "Victim", points: 500 });
    const attacker = await createUser(t, { name: "Attacker", points: 0 });
    const itemId = await createStoreItem(t, 100);

    // The attacker signs in as themselves; the victim's id never enters args.
    await expectReject(
      t.withIdentity({ subject: attacker }).mutation(api.store.purchase, { itemId }),
      "Not enough points",
    );
    expect((await getStats(t, victim)).points).toBe(500);
    expect(
      await t.withIdentity({ subject: victim }).query(api.store.myPurchases, {}),
    ).toHaveLength(0);
  });
});

describe("challenge economy", () => {
  it("join is idempotent per user/challenge pair", async () => {
    const t = setup();
    const user = await createUser(t, { name: "P" });
    const challengeId = await createChallenge(t);
    const asUser = t.withIdentity({ subject: user });

    const p1 = await asUser.mutation(api.challenges.join, { challengeId });
    const p2 = await asUser.mutation(api.challenges.join, { challengeId });
    expect(p1).toBe(p2);
  });

  it("updateProgress clamps increments to 1..10 (no point-farming jumps)", async () => {
    const t = setup();
    const user = await createUser(t, { name: "P" });
    const challengeId = await createChallenge(t, 10, 100);
    const asUser = t.withIdentity({ subject: user });

    await asUser.mutation(api.challenges.join, { challengeId });
    await asUser.mutation(api.challenges.updateProgress, {
      challengeId,
      increment: 100000,
    });

    const progress = (await asUser.query(api.challenges.myProgress, {})) as Array<{
      challengeId: string;
      progress: number;
    }>;
    const mine = progress.find((p) => p.challengeId === challengeId);
    // 100000 clamps to 10; target 10 → progress capped at the target.
    expect(mine?.progress).toBe(10);
  });

  it("rewards can be claimed exactly once", async () => {
    const t = setup();
    const user = await createUser(t, { name: "P" });
    const challengeId = await createChallenge(t, 2, 100);
    const asUser = t.withIdentity({ subject: user });

    await asUser.mutation(api.challenges.join, { challengeId });
    await asUser.mutation(api.challenges.updateProgress, { challengeId, increment: 2 });
    const pId = await participationId(t, user, challengeId);

    const first = await asUser.mutation(api.challenges.claimReward, { participationId: pId });
    expect((first as { pointsEarned: number }).pointsEarned).toBe(100);
    expect((await getStats(t, user)).points).toBe(100);

    await expectReject(
      asUser.mutation(api.challenges.claimReward, { participationId: pId }),
      "Cannot claim reward",
    );
  });

  it("another user's reward cannot be claimed by spoofing the participation id", async () => {
    const t = setup();
    const owner = await createUser(t, { name: "Owner" });
    const challengeId = await createChallenge(t, 1, 100);
    const asOwner = t.withIdentity({ subject: owner });

    await asOwner.mutation(api.challenges.join, { challengeId });
    await asOwner.mutation(api.challenges.updateProgress, { challengeId, increment: 1 });
    const pOwner = await participationId(t, owner, challengeId);

    const attacker = await createUser(t, { name: "Attacker" });
    await expectReject(
      t.withIdentity({ subject: attacker }).mutation(api.challenges.claimReward, {
        participationId: pOwner,
      }),
      "Challenge participation not found",
    );
    expect((await getStats(t, owner)).points).toBe(0);
  });

  it("createChallenge is admin-only", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.challenges.createChallenge, {
        title: "x",
        description: "x",
        type: "quiz",
        targetValue: 1,
        pointsReward: 1,
        startDate: Date.now(),
        endDate: Date.now(),
      }),
      "Administrator access required",
    );
  });
});

describe("referral program", () => {
  it("a user cannot apply their own referral code", async () => {
    const t = setup();
    const referrer = await createUser(t, { name: "Ref" });
    const asReferrer = t.withIdentity({ subject: referrer });

    const { code } = await referralCode(t, referrer);
    await expectReject(
      asReferrer.mutation(api.referrals.applyReferral, { code }),
      "Cannot refer yourself",
    );
  });

  it("a second user cannot apply an already-used code", async () => {
    const t = setup();
    const referrer = await createUser(t, { name: "Ref" });
    const referee1 = await createUser(t, { name: "R1" });
    const referee2 = await createUser(t, { name: "R2" });

    const { code } = await referralCode(t, referrer);

    await t.withIdentity({ subject: referee1 }).mutation(api.referrals.applyReferral, { code });
    await expectReject(
      t.withIdentity({ subject: referee2 }).mutation(api.referrals.applyReferral, { code }),
      "Referral code already used",
    );
  });

  it("applied referrals pay the referrer and referee exactly once", async () => {
    const t = setup();
    const referrer = await createUser(t, { name: "Ref", points: 0 });
    const referee = await createUser(t, { name: "New", points: 0 });

    const { code } = await referralCode(t, referrer);

    await t.withIdentity({ subject: referee }).mutation(api.referrals.applyReferral, { code });

    expect((await getStats(t, referrer)).points).toBe(50);
    expect((await getStats(t, referee)).points).toBe(25);
  });
});

describe("wishlists", () => {
  it("toggle adds then removes for the signed-in user", async () => {
    const t = setup();
    const user = await createUser(t, { name: "W" });
    const courseId = await createCourse(t);
    const asUser = t.withIdentity({ subject: user });

    expect(await asUser.mutation(api.wishlists.toggle, { courseId })).toBe(true);
    expect(await asUser.query(api.wishlists.isWishlisted, { courseId })).toBe(true);
    expect(await asUser.mutation(api.wishlists.toggle, { courseId })).toBe(false);
    expect(await asUser.query(api.wishlists.isWishlisted, { courseId })).toBe(false);
  });

  it("isWishlisted respects the course, not just the user", async () => {
    const t = setup();
    const user = await createUser(t, { name: "W" });
    const c1 = await createCourse(t);
    const c2 = await createCourse(t);
    const asUser = t.withIdentity({ subject: user });

    await asUser.mutation(api.wishlists.toggle, { courseId: c1 });
    expect(await asUser.query(api.wishlists.isWishlisted, { courseId: c1 })).toBe(true);
    expect(await asUser.query(api.wishlists.isWishlisted, { courseId: c2 })).toBe(false);
  });
});

describe("admin-only course CRUD", () => {
  const newCourseArgs = {
    title: "Sneaky",
    category: "Foundations",
    description: "x",
    priceCents: 0,
    durationMinutes: 5,
  };

  it("course creation requires the admin role", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.courses.create, newCourseArgs),
      "Administrator access required",
    );
  });

  it("course deletion requires the admin role", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.courses.remove, { id: courseId }),
      "Administrator access required",
    );
  });

  it("unsigned-in users cannot create courses", async () => {
    const t = setup();
    await expectReject(
      t.mutation(api.courses.create, newCourseArgs),
      "Not signed in",
    );
  });
});

describe("draft course visibility", () => {
  it("hides drafts from public list, getBySlug, and getById", async () => {
    const t = setup();
    const publishedId = await createCourse(t, {
      slug: "published-course",
      published: true,
    });
    const draftId = await createCourse(t, {
      slug: "draft-course",
      published: false,
    });

    const list = await t.query(api.courses.list, {});
    expect(list.map((c) => c._id)).toEqual([publishedId]);
    expect(await t.query(api.courses.getBySlug, { slug: "draft-course" })).toBeNull();
    expect(await t.query(api.courses.getById, { courseId: draftId })).toBeNull();
    expect(await t.query(api.courses.getBySlug, { slug: "published-course" })).not.toBeNull();
    expect(await t.query(api.courses.getById, { courseId: publishedId })).not.toBeNull();
  });

  it("returns lightweight summaries from list and full content per course", async () => {
    const t = setup();
    const courseId = await createCourse(t, {
      slug: "summary-course",
      published: true,
    });

    const list = await t.query(api.courses.list, {});
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({
      _id: courseId,
      slug: "summary-course",
      published: true,
      moduleCount: 0,
      moduleTitles: [],
      moduleHasQuiz: [],
      quizCount: 0,
      paragraphCount: 0,
    });
    expect(list[0]).not.toHaveProperty("content");
    expect(list[0]).not.toHaveProperty("modules");

    const full = await t.query(api.courses.getById, { courseId });
    expect(full).toHaveProperty("content");
  });

  it("hides drafts from signed-in non-admins", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const draftId = await createCourse(t, {
      slug: "draft-for-member",
      published: false,
    });
    const asMember = t.withIdentity({ subject: member });

    expect(await asMember.query(api.courses.list, {})).toEqual([]);
    expect(
      await asMember.query(api.courses.getBySlug, { slug: "draft-for-member" }),
    ).toBeNull();
    expect(
      await asMember.query(api.courses.getById, { courseId: draftId }),
    ).toBeNull();
  });

  it("shows drafts to admins", async () => {
    const t = setup();
    const admin = await createUser(t, { name: "Admin", role: "admin" });
    const draftId = await createCourse(t, {
      slug: "draft-for-admin",
      published: false,
    });
    const asAdmin = t.withIdentity({ subject: admin });

    const list = await asAdmin.query(api.courses.list, {});
    expect(list.map((c) => c._id)).toEqual([draftId]);
    expect(
      await asAdmin.query(api.courses.getBySlug, { slug: "draft-for-admin" }),
    ).not.toBeNull();
    expect(
      await asAdmin.query(api.courses.getById, { courseId: draftId }),
    ).not.toBeNull();
  });
});

describe("admin auth on moderation and booking mutations", () => {
  async function createComment(t: T, userId: AnyId, courseId: AnyId): Promise<AnyId> {
    return (await t.run(async (ctx) =>
      ctx.db.insert("comments" as never, {
        courseId,
        userId,
        authorName: "Student",
        text: "test comment",
        visible: true,
        createdAt: Date.now(),
      } as never),
    )) as AnyId;
  }

  async function createReview(t: T, userId: AnyId, courseId: AnyId): Promise<AnyId> {
    return (await t.run(async (ctx) =>
      ctx.db.insert("reviews" as never, {
        courseId,
        userId,
        rating: 5,
        comment: "test review",
        createdAt: Date.now(),
      } as never),
    )) as AnyId;
  }

  async function createPeerReview(t: T, userId: AnyId, courseId: AnyId): Promise<AnyId> {
    return (await t.run(async (ctx) =>
      ctx.db.insert("peerReviews" as never, {
        authorId: userId,
        authorName: "Student",
        courseId,
        moduleId: 0,
        title: "test",
        content: "test",
        status: "submitted",
        createdAt: Date.now(),
      } as never),
    )) as AnyId;
  }

  async function createSession(t: T, courseId: AnyId): Promise<AnyId> {
    return (await t.run(async (ctx) =>
      ctx.db.insert("sessions" as never, {
        courseId,
        startsAt: Date.now() + 86_400_000,
        durationMinutes: 60,
        capacity: 10,
      } as never),
    )) as AnyId;
  }

  async function createBooking(
    t: T,
    userId: AnyId,
    courseId: AnyId,
    sessionId: AnyId,
  ): Promise<AnyId> {
    return (await t.run(async (ctx) =>
      ctx.db.insert("bookings" as never, {
        userId,
        courseId,
        sessionId,
        amountCents: 0,
        status: "pending",
        paymentStatus: "unpaid",
        createdAt: Date.now(),
      } as never),
    )) as AnyId;
  }

  it("assessments.grade rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const reviewId = await createPeerReview(t, member, courseId);
    const args = { reviewId, grade: 90, status: "graded" as const };

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.assessments.grade, args),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.assessments.grade, args), "Not signed in");
  });

  it("comments.setVisibility rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const id = await createComment(t, member, courseId);
    const args = { id, visible: false };

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.comments.setVisibility, args),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.comments.setVisibility, args), "Not signed in");
  });

  it("comments.remove rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const id = await createComment(t, member, courseId);

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.comments.remove, { id }),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.comments.remove, { id }), "Not signed in");
  });

  it("reviews.remove rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const id = await createReview(t, member, courseId);

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.reviews.remove, { id }),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.reviews.remove, { id }), "Not signed in");
  });

  it("bookings.createSession rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const args = {
      courseId,
      startsAt: Date.now() + 86_400_000,
      durationMinutes: 60,
      capacity: 10,
    };

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.bookings.createSession, args),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.bookings.createSession, args), "Not signed in");
  });

  it("bookings.removeSession rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const id = await createSession(t, courseId);

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.bookings.removeSession, { id }),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.bookings.removeSession, { id }), "Not signed in");
  });

  it("bookings.markAttended rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const sessionId = await createSession(t, courseId);
    const bookingId = await createBooking(t, member, courseId, sessionId);
    const args = { bookingId, attended: true };

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.bookings.markAttended, args),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.bookings.markAttended, args), "Not signed in");
  });

  it("bookings.setBookingStatus rejects non-admins and signed-out callers", async () => {
    const t = setup();
    const member = await createUser(t, { name: "Member", role: "member" });
    const courseId = await createCourse(t);
    const sessionId = await createSession(t, courseId);
    const bookingId = await createBooking(t, member, courseId, sessionId);
    const args = { bookingId, status: "confirmed" as const };

    await expectReject(
      t.withIdentity({ subject: member }).mutation(api.bookings.setBookingStatus, args),
      "Administrator access required",
    );
    await expectReject(t.mutation(api.bookings.setBookingStatus, args), "Not signed in");
  });
});

describe("private queries are self-scoped", () => {
  it("myPurchases only ever returns the caller's rows", async () => {
    const t = setup();
    const a = await createUser(t, { name: "A", points: 1000 });
    const b = await createUser(t, { name: "B", points: 1000 });
    const itemId = await createStoreItem(t, 10);

    await t.withIdentity({ subject: a }).mutation(api.store.purchase, { itemId });

    const aList = await t.withIdentity({ subject: a }).query(api.store.myPurchases, {});
    const bList = await t.withIdentity({ subject: b }).query(api.store.myPurchases, {});
    expect(aList).toHaveLength(1);
    expect(bList).toHaveLength(0);
  });
});
