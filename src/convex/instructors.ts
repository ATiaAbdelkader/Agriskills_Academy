import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import { POINTS, recordActivity } from "./gamification";
import { ROLES } from "./schema";

function displayName(user: {
  name?: string | undefined;
  email?: string | undefined;
}): string {
  return (
    user?.name?.trim() ||
    (user?.email ? user.email.split("@")[0] : "Student") ||
    "Student"
  );
}

/** The signed-in account, or null. */
async function callerOf(ctx: { db: any }) {
  const userId = await getAuthUserId(ctx as any);
  if (!userId) return null;
  return ctx.db.get(userId) as Promise<Doc<"users"> | null>;
}

/** True when the caller is an admin or a user with the instructor role. */
async function isStaff(ctx: { db: any }) {
  const caller = await callerOf(ctx);
  return caller?.role === "admin" || caller?.role === ROLES.INSTRUCTOR
    ? (caller as Doc<"users">)
    : null;
}

// ---------------------------------------------------------------------------
// Applications (student → instructor)
// ---------------------------------------------------------------------------

/**
 * Apply to teach at the academy. One active application per account; students
 * already holding the instructor role or admin can't apply.
 */
export const applyToTeach = mutation({
  args: {
    name: v.string(),
    headline: v.string(),
    expertise: v.array(v.string()),
    bio: v.string(),
  },
  handler: async (ctx, { name, headline, expertise, bio }) => {
    const caller = await callerOf(ctx);
    if (!caller) {
      throw new Error("Sign in to apply.");
    }
    if (caller.role === "admin" || caller.role === ROLES.INSTRUCTOR) {
      throw new Error("You already have teaching access.");
    }
    const trimmedName = name.trim();
    const trimmedHeadline = headline.trim();
    const trimmedBio = bio.trim();
    if (trimmedName.length < 2) {
      throw new Error("Tell us the name you would teach under.");
    }
    if (trimmedHeadline.length < 3) {
      throw new Error("Add a short credential line, e.g. \"Agronomist, 12 years\".");
    }
    if (trimmedBio.length < 40) {
      throw new Error(
        "Give us at least a couple of sentences about your teaching background.",
      );
    }
    const topics = expertise
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .slice(0, 6);
    if (topics.length === 0) {
      throw new Error("List at least one topic area you can teach.");
    }

    // One pending application per account — resubmitting updates it.
    const existing = await ctx.db
      .query("instructorApplications")
      .withIndex("by_user", (q) => q.eq("userId", caller._id))
      .filter((q) => q.eq(q.field("status"), "pending"))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        name: trimmedName,
        headline: trimmedHeadline,
        expertise: topics,
        bio: trimmedBio,
      });
      return existing._id;
    }
    return ctx.db.insert("instructorApplications", {
      userId: caller._id,
      name: trimmedName,
      headline: trimmedHeadline,
      expertise: topics,
      bio: trimmedBio,
      status: "pending",
      createdAt: Date.now(),
    });
  },
});

/** The signed-in student's own application, or null. */
export const myApplication = query({
  args: {},
  handler: async (ctx) => {
    const caller = await callerOf(ctx);
    if (!caller) return null;
    const application = await ctx.db
      .query("instructorApplications")
      .withIndex("by_user", (q) => q.eq("userId", caller._id))
      .order("desc")
      .first();
    return application ?? null;
  },
});

/** All instructor applications, newest first — admin console. */
export const adminListApplications = query({
  args: {},
  handler: async (ctx) => {
    const caller = await callerOf(ctx);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }
    const applications = await ctx.db
      .query("instructorApplications")
      .order("desc")
      .collect();
    return Promise.all(
      applications.map(async (application) => {
        const user = await ctx.db.get(application.userId);
        // How many courses this user already teaches (usually zero).
        const assigned = await ctx.db
          .query("courses")
          .filter((q) => q.eq(q.field("instructorId"), application.userId))
          .collect();
        return {
          ...application,
          email: user?.email ?? null,
          assignedCourseCount: assigned.length,
        };
      }),
    );
  },
});

/**
 * Admin decision on an application. Approval grants the instructor role;
 * rejection records a note the applicant can see. Revoking approval (via the
 * users tab) removes the role but keeps the application history.
 */
export const reviewApplication = mutation({
  args: {
    applicationId: v.id("instructorApplications"),
    approve: v.boolean(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, { applicationId, approve, note }) => {
    const caller = await callerOf(ctx);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }
    const application = await ctx.db.get(applicationId);
    if (!application) {
      throw new Error("Application not found.");
    }
    if (application.status !== "pending") {
      throw new Error("This application was already reviewed.");
    }
    await ctx.db.patch(applicationId, {
      status: approve ? "approved" : "rejected",
      reviewNote: note?.trim() || undefined,
      reviewedAt: Date.now(),
    });
    if (approve) {
      const target = await ctx.db.get(application.userId);
      if (target && target.role !== "admin") {
        await ctx.db.patch(application.userId, { role: ROLES.INSTRUCTOR });
      }
    }
    return applicationId;
  },
});

// ---------------------------------------------------------------------------
// Course assignment (admin → instructor)
// ---------------------------------------------------------------------------

/** Courses with their assigned instructor account — admin console. */
export const adminListCourseAssignments = query({
  args: {},
  handler: async (ctx) => {
    const caller = await callerOf(ctx);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }
    const courses = await ctx.db.query("courses").order("asc").collect();
    return Promise.all(
      courses.map(async (course) => {
        const instructor = course.instructorId
          ? await ctx.db.get(course.instructorId)
          : null;
        return {
          courseId: course._id,
          title: course.title,
          slug: course.slug,
          published: course.published,
          instructorId: course.instructorId ?? null,
          instructorName: instructor
            ? displayName(instructor)
            : (course.instructor ?? null),
        };
      }),
    );
  },
});

/** Assign (or clear) the instructor account for one course. Admin only. */
export const assignCourse = mutation({
  args: {
    courseId: v.id("courses"),
    instructorId: v.id("users"),
  },
  handler: async (ctx, { courseId, instructorId }) => {
    const caller = await callerOf(ctx);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }
    const course = await ctx.db.get(courseId);
    if (!course) {
      throw new Error("Course not found.");
    }
    const instructor = await ctx.db.get(instructorId);
    if (
      !instructor ||
      (instructor.role !== ROLES.INSTRUCTOR && instructor.role !== "admin")
    ) {
      throw new Error("Only approved instructors can be assigned to a course.");
    }
    await ctx.db.patch(courseId, {
      instructorId,
      // Keep the public display name in sync.
      instructor:
        instructor.name?.trim() ||
        (instructor.email ? instructor.email.split("@")[0] : course.instructor),
    });
    return courseId;
  },
});

/** Remove the assigned instructor from a course. Admin only. */
export const unassignCourse = mutation({
  args: { courseId: v.id("courses") },
  handler: async (ctx, { courseId }) => {
    const caller = await callerOf(ctx);
    if (caller?.role !== "admin") {
      throw new Error("Administrator access required.");
    }
    await ctx.db.patch(courseId, { instructorId: undefined });
    return courseId;
  },
});

// ---------------------------------------------------------------------------
// Instructor workspace
// ---------------------------------------------------------------------------

/**
 * Everything the instructor console needs: the courses this account teaches
 * and the open quiz answers waiting to be graded in them. Admins calling this
 * get the full catalog.
 */
export const workspace = query({
  args: {},
  handler: async (ctx) => {
    const caller = await callerOf(ctx);
    if (!caller) {
      throw new Error("Sign in required.");
    }
    const isAdmin = caller.role === "admin";
    if (!isAdmin && caller.role !== ROLES.INSTRUCTOR) {
      return null;
    }
    const courses = await ctx.db.query("courses").order("asc").collect();
    const mine = isAdmin
      ? courses
      : courses.filter((course) => course.instructorId === caller._id);

    const withStats = await Promise.all(
      mine.map(async (course) => {
        const attempts = (
          await ctx.db.query("quizAttempts").collect()
        ).filter(
          (attempt: Doc<"quizAttempts">) =>
            attempt.courseId === course._id && attempt.pendingReview === true,
        );
        const enrolled = (
          await ctx.db.query("progress").collect()
        ).filter(
          (entry: Doc<"progress">) => entry.courseId === course._id,
        );
        return {
          courseId: course._id,
          title: course.title,
          slug: course.slug,
          category: course.category,
          published: course.published,
          moduleCount: course.modules?.length ?? 0,
          students: new Set(enrolled.map((e) => e.userId)).size,
          pendingGrading: attempts.length,
        };
      }),
    );

    // Open answers waiting in my courses, joined for the grading queue.
    const pendingIds = new Set(withStats.map((c) => c.courseId));
    const attempts = await ctx.db
      .query("quizAttempts")
      .filter((q) => q.eq(q.field("pendingReview"), true))
      .order("desc")
      .collect();
    const queue = await Promise.all(
      attempts
        .filter((attempt) => pendingIds.has(attempt.courseId))
        .map(async (attempt) => {
          const course = await ctx.db.get(attempt.courseId);
          const user = await ctx.db.get(attempt.userId);
          const quiz = course
            ? (course.modules && course.modules.length > 0
                ? course.modules.flatMap((m) => m.content)
                : course.content
              ).filter(
                (b): b is Extract<Doc<"courses">["content"][number], { type: "quiz" }> =>
                  b.type === "quiz",
              )[attempt.quizIndex] ?? null
            : null;
          const openQuestions = quiz
            ? quiz.questions
                .map((question, i) => ({ question, i }))
                .filter(({ question }) => question.open)
            : [];
          return {
            attemptId: attempt._id,
            courseId: attempt.courseId,
            courseTitle: course?.title ?? "Course removed",
            studentName: displayName(user ?? {}),
            quizIndex: attempt.quizIndex,
            quizTitle: quiz?.title ?? `Quiz ${attempt.quizIndex + 1}`,
            createdAt: attempt.createdAt,
            mcScore: `${attempt.correct}/${attempt.total}`,
            questions: openQuestions.map(({ question, i }) => ({
              questionIndex: i,
              question: question.question,
              modelAnswer: question.modelAnswer ?? "",
              answer: attempt.textAnswers?.[i] ?? "",
              grade: attempt.openGrades?.[i] ?? null,
            })),
          };
        }),
    );

    return { courses: withStats, queue };
  },
});

/**
 * Instructor grades one open answer in a course they teach. Same finalization
 * rules as the admin path in quizzes.ts: when the last open answer in the
 * attempt is graded, the score/pass state is settled and quiz-pass points are
 * awarded once.
 */
export const gradeAnswer = mutation({
  args: {
    attemptId: v.id("quizAttempts"),
    questionIndex: v.number(),
    correct: v.boolean(),
  },
  handler: async (ctx, { attemptId, questionIndex, correct }) => {
    const caller = await callerOf(ctx);
    if (!caller) {
      throw new Error("Sign in required.");
    }
    const attempt = await ctx.db.get(attemptId);
    if (!attempt || !attempt.pendingReview) {
      throw new Error("Attempt not found or already reviewed.");
    }
    const isAdmin = caller.role === "admin";
    if (!isAdmin) {
      if (caller.role !== ROLES.INSTRUCTOR) {
        throw new Error("Instructor access required.");
      }
      const course = await ctx.db.get(attempt.courseId);
      if (course?.instructorId !== caller._id) {
        throw new Error("This course is not assigned to you.");
      }
    }

    const course = await ctx.db.get(attempt.courseId);
    const quiz = course
      ? (course.modules && course.modules.length > 0
          ? course.modules.flatMap((m) => m.content)
          : course.content
        ).filter(
          (b): b is Extract<Doc<"courses">["content"][number], { type: "quiz" }> =>
            b.type === "quiz",
        )[attempt.quizIndex] ?? null
      : null;
    if (!quiz) {
      throw new Error("Course quiz not found.");
    }
    const openIndexes = quiz.questions
      .map((question, i) => (question.open ? i : -1))
      .filter((i) => i >= 0);
    if (!openIndexes.includes(questionIndex)) {
      throw new Error("That question is not an open question.");
    }
    const grades = [...(attempt.openGrades ?? quiz.questions.map(() => null))];
    grades[questionIndex] = correct;
    const allGraded = quiz.questions.every((question, i) =>
      question.open ? grades[i] !== null : true,
    );

    if (!allGraded) {
      await ctx.db.patch(attemptId, { openGrades: grades });
      return { attemptId, pending: true as const };
    }

    const openCorrect = grades.filter((g) => g === true).length;
    const finalCorrect = attempt.correct + openCorrect;
    const total = attempt.total;
    const percent = Math.round((finalCorrect / total) * 100);
    const passed = percent >= quiz.passPercent;
    await ctx.db.patch(attemptId, {
      openGrades: grades,
      pendingReview: undefined,
      correct: finalCorrect,
      passed,
    });
    if (passed) {
      const priorPass = await ctx.db
        .query("quizAttempts")
        .withIndex("by_user_course", (q: any) =>
          q.eq("userId", attempt.userId).eq("courseId", attempt.courseId),
        )
        .filter((q) =>
          q.and(
            q.eq(q.field("quizIndex"), attempt.quizIndex),
            q.eq(q.field("passed"), true),
          ),
        )
        .first();
      if (!priorPass) {
        void recordActivity(ctx, attempt.userId, {
          points: POINTS.quizPass,
          quizPass: true,
        });
      }
    }
    return { attemptId, pending: false as const, passed, percent };
  },
});
