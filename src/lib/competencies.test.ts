/**
 * Unit tests for the competency scoring and gap-analysis engine — the logic
 * behind the Competency Passport's progress percentage and recommended next
 * steps. Also validates the course-competencies registry contract.
 */
import { describe, expect, it } from "vitest";
import {
  analyzeCompetencyGaps,
  calculateCourseCompetenceScore,
  getAssessmentIcon,
  getLevelColor,
  getLevelLabel,
  type Competency,
  type LearnerCompetency,
} from "./competencies";
import {
  courseCompetencies,
  getCompetencyCourses,
  getCourseCompetencies,
  getTotalCompetencies,
} from "./course-competencies";

function comp(id: string, maxLevel: LearnerCompetency["level"] = 5): Competency {
  return {
    id,
    courseId: "test-course",
    title: `Competency ${id}`,
    description: `Can do ${id}`,
    category: "knowledge",
    assessmentMethods: ["quiz"],
    maxLevel,
  };
}

function learned(competencyId: string, level: number): LearnerCompetency {
  return {
    competencyId,
    level: Math.min(5, Math.max(0, level)) as LearnerCompetency["level"],
    evidence: [],
    lastAssessed: 0,
    assessedBy: "self",
    verified: false,
  };
}

describe("level labels/colors/icons", () => {
  it("labels every level 0–5 with a distinct name", () => {
    const labels = ([0, 1, 2, 3, 4, 5] as const).map(getLevelLabel);
    expect(new Set(labels).size).toBe(6);
    expect(getLevelLabel(0)).toBe("Not Started");
    expect(getLevelLabel(5)).toBe("Expert");
  });

  it("colors every level 0–5 without collisions", () => {
    const colors = ([0, 1, 2, 3, 4, 5] as const).map(getLevelColor);
    expect(new Set(colors).size).toBe(6);
  });

  it("maps every assessment method to an icon", () => {
    for (const method of [
      "quiz",
      "demonstration",
      "portfolio",
      "peer_review",
      "simulation",
      "fieldwork",
      "teaching",
      "self_assessment",
    ] as const) {
      expect(getAssessmentIcon(method).length).toBeGreaterThan(0);
    }
  });
});

describe("calculateCourseCompetenceScore", () => {
  const comps = [comp("a"), comp("b"), comp("c")];

  it("returns zeros for an empty competency list", () => {
    const r = calculateCourseCompetenceScore([], []);
    expect(r).toEqual({ score: 0, total: 0, percentage: 0, level: 0 });
  });

  it("scores 0% with no learner evidence", () => {
    const r = calculateCourseCompetenceScore(comps, []);
    expect(r.score).toBe(0);
    expect(r.percentage).toBe(0);
    expect(r.level).toBe(0);
  });

  it("aggregates levels across matched competencies", () => {
    const learner: LearnerCompetency[] = [learned("a", 3), learned("b", 4)];
    const r = calculateCourseCompetenceScore(comps, learner);
    expect(r.score).toBe(7);
    expect(r.total).toBe(3);
    // 7 / (3 * 5) = 46.67 → 47
    expect(r.percentage).toBe(47);
    // avg = round(7/3) = 2
    expect(r.level).toBe(2);
  });

  it("reaches 100% / Expert only when every competency is level 5", () => {
    const learner = comps.map((c) => learned(c.id, 5));
    const r = calculateCourseCompetenceScore(comps, learner);
    expect(r.percentage).toBe(100);
    expect(r.level).toBe(5);
  });

  it("ignores learner records for competencies not in the course", () => {
    const learner: LearnerCompetency[] = [learned("zzz", 5)];
    const r = calculateCourseCompetenceScore(comps, learner);
    expect(r.score).toBe(0);
  });
});

describe("analyzeCompetencyGaps", () => {
  const comps = [comp("a"), comp("b"), comp("c")];

  it("flags every unattempted competency against the default target of 4", () => {
    const gaps = analyzeCompetencyGaps(comps, []);
    expect(gaps).toHaveLength(3);
    expect(gaps.every((g) => g.gap === 4)).toBe(true);
  });

  it("only flags competencies below the target level", () => {
    const learner: LearnerCompetency[] = [
      learned("a", 4), // at target
      learned("b", 2), // below
    ];
    const gaps = analyzeCompetencyGaps(comps, learner);
    // c (unattempted, gap 4) sorts before b (gap 2) largest-first.
    expect(gaps.map((g) => g.competencyId)).toEqual(["c", "b"]);
  });

  it("sorts gaps largest-first so the biggest deficits surface at the top", () => {
    const learner: LearnerCompetency[] = [
      learned("a", 3), // gap 1
      learned("b", 1), // gap 3
      // c is unattempted → gap 4
    ];
    const gaps = analyzeCompetencyGaps(comps, learner);
    expect(gaps.map((g) => g.gap)).toEqual([4, 3, 1]);
  });

  it("grows the action ladder as current level rises toward the target", () => {
    const [level0] = analyzeCompetencyGaps([comp("a")], [learned("a", 0)]);
    const [level2] = analyzeCompetencyGaps([comp("a")], [learned("a", 2)]);
    expect(level0.recommendedActions).toContain("Complete the course modules");
    expect(level0.estimatedHours).toBe(12); // gap 4 × 3h
    expect(level2.recommendedActions).not.toContain("Complete the course modules");
    expect(level2.estimatedHours).toBe(6); // gap 2 × 3h
  });

  it("returns no gaps when the learner meets the custom target", () => {
    const learner = comps.map((c) => learned(c.id, 3));
    expect(analyzeCompetencyGaps(comps, learner, 3)).toEqual([]);
  });
});

describe("course-competencies registry", () => {
  it("defines competencies for a meaningful share of courses", () => {
    expect(getCompetencyCourses().length).toBeGreaterThanOrEqual(20);
    expect(getTotalCompetencies()).toBeGreaterThan(50);
  });

  it("builds stable, position-derived competency ids per course", () => {
    const a = getCourseCompetencies("tilapia-aquaculture");
    const b = getCourseCompetencies("tilapia-aquaculture");
    expect(a.length).toBeGreaterThan(0);
    expect(a.map((c) => c.id)).toEqual(b.map((c) => c.id));
    expect(a.every((c) => c.courseId === "tilapia-aquaculture")).toBe(true);
  });

  it("returns [] for courses without a registry entry (no crash)", () => {
    expect(getCourseCompetencies("no-such-course")).toEqual([]);
  });

  it("every registry entry has required display fields and bounded target levels", () => {
    for (const [courseSlug, defs] of Object.entries(courseCompetencies)) {
      expect(defs.length, `${courseSlug} must define ≥1 competency`).toBeGreaterThan(0);
      for (const def of defs) {
        expect(def.title.trim().length, `${courseSlug} competency title`).toBeGreaterThan(0);
        expect(def.description.trim().length, `${courseSlug} competency description`).toBeGreaterThan(0);
        expect(["knowledge", "skill", "attitude", "practical"]).toContain(def.category);
        expect(def.methods.length, `${courseSlug} competency methods`).toBeGreaterThan(0);
        expect(def.targetLevel, `${courseSlug} targetLevel`).toBeGreaterThanOrEqual(1);
        expect(def.targetLevel, `${courseSlug} targetLevel`).toBeLessThanOrEqual(5);
      }
    }
  });
});
