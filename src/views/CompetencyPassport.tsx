"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { useAuth } from "@/hooks/use-auth";
import { getCourseDownloadSlugs } from "@/lib/course-downloads";
import { useCatalog } from "@/hooks/use-catalog";
import { useQuery } from "@/lib/convex-react-safe";
import { api } from "@/convex/_generated/api";
import {
  getCourseCompetencies,
  courseCompetencies,
} from "@/lib/course-competencies";
import {
  getBatchCourseCompetencies,
  batchCourseCompetencies,
} from "@/lib/course-competencies-batch";
import {
  getLevelLabel,
  getLevelColor,
  getAssessmentIcon,
  calculateCourseCompetenceScore,
  analyzeCompetencyGaps,
  type Competency,
  type CompetencyLevel,
  type LearnerCompetency,
} from "@/lib/competencies";
import { Button } from "@/components/ui/button";
import {
  Award,
  ChevronDown,
  ChevronRight,
  Download,
  Target,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Star,
  Flame,
  Filter,
} from "lucide-react";

export default function CompetenciesPage() {
  const { user } = useAuth();
  const courses = useCatalog();
  const progress = useQuery(api.progress.myProgress);
  const allDownloads = useQuery(api.downloads.list);
  const myStats = useQuery(api.gamification.myStats);

  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [showGaps, setShowGaps] = useState(false);

  // Simulate competency levels from quiz performance
  // In production, this would come from a competency tracking table
  const learnerCompetencies = useMemo(() => {
    if (!progress || !courses) return [];
    const lc: LearnerCompetency[] = [];

    for (const p of progress) {
      const course = courses.find((c) => c._id === p.courseId);
      if (!course) continue;
      const comps = getCourseCompetencies(course.slug);

      for (let i = 0; i < comps.length; i++) {
        const comp = comps[i];
        let level: CompetencyLevel = 0;

        if (p.status === "completed") {
          // Completed courses: all competencies at least level 3
          level = 3;
          // Some competencies at mastery if score was high
          if (p.bestQuizScore && p.bestQuizScore >= 80) level = 4;
        } else if (p.lastModuleIndex != null && p.lastModuleIndex > 0) {
          // In progress: level based on modules completed
          const moduleProgress = p.lastModuleIndex / (course.modules?.length ?? 1);
          if (moduleProgress > 0.5) level = 2;
          else if (moduleProgress > 0.2) level = 1;
        }

        lc.push({
          competencyId: comp.id,
          level,
          evidence: [],
          lastAssessed: p._creationTime,
          assessedBy: "self",
          verified: p.status === "completed",
        });
      }
    }
    return lc;
  }, [progress, courses]);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    Object.values(courseCompetencies).forEach((comps) =>
      comps.forEach((c) => cats.add(c.category)),
    );
    return Array.from(cats);
  }, []);

  // Calculate overall stats
  const totalComps = Object.values(courseCompetencies).reduce(
    (s, c) => s + c.length,
    0,
  );
  const achievedComps = learnerCompetencies.filter((l) => l.level >= 3).length;
  const masteryComps = learnerCompetencies.filter((l) => l.level >= 4).length;

  // All courses with competency data (merged from both files)
  const competencyCourses = useMemo(() => {
    if (!courses) return [];
    const allSlugs = new Set([...Object.keys(courseCompetencies), ...Object.keys(batchCourseCompetencies)]);
    return courses
      .filter((c) => allSlugs.has(c.slug))
      .map((course) => {
        const comps = courseCompetencies[course.slug]
          ? getCourseCompetencies(course.slug)
          : getBatchCourseCompetencies(course.slug);
        const courseLc = learnerCompetencies.filter((lc) =>
          comps.some((c) => c.id === lc.competencyId),
        );
        const score = calculateCourseCompetenceScore(comps, courseLc);
        const gaps = showGaps
          ? analyzeCompetencyGaps(comps, courseLc, 4)
          : [];
        return { course, competencies: comps, learnerComps: courseLc, score, gaps };
      })
      .sort((a, b) => b.score.percentage - a.score.percentage);
  }, [courses, learnerCompetencies, showGaps]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader path="/competencies" />

      <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
        {/* ── Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Competency Passport
              </h1>
              <span className="rounded-full bg-agri-green/10 px-2.5 py-0.5 text-xs font-medium text-agri-green">
                CBL System
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Your verified skills and competencies — demonstrated through
              practice, not just quizzes.
            </p>
          </div>
        </div>

        {/* ── Overall Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-border/60 bg-card p-4">
            <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-agri-green/10">
              <Target className="size-5 text-agri-green" />
            </div>
            <p className="text-xs text-muted-foreground">Total Competencies</p>
            <p className="mt-0.5 text-xl font-semibold">{totalComps}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-4">
            <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-blue-100">
              <CheckCircle2 className="size-5 text-blue-600" />
            </div>
            <p className="text-xs text-muted-foreground">Demonstrated (L3+)</p>
            <p className="mt-0.5 text-xl font-semibold">{achievedComps}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-4">
            <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-amber-100">
              <Star className="size-5 text-amber-600" />
            </div>
            <p className="text-xs text-muted-foreground">Mastery (L4+)</p>
            <p className="mt-0.5 text-xl font-semibold">{masteryComps}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-4">
            <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-purple-100">
              <Flame className="size-5 text-purple-600" />
            </div>
            <p className="text-xs text-muted-foreground">Points Earned</p>
            <p className="mt-0.5 text-xl font-semibold">
              {myStats?.points ?? 0}
            </p>
          </div>
        </div>

        {/* ── Competency Levels Legend */}
        <div className="mt-8 rounded-2xl border border-border/60 bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold">Competency Levels</h2>
          <div className="flex flex-wrap gap-2">
            {([0, 1, 2, 3, 4, 5] as CompetencyLevel[]).map((level) => (
              <span
                key={level}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${getLevelColor(level)}`}
              >
                L{level}: {getLevelLabel(level)}
              </span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            <span>L0-L1: Exposure & awareness</span>
            <span>L2: Can explain concepts</span>
            <span>L3: Can apply with guidance</span>
            <span>L4: Independent mastery</span>
            <span>L5: Can teach others</span>
          </div>
        </div>

        {/* ── Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Filter className="size-4 text-muted-foreground" />
          <button
            onClick={() => setFilterCategory("all")}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
              filterCategory === "all"
                ? "bg-agri-green/10 text-agri-green"
                : "text-muted-foreground hover:bg-accent"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium capitalize transition-all ${
                filterCategory === cat
                  ? "bg-agri-green/10 text-agri-green"
                  : "text-muted-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="ml-auto">
            <button
              onClick={() => setShowGaps(!showGaps)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                showGaps
                  ? "bg-agri-amber/10 text-agri-amber"
                  : "text-muted-foreground hover:bg-accent"
              }`}
            >
              {showGaps ? "Hide Gaps" : "Show Gap Analysis"}
            </button>
          </div>
        </div>

        {/* ── Course Competency Cards */}
        <div className="mt-6 space-y-4">
          {competencyCourses
            .filter(
              (cc) =>
                filterCategory === "all" ||
                cc.competencies.some((c) => c.category === filterCategory),
            )
            .map(({ course, competencies, score, gaps }) => {
              const isExpanded = expandedCourse === course.slug;
              const filteredComps =
                filterCategory === "all"
                  ? competencies
                  : competencies.filter(
                      (c) => c.category === filterCategory,
                    );

              return (
                <div
                  key={course._id}
                  className="rounded-2xl border border-border/60 bg-card transition-all hover:border-agri-green/30"
                >
                  {/* Course Header */}
                  <button
                    onClick={() =>
                      setExpandedCourse(isExpanded ? null : course.slug)
                    }
                    className="flex w-full items-center gap-3 p-5 text-left"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-agri-green/10 text-agri-green">
                      <BookOpen className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold">
                        {course.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {competencies.length} competencies · Score:{" "}
                        {score.percentage}%
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <div className="h-2 w-20 rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-agri-green to-agri-leaf"
                          style={{ width: `${score.percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-agri-green">
                        {score.percentage}%
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="size-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Competencies */}
                  {isExpanded && (
                    <div className="border-t border-border/40 px-5 pb-5">
                      {/* Competency Grid */}
                      <div className="mt-4 space-y-3">
                        {filteredComps.map((comp) => {
                          const learner = learnerCompetencies.find(
                            (l) => l.competencyId === comp.id,
                          );
                          const level = learner?.level ?? 0;

                          return (
                            <div
                              key={comp.id}
                              className="flex items-start gap-3 rounded-xl border border-border/40 p-3 transition-colors hover:bg-accent/30"
                            >
                              <div
                                className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${getLevelColor(level as CompetencyLevel)}`}
                              >
                                L{level}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">
                                    {comp.title}
                                  </span>
                                  <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium capitalize text-muted-foreground">
                                    {comp.category}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                  {comp.description}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {comp.assessmentMethods.map((method) => (
                                    <span
                                      key={method}
                                      className="flex items-center gap-1 rounded-md bg-muted/50 px-2 py-0.5 text-[10px] text-muted-foreground"
                                    >
                                      {getAssessmentIcon(method)}{" "}
                                      {method.replace("_", " ")}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="shrink-0">
                                {learner?.verified ? (
                                  <CheckCircle2 className="size-4 text-agri-green" />
                                ) : level > 0 ? (
                                  <div className="h-4 w-4 rounded-full border-2 border-agri-amber" />
                                ) : (
                                  <div className="h-4 w-4 rounded-full border-2 border-muted" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Printable self-assessment */}
                      {getCourseDownloadSlugs(course.slug).length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {getCourseDownloadSlugs(course.slug).map((dlSlug) => {
                            const dl = (allDownloads ?? []).find(
                              (d) => d.slug === dlSlug,
                            );
                            if (!dl) return null;
                            return (
                              <Link
                                key={dl._id}
                                href={`/downloads/${dl.slug}`}
                                className="flex items-center gap-1.5 rounded-lg border border-agri-green/30 bg-agri-green/[0.04] px-3 py-1.5 text-xs font-medium text-agri-green transition-colors hover:bg-agri-green/10"
                              >
                                <Download className="size-3" />
                                {dl.title}
                              </Link>
                            );
                          })}
                        </div>
                      )}

                      {/* Gap Analysis */}
                      {showGaps && gaps.length > 0 && (
                        <div className="mt-4 rounded-xl border border-agri-amber/30 bg-agri-amber/[0.03] p-4">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="size-4 text-agri-amber" />
                            <span className="text-sm font-semibold">
                              Learning Gaps
                            </span>
                          </div>
                          <div className="mt-2 space-y-2">
                            {gaps.slice(0, 3).map((gap) => {
                              const comp = competencies.find(
                                (c) => c.id === gap.competencyId,
                              );
                              return (
                                <div
                                  key={gap.competencyId}
                                  className="flex items-start gap-2 text-xs"
                                >
                                  <TrendingUp className="mt-0.5 size-3 shrink-0 text-agri-amber" />
                                  <div>
                                    <span className="font-medium">
                                      {comp?.title}
                                    </span>{" "}
                                    <span className="text-muted-foreground">
                                      — {gap.currentLevel} → {gap.targetLevel}{" "}
                                      (~{gap.estimatedHours}h)
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        {/* ── Empty State */}
        {competencyCourses.length === 0 && (
          <div className="mt-12 text-center">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-agri-green/10">
              <Target className="size-6 text-agri-green" />
            </div>
            <p className="text-sm text-muted-foreground">
              Start a course to begin building your competency passport.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-4 rounded-xl">
              <a href="/courses">Browse Catalog</a>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
