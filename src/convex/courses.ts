import { mutation, query, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { internal } from "./_generated/api";
import {
  contentBlockValidator,
  courseModuleValidator,
  type ContentBlock,
  type CourseModule,
} from "./schema";
import { sanitizeCourseForLearner } from "../lib/course-sanitize";

/** True when the caller is a signed-in administrator. */
async function isAdmin(ctx: QueryCtx | MutationCtx): Promise<boolean> {
  const userId = await getAuthUserId(ctx);
  if (!userId) return false;
  const user = await ctx.db.get(userId);
  return user?.role === "admin";
}

/** Admin-only guard for catalog mutations (create/update/remove). */
async function mustBeAdmin(ctx: MutationCtx): Promise<void> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
}
import { extraCourse10 } from "./extra_course_10";
import { extraCourse11 } from "./extra_course_11";
import { extraCourse12 } from "./extra_course_12";
import { extraCourse13 } from "./extra_course_13";
import { extraCourse14 } from "./extra_course_14";
import { extraCourse15 } from "./extra_course_15";
import { extraCourse16 } from "./extra_course_16";
import { extraCourse17 } from "./extra_course_17";
import { extraCourse18 } from "./extra_course_18";
import { extraCourse19 } from "./extra_course_19";
import { extraCourse20 } from "./extra_course_20";
import { extraCourse21 } from "./extra_course_21";
import { extraCourse22 } from "./extra_course_22";
import { extraCourse23 } from "./extra_course_23";
import { extraCourse24 } from "./extra_course_24";
import { extraCourse25 } from "./extra_course_25";
import { extraCourse26 } from "./extra_course_26";
import { extraCourse27 } from "./extra_course_27";
import { extraCourse28 } from "./extra_course_28";
import { extraCourse29 } from "./extra_course_29";
import { extraCourse30 } from "./extra_course_30";
import { extraCourse31 } from "./extra_course_31";
import { extraCourse32 } from "./extra_course_32";
import { extraCourse33 } from "./extra_course_33";
import { extraCourse34 } from "./extra_course_34";
import { extraCourse35 } from "./extra_course_35";
import { extraCourse36 } from "./extra_course_36";
import { extraCourse37 } from "./extra_course_37";
import { extraCourse38 } from "./extra_course_38";
import { extraCourse39 } from "./extra_course_39";
import { extraCourse40 } from "./extra_course_40";
import { extraCourse41 } from "./extra_course_41";
import { extraCourse42 } from "./extra_course_42";
import { extraCourse43 } from "./extra_course_43";
import { extraCourse44 } from "./extra_course_44";
import { extraCourse45 } from "./extra_course_45";
import { extraCourse46 } from "./extra_course_46";
import { extraCourse47 } from "./extra_course_47";
import { extraCourse48 } from "./extra_course_48";
import { extraCourse49 } from "./extra_course_49";
import { extraCourse50 } from "./extra_course_50";
import { extraCourse51 } from "./extra_course_51";
import { extraCourse52 } from "./extra_course_52";
import { extraCourse53 } from "./extra_course_53";
import { extraCourse54 } from "./extra_course_54";
import { extraCourse55 } from "./extra_course_55";
import { extraCourse56 } from "./extra_course_56";
import { extraCourse57 } from "./extra_course_57";
import { extraCourse58 } from "./extra_course_58";
import { extraCourse59 } from "./extra_course_59";
import { extraCourse60 } from "./extra_course_60";
import { extraCourse61 } from "./extra_course_61";
import { extraCourse62 } from "./extra_course_62";
import { extraCourse63 } from "./extra_course_63";
import { extraCourse64 } from "./extra_course_64";
import { extraCourse65 } from "./extra_course_65";
import { extraCourse66 } from "./extra_course_66";
import { extraCourse67 } from "./extra_course_67";
import { extraCourse68 } from "./extra_course_68";
import { extraCourse69 } from "./extra_course_69";
import { extraCourse70 } from "./extra_course_70";
import { extraCourse71 } from "./extra_course_71";
import { extraCourse72 } from "./extra_course_72";
import { extraCourse73 } from "./extra_course_73";
import { extraCourse74 } from "./extra_course_74";
import { extraCourse75 } from "./extra_course_75";
import { extraCourse76 } from "./extra_course_76";
import { extraCourse77 } from "./extra_course_77";
import { extraCourse78 } from "./extra_course_78";
import { extraCourse79 } from "./extra_course_79";
import { extraCourse80 } from "./extra_course_80";
import { extraCourse81 } from "./extra_course_81";
import { extraCourse82 } from "./extra_course_82";
import { extraCourse83 } from "./extra_course_83";
import { extraCourse84 } from "./extra_course_84";
import { extraCourse85 } from "./extra_course_85";
import { extraCourse86 } from "./extra_course_86";
import { extraCourse87 } from "./extra_course_87";
import { extraCourse88 } from "./extra_course_88";
import { extraCourse89 } from "./extra_course_89";
import { extraCourse90 } from "./extra_course_90";

export const DAY_MS = 24 * 60 * 60 * 1000;

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Lightweight catalog row: metadata plus module outline counts, without the
 * lesson blocks. `courses.list` returns these for every catalog item; the
 * reader and editor load one full course via `getBySlug` / `getById`.
 */
function summarizeCourse(course: Doc<"courses">) {
  const modules: CourseModule[] =
    course.modules && course.modules.length > 0
      ? course.modules
      : course.content.length > 0
        ? [{ title: "Course content", content: course.content }]
        : [];
  const moduleHasQuiz: boolean[] = [];
  let quizCount = 0;
  let paragraphCount = 0;
  for (const mod of modules) {
    let hasQuiz = false;
    for (const block of mod.content) {
      if (block.type === "quiz") {
        hasQuiz = true;
        quizCount += 1;
      } else if (block.type === "paragraph") {
        paragraphCount += 1;
      }
    }
    moduleHasQuiz.push(hasQuiz);
  }
  return {
    _id: course._id,
    slug: course.slug,
    category: course.category,
    title: course.title,
    description: course.description,
    priceCents: course.priceCents,
    durationMinutes: course.durationMinutes,
    order: course.order,
    published: course.published,
    instructor: course.instructor,
    instructorTitle: course.instructorTitle,
    contentVersion: course.contentVersion,
    moduleCount: modules.length,
    moduleTitles: modules.map((mod) => mod.title),
    moduleHasQuiz,
    quizCount,
    paragraphCount,
  };
}

/**
 * Catalog ordered as it appears, as lightweight summaries (no module
 * content). Drafts are visible only to admins. Full course content is
 * loaded per course through `getBySlug` / `getById`.
 */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const courses = await ctx.db
      .query("courses")
      .withIndex("by_order")
      .order("asc")
      .collect();
    const admin = await isAdmin(ctx);
    return courses
      .filter((course) => admin || course.published)
      .map((course) => summarizeCourse(course));
  },
});

/** A published course by its url slug. Drafts are visible only to admins. */
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const course = await ctx.db
      .query("courses")
      .withIndex("by_slug")
      .filter((q) => q.eq(q.field("slug"), slug))
      .first();
    if (!course) return null;
    const admin = await isAdmin(ctx);
    if (!course.published && !admin) return null;
    return admin ? course : sanitizeCourseForLearner(course);
  },
});

/** A published course by id. Drafts are visible only to admins. */
export const getById = query({
  args: { courseId: v.id("courses") },
  handler: async (ctx, { courseId }) => {
    const course = await ctx.db.get(courseId);
    if (!course) return null;
    const admin = await isAdmin(ctx);
    if (!course.published && !admin) return null;
    return admin ? course : sanitizeCourseForLearner(course);
  },
});

const SEARCH_CONTENT_LIMIT = 400;

/**
 * Full-text search across published course content (Knowledge Base). The
 * scan runs on the server and returns only matching items so the page does
 * not need to download the full catalog.
 */
export const searchContent = query({
  args: { q: v.string(), category: v.optional(v.string()) },
  handler: async (ctx, { q, category }) => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    const courses = await ctx.db
      .query("courses")
      .withIndex("by_order")
      .order("asc")
      .collect();
    const results: Array<{
      courseId: string;
      courseTitle: string;
      courseSlug: string;
      category: string;
      moduleTitle: string;
      moduleIndex: number;
      type: "paragraph" | "list" | "quiz";
      text?: string;
      items?: string[];
      title?: string;
    }> = [];
    for (const course of courses) {
      if (!course.published) continue;
      if (category && course.category !== category) continue;
      const titleMatch = course.title.toLowerCase().includes(needle);
      const modules: CourseModule[] =
        course.modules && course.modules.length > 0
          ? course.modules
          : course.content.length > 0
            ? [{ title: "Course content", content: course.content }]
            : [];
      for (let mi = 0; mi < modules.length; mi++) {
        const mod = modules[mi];
        const moduleMatch =
          titleMatch || mod.title.toLowerCase().includes(needle);
        for (const block of mod.content) {
          if (results.length >= SEARCH_CONTENT_LIMIT) return results;
          if (block.type === "paragraph") {
            if (moduleMatch || block.text.toLowerCase().includes(needle)) {
              results.push({
                courseId: course._id,
                courseTitle: course.title,
                courseSlug: course.slug,
                category: course.category,
                moduleTitle: mod.title,
                moduleIndex: mi,
                type: "paragraph",
                text: block.text,
              });
            }
          } else if (block.type === "list") {
            if (
              moduleMatch ||
              block.items.some((item) => item.toLowerCase().includes(needle))
            ) {
              results.push({
                courseId: course._id,
                courseTitle: course.title,
                courseSlug: course.slug,
                category: course.category,
                moduleTitle: mod.title,
                moduleIndex: mi,
                type: "list",
                items: block.items,
              });
            }
          } else if (block.type === "quiz") {
            if (moduleMatch || block.title.toLowerCase().includes(needle)) {
              results.push({
                courseId: course._id,
                courseTitle: course.title,
                courseSlug: course.slug,
                category: course.category,
                moduleTitle: mod.title,
                moduleIndex: mi,
                type: "quiz",
                title: block.title,
              });
            }
          }
        }
      }
    }
    return results;
  },
});

function blockReviewText(block: ContentBlock): string {
  switch (block.type) {
    case "heading":
    case "paragraph":
    case "note":
    case "code":
      return block.text;
    case "list":
      return block.items.join(" ");
    case "resources":
      return block.items
        .map((resource) => `${resource.label} ${resource.note ?? ""}`)
        .join(" ");
    case "video":
      return block.caption ?? "";
    case "quiz":
      return block.questions
        .map((question) => `${question.question} ${question.options.join(" ")}`)
        .join(" ");
    default:
      return "";
  }
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Per-course content stats for the review console. Computed on the server
 * so the page can show the whole catalog without downloading lesson text.
 */
export const reviewStats = query({
  args: {},
  handler: async (ctx) => {
    const admin = await isAdmin(ctx);
    const courses = await ctx.db
      .query("courses")
      .withIndex("by_order")
      .order("asc")
      .collect();
    return courses
      .filter((course) => admin || course.published)
      .map((course) => {
        const hasModules = Boolean(course.modules && course.modules.length > 0);
        const modules: CourseModule[] = hasModules
          ? course.modules!
          : course.content.length > 0
            ? [{ title: "Course content", content: course.content }]
            : [];
        let blockCount = 0;
        let wordCount = 0;
        let quizCount = 0;
        let questionCount = 0;
        let openQuestionCount = 0;
        let videoCount = 0;
        let resourceCount = 0;
        for (const mod of modules) {
          if (hasModules) {
            for (const objective of mod.objectives ?? []) {
              wordCount += countWords(objective);
            }
          }
          for (const block of mod.content) {
            blockCount += 1;
            wordCount += countWords(blockReviewText(block));
            if (block.type === "quiz") {
              quizCount += 1;
              questionCount += block.questions.length;
              openQuestionCount += block.questions.filter(
                (question) => question.open,
              ).length;
            } else if (block.type === "video") {
              videoCount += 1;
            } else if (block.type === "resources") {
              resourceCount += block.items.length;
            }
          }
        }
        return {
          _id: course._id,
          order: course.order,
          title: course.title,
          slug: course.slug,
          category: course.category,
          published: course.published,
          instructor: course.instructor,
          moduleCount: modules.length,
          blockCount,
          wordCount,
          quizCount,
          questionCount,
          openQuestionCount,
          videoCount,
          resourceCount,
        };
      });
  },
});

/**
 * Instructor directory built from the published catalog. Groups courses by
 * instructor name and attaches each instructor's credential title (the title
 * most courses attribute to them), so the public /instructors page can render
 * profiles without a separate table.
 */
export const instructors = query({
  args: {},
  handler: async (ctx) => {
    const courses = await ctx.db
      .query("courses")
      .withIndex("by_order")
      .order("asc")
      .collect();
    const published = courses.filter((c) => c.published);

    const byName = new Map<
      string,
      {
        title: string;
        courses: Array<{
          courseId: string;
          slug: string;
          title: string;
          category: string;
          durationMinutes: number;
          priceCents: number;
        }>;
      }
    >();

    for (const course of published) {
      const name = course.instructor?.trim();
      if (!name) continue;
      const entry = byName.get(name) ?? { title: "", courses: [] };
      // Prefer the credential title most courses carry for this instructor.
      if (course.instructorTitle && !entry.title) {
        entry.title = course.instructorTitle;
      }
      entry.courses.push({
        courseId: course._id,
        slug: course.slug,
        title: course.title,
        category: course.category,
        durationMinutes: course.durationMinutes,
        priceCents: course.priceCents,
      });
      byName.set(name, entry);
    }

    return Array.from(byName.entries())
      .map(([name, entry]) => ({
        name,
        title: entry.title,
        courseCount: entry.courses.length,
        categories: Array.from(
          new Set(entry.courses.map((c) => c.category)),
        ),
        courses: entry.courses.sort(
          (a, b) =>
            a.category.localeCompare(b.category) ||
            a.title.localeCompare(b.title),
        ),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  },
});

// ---------------------------------------------------------------------------
// Seed catalog — customer training for AgriSkills Academy. Every course is a
// sequence of modules; each module ends with a quiz whose pass unlocks the
// next module, and the final quiz unlocks the course certificate.
// ---------------------------------------------------------------------------

type SeedCourse = {
  category: string;
  title: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

// Bump when seed course content changes so existing deployments upgrade.
// v21: field-task blocks (practice surfaces embedded in lessons).
// v22: module quizzes added to Staple Crop Production, Cattle & Dairy Herd
// Management, and Agrometeorology & Weather Risk.
// v23: expanded the seven paid inline courses and balanced quiz answer
// positions across the catalog.
// v24: content-based course durations (reading time plus quiz time).
// v25: corrected the image-based diagnosis quiz answer key.
// v26: corrected wrong quiz answer keys across seeded courses.
// v27: corrected the Vf resistance quiz answer key in Plant Disease
// Identification & Management.
const SEED_CONTENT_VERSION = 27;

const seedCatalog: SeedCourse[] = [
  // Extended catalog — newest tracks first in source; canonical ordering is
  // restored by each course's explicit `order` field.
  extraCourse10,
  extraCourse11,
  extraCourse12,
  extraCourse13,
  extraCourse14,
  extraCourse15,
  extraCourse16,
  extraCourse17,
  extraCourse18,
  extraCourse19,
  extraCourse20,
  extraCourse21,
  extraCourse22,
  extraCourse23,
  extraCourse24,
  extraCourse25,
  extraCourse26,
  extraCourse27,
  extraCourse28,
  extraCourse29,
  extraCourse30,
  extraCourse31,
  extraCourse32,
  extraCourse33,
  extraCourse34,
  extraCourse35,
  extraCourse36,
  {
    category: "Foundations",
    title: "Welcome to AgriSkills Academy",
    description:
      "A free introduction to the academy: how courses work, how sessions are booked, and how to get the most from your training.",
    priceCents: 0,
    durationMinutes: 16,
    order: 1,
    instructor: "Mara Ellison",
    instructorTitle: "Academy Lead",
    modules: [
      {
        title: "How the academy works",
        objectives: [
          "Remember — describe how every academy course is structured (modules → quiz → next module → certificate).",
          "Understand — explain why each module ends with a quiz and what passing it unlocks.",
          "Apply — locate your module progress and see what you earn when you finish the final quiz.",
          "Evaluate — pick the right starting course for your learning goal.",
        ],
        content: [
          {
            type: "paragraph",
            text: "AgriSkills Academy is the training home for customers of our products and services. Every course is a sequence of modules, and each module ends with a short quiz. You pass a module's quiz to unlock the next one — and you pass the last one to earn your certificate.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=HsWYxfVzX_U",
            caption: "Online classes: a survival guide — how to learn on your own schedule.",
            summary: "A practical guide to learning online at your own pace. It covers planning your week, setting up a study space, and keeping up with lessons without a fixed class schedule.",
          },
          {
            type: "list",
            items: [
              "Every course belongs to a category — begin with Foundations.",
              "Courses are ordered. Later categories assume the earlier ones.",
              "Each module ends with a quiz. Pass it to move on; retakes are free.",
              "Finish every module quiz and the course is yours to certify.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "GitHub4Farms - farmer training curriculum",
                url: "https://github.com/epicpast/github4farms",
                note: "A complete 12-session farm training curriculum with learning objectives and facilitation scripts - see how professional farm courses are structured.",
              },
              {
                label: "farmOS - open-source farm platform",
                url: "https://farmos.org/",
                note: "Explore a real training-support app to see how records, modules and progress fit together.",
              },
            ],
          },
          {
            type: "fieldTask",
            title: "Try it: your first virtual farm",
            text: "Reading is not farming. Open the farm simulator, create a small farm, plant one crop, and advance a month. Notice what happens to your budget and soil moisture — you will meet these decisions in every course, and here a bad season costs nothing.",
            action: "simulator",
            crop: "maize",
          },
          {
            type: "quiz",
            title: "Academy basics",
            passPercent: 60,
            questions: [
              {
                question: "How do you move from one module to the next?",
                options: [
                  "Pass the previous module's quiz",
                  "Book a session",
                  "Ask an instructor to unlock it",
                  "Wait until the next season",
                ],
                answerIndex: 0,
              },
              {
                question: "What do you earn by passing every module quiz?",
                options: [
                  "Priority support",
                  "A course certificate",
                  "A discount code",
                  "A free product",
                ],
                answerIndex: 1,
              },
              {
                question: "Where should a new student begin?",
                options: [
                  "Anywhere, order does not matter",
                  "The certificate page",
                  "The Foundations category",
                  "The most expensive course",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Your account & profile",
        objectives: [
          "Remember — name the parts of your account (profile, email, settings, learning record).",
          "Understand — explain why an up-to-date profile keeps your bookings, certificates, and records accurate.",
          "Apply — update your name, email, and preferences in the settings area.",
          "Analyze — identify which of your account details are private versus shown on public pages.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Your account carries your progress, bookings, comments, and certificates. Keep your display name current — it is what appears on your certificate and on every comment you leave.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=SDfdEMTrbSk",
            caption: "How to take notes using the Cornell note-taking method.",
            summary: "An introduction to the Cornell note-taking method: a page split into notes, cues, and a summary. It shows how to set up the page and review your notes after class.",
          },
          {
            type: "list",
            items: [
              "Your name appears on certificates — update it in settings.",
              "Progress and quiz results are saved automatically.",
              "Comments and reviews post under your display name.",
            ],
          },
          {
            type: "quiz",
            title: "Account basics",
            passPercent: 60,
            questions: [
              {
                question: "Where does your display name appear?",
                options: [
                  "Only on your login page",
                  "Nowhere public",
                  "On your bank statement",
                  "On certificates and comments",
                ],
                answerIndex: 3,
              },
              {
                question: "Where do you change your display name?",
                options: [
                  "In account settings",
                  "On the course page",
                  "By emailing support",
                  "You cannot change it",
                ],
                answerIndex: 0,
              },
              {
                question: "What happens to your progress between visits?",
                options: [
                  "It must be exported manually",
                  "It is saved automatically",
                  "It resets each session",
                  "It only saves on paid courses",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Booking your first session",
        objectives: [
          "Remember — list what a session is, where the schedule appears, and what happens after you book.",
          "Understand — explain the difference between free and paid sessions and how the waitlist works.",
          "Apply — book a session from a course page and find your confirmation and calendar entry.",
          "Evaluate — choose a session time that fits your week and know how to free a seat if plans change.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Live sessions are how you train with an instructor. Pick an upcoming session on the course page, book it, and — for paid courses — settle checkout to confirm your seat.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=Z-zNHHpXoMM",
            caption: "Schedule your sessions like you schedule your studying: at regular intervals.",
            summary: "Ali Abdaal explains spaced repetition and why reviewing material at set intervals beats cramming. He gives simple steps to plan revision sessions and keep them on a regular schedule.",
          },
          {
            type: "code",
            prompt: true,
            text: "course open soil-health-essentials\n[ok] session  Sat 09:00 · 12 seats\n[ok] booked · checkout pending\n[ok] confirmed",
          },
          {
            type: "quiz",
            title: "Booking basics",
            passPercent: 60,
            questions: [
              {
                question: "What confirms a paid booking?",
                options: [
                  "Leaving a comment",
                  "Passing a quiz",
                  "Settling checkout",
                  "Selecting the session",
                ],
                answerIndex: 2,
              },
              {
                question: "Where do you find upcoming sessions?",
                options: [
                  "On the landing page",
                  "In your email only",
                  "By calling the office",
                  "On the course page",
                ],
                answerIndex: 3,
              },
              {
                question: "A session shows 'full — waitlist open'. What can you do?",
                options: [
                  "Join the waitlist for the next freed seat",
                  "Book it anyway",
                  "Nothing, ever",
                  "Pay double to skip the queue",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Working through the material",
        objectives: [
          "Remember — describe the lesson blocks you will meet (reading, video, notes, quizzes).",
          "Understand — explain how the reader remembers your furthest module so you can resume.",
          "Apply — use resume, note-taking, and offline reading on a real course.",
          "Evaluate — plan a simple weekly rhythm that gets you through a module a week.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Read, watch, and practice in order. Take notes — every course has a private notes panel attached to your progress. The quizzes test what the module actually taught, not trivia.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=eVajQPuRmk8",
            caption: "Active recall — the technique behind our module quizzes.",
            summary: "Thomas Frank explains active recall: trying to remember an answer before looking it up. He shows how short self-tests and practice questions make learning stick.",
          },
          {
            type: "note",
            tone: "info",
            text: "You can retake any quiz as many times as you like. The point is mastery, not a perfect first try.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Anki - spaced repetition engine",
                url: "https://github.com/ankitects/anki",
                note: "Free flashcard engine that schedules review at the moment you are about to forget - pair it with module quizzes.",
              },
              {
                label: "Learning How to Learn (Coursera)",
                url: "https://www.coursera.org/learn/learning-how-to-learn",
                note: "UC San Diego free evidence-based course on chunking, recall practice and beating procrastination.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Study flow",
            passPercent: 60,
            questions: [
              {
                question: "Where are your private study notes kept?",
                options: [
                  "Notes are not supported",
                  "In the progress panel on the course page",
                  "On the public catalog",
                  "In the session booking form",
                ],
                answerIndex: 1,
              },
              {
                question: "How many times can you retake a quiz?",
                options: [
                  "Three times per course",
                  "Only after support approves",
                  "As many as you need",
                  "Once",
                ],
                answerIndex: 2,
              },
              {
                question: "What do the quizzes test?",
                options: [
                  "Random facts from other courses",
                  "Your booking history",
                  "Nothing — they are decorative",
                  "What the module actually taught",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Getting help & support",
        objectives: [
          "Remember — name the help channels available (study assistant, course comments, support).",
          "Understand — explain when to ask in course comments versus contacting support directly.",
          "Apply — ask a question that includes the course, module, and what you tried.",
          "Evaluate — choose the fastest path to resolve common issues like logins, bookings, or quiz results.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Comments stay open under every course, and our team answers within one business day. When you need help, the more context you give — course, module, what you tried — the faster the answer is useful.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=RLSwj690Tgc",
            caption: "When to revisit material — and when to ask for help.",
            summary: "A short guide to spaced practice and how it helps you remember what you learn. It shows when to revisit a topic and how to plan review sessions over time.",
          },
          {
            type: "list",
            items: [
              "Leave questions under the course they belong to.",
              "Reference the module and quiz by name.",
              "For billing or booking issues, use the booking page first.",
            ],
          },
          {
            type: "quiz",
            title: "Support basics",
            passPercent: 60,
            questions: [
              {
                question: "Where should you ask a question about a course?",
                options: [
                  "In the comments under that course",
                  "In a private email to an instructor",
                  "On the landing page",
                  "In the certificate preview",
                ],
                answerIndex: 0,
              },
              {
                question: "How quickly does the team answer?",
                options: [
                  "Never — comments are decorative",
                  "Within one business day",
                  "Within one month",
                  "Only during harvest season",
                ],
                answerIndex: 1,
              },
              {
                question: "What makes a support question faster to answer?",
                options: [
                  "Repeating the question in every course",
                  "No context at all",
                  "Naming the course, module, and what you tried",
                  "Asking in all capital letters",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Your learning record & certificates",
        objectives: [
          "Remember — list where your progress, bookings, and certificates are stored.",
          "Understand — explain what earns a certificate and how certificate verification works.",
          "Apply — view and download a certificate after passing your final quiz.",
          "Evaluate — decide what to check first if a completed course has not issued its certificate.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Your dashboard tracks every course you start or complete. Complete a course by passing all its module quizzes, and you unlock a certificate you can print or save as a PDF from the certificate page.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=-uMMRjrzPmE",
            caption: "Spaced repetition — the most powerful study technique.",
            summary: "A short explanation of spaced repetition and why it is one of the most effective study methods. It shows how to review material at growing intervals and track your learning over time.",
          },
          {
            type: "list",
            items: [
              "The dashboard shows progress per course and your certified count.",
              "Certificates name the course, your display name, and a unique number.",
              "Print or save as PDF directly from the certificate page.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Open Badges 3.0 specification",
                url: "https://github.com/1EdTech/openbadges-specification",
                note: "The open standard behind verifiable digital credentials.",
              },
              {
                label: "1EdTech - Open Badges standards page",
                url: "https://www.1edtech.org/standards/open-badges",
                note: "How employers and partners can verify your certificates.",
              },
              {
                label: "Digital credentials public validator",
                url: "https://github.com/1EdTech/digital-credentials-public-validator",
                note: "Open tool to check that a credential badge is authentic.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Certificates",
            passPercent: 60,
            questions: [
              {
                question: "What unlocks a course certificate?",
                options: [
                  "Booking a session",
                  "Leaving a review",
                  "Paying for the course only",
                  "Passing every module quiz",
                ],
                answerIndex: 3,
              },
              {
                question: "How do you get a PDF of your certificate?",
                options: [
                  "Open the certificate page and print / save as PDF",
                  "Email support and wait a week",
                  "It is mailed to your address",
                  "Certificates cannot be exported",
                ],
                answerIndex: 0,
              },
              {
                question: "Where does your overall progress live?",
                options: [
                  "It is not stored anywhere",
                  "On the dashboard",
                  "On the landing page",
                  "In the course comments",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Foundations",
    title: "Field Records & Data Logging with Your Products",
    description:
      "Get the most from your product's digital side — set up records, log events in the field, sync and export, and read the trend views.",
    priceCents: 0,
    durationMinutes: 16,
    order: 2,
    instructor: "Jules Carver",
    instructorTitle: "Technical Documentation Lead",
    modules: [
      {
        title: "Setting up your operation",
        objectives: [
          "Remember — list the fields that describe an operation (name, location, enterprise type, units).",
          "Understand — explain why a clean, consistent operation setup makes every later record comparable.",
          "Apply — create your operation and enter its basic details in the setup flow.",
          "Analyze — check whether your unit choices (hectares, acres, kg, heads) match how you record in the field.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Your product ships with a digital records side — an app and a cloud account that are part of what you bought. The value is not the software; it is the log you build in it. Set up once, correctly, and every event this season lands in a record you can use.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=AQ_jQ8t3dRo",
            caption: "Start with structure: operations, fields, and units in one place.",
            summary: "A walkthrough of a farm records tool and how to move through it. It shows where to set up operations, fields, and units in one place.",
          },
          {
            type: "code",
            prompt: true,
            text: "records setup --operation sunrise-farm\n[ok] operation   created\n[ok] field-01    added\n[ok] field-04    added\n[ok] unit        linked 2 devices\n[ok] team        3 members",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS on GitHub",
                url: "https://github.com/farmos/farmos",
                note: "Open-source farm record keeping - study how fields, assets and areas are structured.",
              },
              {
                label: "farmOS user guide",
                url: "https://farmos.org/guide/",
                note: "Step-by-step setup walkthrough you can follow on the live demo.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Setup check",
            passPercent: 60,
            questions: [
              {
                question: "What should you create first in the records app?",
                options: [
                  "A coupon code",
                  "A session booking",
                  "Your operation and its fields",
                  "A certificate",
                ],
                answerIndex: 2,
              },
              {
                question: "Why does each field get its own record?",
                options: [
                  "Because the app requires exactly one field",
                  "To make the setup take longer",
                  "Fields cannot be recorded",
                  "So events attach to the right place and stay comparable",
                ],
                answerIndex: 3,
              },
              {
                question: "Who should be invited to the operation?",
                options: [
                  "Your whole team — records belong to the operation",
                  "Nobody, ever",
                  "Only the accountant",
                  "Only people who own devices",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Linking your products",
        objectives: [
          "Remember — name the product types and devices that can be linked to an operation.",
          "Understand — explain what linking achieves: data flows from the product into your logging workspace.",
          "Apply — link a product or device to your operation and confirm it appears as linked.",
          "Analyze — troubleshoot a link that is not syncing data.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Linked product units make every log richer: an application logged from a linked unit carries the machine, the rate, and the time automatically. Link each unit once, under the field it works most.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=82ti-m7uHU4",
            caption: "Digital tools that connect your machines to your records.",
            summary: "A look at the FarmLogs farm management app and the data it brings together. It shows how machines and field records connect to one farm account.",
          },
          {
            type: "list",
            items: [
              "Link each product unit to the operation once.",
              "Units attach their own readings to the events you log.",
              "Rename units so the log reads clearly (e.g. 'sprayer-02').",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS data model",
                url: "https://github.com/farmos/farmos",
                note: "See how products (assets) connect to logs through taxonomy and lots.",
              },
              {
                label: "OpenTEAM",
                url: "https://openteam.community/",
                note: "Open technology ecosystem working on interoperable farm data - why linked records matter.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Linked units",
            passPercent: 60,
            questions: [
              {
                question: "What does a linked product unit add to a log?",
                options: [
                  "Nothing — linking is cosmetic",
                  "Machine, rate, and time automatically",
                  "The field's soil type",
                  "Weather history",
                ],
                answerIndex: 1,
              },
              {
                question: "When should you link a unit?",
                options: [
                  "Only after a fault",
                  "Only in winter",
                  "Once, during setup",
                  "Every single day",
                ],
                answerIndex: 2,
              },
              {
                question: "Why rename units?",
                options: [
                  "Because the app requires it",
                  "To confuse your team",
                  "Names are fixed and cannot change",
                  "So the log reads clearly later",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "The daily logging rhythm",
        objectives: [
          "Remember — state the minimum daily log habit (same time, same fields, complete entries).",
          "Understand — explain why small daily entries beat occasional catch-up logging for data quality.",
          "Apply — log a complete daily entry using the app's guided form.",
          "Evaluate — judge which of your tasks genuinely need logging versus which add noise.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Logs are most valuable when they are boring and consistent. Ten seconds of entry per event beats one perfect spreadsheet at harvest. Make logging part of the task itself — before you leave the field, the event is in.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=QijsZjlvxh4",
            caption: "How to keep records on the farm — Utah State University Extension.",
            summary: "An extension guide to keeping farm records that support daily decisions. It covers what to write down, when to do it, and how records help at tax time.",
          },
          {
            type: "note",
            tone: "info",
            text: "A log in the phone is not a record until it is synced to the cloud. Sync before you leave the field.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS - logging events",
                url: "https://farmos.org/guide/logs/",
                note: "Activity, observation and input logs map directly onto your daily rhythm.",
              },
              {
                label: "farmOS user guide",
                url: "https://farmos.org/guide/",
                note: "Full walkthrough of the logging workflow.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Daily rhythm",
            passPercent: 60,
            questions: [
              {
                question: "When should an event be logged?",
                options: [
                  "As it happens, before leaving the field",
                  "At the end of the season",
                  "Whenever there is free time",
                  "Only if it is unusual",
                ],
                answerIndex: 0,
              },
              {
                question: "When does an event become a record?",
                options: [
                  "When a team member sees it",
                  "When it is synced to the cloud",
                  "When it is typed into the phone",
                  "When the season ends",
                ],
                answerIndex: 1,
              },
              {
                question: "What makes a log most valuable over a season?",
                options: [
                  "Logging only unusual events",
                  "Photo attachments on everything",
                  "Consistency — ten seconds per event, every event",
                  "One detailed spreadsheet at harvest",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Event types & clean data",
        objectives: [
          "Remember — list the standard event types (application, planting, harvest, observation, maintenance).",
          "Understand — explain how mislabeled or incomplete events degrade trends and reports.",
          "Apply — record each event with the right type, date, and units.",
          "Analyze — spot and correct messy entries (duplicates, typos, wrong event type) in a log.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Standard event types keep exports clean: applications, irrigation, scouting runs, maintenance. Your own labels are fine — keep them few, spell them the same way every time, and the trend views stay trustworthy.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=HUKr0MSBJXU",
            caption: "Recordkeeping for the food or farm business — University of Wisconsin Extension.",
            summary: "A University of Wisconsin Extension video on recordkeeping for a farm or food business. It explains which records to keep and how to organize them so the data stays clean.",
          },
          {
            type: "code",
            prompt: true,
            text: "records log --field-04 --type application\n[ok] product    fert-12-12-12\n[ok] rate       180 kg/ha\n[ok] unit       spreader-01\n[ok] synced",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Awesome Agriculture",
                url: "https://github.com/brycejohnston/awesome-agriculture",
                note: "Curated index of farm data tools and standards to mine for clean-data examples.",
              },
              {
                label: "OpenTEAM community",
                url: "https://openteam.community/",
                note: "Standards work that makes clean, comparable records possible across tools.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Clean data",
            passPercent: 60,
            questions: [
              {
                question: "Why use the standard event types?",
                options: [
                  "Because free text is banned",
                  "To reduce the number of events",
                  "Standard types are slower to log",
                  "So exports and trend views stay clean",
                ],
                answerIndex: 3,
              },
              {
                question: "If you add your own labels, what matters?",
                options: [
                  "Keep them few and spell them the same way every time",
                  "Make them as creative as possible",
                  "Change them each week",
                  "Never use them at all",
                ],
                answerIndex: 0,
              },
              {
                question: "What should a logged application include?",
                options: [
                  "A photo of the operator",
                  "Product, rate, and unit",
                  "Only the date",
                  "Only the field name",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Syncing & exporting",
        objectives: [
          "Remember — describe the sync options and export formats available.",
          "Understand — explain when syncing happens and why offline entries queue until reconnected.",
          "Apply — export your records and open the file to verify it looks right.",
          "Evaluate — choose the export that suits your use case (backup, advisor, spreadsheet analysis).",
        ],
        content: [
          {
            type: "paragraph",
            text: "Sync keeps the cloud record current and safe. Export hands the same data to your spreadsheet or your agronomist's inbox — the export is the moment the log earns its keep.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=mVQxUxBmPlQ",
            caption: "Digitizing farm records — moving from paper to digital.",
            summary: "A short look at moving farm records from paper to digital tools. It covers the benefits of digital records and what to prepare before you switch.",
          },
          {
            type: "list",
            items: [
              "Sync before leaving the field and again at the end of the day.",
              "Exports carry every event type for the fields you select.",
              "The exported file is plain data — no special reader needed.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS repository",
                url: "https://github.com/farmos/farmos",
                note: "APIs and export options for getting records out of the system.",
              },
              {
                label: "OpenTEAM",
                url: "https://openteam.community/",
                note: "Interoperability formats for moving data between platforms.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Sync & export",
            passPercent: 60,
            questions: [
              {
                question: "When should you sync?",
                options: [
                  "Only when the app asks",
                  "Never — it happens by itself",
                  "Before leaving the field and at day's end",
                  "Once a month",
                ],
                answerIndex: 2,
              },
              {
                question: "What do exports contain?",
                options: [
                  "Only payment history",
                  "Only team member names",
                  "Nothing — exports are decorative",
                  "Every event type for the fields you select",
                ],
                answerIndex: 3,
              },
              {
                question: "Who can open an exported file?",
                options: [
                  "Anyone with a spreadsheet — no special reader",
                  "Only AgriSkills staff",
                  "Only the operation owner",
                  "Nobody; it is encrypted forever",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Reading trend views",
        objectives: [
          "Remember — name the chart types used in the trend views and what each one plots.",
          "Understand — explain how a trend line is built from your log entries over time.",
          "Apply — read a trend view and state what changed on your operation this month.",
          "Evaluate — judge when a trend is real versus an artifact of missing or inconsistent records.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Trend views turn the log into decisions: last season's irrigation history, this year's scouting counts, each field's fertility line. The snapshot is a moment; the trend is the story — and the story is what you paid for.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=pWTEM9bqaMU",
            caption: "Tech spotlight: telematics — turning machine data into decisions.",
            summary: "Successful Farming looks at telematics and the machine data it collects. It shows how that data becomes reports that help farmers make decisions.",
          },
          {
            type: "code",
            prompt: true,
            text: "records trend --field-04 --water\n[ok] week 20   34mm\n[ok] week 21   28mm\n[ok] week 22   41mm\n[ok] season  avg 34mm — within plan",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS user guide",
                url: "https://farmos.org/guide/",
                note: "Dashboards and log lists - how to read your records back as trends.",
              },
              {
                label: "farmOS on GitHub",
                url: "https://github.com/farmos/farmos",
                note: "See the reporting features in action on a real open codebase.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Trend views",
            passPercent: 60,
            questions: [
              {
                question: "What do trend views turn the log into?",
                options: [
                  "Session bookings",
                  "Decisions",
                  "New passwords",
                  "Coupon codes",
                ],
                answerIndex: 1,
              },
              {
                question: "Why does a trend beat a single snapshot?",
                options: [
                  "Trends are easier to screenshot",
                  "Trends do not need data",
                  "The trend shows direction; a snapshot only shows a moment",
                  "Snapshots are always wrong",
                ],
                answerIndex: 2,
              },
              {
                question: "The sample trend shows field-04 averaging 34mm — what is it?",
                options: [
                  "Over plan by half",
                  "Under plan completely",
                  "Not measurable",
                  "Within plan",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Foundations",
    title: "Reading Product & Field Guides",
    description:
      "A dependable method for reading guides, manuals, and technical material — and keeping the parts that matter.",
    priceCents: 2900,
    durationMinutes: 18,
    order: 3,
    instructor: "Jules Carver",
    instructorTitle: "Technical Documentation Lead",
    modules: [
      {
        title: "Why guides are reference documents",
        objectives: [
          "Remember — explain what a reference document is and how it differs from a tutorial.",
          "Understand — describe why guides are structured for look-up (scan, find, apply) rather than front-to-back reading.",
          "Apply — find the section of a guide that answers a specific question you have.",
          "Evaluate — judge when you need the guide versus when you can rely on memory or experience.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Product and field guides are dense by design: they are reference documents, not novels. Reading them front to back wastes time and buries the useful parts. Treat them as a map to query, not a story to consume.",
          },
          {
            type: "paragraph",
            text: "A tutorial teaches a skill step by step from start to finish. A guide answers a question you already have: what torque, what mix rate, what clearance. Knowing which one you hold saves you from reading instruction you did not need.",
          },
          {
            type: "paragraph",
            text: "Before opening a guide, write your question in one line, such as what is the mixing rate for this sprayer. The question narrows the search, and you can stop reading once the guide answers it.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=6l4JPsCUWug",
            caption: "Safety basics — a machine walkaround inspection.",
            summary: "A Caterpillar safety video on the machine walkaround inspection. It shows the key points to check before operating equipment.",
          },
          {
            type: "list",
            items: [
              "Guides answer questions; they do not entertain.",
              "The structure (headings, tables, callouts) is the navigation.",
              "Your job is to extract what applies to your equipment.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "EPA - Pesticide Labels",
                url: "https://www.epa.gov/pesticide-labels",
                note: "Labels are legal reference documents - start here for why they are structured the way they are.",
              },
              {
                label: "Penn State - Reading a Pesticide Label",
                url: "https://extension.psu.edu/what-you-need-to-know-about-reading-a-pesticide-label",
                note: "Plain-language tour of the parts of a label.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Reference mindset",
            passPercent: 60,
            questions: [
              {
                question: "How should you treat a field guide?",
                options: [
                  "As a reference document to query",
                  "As a novel to read cover to cover",
                  "As decoration for the shelf",
                  "As a legal contract to sign",
                ],
                answerIndex: 0,
              },
              {
                question: "What is the guide's navigation?",
                options: [
                  "Its weight",
                  "Headings, tables, and callouts",
                  "The page numbers only",
                  "The cover artwork",
                ],
                answerIndex: 1,
              },
              {
                question: "What should you extract from a guide?",
                options: [
                  "Only the warranty terms",
                  "Nothing — read it all anyway",
                  "What applies to your equipment",
                  "Every word, in order",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "The scan → read → review loop",
        objectives: [
          "Remember — restate the three steps of the loop: scan the structure, read the relevant section, review your action.",
          "Understand — explain why scanning first makes reading faster and safer.",
          "Apply — run the scan → read → review loop on a real product guide.",
          "Analyze — compare your result before and after following the loop to see what you missed by skipping steps.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Use a loop instead of a front-to-back pass: scan, read, review. Scan builds the map, read pulls the details, review makes them stick — and each pass takes a fraction of the time of reading cold.",
          },
          {
            type: "paragraph",
            text: "Start with the contents page and the headings. Read only the section that matches your question, then close the guide and say the answer out loud in your own words. If you cannot, read that section again.",
          },
          {
            type: "paragraph",
            text: "The review step takes a minute and shows you what you skipped. Write the answer, the page, and today's date in your field manual. Next time the question comes up, check your manual before the guide.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=E7CwqNHn_Ns",
            caption: "Taking notes — Crash Course Study Skills #1, applied to technical documents.",
            summary: "Crash Course explains how to take useful notes from a lesson or text. It covers preparing before you read and choosing what to write down.",
          },
          {
            type: "code",
            prompt: true,
            text: "scan()   -> read()  -> review()\nmap      -> notes    -> recall\n10% time -> 60% time -> 30% time",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "EPA - Keep Safe: Read the Label First",
                url: "https://www.epa.gov/pesticide-labels/keep-safe-read-label-first",
                note: "The official scan-first habit, demonstrated.",
              },
              {
                label: "Penn State - Reading a Pesticide Label",
                url: "https://extension.psu.edu/what-you-need-to-know-about-reading-a-pesticide-label",
                note: "A worked example of reading a label in order.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The loop",
            passPercent: 60,
            questions: [
              {
                question: "What is the first pass of the loop?",
                options: [
                  "Read every section in order",
                  "Review the glossary",
                  "Test the equipment",
                  "Scan — build the map of the document",
                ],
                answerIndex: 3,
              },
              {
                question: "What does the review pass do?",
                options: [
                  "Re-explain each section in your own words",
                  "Copy the whole guide verbatim",
                  "Skip the hard parts",
                  "Delete your notes",
                ],
                answerIndex: 0,
              },
              {
                question: "Which pass takes the most time?",
                options: [
                  "All are equal",
                  "Read",
                  "Scan",
                  "Review",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Reading safety sections first",
        objectives: [
          "Remember — list the safety topics guides typically cover (hazards, PPE, first steps, shutdown).",
          "Understand — explain why the safety section is non-optional reading before any hands-on task.",
          "Apply — locate and paraphrase the safety warnings for a task before starting it.",
          "Evaluate — assess whether you have the right training and protective measures for the task.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Do not skim the safety sections. They exist because equipment failures are unforgiving. Read them before anything else, and re-read them before any task you have not done recently.",
          },
          {
            type: "paragraph",
            text: "Safety sections list hazards, protective equipment, first aid, and shutdown steps. They use short commands for a reason: people read them under pressure. Learn where they sit in your guides before you need them.",
          },
          {
            type: "paragraph",
            text: "Before a hands-on task, open the safety page and check three things: the warning symbols, the required protective gear, and the shutdown or lockout steps. If you lack the training or the gear, stop and get them first.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=6Y_VT14aYSE",
            caption: "Pre-operation safety and maintenance inspection — from the John Deere manual.",
            summary: "A John Deere guide to the pre-operation safety and maintenance checks. It shows how to read the manual and inspect the machine before work begins.",
          },
          {
            type: "note",
            tone: "warn",
            text: "Safety callouts are not suggestions. When a guide says lock out, lock out.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NPIC - A to Z index",
                url: "https://npic.orst.edu/az.html",
                note: "Jump to Reading Pesticide Labels and Safety Data Sheet databases from one page.",
              },
              {
                label: "NPIC - National Pesticide Information Center",
                url: "https://npic.orst.edu/",
                note: "Free, science-based answers on signal words, PPE and first aid.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Safety first",
            passPercent: 60,
            questions: [
              {
                question: "When should you read the safety sections?",
                options: [
                  "Only in an emergency",
                  "Never — they are boilerplate",
                  "Before everything else, every time",
                  "Only when the machine is new",
                ],
                answerIndex: 2,
              },
              {
                question: "Safety callouts should be treated as:",
                options: [
                  "Suggestions",
                  "Marketing copy",
                  "Optional reading",
                  "Requirements",
                ],
                answerIndex: 3,
              },
              {
                question: "When should you re-read a safety section?",
                options: [
                  "Before any task you have not done recently",
                  "Once, at purchase",
                  "Only after an accident",
                  "Never",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Tables, diagrams & specs",
        objectives: [
          "Remember — identify the common spec formats: tables, diagrams, torque/flow charts, and part lists.",
          "Understand — explain how to read a spec row and convert it into a field decision.",
          "Apply — pull the correct specification (pressure, rate, clearance) for your equipment from a table.",
          "Analyze — cross-check two sources (guide table vs product label) that disagree.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Tables and diagrams carry most of the real information in a guide: clearances, torques, capacities, and flow paths. Read the caption, find your model, and trace the row — do not read a table like prose.",
          },
          {
            type: "paragraph",
            text: "A spec row means something only when you match it to your exact model, year, and attachment. Many manuals cover several models on one page. Confirm the heading above the table before you trust a number.",
          },
          {
            type: "paragraph",
            text: "When the guide and the product label disagree, stop. Labels are legal documents and often win for rates and safety. Record both numbers, call the supplier or extension office, and use the stricter value until the conflict is settled.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=BggoEriIKLo",
            caption: "How to conduct a daily walkaround inspection on a medium wheel loader.",
            summary: "A step-by-step daily walkaround inspection for a medium wheel loader. It shows how to check the machine and report any defects.",
          },
          {
            type: "code",
            prompt: true,
            text: "spec --model m-400 --clearance\n[ok] front   110 cm\n[ok] rear    95 cm\n[ok] note    check with attachment fitted",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "EPA - Pesticide Labels hub",
                url: "https://www.epa.gov/pesticide-labels",
                note: "Reference for decoding the table and specification sections of a label.",
              },
              {
                label: "Penn State - Reading a Pesticide Label",
                url: "https://extension.psu.edu/what-you-need-to-know-about-reading-a-pesticide-label",
                note: "See how rates, crop tables and specs are laid out.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Tables & specs",
            passPercent: 60,
            questions: [
              {
                question: "How do you read a spec table?",
                options: [
                  "Skip tables entirely",
                  "Find your model and trace the row",
                  "Read every cell left to right",
                  "Memorize the whole table",
                ],
                answerIndex: 1,
              },
              {
                question: "What carries most of the real information in a guide?",
                options: [
                  "The index page numbers",
                  "The binding",
                  "Tables and diagrams",
                  "The cover letter",
                ],
                answerIndex: 2,
              },
              {
                question: "The sample spec for model m-400 shows a front clearance of:",
                options: [
                  "95 cm",
                  "140 cm",
                  "Not listed",
                  "110 cm",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Keeping a personal field manual",
        objectives: [
          "Remember — describe what belongs in a personal field manual (settings, contacts, key specs, lessons).",
          "Understand — explain how a personal manual turns generic guides into operation-specific knowledge.",
          "Apply — create or update your field manual with at least three working notes.",
          "Create — design a simple manual structure you can actually maintain in the field.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The parts of a guide that apply to you are a small fraction of the whole. Collect them into a personal field manual — your equipment, your settings, your numbers — and the manufacturer's guide becomes a reference you rarely need to reopen.",
          },
          {
            type: "paragraph",
            text: "A sound field manual has three parts: a settings page for each machine, a contacts page for dealers and technicians, and a lessons page for things you learned the hard way. Keep it short and searchable.",
          },
          {
            type: "paragraph",
            text: "Paper in a binder works, and so does a note on your phone. The important part is that you update it at the bench or in the field, before the detail fades. A manual updated once a season is out of date by harvest.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=V6MXP0NK9hA",
            caption: "How to note-take and remember more — building your own field reference notes.",
            summary: "iCanStudy explains a note-taking method that helps you remember more from each session. It shows how to build notes you can review and reuse as a field reference.",
          },
          {
            type: "list",
            items: [
              "Write down settings that apply to your machines.",
              "Record service intervals with dates, not just mileages.",
              "Update the manual when a task reveals something new.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS user guide",
                url: "https://farmos.org/guide/",
                note: "Keep searchable reference notes in a real record-keeping system.",
              },
              {
                label: "farmOS on GitHub",
                url: "https://github.com/farmos/farmos",
                note: "Notes and document features that replace loose paper manuals.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Field manual",
            passPercent: 60,
            questions: [
              {
                question: "What belongs in a personal field manual?",
                options: [
                  "The settings and numbers that apply to your equipment",
                  "The full text of every guide you own",
                  "Only the safety pages",
                  "The marketing brochure",
                ],
                answerIndex: 0,
              },
              {
                question: "When should the manual be updated?",
                options: [
                  "Never — it is static",
                  "Whenever a task reveals something new",
                  "Once, when you buy the machine",
                  "Every five years",
                ],
                answerIndex: 1,
              },
              {
                question: "A good field manual makes the manufacturer's guide:",
                options: [
                  "Legally binding",
                  "Longer",
                  "Something you rarely need to reopen",
                  "Worthless and obsolete",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Applying the loop for real",
        objectives: [
          "Remember — recall the full loop and where to find guides for your products.",
          "Understand — connect each loop step to a real scenario (setup, calibration, troubleshooting).",
          "Apply — complete a guided practice: diagnose a simple problem using only the guide and the loop.",
          "Evaluate — reflect on which step you naturally skip and what it costs you.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The loop is deliberately mechanical. A habit does not need to be clever — it needs to run every time you open a manual. Next guide you open: scan it, read the sections that apply, review what you learned, and file one line in your field manual.",
          },
          {
            type: "paragraph",
            text: "Pick the next guide you need, find one real question, and run the loop with a timer. Most people scan in two minutes, read in five, and review in one. The habit feels slow once and fast forever.",
          },
          {
            type: "paragraph",
            text: "At the end of the week, review the lines you filed. If a step produced no note, you skipped it or the question was too vague. Adjust the question, not the habit, and run the loop again on the next machine.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=XIZcC_NRoOE",
            caption: "A safety walkaround on your machine — applying the scan-read-review loop on real equipment.",
            summary: "A Caterpillar safety walkaround on a real machine. It shows how to scan, read, and review equipment checks before you start work.",
          },
          {
            type: "note",
            tone: "info",
            text: "Ten minutes of loop beats an hour of cold reading — every time.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NPIC - Reading Pesticide Labels",
                url: "https://npic.orst.edu/az.html",
                note: "Practise the full scan-read-review loop with a real label in hand.",
              },
              {
                label: "farmOS - logging events",
                url: "https://farmos.org/guide/logs/",
                note: "Log the decision so the loop becomes an auditable record.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Putting it together",
            passPercent: 60,
            questions: [
              {
                question: "A habit only needs to be one thing. What?",
                options: [
                  "It needs to be clever",
                  "It needs to be fast",
                  "It needs to be impressive",
                  "It needs to run every time you open a manual",
                ],
                answerIndex: 3,
              },
              {
                question: "After reading a section that applies, what should you file?",
                options: [
                  "One line in your field manual",
                  "The whole section, copied out",
                  "Nothing",
                  "A photo of the page",
                ],
                answerIndex: 0,
              },
              {
                question: "Ten minutes of loop versus an hour of cold reading:",
                options: [
                  "It depends on the weather",
                  "The loop wins every time",
                  "Cold reading always wins",
                  "They are identical",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Soil & Water",
    title: "Soil Health Essentials",
    description:
      "Understand the four indicators of soil health and how to track them consistently across your fields.",
    priceCents: 4900,
    durationMinutes: 18,
    order: 4,
    instructor: "Dr. Amara Osei",
    instructorTitle: "Senior Agronomist",
    modules: [
      {
        title: "Why soil health comes first",
        objectives: [
          "Remember — list the main reasons soil health drives yields, water use, and input costs.",
          "Understand — explain how healthy soil (structure, biology, chemistry) supports everything above ground.",
          "Apply — assess your own fields: which soil factor is most likely limiting performance today.",
          "Evaluate — rank your fields by soil-health risk to set monitoring priorities.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Soil health is the foundation of every other decision on the farm. Water, nutrients, and root depth all report to the soil. Fix the soil and the rest of the system has a chance; ignore it and no input spends well.",
          },
          {
            type: "paragraph",
            text: "Healthy soil has three parts that work together: structure, biology, and chemistry. Structure gives roots and water room to move. Biology recycles residue into nutrients. Chemistry makes those nutrients available at the right time.",
          },
          {
            type: "paragraph",
            text: "Weak soil shows warning signs before yield drops: crusting after rain, standing water in low spots, pale crops on dry ridges, and hard digging. Walk your fields after rain and note where water sits or runs off.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=cGxr9N7FjkQ",
            caption: "Bringing the science of soil health home — USDA NRCS.",
            summary: "USDA NRCS explains why soil health matters for farms and how soil works. It introduces the soil health principles and what healthy soil does for crops.",
          },
          {
            type: "list",
            items: [
              "Every input passes through the soil first.",
              "Healthy soil holds water and nutrients longer.",
              "Soil problems show up as crop problems one season later.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "USDA NRCS - Soil Health",
                url: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health",
                note: "The national hub: principles, videos and land-type guidance.",
              },
              {
                label: "NRCS - Soil Health Fact Sheets",
                url: "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-health-fact-sheets",
                note: "Short science sheets on every soil health indicator.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Foundations of soil health",
            passPercent: 60,
            questions: [
              {
                question: "Why does soil health come first?",
                options: [
                  "It only matters on sandy fields",
                  "It matters only in wet years",
                  "Every other decision on the farm depends on it",
                  "It is the cheapest input",
                ],
                answerIndex: 2,
              },
              {
                question: "What does healthy soil do for water and nutrients?",
                options: [
                  "Rejects them",
                  "Converts them to salt",
                  "Nothing measurable",
                  "Holds them longer",
                ],
                answerIndex: 3,
              },
              {
                question: "Soil problems typically show up as crop problems:",
                options: [
                  "A season later",
                  "The same day",
                  "Never",
                  "Only in the lab report",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "The four indicators",
        objectives: [
          "Remember — name the four indicator groups you can check without a lab (structure, biology, chemistry, moisture).",
          "Understand — explain what each indicator tells you and how they interact.",
          "Apply — score one indicator in the field using the quick checks in this module.",
          "Analyze — interpret a low score: which other indicators should you check next to find the cause.",
        ],
        content: [
          {
            type: "paragraph",
            text: "You do not need laboratory equipment to track soil health. Four observable indicators — structure, biology, chemistry, and moisture — give you a practical framework you can check at the same points, in the same way, every time.",
          },
          {
            type: "paragraph",
            text: "Score each indicator on a simple three-step scale: low, fair, or good. Write the score and the date beside the same sample point. The scores matter less than how they change on your own field over time.",
          },
          {
            type: "paragraph",
            text: "Indicators talk to each other. Low biology often follows compaction, and low moisture holding often follows lost organic matter. When one score drops, check its neighbours before you pick a treatment.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=7gHOOZcpXbs",
            caption: "Moisture, the fourth indicator, managed properly.",
            summary: "Utah State University Extension explains how soil moisture affects yield and crop quality. It covers the role of water in soil and how to manage it.",
          },
          {
            type: "list",
            items: [
              "Structure — how well aggregates hold together under pressure.",
              "Biology — the organisms doing the work below the surface.",
              "Chemistry — the availability of the nutrients your crop needs.",
              "Moisture — how the soil holds and drains water.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NRCS - Soil Health Assessment",
                url: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-assessment",
                note: "Physical, chemical and biological indicator sheets plus scorecard guidance.",
              },
              {
                label: "NRCS - Soil Health",
                url: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health",
                note: "Context for why indicators are measured together.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The four indicators",
            passPercent: 60,
            questions: [
              {
                question: "Which of these is one of the four indicators?",
                options: [
                  "Elevation",
                  "Structure",
                  "Texture",
                  "Slope",
                ],
                answerIndex: 1,
              },
              {
                question: "What does the chemistry indicator track?",
                options: [
                  "How fast water drains",
                  "How deep the roots grow",
                  "Availability of the nutrients your crop needs",
                  "The number of earthworms",
                ],
                answerIndex: 2,
              },
              {
                question: "How many indicators does the course track?",
                options: [
                  "Two",
                  "Seven",
                  "Twelve",
                  "Four",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Structure & biology",
        objectives: [
          "Remember — describe what good soil structure looks like (aggregates, porosity, rooting depth).",
          "Understand — explain how soil organisms build structure and cycle nutrients.",
          "Apply — perform a simple structure test (spade slice, slake test) and a biology check (worm count).",
          "Analyze — connect a compaction or crusting symptom to its management cause.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Structure is how aggregates hold together under pressure — crumbly but cohesive, with pore space for air and roots. Biology is the organisms doing the work: bacteria, fungi, and the earthworms that are the visible proof of a functioning soil food web.",
          },
          {
            type: "paragraph",
            text: "To test structure, dig a spade slice and break it open. Good soil breaks into small rounded crumbs; poor soil breaks into hard blocks or flat plates. To test biology, count earthworms in one spade-sized block over five minutes.",
          },
          {
            type: "paragraph",
            text: "Traffic and tillage cause most compaction. Keep heavy loads off wet soil, spread the weight over more wheels or tracks, and cut the number of passes. Add compost or cover-crop residue to feed the organisms that rebuild crumbs.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=elEuxFzbTO0",
            caption: "Soil organic matter — everything you need to know about organic matter on your farm.",
            summary: "A guide to soil organic matter and why it matters on a farm. It explains what organic matter is, how it builds soil structure, and how to manage it.",
          },
          {
            type: "code",
            prompt: true,
            text: "soil check --profile field-04\n[ok] structure    good — crumbly, holds shape\n[ok] biology     fair — worms at 3 points\n[ok] note        add organic matter this fall",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NRCS - Soil Health Fact Sheets",
                url: "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-health-fact-sheets",
                note: "Aggregation, compaction and soil biology sheets.",
              },
              {
                label: "SoilWeb",
                url: "https://soilweb.ucdavis.edu/",
                note: "Look up the soil series and texture under your own location.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Structure & biology",
            passPercent: 60,
            questions: [
              {
                question: "What does good structure look like in your hand?",
                options: [
                  "Crumbly but cohesive, with pore space",
                  "Hard and solid",
                  "Dusty and loose",
                  "Slick and greasy",
                ],
                answerIndex: 0,
              },
              {
                question: "What is the visible proof of a working soil food web?",
                options: [
                  "Bare ground",
                  "Earthworms",
                  "Dry crust",
                  "Standing water",
                ],
                answerIndex: 1,
              },
              {
                question: "The sample check marked biology as 'fair' — what does the note suggest?",
                options: [
                  "Tillage the field deeper",
                  "Do nothing",
                  "Add organic matter this fall",
                  "Add more fertilizer now",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Chemistry & moisture",
        objectives: [
          "Remember — name the core chemistry checks (pH, salts/EC) and how moisture interacts with them.",
          "Understand — explain why chemistry results are only useful with consistent moisture conditions.",
          "Apply — take a consistent chemistry and moisture reading at the right time and depth.",
          "Evaluate — judge whether a chemistry result reflects the soil or a sampling mistake.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Chemistry is nutrient availability — the part of the soil you can move with a fertilizer plan, and the reason soil tests exist. Moisture is how the soil holds and drains water: too tight drowns roots, too loose loses every drop.",
          },
          {
            type: "paragraph",
            text: "A standard soil test measures pH, salts, and nutrients, and a simple field kit can check pH and moisture between lab visits. Keep the same lab and the same tests each time, because different methods give different numbers.",
          },
          {
            type: "paragraph",
            text: "Chemistry results depend on moisture and depth. A sample from wet soil at a different depth can make the same field look worse or better. Record depth, wetness, and date with every reading so you can explain the change later.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=qcH9aYIbgF4",
            caption: "How to test your garden soil for pH and nutrients with a soil testing kit.",
            summary: "A demonstration of a soil testing kit for pH and nutrients. It shows how to take a sample, run the tests, and read the results.",
          },
          {
            type: "note",
            tone: "info",
            text: "Moisture is the indicator that changes fastest. Check it the same day of the week, and note the weather since the last check.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NRCS - Soil Health Assessment",
                url: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-assessment",
                note: "Chemical and water indicator guides.",
              },
              {
                label: "NRCS - Soil Health Fact Sheets",
                url: "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-health-fact-sheets",
                note: "pH, salinity and water-holding-capacity references.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Chemistry & moisture",
            passPercent: 60,
            questions: [
              {
                question: "Which indicator can you move with a fertilizer plan?",
                options: [
                  "Biology",
                  "Structure",
                  "Moisture",
                  "Chemistry",
                ],
                answerIndex: 3,
              },
              {
                question: "What happens when soil holds water too tightly?",
                options: [
                  "Roots drown",
                  "Roots grow faster",
                  "Nutrients double",
                  "Nothing",
                ],
                answerIndex: 0,
              },
              {
                question: "How should moisture checks be scheduled?",
                options: [
                  "Randomly",
                  "The same day each week, noting the weather since",
                  "Only after rain",
                  "Only in drought",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Sampling the same way every time",
        objectives: [
          "Remember — state the fixed elements of a comparable sample (location, depth, timing, method).",
          "Understand — explain why changing any sampling element makes results impossible to compare over time.",
          "Apply — follow the standard sampling pattern for a field and log it.",
          "Analyze — spot why two results from the same field disagreed (depth, wetness, or location drift).",
        ],
        content: [
          {
            type: "paragraph",
            text: "Sample the same three points in each field every time. Consistency is what makes the record comparable season to season — a change between checks means something only if the method did not change between checks.",
          },
          {
            type: "paragraph",
            text: "Mark three points per field that represent your main soil zones: a good spot, an average spot, and a weak spot. Walk the same line to each point and sample at the same depth, such as 0 to 15 centimetres for a soil index.",
          },
          {
            type: "paragraph",
            text: "Mix the small samples from the points in a clean bucket, label the bag with field, point, depth, and date, and keep it cool and dry. A mixed sample from the whole field hides your weak zone.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=eo2pS9mSZi8",
            caption: "How to collect a soil sample for lab analysis.",
            summary: "A practical guide to collecting soil samples for lab analysis. It shows how to sample a field the same way each time so results can be compared.",
          },
          {
            type: "list",
            items: [
              "Mark the three points; do not eyeball them each week.",
              "Sample at the same depth and the same stage of the day.",
              "Record the weather since the last check with every entry.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Missouri Extension - Understanding Your Soil Test Report",
                url: "https://extension.missouri.edu/publications/g9077",
                note: "How to sample, where to send samples, and how labs report results.",
              },
              {
                label: "UMD - Understanding Your Soil Test Report",
                url: "https://extension.umd.edu/resource/understanding-your-soil-test-report",
                note: "Consistent sampling explained for home and field.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Consistent sampling",
            passPercent: 60,
            questions: [
              {
                question: "How many points should you sample per field?",
                options: [
                  "One point, wherever is easiest",
                  "As many as the weather allows",
                  "The same three points every time",
                  "A new random point each week",
                ],
                answerIndex: 2,
              },
              {
                question: "Why must the method stay identical?",
                options: [
                  "Because the lab requires it",
                  "To save time",
                  "It does not matter",
                  "So changes mean something and records stay comparable",
                ],
                answerIndex: 3,
              },
              {
                question: "What should accompany every moisture entry?",
                options: [
                  "The weather since the last check",
                  "A photo of the sky",
                  "The soil test date",
                  "Nothing extra",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Reading your trend line",
        objectives: [
          "Remember — describe how a soil-health trend is charted from repeated samples over seasons.",
          "Understand — explain the difference between a real trend and noise from inconsistent sampling.",
          "Apply — read your trend view and summarize whether each field is stable, improving, or declining.",
          "Evaluate — decide which management change deserves credit or blame from the trend evidence.",
        ],
        content: [
          {
            type: "paragraph",
            text: "You are not looking for a perfect score. You are building a trend line — and the trend, not the snapshot, is what guides your decisions. A fair biology reading that improves across three seasons is worth more than one perfect reading.",
          },
          {
            type: "paragraph",
            text: "Plot each indicator as a simple line or table beside its season. One rainy week can make a single reading look bad. Three seasons of the same method show whether the soil is truly changing and whether your practice is working.",
          },
          {
            type: "paragraph",
            text: "When a trend improves, write down what changed: a cover crop, less traffic, added compost, or a new rotation. When it falls, check the method first, then the weather. Change one practice at a time so you know what caused the shift.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=Jt0cxctzNEo",
            caption: "Reading your soil test — Ag PhD.",
            summary: "Ag PhD walks through how to read a soil test report. It explains the numbers and what they mean for fertilizer decisions.",
          },
          {
            type: "code",
            prompt: true,
            text: "soil trend --field-04\n[ok] 2023  structure fair  biology low\n[ok] 2024  structure good biology fair\n[ok] 2025  structure good biology fair\n[ok] trend  improving — keep the routine",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "How to read low/optimum/high bands and watch them move over years.",
              },
              {
                label: "Missouri Extension - Soil Test Report",
                url: "https://extension.missouri.edu/publications/g9077",
                note: "Track the same field across seasons.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The trend line",
            passPercent: 60,
            questions: [
              {
                question: "What should you be building across samples?",
                options: [
                  "A laboratory-grade report",
                  "A trend line that guides decisions",
                  "A perfect score on every check",
                  "A larger dataset than your neighbors",
                ],
                answerIndex: 1,
              },
              {
                question: "Which is worth more?",
                options: [
                  "The lab report alone",
                  "The highest single score",
                  "A fair reading that improves across seasons",
                  "One perfect reading that never repeats",
                ],
                answerIndex: 2,
              },
              {
                question: "The sample trend for field-04 is:",
                options: [
                  "Declining",
                  "Flat",
                  "Not measurable",
                  "Improving — keep the routine",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Soil & Water",
    title: "Reading Soil Tests & Building a Fertility Plan",
    description:
      "Turn a soil test report into a fertility plan you can defend — what to apply, how much, and how to record it.",
    priceCents: 4900,
    durationMinutes: 18,
    order: 5,
    instructor: "Dr. Amara Osei",
    instructorTitle: "Senior Agronomist",
    modules: [
      {
        title: "What a soil test is for",
        objectives: [
          "Remember — list what a standard soil test reports (pH, CEC, macro and micronutrients, OM).",
          "Understand — explain what a soil test can and cannot tell you about your fields.",
          "Apply — locate each reported value on a real lab report.",
          "Evaluate — decide when a soil test is worth taking versus when a cheaper check answers the question.",
        ],
        content: [
          {
            type: "paragraph",
            text: "A soil test is only as useful as the plan you build from it. The report is a snapshot of availability at one moment; the plan turns that snapshot into actions — what to apply, how much, and how to record it so next season's test means something.",
          },
          {
            type: "paragraph",
            text: "A standard report usually lists pH, buffer pH, organic matter, cation exchange capacity, and the main nutrients. It may also list base saturation and micronutrients. Learn where each value sits on the page so you can read a new report quickly.",
          },
          {
            type: "paragraph",
            text: "A soil test cannot tell you the total nutrient store in the soil, and it cannot predict yield. It shows what is available now and how the soil will respond to lime or fertilizer. Use it to set rates, then confirm with the crop.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=np9RbtHX6mA",
            caption: "Soil testing made easy — the report explained.",
            summary: "Heifer USA explains a soil test report in plain language. It shows what each section measures and how a test guides your fertility plan.",
          },
          {
            type: "list",
            items: [
              "The report measures availability, not total nutrients.",
              "The plan decides what changes, and in what order.",
              "The record makes next season's report comparable.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Missouri Extension - Understanding Your Soil Test Report",
                url: "https://extension.missouri.edu/publications/g9077",
                note: "Why test, what it measures and what it cannot tell you.",
              },
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "The three-way reading of low, optimum and high results.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Purpose of the test",
            passPercent: 60,
            questions: [
              {
                question: "What does a soil test actually measure?",
                options: [
                  "Nutrient availability at one moment",
                  "Total nutrient content forever",
                  "Crop yield potential",
                  "The weather forecast",
                ],
                answerIndex: 0,
              },
              {
                question: "What turns a report into action?",
                options: [
                  "Sending it to a neighbor",
                  "A fertility plan",
                  "Reading it twice",
                  "Filing it away",
                ],
                answerIndex: 1,
              },
              {
                question: "Why keep the record of what you applied?",
                options: [
                  "For the tax office only",
                  "No reason",
                  "So next season's test is comparable",
                  "Because the lab requires it",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "pH — the master switch",
        objectives: [
          "Remember — state the target pH range for common crops and the scale used.",
          "Understand — explain why pH controls nutrient availability more than any other single factor.",
          "Apply — interpret a pH result and identify whether lime or acidification is indicated.",
          "Analyze — diagnose a deficiency symptom that is actually a pH problem in disguise.",
        ],
        content: [
          {
            type: "paragraph",
            text: "pH is the master switch. Outside the 6.0–7.0 band, nutrients lock up no matter how much you apply. Read it first, correct it first, and re-test before spending a cent on the rest of the plan.",
          },
          {
            type: "paragraph",
            text: "Low pH slows the microbes that release nitrogen and ties up phosphorus. High pH locks up iron, zinc, and manganese. Most field crops do best between 6.0 and 7.0, but check the target for your specific crop before you lime.",
          },
          {
            type: "paragraph",
            text: "Lime raises pH and supplies calcium and magnesium. Elemental sulfur lowers pH, slowly and at higher cost. Apply the rate from the report, work it into the topsoil, and re-test after a season or two to confirm the change.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=PPzsBKnxj3g",
            caption: "How to test and measure your soil pH at home.",
            summary: "A home method for testing and measuring soil pH. It shows how to prepare the sample, run the test, and interpret the result.",
          },
          {
            type: "note",
            tone: "warn",
            text: "Lime takes months to work. Correct pH a season ahead of the crop that needs it.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "pH bands and lime guidance in one place.",
              },
              {
                label: "UMD - Understanding Your Soil Test Report",
                url: "https://extension.umd.edu/resource/understanding-your-soil-test-report",
                note: "Why pH controls every other reading on the sheet.",
              },
            ],
          },
          {
            type: "quiz",
            title: "pH basics",
            passPercent: 60,
            questions: [
              {
                question: "Why is pH called the master switch?",
                options: [
                  "It controls the price of fertilizer",
                  "It decides the crop variety",
                  "It never changes",
                  "Outside the 6.0–7.0 band, nutrients lock up",
                ],
                answerIndex: 3,
              },
              {
                question: "What corrects low pH?",
                options: [
                  "Lime",
                  "More nitrogen",
                  "More irrigation",
                  "Deeper tillage",
                ],
                answerIndex: 0,
              },
              {
                question: "Why correct pH a season ahead?",
                options: [
                  "It does not matter when",
                  "Lime takes months to work",
                  "It is cheaper that way",
                  "The lab requires it",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "CEC & holding capacity",
        objectives: [
          "Remember — recall what CEC measures and the units a lab reports it in.",
          "Understand — explain how clay type and organic matter set a soil's holding capacity.",
          "Apply — rank two soils by how often they need re-fertilizing using their CEC values.",
          "Evaluate — judge when a low-CEC soil needs split applications rather than one big dose.",
        ],
        content: [
          {
            type: "paragraph",
            text: "CEC is your soil's nutrient holding capacity. High-CEC soils forgive mistakes — they hold what you apply and release it slowly. Low-CEC soils punish them: every application is a race against leaching.",
          },
          {
            type: "paragraph",
            text: "CEC is reported in milliequivalents per 100 grams. Sand usually reads under 10, silt and clay loam from 10 to 20, and heavy clay or organic soil above 20. Higher CEC means the soil holds more nutrients against rain.",
          },
          {
            type: "paragraph",
            text: "On low-CEC soil, split fertilizer into several smaller doses across the season. On high-CEC soil, one well-timed application is safer. Also check base saturation, because too much calcium or magnesium can block potassium uptake.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=vgLJ_u4GtpY",
            caption: "CEC, organic matter, pH, and buffer index on a real report.",
            summary: "Midwest Laboratories explains the main parts of a soil test report: CEC, organic matter, pH, and buffer index. It shows how these values relate to how well a soil can hold nutrients.",
          },
          {
            type: "code",
            prompt: true,
            text: "lab report --field-04 --spring\n[ok] ph      6.4    target 6.2–6.8\n[ok] cec     12.8   meq/100g — medium\n[ok] p       34     ppm    target 25–40\n[warn] k       118    ppm    low — below 140",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "CEC, base saturation and what they mean for nutrient availability.",
              },
              {
                label: "Missouri Extension - Understanding Your Soil Test Report",
                url: "https://extension.missouri.edu/publications/g9077",
                note: "CEC explained with a real report example.",
              },
            ],
          },
          {
            type: "quiz",
            title: "CEC",
            passPercent: 60,
            questions: [
              {
                question: "What does CEC measure?",
                options: [
                  "Drainage speed",
                  "Soil temperature",
                  "Nutrient holding capacity",
                  "Crop growth rate",
                ],
                answerIndex: 2,
              },
              {
                question: "On a low-CEC soil, applications:",
                options: [
                  "Last forever",
                  "Never need repeating",
                  "Become unnecessary",
                  "Race against leaching",
                ],
                answerIndex: 3,
              },
              {
                question: "The sample report lists CEC at 12.8 meq/100g. How is it rated?",
                options: [
                  "Medium",
                  "High",
                  "Very high",
                  "Not rated",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Reading macronutrients",
        objectives: [
          "Remember — list the primary macronutrients and the units used on a typical report.",
          "Understand — explain what the index or ppm band for P and K really tells you.",
          "Apply — read an N-P-K panel and spot which nutrient is limiting first.",
          "Analyze — compare last season's report to this one and identify the trend direction.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Nitrogen, phosphorus, potassium, and sulfur are reported as availability, not truth. Compare each against the target for your crop and soil type — the report's 'low / medium / high' banding does the first pass for you.",
          },
          {
            type: "paragraph",
            text: "Phosphorus and potassium are tested in parts per million or an index. Sulfur and magnesium are often reported too, and low values are common on sandy or high-pH soils. Read each band against the target for your crop.",
          },
          {
            type: "paragraph",
            text: "Compare this report with last season's row by row. Rising potassium after a fertilizer year shows the plan worked. A nutrient that stays low despite applications points to a pH problem, a rate problem, or a leaching problem.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=HYrkcfE62Pg",
            caption: "How to interpret your soil test results — UMN Extension.",
            summary: "University of Minnesota Extension shows how to read your soil test results. It explains the nutrient levels and what they mean for crop needs.",
          },
          {
            type: "list",
            items: [
              "P and K are soil-borne — the report reflects your field.",
              "N is mobile — read it with the crop stage in mind.",
              "A 'low' band means a plan action, not a panic.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Missouri Extension - Understanding Your Soil Test Report",
                url: "https://extension.missouri.edu/publications/g9077",
                note: "N-P-K and secondary nutrient bands explained.",
              },
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "Match each nutrient to its plant-response category.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Macronutrients",
            passPercent: 60,
            questions: [
              {
                question: "In the sample report, which nutrients are below target?",
                options: [
                  "Only phosphorus",
                  "Potassium and magnesium",
                  "Phosphorus and nitrogen",
                  "pH and CEC",
                ],
                answerIndex: 1,
              },
              {
                question: "How should nitrogen be read?",
                options: [
                  "Only in spring",
                  "It is never reported",
                  "With the crop stage in mind",
                  "As a fixed soil number",
                ],
                answerIndex: 2,
              },
              {
                question: "A 'low' band in the report means:",
                options: [
                  "The field is ruined",
                  "Skip the field this year",
                  "Nothing at all",
                  "A plan action, not a panic",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Building the plan in three passes",
        objectives: [
          "Remember — name the three passes used to build a fertility plan.",
          "Understand — explain why pH and structure corrections come before nutrient top-ups.",
          "Apply — draft a season plan that sequences lime, base fertilizer, and top-dressing.",
          "Create — turn a completed soil report into a written plan with rates, timing, and triggers.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Correct pH first — lime or sulfur changes everything downstream. Then address the deficit that costs the most, usually potassium or magnesium when they read low. Hold nitrogen for the crop stage; it is managed in-season, not dumped at planting.",
          },
          {
            type: "paragraph",
            text: "Write a short plan with three lines: what to apply, how much per hectare, and when. Include the source of each rate, such as the lab recommendation or your extension guide, so another person can check the plan.",
          },
          {
            type: "paragraph",
            text: "Add triggers for in-season changes: a tissue test, a colour check at a set growth stage, or a rainfall limit. Triggers keep the plan tied to the crop instead of the calendar, and they make top-dressing a measured choice.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=xsSmpgx8ncY",
            caption: "Building a comprehensive nutrient management plan.",
            summary: "A walkthrough of building a comprehensive nutrient management plan. It covers how to use soil tests and crop needs to plan nutrient applications.",
          },
          {
            type: "list",
            items: [
              "Pass one: correct pH before anything else.",
              "Pass two: fix the deficit that costs the most, at the recommended rate.",
              "Pass three: stage nitrogen to the crop, not to the calendar.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UMD - Understanding Your Soil Test Report",
                url: "https://extension.umd.edu/resource/understanding-your-soil-test-report",
                note: "Turn the report into an order of operations.",
              },
              {
                label: "OSU Extension - Soil Test Interpretation Guide",
                url: "https://extension.oregonstate.edu/catalog/ec-1478-soil-test-interpretation-guide",
                note: "Worked recommendation logic you can copy.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Three passes",
            passPercent: 60,
            questions: [
              {
                question: "Which correction comes first in a fertility plan?",
                options: [
                  "pH",
                  "Phosphorus",
                  "Nitrogen",
                  "Potassium",
                ],
                answerIndex: 0,
              },
              {
                question: "In pass two, what do you fix first?",
                options: [
                  "The smallest deficiency",
                  "The deficit that costs the most",
                  "The cheapest product",
                  "Whatever is on sale",
                ],
                answerIndex: 1,
              },
              {
                question: "How should nitrogen be applied?",
                options: [
                  "All at harvest",
                  "Never",
                  "Staged to the crop, in-season",
                  "All at planting",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Logging & defensible decisions",
        objectives: [
          "Remember — state what must be logged for every fertilizer decision.",
          "Understand — explain why the log, not the memory, is what defends a decision later.",
          "Apply — record an application event with product, rate, date, and field.",
          "Evaluate — audit a season of logs and judge which decisions had real evidence behind them.",
        ],
        content: [
          {
            type: "paragraph",
            text: "A plan written but not logged is a guess. After each application, record the product, rate, and date. The record is what makes next season's test comparable — and your decisions defensible when anyone asks why you did what you did.",
          },
          {
            type: "paragraph",
            text: "For each application record the field, date, product, analysis, rate, method, and operator. Attach the receipt or delivery note. If you spread near a neighbour or waterway, note the wind and buffer distance too.",
          },
          {
            type: "paragraph",
            text: "At season end, line up the log beside the soil test and the yield map. You will see which applications paid and which were wasted. Keep the file for at least three seasons so patterns have a chance to show.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=51c5IJwFHFA",
            caption: "How to keep records at the farm — the format for taking records.",
            summary: "A look at a simple format for farm recordkeeping. It shows what to record and how to keep the log useful for later decisions.",
          },
          {
            type: "code",
            prompt: true,
            text: "application log --field-04 --spring\n[ok] product   lime, 2 t/ha\n[ok] product   k-mag, 150 kg/ha\n[ok] date      14 mar\n[ok] recorded  by j. brennan",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS on GitHub",
                url: "https://github.com/farmos/farmos",
                note: "Record applications, soil tests and results in an auditable trail.",
              },
              {
                label: "farmOS - logging events",
                url: "https://farmos.org/guide/logs/",
                note: "Turn a fertility plan into dated, reviewable log entries.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The record",
            passPercent: 60,
            questions: [
              {
                question: "What should every logged application include?",
                options: [
                  "Only the date",
                  "Only the field",
                  "A photo of the truck",
                  "Product, rate, and date",
                ],
                answerIndex: 3,
              },
              {
                question: "A plan that is written but not logged is:",
                options: [
                  "A guess",
                  "A contract",
                  "A record",
                  "A report",
                ],
                answerIndex: 0,
              },
              {
                question: "What does the log make your decisions?",
                options: [
                  "Obsolete",
                  "Defensible",
                  "Secret",
                  "Automatic",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Crops & Plant Health",
    title: "Seasonal Scouting: Pests, Disease & Thresholds",
    description:
      "A weekly field-scouting routine that replaces panic with data — what to look for, how to sample, and when damage crosses the economic threshold.",
    priceCents: 4900,
    durationMinutes: 18,
    order: 6,
    instructor: "Dr. Sana Kapoor",
    instructorTitle: "Crop Protection Specialist",
    modules: [
      {
        title: "Why routine beats response",
        objectives: [
          "Remember — recall the core difference between routine scouting and crisis response.",
          "Understand — explain why problems caught early cost less to control.",
          "Apply — schedule a weekly scouting slot that protects the routine from busy weeks.",
          "Evaluate — judge a past pest outbreak and identify which early sign was missed.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Most crop damage is discovered late, because most of us scout like it is an emergency response instead of a routine. A weekly loop — walk, count, log, decide — shows you the problem while it is still cheap to fix, and gives you the numbers to prove the fix was necessary.",
          },
          {
            type: "paragraph",
            text: "Set a fixed scouting day each week and put it in your calendar like a meeting. One hour per field is enough when the route is planned. Move the day only for heavy rain or a holiday, and note the change in the log.",
          },
          {
            type: "paragraph",
            text: "Carry a small kit: notebook or phone, hand lens, a white sheet for beating plants, a flag, and a copy of your thresholds. Walk the field before spraying and keep a photo of any unusual damage.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=lIzh9ua1iVk",
            caption: "IPM is a routine, not a response — the foundations.",
            summary: "Utah State University Extension introduces integrated pest management. It explains why IPM is a routine of prevention, monitoring, and treated action, not just a response to a pest outbreak.",
          },
          {
            type: "list",
            items: [
              "Response scouting finds problems late and expensive.",
              "Routine scouting finds them early and cheap.",
              "The log turns sightings into evidence.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UC IPM - Pest Management Guidelines & monitoring",
                url: "https://ipm.ucanr.edu/",
                note: "The reference for crop-by-crop pest monitoring: sampling guidelines, action thresholds and management options from University of California research.",
              },
              {
                label: "Crop Protection Network - Crop Scouting Basics web book",
                url: "https://cropprotectionnetwork.org/web-books/crop-scouting-basics-for-corn-and-soybean",
                note: "Free illustrated web book on walk patterns, scouting calendars and when to act - built for field scouts.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Routine vs response",
            passPercent: 60,
            questions: [
              {
                question: "Why does routine beat response?",
                options: [
                  "Response never works at all",
                  "Routine replaces the need to think",
                  "Problems are found early, while they are cheap to fix",
                  "Routine takes less time overall",
                ],
                answerIndex: 2,
              },
              {
                question: "The weekly loop is:",
                options: [
                  "Spray, wait, spray again",
                  "Call, guess, hope",
                  "Skip, skip, skip",
                  "Walk, count, log, decide",
                ],
                answerIndex: 3,
              },
              {
                question: "What does the log turn sightings into?",
                options: [
                  "Evidence",
                  "Rumors",
                  "Marketing",
                  "Guesses",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "The weekly loop",
        objectives: [
          "Remember — list the steps of the weekly scouting loop in order.",
          "Understand — explain what each step contributes to a reliable decision.",
          "Apply — run the loop on one real field and record a clean result.",
          "Analyze — spot which step of the loop broke down when an infestation slipped through.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Walk a fixed pattern — the same transect or W-shape every week, so sightings are comparable. Sample the right spots: field edges, low areas, and the patches that were hot last season. Count, don't guess — record counts per plant or per trap, never 'a lot'.",
          },
          {
            type: "paragraph",
            text: "Plan the route on a field map before you walk. Mark the stops and the number of plants or traps at each stop. A W pattern covers more of the field than a straight line down the middle, and it repeats easily.",
          },
          {
            type: "paragraph",
            text: "At each stop, check the whole plant: upper leaves, lower leaves, stem, and roots. Look under leaves for insects and eggs, and turn over dead leaves for mold. Write the count at each stop, then add the totals.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=QOALTFgOoxM",
            caption: "Crop scouting — what crop scouting is and why we do it.",
            summary: "An introduction to crop scouting and its purpose. It explains what scouts look for and why regular field checks protect yield.",
          },
          {
            type: "code",
            prompt: true,
            text: "scout run --field-04 --week-12\n[ok] aphids     4 / plant   threshold 10\n[ok] mildew     trace      threshold 5% leaf\n[warn] armyworm   6 / trap    threshold 8\n[info] record     logged",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UW-Madison Crops & Soils - Introduction to Crop Scouting",
                url: "https://cropsandsoils.extension.wisc.edu/articles/introduction-to-crop-scouting/",
                note: "Webinar and write-up covering the repeatable weekly loop: pre-field prep, field pattern, data sheets and follow-up.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The loop in practice",
            passPercent: 60,
            questions: [
              {
                question: "Why walk the same pattern every week?",
                options: [
                  "It covers the field evenly in one pass",
                  "So sightings are comparable week to week",
                  "It is faster than a random walk",
                  "Pests follow fixed paths",
                ],
                answerIndex: 1,
              },
              {
                question: "Which spots should you sample?",
                options: [
                  "Only the highest ground",
                  "Wherever the truck stops",
                  "Edges, low areas, and last season's hot patches",
                  "Only the middle of the field",
                ],
                answerIndex: 2,
              },
              {
                question: "In the sample log, which pest is closest to its threshold?",
                options: [
                  "Aphids — 4 of 10",
                  "Mildew — trace",
                  "None of them",
                  "Armyworm — 6 of 8",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Where and how to sample",
        objectives: [
          "Remember — recall the standard W or zig-zag walking pattern for fields.",
          "Understand — explain why sampling points are chosen away from edges and headlands.",
          "Apply — mark a sampling route for a given field shape and crop stage.",
          "Analyze — compare samples from two zones and decide whether to treat them separately.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Pests arrive at edges first. Sample the perimeter and the low, sheltered corners where humidity and pest pressure build, then sample the interior for comparison. The same number of stops, the same stops, every week.",
          },
          {
            type: "paragraph",
            text: "Fields with different crops or planting dates need separate routes and separate thresholds. A windbreak, ditch, or treeline can hold pests longer on one side. Mark those zones so a later scout finds them.",
          },
          {
            type: "paragraph",
            text: "If one zone has far more pests than another, treat or sample it as its own block. Spot treatment on the hot zone saves money and protects helpful insects in the rest of the field. Record the zone on your map.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=F_MAHfhBf60",
            caption: "Where to look and how to sample for pests.",
            summary: "Utah State University Extension shows where to look for pests in a garden. It covers how to sample plants and record what you find.",
          },
          {
            type: "list",
            items: [
              "Walk the edges first — that is where pests arrive.",
              "Sample low and sheltered corners every week.",
              "Keep the stop count and positions identical.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Introduction to Crop Scouting (UF/IFAS via MOspace)",
                url: "https://mospace.umsystem.edu/items/a3af0ff8-deae-4e56-ab00-6f60b0181d9b",
                note: "The classic scout-training handout: where to stop, how many stops, and sampling procedures that keep counts comparable.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Sampling method",
            passPercent: 60,
            questions: [
              {
                question: "Where do pests typically arrive first?",
                options: [
                  "Field edges",
                  "The exact center",
                  "The highest point",
                  "Under the fence posts only",
                ],
                answerIndex: 0,
              },
              {
                question: "Why sample low, sheltered corners?",
                options: [
                  "They never matter",
                  "Humidity and pest pressure build there",
                  "They are easier to reach",
                  "The soil is always better there",
                ],
                answerIndex: 1,
              },
              {
                question: "The stop count and positions should be:",
                options: [
                  "Doubled after rain",
                  "Optional",
                  "Identical every week",
                  "Different each week",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Counting without guessing",
        objectives: [
          "Remember — state the difference between presence and a counted population.",
          "Understand — explain why counts beat gut feel for threshold decisions.",
          "Apply — count a fixed sample unit (plant, leaf, trap) and convert it to a per-area number.",
          "Evaluate — judge whether a count is trustworthy enough to act on.",
        ],
        content: [
          {
            type: "paragraph",
            text: "'A lot' is not data. Count per plant or per trap, record the number, and let the threshold decide. A count that surprises you is either a real problem or a method change — the log tells you which.",
          },
          {
            type: "paragraph",
            text: "Use a standard counting unit for each pest: aphids per leaf, larvae per metre of row, moths per trap, or damaged plants out of fifty. Count the same unit each week so your numbers compare.",
          },
          {
            type: "paragraph",
            text: "Two people counting the same field can differ. Agree on the unit and practise on the same plant. When a count is near a threshold, count a second set of stops before you decide to spray.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=TFuEhRsxDOs",
            caption: "How to effectively scout for pest problems.",
            summary: "An e-GRO webinar on effective pest scouting. It shows how to count and record pests so you can judge whether a treatment is needed.",
          },
          {
            type: "note",
            tone: "info",
            text: "If a count jumps, re-check your method before you re-check your sprayer.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UC IPM - Monitoring with Sticky Traps",
                url: "https://ipm.ucanr.edu/agriculture/floriculture-and-ornamental-nurseries/monitoring-with-sticky-traps/",
                note: "How to place, check and record sticky-card catches - counting by trap, not by eye.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Counting",
            passPercent: 60,
            questions: [
              {
                question: "What is the minimum acceptable record?",
                options: [
                  "'A lot'",
                  "A general impression",
                  "A photo of the field",
                  "A count per plant or per trap",
                ],
                answerIndex: 3,
              },
              {
                question: "A surprising jump in a count means:",
                options: [
                  "A real problem or a method change — the log tells which",
                  "Always spray immediately",
                  "The field is lost",
                  "Ignore it until next week",
                ],
                answerIndex: 0,
              },
              {
                question: "Before re-checking your sprayer after a jump, re-check:",
                options: [
                  "The price of fuel",
                  "Your method",
                  "Your schedule",
                  "The weather app",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Economic thresholds",
        objectives: [
          "Remember — define economic threshold in one sentence.",
          "Understand — explain how control cost and crop value set the threshold level.",
          "Apply — compare a field count against its threshold and recommend action or no action.",
          "Evaluate — weigh whether spraying below threshold pays when pest pressure is rising fast.",
        ],
        content: [
          {
            type: "paragraph",
            text: "A pest is not a problem until it crosses the economic threshold — the population where the cost of treatment equals the value of the damage it prevents. Below it: do nothing but keep counting. Above it: act within the week.",
          },
          {
            type: "paragraph",
            text: "The threshold depends on crop value and control cost. When prices are high, the threshold is lower because each lost insect is worth more. Recalculate it at the start of the season for your crop and your market.",
          },
          {
            type: "paragraph",
            text: "A rising count near the threshold is a warning, not an order to spray. Check the forecast, the number of helpful insects, and the crop stage. If the trend is steep and the crop is young, a treatment may still be the cheaper choice.",
          },
          {
            type: "video",
            url: "https://www.youtube.com/watch?v=stX3_9ou91c",
            caption: "Economic injury levels and thresholds, explained by an entomologist.",
            summary: "A farmdoc video on economic decision making in pest management. It explains economic injury levels and thresholds and how they guide treatment choices.",
          },
          {
            type: "note",
            tone: "warn",
            text: "Spraying below threshold costs money and kills the beneficials doing your work for free.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Crop Protection Network - Insect Thresholds chapter",
                url: "https://cropprotectionnetwork.org/web-books/crop-scouting-basics-for-corn-and-soybean?section=34-insect-thresholds",
                note: "How an economic threshold is set and why the scouting count - not the calendar - decides whether to spray.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Thresholds",
            passPercent: 60,
            questions: [
              {
                question: "What is the economic threshold?",
                options: [
                  "The highest count of the year",
                  "A number set by the sprayer",
                  "Where treatment cost equals prevented damage value",
                  "The first pest you see",
                ],
                answerIndex: 2,
              },
              {
                question: "Below the threshold, the correct action is:",
                options: [
                  "Spray immediately to be safe",
                  "Double the scouting interval",
                  "Skip the field next week",
                  "Keep counting and do nothing yet",
                ],
                answerIndex: 3,
              },
              {
                question: "What does spraying below threshold waste besides money?",
                options: [
                  "The beneficials doing your work for free",
                  "The fuel in the sprayer",
                  "The operator's time only",
                  "Nothing at all",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Your scouting log as evidence",
        objectives: [
          "Remember — list the fields a complete scouting log entry should include.",
          "Understand — explain how consistent logs become evidence for future decisions.",
          "Apply — write a log entry that another scout could read and act on.",
          "Create — build a season-long log that shows trends and supports your spray record.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The scouting log is the evidence for every spray decision — and the record that shows restraint. When you need support, the log is what lets our team give you a real answer instead of a guess.",
          },
          {
            type: "paragraph",
            text: "Each log entry needs five things: date, field, stop or zone, pest or disease name, and count. Add the action taken and any product or rate. A photo helps when the name is uncertain.",
          },
          {
            type: "paragraph",
            text: "At the end of the season, review the counts beside the spray log. You will see which applications were justified by threshold and which were habit. Use that review to set next season's scouting calendar.",
          },
          {
            type: "code",
            prompt: true,
            text: "scout trend --field-04 --armyworm\n[ok] week 11   2 / trap\n[ok] week 12   6 / trap\n[ok] week 13   9 / trap — threshold crossed\n[ok] action    spray, week 13",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "farmOS - Logging events (observation logs)",
                url: "https://farmos.org/guide/logs/",
                note: "Log pest counts, damage ratings and spray decisions as dated observation logs - the scouting record becomes defensible evidence.",
              },
              {
                label: "farmos/farmos on GitHub",
                url: "https://github.com/farmos/farmos",
                note: "Open-source farm record keeping used by thousands of operations; its observation logs map directly onto your scouting records.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The log as evidence",
            passPercent: 60,
            questions: [
              {
                question: "What is the scouting log evidence for?",
                options: [
                  "Nothing",
                  "Every spray decision — and every decision not to spray",
                  "The price of chemicals",
                  "The size of the crop",
                ],
                answerIndex: 1,
              },
              {
                question: "In the trend, when did armyworm cross threshold?",
                options: [
                  "Week 12",
                  "Never",
                  "Week 13",
                  "Week 11",
                ],
                answerIndex: 2,
              },
              {
                question: "When you contact support about a pest, the log lets the team:",
                options: [
                  "Refuse to respond",
                  "Send a generic reply",
                  "Charge you extra",
                  "Give a real answer instead of a guess",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Soil & Water",
    title: "Irrigation & Water Management",
    description:
      "Schedule irrigation by measurement instead of habit, and build a water record you can trust.",
    priceCents: 4900,
    durationMinutes: 18,
    order: 7,
    instructor: "Tomás Rivera",
    instructorTitle: "Water Systems Specialist",
    modules: [
      {
        title: "Measure, apply, log",
        objectives: [
          "Remember — recall the three-part cycle that governs irrigation decisions.",
          "Understand — explain why logging matters as much as measuring.",
          "Apply — measure soil moisture, apply water, and record the event in one session.",
          "Evaluate — review a week of records and judge whether applications matched need.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Water is the input that most operations apply by habit rather than by measurement. This course replaces the calendar with a simple, defensible routine: measure, apply, log — in that order, every time.",
          },
          {
            type: "paragraph",
            text: "Measure before every irrigation day with a soil sensor, a push probe, or a hand feel test at root depth. Write the reading beside the field and the time. The calendar tells you the date; the reading tells you the need.",
          },
          {
            type: "paragraph",
            text: "Log the depth applied in millimetres, the start and end time, and the trigger reading. Without the log, the next decision has no evidence. With three weeks of logs, the pattern becomes clear.",
          },
          {
            type: "list",
            items: [
              "Measure soil moisture, not the date, to decide timing.",
              "Apply at the rate your soil type needs.",
              "Log every event; patterns beat opinions.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UMN Extension - Soil Moisture Sensors for Irrigation Scheduling",
                url: "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/irrigation/soil-moisture-sensors-irrigation-scheduling",
                note: "Sensor types, placement depth and reading the numbers so you apply by measurement, not by habit.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The routine",
            passPercent: 60,
            questions: [
              {
                question: "What decides irrigation timing?",
                options: [
                  "Soil moisture measurement",
                  "The calendar date",
                  "The neighbor's schedule",
                  "The forecast alone",
                ],
                answerIndex: 0,
              },
              {
                question: "The routine, in order, is:",
                options: [
                  "Guess, apply, forget",
                  "Measure, apply, log",
                  "Apply, log, measure",
                  "Log, apply, measure",
                ],
                answerIndex: 1,
              },
              {
                question: "What beats opinions when scheduling water?",
                options: [
                  "The newest equipment",
                  "The market price",
                  "The logged record",
                  "The oldest operator",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Matching application to need",
        objectives: [
          "Remember — state the main signals that tell you a crop needs water.",
          "Understand — explain why crop stage changes how much water is needed.",
          "Apply — estimate application depth for a crop at a given stage and soil type.",
          "Analyze — compare two fields and explain why one needs water before the other.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The same volume behaves differently in sand and clay. Sand drains fast and needs small, frequent applications; clay holds longer and needs larger, less frequent ones. Match the rate to the soil, not to the previous field.",
          },
          {
            type: "paragraph",
            text: "Crop stage matters as much as soil type. A seedling uses little water and roots shallowly; a flowering crop uses the most and roots deep. Apply less to young crops and more during flowering and grain fill.",
          },
          {
            type: "paragraph",
            text: "Use reference evapotranspiration from a nearby weather station when you have it. Multiply it by a crop factor for the growth stage to estimate daily use. Then subtract effective rain and compare the result with your soil moisture.",
          },
          {
            type: "code",
            prompt: true,
            text: "irrigation plan --field-04\n[ok] soil      clay loam\n[ok] budget    42 mm/week\n[ok] split     3 applications\n[ok] trigger   moisture < 60% available",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "FAO Irrigation & Drainage Paper 56 - Crop Evapotranspiration",
                url: "https://www.fao.org/4/x0490e/x0490e00.htm",
                note: "The world standard (Penman-Monteith) for computing how much water a crop actually needs from weather data.",
              },
              {
                label: "CIMIS - California Irrigation Management Information System",
                url: "https://www.cimis.water.ca.gov/",
                note: "Live weather stations delivering reference evapotranspiration (ETo) - the model for a measure-then-apply routine.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Matching need",
            passPercent: 60,
            questions: [
              {
                question: "How does sand behave under irrigation?",
                options: [
                  "Holds water forever",
                  "Needs no water at all",
                  "Behaves exactly like clay",
                  "Drains fast — needs small, frequent applications",
                ],
                answerIndex: 3,
              },
              {
                question: "Match the rate to:",
                options: [
                  "The soil type",
                  "The previous field",
                  "The tank size",
                  "The time of day",
                ],
                answerIndex: 0,
              },
              {
                question: "The sample plan for a clay loam field sets a trigger of:",
                options: [
                  "When the neighbor irrigates",
                  "Moisture below 60% available",
                  "Every Friday",
                  "When the leaves wilt",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Soil types & water behavior",
        objectives: [
          "Remember — name how sand, silt, and clay differ in water holding.",
          "Understand — explain why available water capacity differs between soil types.",
          "Apply — estimate how long a soil type can go between irrigations at peak demand.",
          "Analyze — diagnose a wilting field that still reads wet on the meter.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Know your field's soil type and its available water capacity — the band between field capacity and wilting point. Irrigation only counts inside that band; everything above is lost, everything below is stress.",
          },
          {
            type: "paragraph",
            text: "Field capacity is the water left after a heavy rain has drained. Wilting point is the water a plant can no longer pull out. The gap between them is available water capacity, and it differs by texture.",
          },
          {
            type: "paragraph",
            text: "A meter can read wet while the crop wilts if the roots are shallow or compacted. Check the sensor at the depth of active roots and look at the soil in the spade. Water stress at depth shows on the leaf edges first.",
          },
          {
            type: "list",
            items: [
              "Field capacity — how much the soil holds after drainage.",
              "Wilting point — where the crop can no longer extract water.",
              "Available water — the useful band between them.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension - Understanding Soil Water Content & Thresholds for Irrigation Management",
                url: "https://extension.okstate.edu/fact-sheets/understanding-soil-water-content-and-thresholds-for-irrigation-management",
                note: "Field capacity, wilting point and available water explained - the band your irrigation actually manages.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Water behavior",
            passPercent: 60,
            questions: [
              {
                question: "The useful band for irrigation is:",
                options: [
                  "Between field capacity and wilting point",
                  "Everything above field capacity",
                  "Everything below wilting point",
                  "The full tank volume",
                ],
                answerIndex: 0,
              },
              {
                question: "Water applied above field capacity:",
                options: [
                  "Doubles the crop",
                  "Improves the soil",
                  "Is lost",
                  "Is stored for later",
                ],
                answerIndex: 2,
              },
              {
                question: "Below wilting point, the crop:",
                options: [
                  "Grows fastest",
                  "Stores water in its roots",
                  "Is unaffected",
                  "Can no longer extract water",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Splitting applications",
        objectives: [
          "Remember — define a split application.",
          "Understand — explain why small frequent doses beat one big dose on sandy soils.",
          "Apply — split a weekly water allowance into the right number of runs for the soil.",
          "Evaluate — judge when a single long application is actually better than splits.",
        ],
        content: [
          {
            type: "paragraph",
            text: "A big weekly application on light soil runs straight through the root zone. Split the same budget into two or three passes a week — the crop gets a steady supply, and the record shows why.",
          },
          {
            type: "paragraph",
            text: "Splitting also fits the pump and the labour. Shorter runs at night reduce evaporation loss and fit lower off-peak power rates. On sandy soil, two or three shorter passes a week beat one long soak.",
          },
          {
            type: "paragraph",
            text: "A single long application is better on heavy clay or when the system needs a leaching dose to move salts below the roots. The test is simple: watch for runoff and check whether water reaches the full root depth.",
          },
          {
            type: "note",
            tone: "info",
            text: "Splitting is not extra water; it is the same water, timed better.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NDSU - Irrigation Scheduling by the Checkbook Method",
                url: "https://www.ndsu.edu/agriculture/extension/publications/irrigation-scheduling-checkbook-method",
                note: "The ledger-style scheduler that splits the weekly budget into small, timely applications.",
              },
              {
                label: "Clemson Land-Grant - Checkbook vs FAO-56 scheduling",
                url: "https://lgpress.clemson.edu/publication/irrigation-scheduling-methods-checkbook-vs-fao-56/",
                note: "Side-by-side comparison of the two scheduling methods - and why splitting beats the big weekly soak on light soil.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Splitting",
            passPercent: 60,
            questions: [
              {
                question: "Why split a weekly application?",
                options: [
                  "Light soil cannot hold it in one pass",
                  "It doubles the water budget",
                  "It saves fuel",
                  "The pump requires it",
                ],
                answerIndex: 0,
              },
              {
                question: "Splitting means:",
                options: [
                  "Watering at night only",
                  "The same water, timed better",
                  "More water overall",
                  "Less water overall",
                ],
                answerIndex: 1,
              },
              {
                question: "The sample plan splits the 42mm budget into:",
                options: [
                  "6 applications",
                  "10 applications",
                  "3 applications",
                  "1 application",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "The water record",
        objectives: [
          "Remember — list the data fields a water record should capture.",
          "Understand — explain what trends the record reveals across a season.",
          "Apply — log an irrigation event with depth, duration, and the reason behind it.",
          "Create — design a season water ledger that supports next year's planning.",
        ],
        content: [
          {
            type: "paragraph",
            text: "After three weeks of logged events you have something no calendar can give you: a record of what your fields actually needed. The water record answers the two questions that matter — did we apply enough, and did we waste any?",
          },
          {
            type: "paragraph",
            text: "A simple ledger works: date, field, depth in millimetres, runtime hours, trigger reading, and cost if known. Total the week and compare it with the budget for the crop and soil. Mark any day you skipped a measurement.",
          },
          {
            type: "paragraph",
            text: "The record also protects you in a drought or a dispute. If a water authority or a buyer asks how much you applied, the ledger gives a dated answer. Review it before the season to set next year's pump and labour plan.",
          },
          {
            type: "code",
            prompt: true,
            text: "water log --field-04\n[ok] 21 jun   14 mm\n[ok] 24 jun   14 mm\n[ok] 27 jun   14 mm\n[ok] season   42 mm/week — within budget",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension EM 9612 - Irrigation water: how it is delivered, how it is measured",
                url: "https://extension.oregonstate.edu/catalog/em-9612-irrigation-water-how-its-delivered-how-its-measured",
                note: "Flow meters and totalizers that answer the two questions that matter: how much you applied and how much you wasted.",
              },
              {
                label: "OpenET - satellite evapotranspiration data",
                url: "https://etdata.org/",
                note: "Field-scale actual ET from satellites - check your applied records against what the crop really used.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The record",
            passPercent: 60,
            questions: [
              {
                question: "What does a water record let you answer?",
                options: [
                  "How much the pump costs",
                  "Which brand of pipe to buy",
                  "Nothing",
                  "Did we apply enough, and did we waste any",
                ],
                answerIndex: 3,
              },
              {
                question: "The sample log shows field-04 is:",
                options: [
                  "Within budget",
                  "Over budget by half",
                  "Under budget completely",
                  "Not measurable",
                ],
                answerIndex: 0,
              },
              {
                question: "Three weeks of logging gives you:",
                options: [
                  "An automatic sprinkler",
                  "A record of what the fields actually needed",
                  "A reason to stop logging",
                  "A full season forecast",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Seasonal adjustments",
        objectives: [
          "Remember — recall how evaporation demand changes from spring to summer.",
          "Understand — explain why the same crop needs different water in different months.",
          "Apply — adjust irrigation frequency for a heat spell using forecast demand.",
          "Evaluate — review last season's record and judge where water was wasted or short.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Crop water use climbs with growth and temperature, then falls at maturity. Adjust the weekly budget with the season — a fixed calendar schedule under-waters the peak and wastes water at the edges.",
          },
          {
            type: "paragraph",
            text: "Write a short plan for each stage of the crop: seedling, vegetative, flowering, and maturity. Set a weekly budget and a trigger reading for each stage. Adjust the plan when the forecast shows a heat wave or heavy rain.",
          },
          {
            type: "paragraph",
            text: "At the end of the season, compare the log with yield and with the crop's estimated use. Fields that used more water than needed show where the trigger was too wet. Fields that ran short show where the budget was too low.",
          },
          {
            type: "list",
            items: [
              "Raise the budget through the growth peak.",
              "Cut it back as the crop matures.",
              "Review the whole season's log before next year's plan.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "WSU Extension - Practical Use of Soil Moisture Sensors for Irrigation Scheduling",
                url: "https://pubs.extension.wsu.edu/product/practical-use-of-soil-moisture-sensors-for-irrigation-scheduling/",
                note: "Adjusting the schedule as the season advances: refill points, sensor trends and crop-stage changes.",
              },
              {
                label: "Open-ET/openet-refet-gee on GitHub",
                url: "https://github.com/Open-ET/openet-refet-gee",
                note: "Open-source reference evapotranspiration (ASCE) code - compute ETo from your own weather data to fine-tune seasonal rates.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Seasonal planning",
            passPercent: 60,
            questions: [
              {
                question: "How does crop water use move through the season?",
                options: [
                  "Falls, then climbs",
                  "Only depends on rain",
                  "Climbs with growth, falls at maturity",
                  "Stays perfectly flat",
                ],
                answerIndex: 2,
              },
              {
                question: "A fixed calendar schedule:",
                options: [
                  "Is the most accurate method",
                  "Needs no adjustments ever",
                  "Saves the most water",
                  "Under-waters the peak and wastes at the edges",
                ],
                answerIndex: 3,
              },
              {
                question: "When should you review the season's log?",
                options: [
                  "Before next year's plan",
                  "Never",
                  "Only in a drought",
                  "At every single irrigation",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Practical Skills & Safety",
    title: "Equipment Care & Safety",
    description:
      "A practical maintenance and safety protocol for keeping equipment ready — and operators safe.",
    priceCents: 7900,
    durationMinutes: 17,
    order: 8,
    instructor: "Ben Okonkwo",
    instructorTitle: "Field Operations Manager",
    modules: [
      {
        title: "Most failures are skipped checks",
        objectives: [
          "Remember — state the most common cause of equipment failure in the field.",
          "Understand — explain how a skipped pre-start check escalates into a breakdown.",
          "Apply — follow a pre-start check before first use of the season.",
          "Evaluate — judge a breakdown story and identify which check would have caught it.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Most equipment failures are not sudden; they are the result of a check that was skipped once too often. This course installs a three-tier rhythm — daily, weekly, seasonal — that keeps machines ready and operators safe.",
          },
          {
            type: "paragraph",
            text: "A pre-start check is short, but it must be complete. Walk around the machine once, then check under it, inside the cab, and behind the hitch. Write down anything you see and fix it before you start, not after.",
          },
          {
            type: "paragraph",
            text: "When a machine fails, ask which check was skipped. Most breakdowns trace back to a low fluid, a loose fastener, a worn belt, or a blocked filter that a routine check would have found. Log the cause and adjust the routine.",
          },
          {
            type: "list",
            items: [
              "Daily — the visual walkaround before first start.",
              "Weekly — filters, fluids, fasteners.",
              "Seasonal — deep service and proper storage.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Penn State Extension - Farm and Equipment Maintenance",
                url: "https://extension.psu.edu/business-and-operations/land-and-equipment/maintenance/",
                note: "Articles on tractor maintenance, sprayer care and equipment repair - the three-tier check rhythm in practice.",
              },
              {
                label: "UW-Madison Extension - Plan for Maintenance to Avoid Costly Repairs",
                url: "https://farms.extension.wisc.edu/articles/plan-for-maintenance-to-avoid-costly-repairs-with-tractor-ownership/",
                note: "Why scheduled maintenance runs about $0.75-$1.50 per operating hour - far cheaper than the breakdown it prevents.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The three tiers",
            passPercent: 60,
            questions: [
              {
                question: "Most equipment failures are caused by:",
                options: [
                  "The operator's age",
                  "A check skipped once too often",
                  "A single dramatic event",
                  "Bad luck",
                ],
                answerIndex: 1,
              },
              {
                question: "What is the daily tier?",
                options: [
                  "A seasonal deep service",
                  "Nothing",
                  "A visual walkaround before first start",
                  "A full engine rebuild",
                ],
                answerIndex: 2,
              },
              {
                question: "The three tiers, in order, are:",
                options: [
                  "Weekly, daily, seasonal",
                  "Seasonal, daily, weekly",
                  "Monthly, yearly, never",
                  "Daily, weekly, seasonal",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "The daily walkaround",
        objectives: [
          "Remember — list the items covered in a daily walkaround.",
          "Understand — explain what each check protects (safety, longevity, or both).",
          "Apply — run a full walkaround and tick off every item without prompting.",
          "Analyze — interpret a small leak or odd sound and decide whether to stop work.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Before the first start: fluids, tires, guards, and the ground under the machine. Six minutes, no tools, no shortcuts. It is the cheapest insurance in the operation, and it is the one step that is never optional.",
          },
          {
            type: "paragraph",
            text: "Start the walkaround at the operator's step and move in a circle: oil, coolant, fuel, hydraulic oil, tires, guards, lights, and mirrors. Look for puddles and fresh drips under the machine. Check the steps and handholds.",
          },
          {
            type: "paragraph",
            text: "An odd sound or a small leak is a reason to stop and look, not a reason to hurry. Park on level ground, lower the implement, and switch off before you reach under a guard. Fix small faults before they grow.",
          },
          {
            type: "code",
            prompt: true,
            text: "equipment check --pre-start\n[ok] fluids    ok\n[ok] tires     ok\n[ok] guards    fitted\n[ok] ground    clean\n[ok] ready",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UNH Extension - Tractor Maintenance Checklist (video)",
                url: "https://extension.unh.edu/resource/tractor-maintenance-checklist-spring-video",
                note: "The pre-start pass: fluids, fittings, hoses, lights and the checks most failures skipped.",
              },
              {
                label: "USU Extension - Daily Maintenance Procedures for Efficient Machine Performance",
                url: "https://digitalcommons.usu.edu/cgi/viewcontent.cgi?referer=&httpsredir=1&article=1538&context=extension_curall",
                note: "The six-minute daily routine in order - start with fluids, end with a clean machine.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Walkaround",
            passPercent: 60,
            questions: [
              {
                question: "The daily walkaround takes about:",
                options: [
                  "Six minutes",
                  "An hour",
                  "A full day",
                  "It has no fixed time",
                ],
                answerIndex: 0,
              },
              {
                question: "What should you check under the machine?",
                options: [
                  "The paint condition",
                  "The ground — for leaks and debris",
                  "Nothing",
                  "The shadow it casts",
                ],
                answerIndex: 1,
              },
              {
                question: "The walkaround is:",
                options: [
                  "Only for new machines",
                  "Only for old machines",
                  "Never optional",
                  "Optional on busy days",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "Weekly checks",
        objectives: [
          "Remember — recall which items are checked weekly rather than daily.",
          "Understand — explain why some wear only shows after hours of use.",
          "Apply — perform a weekly check on tires, filters, belts, and fluid levels.",
          "Evaluate — review a maintenance sheet and flag items that are due or overdue.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Once a week, go beyond the walkaround: filters, fluids, fasteners, and anything the daily pass does not cover. The weekly pass is where small problems announce themselves while they are still cheap.",
          },
          {
            type: "paragraph",
            text: "Check tire pressure when tires are cold, and look for cracks, cuts, and uneven wear. Check belts for fraying and correct tension. Grease the points listed in the manual, and check hoses for rub marks and leaks.",
          },
          {
            type: "paragraph",
            text: "Keep a maintenance sheet for each machine with dates and hours. Compare today's readings with the last entry. Rising oil use, frequent top-ups, or a new vibration are signs of wear that need attention before the next job.",
          },
          {
            type: "list",
            items: [
              "Change or clean filters on schedule, not on sight.",
              "Top up fluids and record consumption — consumption tells stories.",
              "Check fasteners on anything that vibrates.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "University of Kentucky - Top 10 Routine Tractor Maintenance Tasks",
                url: "https://exclusives.mgcafe.uky.edu/2023/anr/top-10-routine-tractor-maintenance-tasks",
                note: "The deeper weekly pass: filters, coolant, brakes, linkages and steering - where small problems announce themselves.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Weekly checks",
            passPercent: 60,
            questions: [
              {
                question: "The weekly pass covers:",
                options: [
                  "Only the tires",
                  "Only the cab interior",
                  "Nothing beyond the walkaround",
                  "Filters, fluids, fasteners, and more",
                ],
                answerIndex: 3,
              },
              {
                question: "Fluid consumption records tell you:",
                options: [
                  "Stories — trends point to real problems",
                  "The price of oil",
                  "The date of purchase",
                  "Nothing useful",
                ],
                answerIndex: 0,
              },
              {
                question: "Fasteners on vibrating parts should be checked:",
                options: [
                  "Never",
                  "Weekly",
                  "Yearly",
                  "Only after a failure",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Seasonal service & storage",
        objectives: [
          "Remember — list the tasks in an end-of-season service.",
          "Understand — explain why proper storage prevents first-use failures next season.",
          "Apply — prepare a machine for storage: clean, protect, and note known issues.",
          "Create — build a seasonal service calendar for the machines you operate.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The seasonal pass is a deep service and a proper winterization before storage. Clean it, protect it, and store it where the weather cannot undo a year of good care — a machine stored well starts the season ready.",
          },
          {
            type: "paragraph",
            text: "End-of-season service covers oil and filter changes, coolant check, battery care, greasing, and a thorough wash. Fix any known fault now, while the workshop is quiet, instead of in the spring rush.",
          },
          {
            type: "paragraph",
            text: "Store machines under cover, on blocks or with tires off wet ground when possible, and protect exposed metal with oil or grease. Remove the battery or keep it on a maintainer. Note every known issue for spring.",
          },
          {
            type: "note",
            tone: "info",
            text: "Winterization is not optional either. A machine that freezes is a machine that fails in spring.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Penn State Extension - Preparing and Storing Farm Equipment for Winter",
                url: "https://extension.psu.edu/preparing-and-storing-farm-equipment-for-winter/",
                note: "Winterize fluids, protect metal and store machines so the weather cannot undo a year of care.",
              },
              {
                label: "Cornell CCE - Preparing and Storing Farm Equipment for Winter",
                url: "https://swnydlfc.cce.cornell.edu/submission.php?id=1868&crumb=grains%7C3",
                note: "Combine-level detail: blow out tailings and debris, open traps and prep for a clean spring start.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Seasonal service",
            passPercent: 60,
            questions: [
              {
                question: "The seasonal pass is:",
                options: [
                  "A wash and wax",
                  "Optional",
                  "A deep service and proper winterization",
                  "A quick oil check",
                ],
                answerIndex: 2,
              },
              {
                question: "A machine stored well:",
                options: [
                  "Needs a rebuild every spring",
                  "Loses value faster",
                  "Is indistinguishable from a stored one",
                  "Starts the season ready",
                ],
                answerIndex: 3,
              },
              {
                question: "A machine that freezes in storage:",
                options: [
                  "Fails in spring",
                  "Works better",
                  "Needs only a paint touch-up",
                  "Is protected by the warranty",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Safety: guards & never-options",
        objectives: [
          "Remember — state the never-options for guards and safety devices.",
          "Understand — explain why removing a guard is a system failure, not a timesaver.",
          "Apply — identify missing or damaged guards during a pre-start check.",
          "Evaluate — respond to a colleague bypassing a safety device and judge the right action.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Never bypass a guard to save time. A ten-second shortcut can cost a season — or an operator. The never-options are not maintenance advice; they are the line between a routine day and a bad one.",
          },
          {
            type: "paragraph",
            text: "Every guard, shield, and switch on the machine is there for a reason. The power take-off, augers, belts, and cutting parts must stay covered. A missing guard is a stop-work condition, not a small repair for later.",
          },
          {
            type: "paragraph",
            text: "If a colleague bypasses a guard or a lockout, stop the job and report it. Do not operate the machine until the device is back in place. Safety rules protect the whole crew, not just the person at the controls.",
          },
          {
            type: "note",
            tone: "warn",
            text: "No guard removed, no lock bypassed, no speed that the manual does not allow. Ever.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSHA - Roll-over protective structures standard 1928.51",
                url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1928/1928.51",
                note: "The regulation behind roll-over protection - and why removing safety structures is never an option.",
              },
              {
                label: "WA L&I - Tractor Safety",
                url: "https://www.lni.wa.gov/safety-health/safety-topics/topics/tractor-safety",
                note: "Guards, PTO shielding, ROPS and the never-options at a glance - the line between a routine day and a bad one.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Safety rules",
            passPercent: 60,
            questions: [
              {
                question: "A guard removed to save time:",
                options: [
                  "Is recommended by the manual",
                  "Can cost a season or an operator",
                  "Is fine on busy days",
                  "Only matters on old machines",
                ],
                answerIndex: 1,
              },
              {
                question: "The never-options are:",
                options: [
                  "Optional best practices",
                  "Suggestions for new operators",
                  "The line between a routine day and a bad one",
                  "Maintenance advice",
                ],
                answerIndex: 2,
              },
              {
                question: "A lockout bypass is:",
                options: [
                  "Fine when you are in a hurry",
                  "Required for experienced operators",
                  "Only for supervisors",
                  "Never allowed",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Building the maintenance habit",
        objectives: [
          "Remember — recall the habit loop of check, fix, log.",
          "Understand — explain how small consistent checks beat occasional big services.",
          "Apply — keep a simple maintenance log across one full season.",
          "Create — design a maintenance routine that fits your real weekly workload.",
        ],
        content: [
          {
            type: "paragraph",
            text: "The daily walkaround takes six minutes. The weekly pass takes an hour. The seasonal pass takes a day. None of them are optional, and all of them are cheaper than the failure they prevent. A maintenance log makes the habit visible — and the gaps obvious.",
          },
          {
            type: "paragraph",
            text: "Build the routine around your real week. Put the walkaround on a card in the cab and the weekly pass on a set day. Assign each machine to a named person and post the log where the crew can see it.",
          },
          {
            type: "paragraph",
            text: "Review the log at the end of each month. Gaps show where the habit slipped, and repeated repairs show where a machine needs replacement or a different routine. A visible log keeps the crew honest.",
          },
          {
            type: "code",
            prompt: true,
            text: "maintenance log --spreader-02\n[ok] 01 mar   walkaround\n[ok] 08 mar   weekly pass\n[ok] 15 mar   walkaround\n[warn] gap    22 mar — none logged\n[info] habit   tighten it back up",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Penn State - Managing Machinery and Equipment",
                url: "https://extension.psu.edu/managing-machinery-and-equipment",
                note: "Why the maintenance log matters: repair-versus-replace decisions come from the records you keep.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The habit",
            passPercent: 60,
            questions: [
              {
                question: "What makes the maintenance habit visible?",
                options: [
                  "The maintenance log",
                  "The machine's paint",
                  "The operator's memory",
                  "Nothing",
                ],
                answerIndex: 0,
              },
              {
                question: "In the sample log, what does the gap on 22 mar show?",
                options: [
                  "Nothing at all",
                  "A skipped check — tighten the habit",
                  "A successful season",
                  "A machine failure",
                ],
                answerIndex: 1,
              },
              {
                question: "The weekly pass takes about:",
                options: [
                  "A full day",
                  "A full week",
                  "An hour",
                  "Six minutes",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    category: "Post-Harvest & Food Safety",
    title: "Harvest, Storage & Post-Harvest Basics",
    description:
      "Protect the value of your harvest with a disciplined storage routine from silo to sale.",
    priceCents: 9900,
    durationMinutes: 17,
    order: 9,
    instructor: "Priya Nair",
    instructorTitle: "Post-Harvest Specialist",
    modules: [
      {
        title: "The crop is won in the field, lost in the shed",
        objectives: [
          "Remember — state why post-harvest losses happen even on a perfect crop.",
          "Understand — explain how field condition at harvest sets the storage risk.",
          "Apply — assess a harvested lot and rank the risks it carries into storage.",
          "Evaluate — judge which losses on your farm are field-caused and which are storage-caused.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Post-harvest losses are quiet — no dramatic failure, just a value that erodes a little each week. This course closes that gap with a storage routine you can run on any facility, from a single silo to a full yard.",
          },
          {
            type: "paragraph",
            text: "Harvest cleanly, at the right maturity, and when weather allows. Damaged or wet grain, bruised fruit, and dirty roots carry spoilage into the store. Sort out the worst lots before storage instead of mixing them with good crop.",
          },
          {
            type: "paragraph",
            text: "Check the shed before harvest: roof, walls, doors, vents, and floor. Keep water out and pests away. A dry, clean, well-sealed store is the cheapest loss insurance you can buy.",
          },
          {
            type: "list",
            items: [
              "The crop is won in the field and lost in the shed.",
              "Loss is quiet — a little value eroding each week.",
              "A routine closes the gap that time opens.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UC Davis - Postharvest Research & Extension Center",
                url: "https://postharvest.ucdavis.edu/",
                note: "The leading source on postharvest loss prevention, handling and storage for fresh and stored crops.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Where value is lost",
            passPercent: 60,
            questions: [
              {
                question: "Where is most post-harvest value lost?",
                options: [
                  "In the field, dramatically",
                  "At the elevator, instantly",
                  "Nowhere — value is stable",
                  "In the shed, quietly, week by week",
                ],
                answerIndex: 3,
              },
              {
                question: "Post-harvest loss is:",
                options: [
                  "Quiet erosion, not a dramatic failure",
                  "Always a sudden collapse",
                  "Always visible to the eye",
                  "Impossible to prevent",
                ],
                answerIndex: 0,
              },
              {
                question: "What closes the gap that time opens?",
                options: [
                  "Nothing",
                  "A storage routine run consistently",
                  "A bigger facility",
                  "A newer loader",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Drying to specification",
        objectives: [
          "Remember — recall the target moisture range for the crops you store.",
          "Understand — explain why moisture above spec heats and spoils grain.",
          "Apply — take a moisture reading and decide whether the lot is ready to store.",
          "Analyze — diagnose condensation or hot spots caused by uneven drying.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Dry the crop to specification before it enters storage — moisture is the master variable. Every other risk in the shed is managed or multiplied by the moisture you let through the door.",
          },
          {
            type: "paragraph",
            text: "Each crop has its own safe moisture level. Grain crops are usually dried to about 13 to 14 percent for cool storage, and oilseeds need lower levels. Measure moisture at several points in the lot, not just at the surface.",
          },
          {
            type: "paragraph",
            text: "Dry gently and evenly. Too much heat cracks grain and hurts germination or milling quality. Move air through the whole bin and check the drying front. Cool the grain after drying to slow insects and mold.",
          },
          {
            type: "code",
            prompt: true,
            text: "storage preflight --silo-2\n[ok] clean      yes\n[ok] dry        within spec\n[ok] sensors    calibrated\n[ok] ready",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NDSU Extension - Drying & Storage topic hub",
                url: "https://www.ndsu.edu/agriculture/ag-hub/ag-topics/crop-production/drying-storage",
                note: "The Hellevang grain drying and storage library: moisture targets, natural-air drying limits and airflow rates.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Drying",
            passPercent: 60,
            questions: [
              {
                question: "What is the master variable in storage?",
                options: [
                  "Time of day",
                  "Bin age",
                  "Moisture",
                  "Bin color",
                ],
                answerIndex: 2,
              },
              {
                question: "When should the crop be dried to spec?",
                options: [
                  "After the first month",
                  "Only at sale",
                  "Never — it dries itself",
                  "Before it enters storage",
                ],
                answerIndex: 3,
              },
              {
                question: "The preflight checks dry as:",
                options: [
                  "Within spec",
                  "Too wet",
                  "Too dry",
                  "Unmeasured",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
      {
        title: "Cleaning & treating the space",
        objectives: [
          "Remember — list the steps to prepare a storage space before filling it.",
          "Understand — explain why cleaning beats treating when it comes to pests.",
          "Apply — prepare a store: sweep, inspect, seal, and treat only where needed.",
          "Create — write a pre-season store checklist for your own facility.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Clean and treat the space before loading. Old stock is a vector for new problems — insects and mold carry over in the dust and debris left behind. An empty bin is not a clean bin.",
          },
          {
            type: "paragraph",
            text: "Remove old grain, dust, and residue from bins, floors, augers, and pits. Clean the outside too, because insects overwinter in weeds and debris near the store. Seal cracks and gaps around doors and vents.",
          },
          {
            type: "paragraph",
            text: "If treatment is needed, use only a product approved for the space and follow the label rate and waiting time. Treat empty bins before filling, and keep written records of the product, rate, and date.",
          },
          {
            type: "list",
            items: [
              "Sweep and vacuum before every load, without exception.",
              "Treat empty space per the label before filling.",
              "Inspect the structure — seals, vents, and floor.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "OSU Extension - Preparing Grain Bins & Flat Storages Prior to Harvest",
                url: "https://extension.okstate.edu/fact-sheets/preparing-grain-bins-and-flat-storages-prior-to-harvest-or-incoming-product-storage",
                note: "The empty-bin-is-not-a-clean-bin routine: sweep, vacuum and treat before a single kernel arrives.",
              },
              {
                label: "Penn State Extension - Preparing Grain Storages for Harvest",
                url: "https://extension.psu.edu/preparing-grain-storages-for-harvest/",
                note: "Spray timing (2-3 weeks before filling) and grain protectants for long-term storage.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Cleaning",
            passPercent: 60,
            questions: [
              {
                question: "Why clean before loading?",
                options: [
                  "Cleaning is optional",
                  "Old stock is a vector for new problems",
                  "The inspector requires photos",
                  "It makes the bin look better",
                ],
                answerIndex: 1,
              },
              {
                question: "An empty bin is:",
                options: [
                  "Safe from all pests",
                  "Free of moisture risk",
                  "Not necessarily a clean bin",
                  "Always ready to load",
                ],
                answerIndex: 2,
              },
              {
                question: "When should treatment be applied?",
                options: [
                  "After the bin is full",
                  "Only at harvest",
                  "Never",
                  "Before filling, per the label",
                ],
                answerIndex: 3,
              },
            ],
          },
        ],
      },
      {
        title: "Monitoring temperature & moisture",
        objectives: [
          "Remember — recall how often stored product should be checked in the first weeks.",
          "Understand — explain why temperature drives most storage spoilage.",
          "Apply — take and log temperature and moisture readings at the right depth and points.",
          "Analyze — interpret a rising temperature reading and identify the likely cause.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Monitor temperature and moisture weekly, and calibrate your sensors before the season. A thermometer you cannot trust is worse than none — it tells you the bin is fine while it is not.",
          },
          {
            type: "paragraph",
            text: "Place sensors at several depths and in more than one spot in a large bin. Read them at the same time each week and write the numbers down. At the start of storage, check more often, even twice a week.",
          },
          {
            type: "paragraph",
            text: "A steady temperature is a good sign; a rising one is a warning. Compare the top, middle, and bottom readings. Condensation on the roof or warm spots near the wall point to airflow or moisture problems.",
          },
          {
            type: "code",
            prompt: true,
            text: "storage monitor --silo-2 --week-2\n[ok] temp      14°C — stable\n[ok] moisture  13.8% — within spec\n[ok] sensors   calibrated 1 mar\n[ok] status    holding",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "NDSU Extension - Storage topic hub",
                url: "https://www.ndsu.edu/agriculture/ag-hub/ag-topics/crop-production/drying-storage/storage",
                note: "Keep stored grain cool and dry: temperature targets, moisture checks and the weekly monitoring cadence.",
              },
            ],
          },
          {
            type: "quiz",
            title: "Monitoring",
            passPercent: 60,
            questions: [
              {
                question: "How often should temperature and moisture be checked?",
                options: [
                  "Weekly",
                  "Yearly",
                  "Only at the end of storage",
                  "Only when there is a smell",
                ],
                answerIndex: 0,
              },
              {
                question: "A sensor you cannot trust is:",
                options: [
                  "A minor inconvenience",
                  "Worse than none",
                  "Fine, if it is digital",
                  "Better than none",
                ],
                answerIndex: 1,
              },
              {
                question: "When should sensors be calibrated?",
                options: [
                  "Only after a problem",
                  "At harvest only",
                  "Before the season",
                  "Never — they are self-calibrating",
                ],
                answerIndex: 2,
              },
            ],
          },
        ],
      },
      {
        title: "The first two weeks",
        objectives: [
          "Remember — state why the first two weeks are the highest-risk period.",
          "Understand — explain how settling and residual moisture change the stack.",
          "Apply — run a first-fortnight monitoring schedule and act on any warning reading.",
          "Evaluate — judge when a warning reading justifies turning or moving the lot.",
        ],
        content: [
          {
            type: "paragraph",
            text: "Quality is set in the first two weeks of storage. That is when problems announce themselves — inspect closely, weekly, and act on the first sign. The first two weeks decide what the crop is worth at the elevator.",
          },
          {
            type: "paragraph",
            text: "In the first two weeks, grain settles, moisture moves, and insects become active. Check the surface and the roof for condensation. Smell the air from the bin; a sour or musty smell means mold is working.",
          },
          {
            type: "paragraph",
            text: "If a hot spot appears, act at once. Run the aeration fan to cool that zone, or move the lot if the spot is small. Waiting a week can turn a small loss into a whole bin.",
          },
          {
            type: "note",
            tone: "warn",
            text: "Watch that window closely. It decides what your crop is worth at the elevator.",
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "Iowa State Extension - Time to Get Your Grain Bins Ready for Harvest",
                url: "https://crops.extension.iastate.edu/post/time-get-your-grain-bins-ready-harvest",
                note: "What to watch when the bin is full: crusting, damp or warm spots and the spoilage signs that show up early.",
              },
              {
                label: "UMN Crop News - NDSU advice on grain drying and storage",
                url: "https://blog-crop-news.extension.umn.edu/2019/12/ndsu-offers-advice-on-grain-drying-and.html",
                note: "Natural-air drying limits (for example 21% corn at 1 cfm per bushel) that set the spec before the first week is over.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The first two weeks",
            passPercent: 60,
            questions: [
              {
                question: "When is storage quality mostly set?",
                options: [
                  "In the final two weeks",
                  "Evenly across the season",
                  "It is never set — it always changes",
                  "In the first two weeks",
                ],
                answerIndex: 3,
              },
              {
                question: "Problems in the first two weeks:",
                options: [
                  "Announce themselves — inspect closely",
                  "Stay hidden until spring",
                  "Are always visible without checking",
                  "Do not happen",
                ],
                answerIndex: 0,
              },
              {
                question: "The first two weeks decide:",
                options: [
                  "Nothing important",
                  "What the crop is worth at the elevator",
                  "The price of next year's seed",
                  "The size of next year's crop",
                ],
                answerIndex: 1,
              },
            ],
          },
        ],
      },
      {
        title: "The storage routine as a habit",
        objectives: [
          "Remember — list the components of a steady-state storage routine.",
          "Understand — explain why consistent checking beats dramatic interventions.",
          "Apply — keep a storage log through a full season and spot trends early.",
          "Create — design a year-round storage routine that fits your workload.",
        ],
        content: [
          {
            type: "paragraph",
            text: "A disciplined routine costs a few hours a week. The value it protects is measured in the full price of your harvest. Preflight, monitor, log — the same three steps, every week, and the record is your proof that the crop was handled right.",
          },
          {
            type: "paragraph",
            text: "Write a one-page routine and post it by the door. It lists the preflight checks, the weekly readings, and who is responsible. Keep the log with the readings, the treatments, and any faults found.",
          },
          {
            type: "paragraph",
            text: "At the end of storage, review the log against the sale result. Compare the price received, shrinkage, and rejections with the readings. The gaps show where next season's routine needs a tighter check.",
          },
          {
            type: "list",
            items: [
              "Preflight the space before every load.",
              "Monitor temperature and moisture weekly.",
              "Log every check — the record is your proof.",
            ],
          },
          {
            type: "resources",
            title: "Go deeper",
            items: [
              {
                label: "UC Davis - Postharvest Resources library",
                url: "https://postharvest.ucdavis.edu/postharvest-resources",
                note: "Free postharvest PDF libraries and toolkits to print and post beside the shed door.",
              },
            ],
          },
          {
            type: "quiz",
            title: "The routine",
            passPercent: 60,
            questions: [
              {
                question: "The weekly routine is:",
                options: [
                  "Load, seal, leave",
                  "Clean once, never again",
                  "Preflight, monitor, log",
                  "Monitor, ignore, forget",
                ],
                answerIndex: 2,
              },
              {
                question: "A few hours a week protects:",
                options: [
                  "Only the bin's paint",
                  "Nothing measurable",
                  "The elevator's schedule",
                  "The full price of your harvest",
                ],
                answerIndex: 3,
              },
              {
                question: "What is your proof that the crop was handled right?",
                options: [
                  "The logged record",
                  "The handshake at the elevator",
                  "The bin's serial number",
                  "Nothing",
                ],
                answerIndex: 0,
              },
            ],
          },
        ],
      },
    ],
  },
  { ...extraCourse37 },
  { ...extraCourse38 },
  { ...extraCourse39 },
  { ...extraCourse40 },
  { ...extraCourse41 },
  { ...extraCourse42 },
  { ...extraCourse43 },
  { ...extraCourse44 },
  { ...extraCourse45 },
  { ...extraCourse46 },
  { ...extraCourse47 },
  { ...extraCourse48 },
  { ...extraCourse49 },
  { ...extraCourse50 },
  { ...extraCourse51 },
  { ...extraCourse52 },
  { ...extraCourse53 },
  { ...extraCourse54 },
  { ...extraCourse55 },
  { ...extraCourse56 },
  { ...extraCourse57 },
  { ...extraCourse58 },
  { ...extraCourse59 },
  { ...extraCourse60 },
  { ...extraCourse61 },
  { ...extraCourse62 },
  { ...extraCourse63 },
  { ...extraCourse64 },
  { ...extraCourse65 },
  { ...extraCourse66 },
  { ...extraCourse67 },
  { ...extraCourse68 },
  { ...extraCourse69 },
  { ...extraCourse70 },
  { ...extraCourse71 },
  { ...extraCourse72 },
  { ...extraCourse73 },
  { ...extraCourse74 },
  { ...extraCourse75 },
  { ...extraCourse76 },
  { ...extraCourse77 },
  { ...extraCourse78 },
  { ...extraCourse79 },
  { ...extraCourse80 },
  { ...extraCourse81 },
  { ...extraCourse82 },
  { ...extraCourse83 },
  { ...extraCourse84 },
  { ...extraCourse85 },
  { ...extraCourse86 },
  { ...extraCourse87 },
  { ...extraCourse88 },
  { ...extraCourse89 },
  { ...extraCourse90 },
];
function atHour(dayOffset: number, hour: number): number {
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + dayOffset,
    hour,
    0,
    0,
  );
  return start.getTime();
}

const sessionPlans: Array<{ offset: number; hour: number; capacity: number }> = [
  { offset: 2, hour: 9, capacity: 12 },
  { offset: 5, hour: 14, capacity: 16 },
  { offset: 9, hour: 9, capacity: 12 },
];

/**
 * Idempotent, versioned seed. Inserts any missing seed course (with bookable
 * sessions), restores the canonical catalog order, and upgrades course content
 * to the current seed version — so existing deployments pick up new modules
 * without wiping admin-created courses. Never duplicates or rewrites the
 * content of courses that are already current.
 */
export const seedInternal = internalMutation({
  args: { batch: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const batchIndex = args.batch ?? 0;
    const start = batchIndex * 10;
    const batch = seedCatalog.slice(start, start + 10);
    let insertedCourses = 0;
    let upgradedCourses = 0;
    let sessions = 0;
    for (const course of batch) {
      const slug = slugify(course.title);
      const existing = await ctx.db
        .query("courses")
        .withIndex("by_slug", (q) => q.eq("slug", slug))
        .first();
      const stale = (existing?.contentVersion ?? 0) < SEED_CONTENT_VERSION;
      if (existing) {
        if (existing.order !== course.order || stale) {
          await ctx.db.patch(existing._id, {
            order: course.order,
            ...(stale
              ? {
                  durationMinutes: course.durationMinutes,
                  modules: course.modules,
                  content: course.modules.flatMap((m) => m.content),
                  contentVersion: SEED_CONTENT_VERSION,
                }
              : {}),
          });
          if (stale) {
            upgradedCourses += 1;
          }
        }
        continue;
      }
      const courseId = await ctx.db.insert("courses", {
        ...course,
        slug,
        published: true,
        content: course.modules.flatMap((m) => m.content),
        contentVersion: SEED_CONTENT_VERSION,
      });
      insertedCourses += 1;
      for (const plan of sessionPlans) {
        await ctx.db.insert("sessions", {
          courseId,
          startsAt: atHour(plan.offset, plan.hour),
          durationMinutes: course.durationMinutes,
          capacity: plan.capacity,
        });
        sessions += 1;
      }
    }
    const totalBatches = Math.ceil(seedCatalog.length / 10);
    return {
      seeded: insertedCourses > 0,
      count: insertedCourses,
      upgraded: upgradedCourses,
      sessions,
      batch: batchIndex,
      totalBatches,
      done: batchIndex >= totalBatches - 1,
    };
  },
});

/**
 * Public bootstrap entry point. Non-admins may only run it while the catalog
 * is incomplete (so a fresh deployment gets seeded); once all canonical
 * courses exist, only admins (or the scheduled cron via seedInternal) may
 * re-run it. This stops a normal user from rewriting or upgrading catalog
 * rows through the client.
 */
export const seed = mutation({
  args: { batch: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const admin = await isAdmin(ctx);
    const firstCourse = await ctx.db.query("courses").first();
    const isEmpty = !firstCourse;
    if (!admin && !isEmpty) {
      throw new Error("Administrator access required.");
    }
    // A non-admin may only bootstrap a brand-new, empty deployment. Seed every
    // batch in one call so the strict empty-catalog guard above does not
    // block the later batches of the same bootstrap run.
    if (isEmpty) {
      const totalBatches = Math.ceil(seedCatalog.length / 10);
      let insertedCourses = 0;
      let upgradedCourses = 0;
      let sessions = 0;
      for (let b = 0; b < totalBatches; b++) {
        const result = await ctx.runMutation(internal.courses.seedInternal, {
          batch: b,
        });
        insertedCourses += result.count;
        upgradedCourses += result.upgraded;
        sessions += result.sessions;
      }
      return {
        seeded: insertedCourses > 0,
        count: insertedCourses,
        upgraded: upgradedCourses,
        sessions,
        batch: totalBatches - 1,
        totalBatches,
        done: true,
      };
    }
    return await ctx.runMutation(internal.courses.seedInternal, args);
  },
});

// ---------------------------------------------------------------------------
// Admin — catalog management.
// ---------------------------------------------------------------------------

export const create = mutation({
  args: {
    title: v.string(),
    category: v.string(),
    description: v.string(),
    priceCents: v.number(),
    durationMinutes: v.number(),
    instructor: v.optional(v.string()),
    instructorTitle: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);

    const count = await ctx.db.query("courses").collect();
    const placeholder: ContentBlock[] = [
      {
        type: "paragraph",
        text: "Course material is being prepared. Check back shortly — if you have questions, leave a comment below and our team will respond.",
      },
    ];
    const courseId = await ctx.db.insert("courses", {
      ...args,
      slug: slugify(args.title),
      order: count.length + 1,
      published: false,
      content: placeholder,
      modules: [
        {
          title: "Module 1 — getting started",
          content: placeholder,
        },
      ],
      contentVersion: SEED_CONTENT_VERSION,
    });
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "course.create",
      targetType: "course",
      targetId: courseId,
      details: args.title,
      createdAt: Date.now(),
    });
    return courseId;
  },
});

export const update = mutation({
  args: {
    id: v.id("courses"),
    title: v.optional(v.string()),
    category: v.optional(v.string()),
    description: v.optional(v.string()),
    priceCents: v.optional(v.number()),
    durationMinutes: v.optional(v.number()),
    published: v.optional(v.boolean()),
    content: v.optional(v.array(contentBlockValidator)),
    modules: v.optional(v.array(courseModuleValidator)),
    instructor: v.optional(v.string()),
    instructorTitle: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...patch }) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);

    const course = await ctx.db.get(id);
    if (!course) {
      throw new Error("Course not found.");
    }
    const fields: Record<string, unknown> = {};
    if (patch.title !== undefined) fields.title = patch.title;
    if (patch.category !== undefined) fields.category = patch.category;
    if (patch.description !== undefined) fields.description = patch.description;
    if (patch.priceCents !== undefined) fields.priceCents = patch.priceCents;
    if (patch.durationMinutes !== undefined)
      fields.durationMinutes = patch.durationMinutes;
    if (patch.published !== undefined) fields.published = patch.published;
    if (patch.content !== undefined) fields.content = patch.content;
    if (patch.modules !== undefined) {
      fields.modules = patch.modules;
      fields.content = patch.modules.flatMap((m) => m.content);
    }
    if (patch.instructor !== undefined) fields.instructor = patch.instructor;
    if (patch.instructorTitle !== undefined)
      fields.instructorTitle = patch.instructorTitle;
    if (patch.title !== undefined) fields.slug = slugify(patch.title);
    await ctx.db.patch(id, fields);
    const auditAction =
      patch.published === true
        ? "course.publish"
        : patch.published === false
          ? "course.unpublish"
          : "course.update";
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: auditAction,
      targetType: "course",
      targetId: id,
      details: patch.title,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("courses") },
  handler: async (ctx, { id }) => {
    await mustBeAdmin(ctx);
    const __callerId = await getAuthUserId(ctx);

    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_course_start", (q) => q.eq("courseId", id))
      .collect();
    for (const session of sessions) {
      await ctx.db.delete(session._id);
    }
    const comments = await ctx.db
      .query("comments")
      .withIndex("by_course", (q) => q.eq("courseId", id))
      .collect();
    for (const comment of comments) {
      await ctx.db.delete(comment._id);
    }
    await ctx.db.delete(id);
    await ctx.db.insert("auditLogs", {
      actorId: __callerId ?? undefined,
      action: "course.remove",
      targetType: "course",
      targetId: id,
      createdAt: Date.now(),
    });
    return id;
  },
});
