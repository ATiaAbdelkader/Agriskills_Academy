"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@/lib/convex-react-safe";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { AppHeader } from "@/components/AppHeader";
import { Search, ExternalLink, AlertTriangle } from "lucide-react";

/**
 * Content review console (for the academy's content verification pass).
 *
 * One screen over the whole catalog: per-course module/block/word/quiz
 * stats computed from the stored content, with search, category and
 * quality filters. Every title links into the live reader
 * (/courses/:slug) — review mode already unlocks all modules there.
 */

type Course = Doc<"courses">;

interface CourseStats {
  modules: number;
  blocks: number;
  words: number;
  quizzes: number;
  questions: number;
  openQuestions: number;
  videos: number;
  resources: number;
}

function blockText(b: Course["content"][number] | NonNullable<Course["modules"]>[number]["content"][number]): string {
  if (b.type === "heading" || b.type === "paragraph" || b.type === "note") return b.text;
  if (b.type === "code") return b.text;
  if (b.type === "list") return b.items.join(" ");
  if (b.type === "resources") return b.items.map((r) => `${r.label} ${r.note ?? ""}`).join(" ");
  if (b.type === "video") return b.caption ?? "";
  if (b.type === "quiz") {
    return b.questions
      .map((q) => `${q.question} ${q.options.join(" ")}`)
      .join(" ");
  }
  return "";
}

function statCourse(course: Course): CourseStats {
  const stats: CourseStats = {
    modules: 0,
    blocks: 0,
    words: 0,
    quizzes: 0,
    questions: 0,
    openQuestions: 0,
    videos: 0,
    resources: 0,
  };
  const countBlocks = (blocks: Course["content"]) => {
    for (const b of blocks) {
      stats.blocks += 1;
      stats.words += blockText(b).split(/\s+/).filter(Boolean).length;
      if (b.type === "quiz") {
        stats.quizzes += 1;
        stats.questions += b.questions.length;
        stats.openQuestions += b.questions.filter((q) => q.open).length;
      }
      if (b.type === "video") stats.videos += 1;
      if (b.type === "resources") stats.resources += b.items.length;
    }
  };

  if (course.modules && course.modules.length > 0) {
    stats.modules = course.modules.length;
    for (const m of course.modules) {
      countBlocks(m.content as Course["content"]);
      stats.words += (m.objectives ?? [])
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length;
    }
  } else {
    countBlocks(course.content);
  }
  return stats;
}

const THIN_WORDS = 800; // flag courses below this as potentially thin
const THIN_BLOCKS = 8;

export default function Review() {
  const courses = useQuery(api.courses.list);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<
    "all" | "published" | "draft" | "thin" | "noQuiz"
  >("all");

  const enriched = useMemo(() => {
    if (!courses) return [];
    return courses.map((c) => ({ course: c, stats: statCourse(c) }));
  }, [courses]);

  const categories = useMemo<string[]>(() => {
    const set = new Set<string>();
    for (const { course } of enriched) {
      if (typeof course.category === "string") set.add(course.category);
    }
    return ["all", ...Array.from(set).sort()];
  }, [enriched]);

  const totals = useMemo(() => {
    const t = {
      total: enriched.length,
      published: 0,
      drafts: 0,
      thin: 0,
      words: 0,
      quizzes: 0,
    };
    for (const { course, stats } of enriched) {
      if (course.published) t.published += 1;
      else t.drafts += 1;
      t.words += stats.words;
      t.quizzes += stats.quizzes;
      const isThin =
        stats.words < THIN_WORDS || stats.blocks < THIN_BLOCKS;
      if (isThin) t.thin += 1;
    }
    return t;
  }, [enriched]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enriched.filter(({ course, stats }) => {
      if (category !== "all" && course.category !== category) return false;
      if (status === "published" && !course.published) return false;
      if (status === "draft" && course.published) return false;
      if (
        status === "thin" &&
        !(stats.words < THIN_WORDS || stats.blocks < THIN_BLOCKS)
      ) {
        return false;
      }
      if (status === "noQuiz" && stats.quizzes > 0) return false;
      if (
        q &&
        !`${course.title} ${course.slug} ${course.instructor ?? ""}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [enriched, search, category, status]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader path="~/review" />
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-xs text-term-green">
          [ok] content review console — verify course material
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Catalog review
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          Every course, its content volume, and its assessment inventory in one
          table. Click a title to open the live reader (all modules unlocked).
          Thin = under {THIN_WORDS} words or {THIN_BLOCKS} blocks.
        </p>
        <p className="mt-3 text-xs">
          <Link
            href="/content"
            className="text-term-green underline-offset-4 hover:underline"
          >
            → read the course content from source
          </Link>{" "}
          <span className="text-muted-foreground">
            (full lessons, objectives and answer keys per module — works even when
            the database is unavailable)
          </span>
        </p>

        {/* Stats strip */}
        {courses !== undefined && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "courses", value: totals.total, tone: "green" as const },
              { label: "published", value: totals.published, tone: "green" as const },
              { label: "drafts", value: totals.drafts, tone: "amber" as const },
              { label: "thin", value: totals.thin, tone: "amber" as const },
              { label: "quizzes", value: totals.quizzes, tone: "green" as const },
              {
                label: "words",
                value: totals.words.toLocaleString(),
                tone: "green" as const,
              },
            ].map((s) => (
              <div key={s.label} className="border border-border bg-card px-4 py-3">
                <p
                  className={`font-mono text-2xl font-bold ${
                    s.tone === "green" ? "text-term-green" : "text-term-amber"
                  }`}
                >
                  {s.value}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="grep title / slug / instructor…"
              className="w-72 border border-border bg-background py-2 pl-8 pr-3 text-sm font-mono placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-term-green"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-border bg-background px-3 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-term-green"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "[all categories]" : c}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "all"],
                ["published", "published"],
                ["draft", "drafts"],
                ["thin", "thin"],
                ["noQuiz", "no quiz"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatus(value)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  status === value
                    ? "border-term-green bg-term-green/10 text-term-green"
                    : "border-border text-muted-foreground hover:border-term-green/50 hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {courses === undefined ? (
          <p className="mt-10 font-mono text-sm text-muted-foreground">
            loading catalog…
          </p>
        ) : filtered.length === 0 ? (
          <p className="mt-10 font-mono text-sm text-muted-foreground">
            [0 results] nothing matches the current filters.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto border border-border">
            <table className="w-full min-w-[960px] border-collapse text-left font-mono text-[13px]">
              <thead>
                <tr className="border-b border-border bg-muted text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2.5 font-medium">#</th>
                  <th className="px-3 py-2.5 font-medium">course</th>
                  <th className="px-3 py-2.5 font-medium">category</th>
                  <th className="px-3 py-2.5 font-medium">status</th>
                  <th className="px-3 py-2.5 text-right font-medium">mods</th>
                  <th className="px-3 py-2.5 text-right font-medium">blocks</th>
                  <th className="px-3 py-2.5 text-right font-medium">words</th>
                  <th className="px-3 py-2.5 text-right font-medium">quiz</th>
                  <th className="px-3 py-2.5 text-right font-medium">open</th>
                  <th className="px-3 py-2.5 text-right font-medium">vid/res</th>
                  <th className="px-3 py-2.5 font-medium">instructor</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({ course, stats }) => {
                  const isThin =
                    stats.words < THIN_WORDS || stats.blocks < THIN_BLOCKS;
                  return (
                    <tr
                      key={course._id}
                      className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40"
                    >
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {course.order}
                      </td>
                      <td className="max-w-[340px] px-3 py-2.5">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="font-semibold text-foreground underline-offset-4 hover:text-term-green hover:underline"
                        >
                          {course.title}
                        </Link>
                        <span className="ml-1.5 text-[11px] text-muted-foreground">
                          /{course.slug}
                        </span>
                        {isThin && (
                          <span
                            className="ml-2 inline-flex items-center gap-1 text-[10px] text-term-amber"
                            title={`under ${THIN_WORDS} words or ${THIN_BLOCKS} blocks`}
                          >
                            <AlertTriangle className="size-3" />
                            thin
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {course.category}
                      </td>
                      <td className="px-3 py-2.5">
                        {course.published ? (
                          <span className="text-term-green">[live]</span>
                        ) : (
                          <span className="text-term-amber">[draft]</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {stats.modules || "—"}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {stats.blocks}
                      </td>
                      <td
                        className={`px-3 py-2.5 text-right ${
                          isThin ? "text-term-amber" : ""
                        }`}
                      >
                        {stats.words.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {stats.quizzes || (
                          <span className="text-term-amber">0</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right text-muted-foreground">
                        {stats.openQuestions || "—"}
                      </td>
                      <td className="px-3 py-2.5 text-right text-muted-foreground">
                        {stats.videos}/{stats.resources}
                      </td>
                      <td className="max-w-[180px] truncate px-3 py-2.5 text-muted-foreground">
                        {course.instructor ?? "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-4 text-[11px] text-muted-foreground">
          showing {filtered.length} of {totals.total} courses · open = open
          (instructor-graded) questions · vid/res = videos / resource links ·
          titles open the reader with every module unlocked
        </p>
      </div>
    </main>
  );
}
