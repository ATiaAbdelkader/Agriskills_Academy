/**
 * Source-level catalog reader.
 *
 * Every extra course in the academy lives as plain data in
 * `src/convex/extra_course_*.ts` (type-only imports, no Convex runtime), so the
 * full course content can be rendered straight from source without touching the
 * database. This powers the /content review reader: it works even when the
 * Convex deployment is paused or unreachable, and it can show material the app
 * never exposes to students (answer keys, drafts, per-module word counts).
 *
 * Slugs are derived with the same `slugify` used when seeding, so a source
 * course maps 1:1 onto its live `/courses/:slug` page.
 */
import { extraCourse10 } from "@/convex/extra_course_10";
import { extraCourse11 } from "@/convex/extra_course_11";
import { extraCourse12 } from "@/convex/extra_course_12";
import { extraCourse13 } from "@/convex/extra_course_13";
import { extraCourse14 } from "@/convex/extra_course_14";
import { extraCourse15 } from "@/convex/extra_course_15";
import { extraCourse16 } from "@/convex/extra_course_16";
import { extraCourse17 } from "@/convex/extra_course_17";
import { extraCourse18 } from "@/convex/extra_course_18";
import { extraCourse19 } from "@/convex/extra_course_19";
import { extraCourse20 } from "@/convex/extra_course_20";
import { extraCourse21 } from "@/convex/extra_course_21";
import { extraCourse22 } from "@/convex/extra_course_22";
import { extraCourse23 } from "@/convex/extra_course_23";
import { extraCourse24 } from "@/convex/extra_course_24";
import { extraCourse25 } from "@/convex/extra_course_25";
import { extraCourse26 } from "@/convex/extra_course_26";
import { extraCourse27 } from "@/convex/extra_course_27";
import { extraCourse28 } from "@/convex/extra_course_28";
import { extraCourse29 } from "@/convex/extra_course_29";
import { extraCourse30 } from "@/convex/extra_course_30";
import { extraCourse31 } from "@/convex/extra_course_31";
import { extraCourse32 } from "@/convex/extra_course_32";
import { extraCourse33 } from "@/convex/extra_course_33";
import { extraCourse34 } from "@/convex/extra_course_34";
import { extraCourse35 } from "@/convex/extra_course_35";
import { extraCourse36 } from "@/convex/extra_course_36";
import { extraCourse37 } from "@/convex/extra_course_37";
import { extraCourse38 } from "@/convex/extra_course_38";
import { extraCourse39 } from "@/convex/extra_course_39";
import { extraCourse40 } from "@/convex/extra_course_40";
import { extraCourse41 } from "@/convex/extra_course_41";
import { extraCourse42 } from "@/convex/extra_course_42";
import { extraCourse43 } from "@/convex/extra_course_43";
import { extraCourse44 } from "@/convex/extra_course_44";
import { extraCourse45 } from "@/convex/extra_course_45";
import { extraCourse46 } from "@/convex/extra_course_46";
import { extraCourse47 } from "@/convex/extra_course_47";
import { extraCourse48 } from "@/convex/extra_course_48";
import { extraCourse49 } from "@/convex/extra_course_49";
import { extraCourse50 } from "@/convex/extra_course_50";
import { extraCourse51 } from "@/convex/extra_course_51";
import { extraCourse52 } from "@/convex/extra_course_52";
import { extraCourse53 } from "@/convex/extra_course_53";
import { extraCourse54 } from "@/convex/extra_course_54";
import { extraCourse55 } from "@/convex/extra_course_55";
import { extraCourse56 } from "@/convex/extra_course_56";
import { extraCourse57 } from "@/convex/extra_course_57";
import { extraCourse58 } from "@/convex/extra_course_58";
import { extraCourse59 } from "@/convex/extra_course_59";
import { extraCourse60 } from "@/convex/extra_course_60";
import { extraCourse61 } from "@/convex/extra_course_61";
import { extraCourse62 } from "@/convex/extra_course_62";
import { extraCourse63 } from "@/convex/extra_course_63";
import { extraCourse64 } from "@/convex/extra_course_64";
import { extraCourse65 } from "@/convex/extra_course_65";
import { extraCourse66 } from "@/convex/extra_course_66";
import { extraCourse67 } from "@/convex/extra_course_67";
import { extraCourse68 } from "@/convex/extra_course_68";
import { extraCourse69 } from "@/convex/extra_course_69";
import { extraCourse70 } from "@/convex/extra_course_70";
import { extraCourse71 } from "@/convex/extra_course_71";
import { extraCourse72 } from "@/convex/extra_course_72";
import { extraCourse73 } from "@/convex/extra_course_73";
import { extraCourse74 } from "@/convex/extra_course_74";
import { extraCourse75 } from "@/convex/extra_course_75";
import { extraCourse76 } from "@/convex/extra_course_76";
import { extraCourse77 } from "@/convex/extra_course_77";
import { extraCourse78 } from "@/convex/extra_course_78";
import { extraCourse79 } from "@/convex/extra_course_79";
import { extraCourse80 } from "@/convex/extra_course_80";
import { extraCourse81 } from "@/convex/extra_course_81";
import { extraCourse82 } from "@/convex/extra_course_82";
import { extraCourse83 } from "@/convex/extra_course_83";
import { extraCourse84 } from "@/convex/extra_course_84";
import { extraCourse85 } from "@/convex/extra_course_85";
import { extraCourse86 } from "@/convex/extra_course_86";
import { extraCourse87 } from "@/convex/extra_course_87";
import { extraCourse88 } from "@/convex/extra_course_88";
import { extraCourse89 } from "@/convex/extra_course_89";
import { extraCourse90 } from "@/convex/extra_course_90";
import { fallbackCatalog } from "@/lib/seed-catalog";

export type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
  open?: boolean;
};

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; text: string; prompt?: boolean }
  | { type: "list"; items: string[] }
  | {
      type: "resources";
      title?: string;
      items: { label: string; url: string; note?: string }[];
    }
  | { type: "note"; text: string; tone: "info" | "warn" }
  | { type: "video"; url: string; caption?: string }
  | {
      type: "quiz";
      title: string;
      instructions?: string;
      passPercent: number;
      questions: QuizQuestion[];
    };

export type SourceModule = {
  title: string;
  objectives?: string[];
  content: ContentBlock[];
};

export type SourceCourse = {
  slug: string;
  title: string;
  category: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: SourceModule[];
  /**
   * `source` = full content is available here.
   * `catalog-only` = metadata only; the lessons live inline in
   * `src/convex/courses.ts` and still need the backend to read.
   */
  origin: "source" | "catalog-only";
};

/** Same rule the seeder uses, so slugs match the live catalog exactly. */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const extraCourses = [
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
  extraCourse37,
  extraCourse38,
  extraCourse39,
  extraCourse40,
  extraCourse41,
  extraCourse42,
  extraCourse43,
  extraCourse44,
  extraCourse45,
  extraCourse46,
  extraCourse47,
  extraCourse48,
  extraCourse49,
  extraCourse50,
  extraCourse51,
  extraCourse52,
  extraCourse53,
  extraCourse54,
  extraCourse55,
  extraCourse56,
  extraCourse57,
  extraCourse58,
  extraCourse59,
  extraCourse60,
  extraCourse61,
  extraCourse62,
  extraCourse63,
  extraCourse64,
  extraCourse65,
  extraCourse66,
  extraCourse67,
  extraCourse68,
  extraCourse69,
  extraCourse70,
  extraCourse71,
  extraCourse72,
  extraCourse73,
  extraCourse74,
  extraCourse75,
  extraCourse76,
  extraCourse77,
  extraCourse78,
  extraCourse79,
  extraCourse80,
  extraCourse81,
  extraCourse82,
  extraCourse83,
  extraCourse84,
  extraCourse85,
  extraCourse86,
  extraCourse87,
  extraCourse88,
  extraCourse89,
  extraCourse90,
];

const fromSource: SourceCourse[] = extraCourses.map((course) => ({
  slug: slugify(course.title),
  title: course.title,
  category: course.category,
  description: course.description,
  priceCents: course.priceCents,
  durationMinutes: course.durationMinutes,
  order: course.order,
  instructor: course.instructor,
  instructorTitle: course.instructorTitle,
  modules: course.modules as SourceModule[],
  origin: "source" as const,
}));

const sourceSlugs = new Set(fromSource.map((c) => c.slug));

/** Catalog entries whose lessons live inline in courses.ts (backend required). */
const catalogOnly: SourceCourse[] = fallbackCatalog
  .filter((c) => !sourceSlugs.has(c.slug))
  .map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    description: c.description,
    priceCents: c.priceCents,
    durationMinutes: c.durationMinutes,
    order: c.order,
    instructor: c.instructor,
    instructorTitle: c.instructorTitle,
    modules: [],
    origin: "catalog-only" as const,
  }));

/** Every catalog course, ordered the way the academy presents them. */
export const sourceCourses: SourceCourse[] = [...fromSource, ...catalogOnly].sort(
  (a, b) => a.order - b.order
);

export function getSourceCourse(slug: string): SourceCourse | undefined {
  return sourceCourses.find((c) => c.slug === slug);
}

export function sourceCategories(): string[] {
  return [...new Set(sourceCourses.map((c) => c.category))].sort();
}

export interface CourseStats {
  modules: number;
  blocks: number;
  words: number;
  quizzes: number;
  questions: number;
  openQuestions: number;
  videos: number;
  resources: number;
  objectives: number;
}

/** Counts a block's readable words — used to spot thin content. */
function blockWords(block: ContentBlock): number {
  const count = (text: string) =>
    text.trim() ? text.trim().split(/\s+/).length : 0;
  switch (block.type) {
    case "heading":
    case "paragraph":
    case "note":
    case "code":
      return count(block.text);
    case "list":
      return block.items.reduce((total, item) => total + count(item), 0);
    case "video":
      return count(block.caption ?? "");
    case "resources":
      return block.items.reduce(
        (total, item) => total + count(item.label) + count(item.note ?? ""),
        0
      );
    case "quiz":
      return (
        count(block.title) +
        count(block.instructions ?? "") +
        block.questions.reduce(
          (total, q) =>
            total + count(q.question) + q.options.reduce((sum, o) => sum + count(o), 0),
          0
        )
      );
    default:
      return 0;
  }
}

export function courseStats(course: SourceCourse): CourseStats {
  const stats: CourseStats = {
    modules: course.modules.length,
    blocks: 0,
    words: 0,
    quizzes: 0,
    questions: 0,
    openQuestions: 0,
    videos: 0,
    resources: 0,
    objectives: 0,
  };
  for (const mod of course.modules) {
    stats.objectives += mod.objectives?.length ?? 0;
    for (const block of mod.content) {
      stats.blocks += 1;
      stats.words += blockWords(block);
      if (block.type === "quiz") {
        stats.quizzes += 1;
        stats.questions += block.questions.length;
        stats.openQuestions += block.questions.filter((q) => q.open).length;
      } else if (block.type === "video") {
        stats.videos += 1;
      } else if (block.type === "resources") {
        stats.resources += block.items.length;
      }
    }
  }
  return stats;
}

/** Under 800 words or fewer than 8 blocks reads as thin material. */
export function isThin(course: SourceCourse): boolean {
  if (course.origin === "catalog-only") return false;
  const stats = courseStats(course);
  return stats.words < 800 || stats.blocks < 8;
}

export function catalogTotals() {
  const totals = sourceCourses.reduce(
    (acc, course) => {
      const stats = courseStats(course);
      acc.courses += 1;
      if (course.origin === "catalog-only") acc.catalogOnly += 1;
      if (course.origin === "source" && isThin(course)) acc.thin += 1;
      acc.modules += stats.modules;
      acc.words += stats.words;
      acc.quizzes += stats.quizzes;
      acc.questions += stats.questions;
      acc.openQuestions += stats.openQuestions;
      acc.videos += stats.videos;
      acc.resources += stats.resources;
      return acc;
    },
    {
      courses: 0,
      catalogOnly: 0,
      thin: 0,
      modules: 0,
      words: 0,
      quizzes: 0,
      questions: 0,
      openQuestions: 0,
      videos: 0,
      resources: 0,
    }
  );
  return totals;
}
