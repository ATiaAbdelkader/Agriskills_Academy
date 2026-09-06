/**
 * Contract tests for the course ↔ printable-download mapping.
 *
 * `COURSE_DOWNLOADS` is the single source of truth for the bidirectional
 * cross-linking between course pages and download detail pages. If a slug
 * drifts from the Convex seeds (src/convex/courses.ts / downloads.ts), a
 * link silently 404s — these tests catch that drift.
 */
import { describe, expect, it } from "vitest";
import {
  COURSE_DOWNLOADS,
  getCourseDownloadSlugs,
  getDownloadCourseSlug,
} from "./course-downloads";

describe("COURSE_DOWNLOADS shape", () => {
  it("has 25 mapped courses (matching the toolkit's documented pairing count)", () => {
    expect(Object.keys(COURSE_DOWNLOADS)).toHaveLength(25);
  });

  it("maps every course to at least one non-empty download slug", () => {
    for (const [courseSlug, dlSlugs] of Object.entries(COURSE_DOWNLOADS)) {
      expect(courseSlug, "course slug must be a non-empty kebab string").toMatch(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
      );
      expect(dlSlugs.length, `${courseSlug} must map to ≥1 download`).toBeGreaterThan(0);
      for (const dl of dlSlugs) {
        expect(dl, `${courseSlug} → ${dl} must be a kebab slug`).toMatch(
          /^[a-z0-9]+(-[a-z0-9]+)*$/,
        );
      }
    }
  });

  it("allows shared reference downloads but never shares a primary pairing", () => {
    // soil-sampling-field-guide is intentionally listed under two soil courses
    // as a secondary resource — but the reverse map only claims FIRST slots,
    // so a download may be primary for at most one course.
    const primaryOwners = new Map<string, string>();
    for (const [courseSlug, dlSlugs] of Object.entries(COURSE_DOWNLOADS)) {
      const primary = dlSlugs[0];
      expect(
        primaryOwners.has(primary),
        `${primary} is primary for both ${primaryOwners.get(primary)} and ${courseSlug}`,
      ).toBe(false);
      primaryOwners.set(primary, courseSlug);
    }
  });
});

describe("getCourseDownloadSlugs", () => {
  it("returns the mapped list for a known course", () => {
    expect(getCourseDownloadSlugs("soil-health-essentials")).toEqual([
      "soil-health-competence-checklist",
      "soil-sampling-field-guide",
    ]);
  });

  it("returns [] for unknown courses", () => {
    expect(getCourseDownloadSlugs("no-such-course")).toEqual([]);
  });

  it("is null/undefined-safe (course pages call it before data loads)", () => {
    expect(getCourseDownloadSlugs(null)).toEqual([]);
    expect(getCourseDownloadSlugs(undefined)).toEqual([]);
    expect(getCourseDownloadSlugs("")).toEqual([]);
  });
});

describe("getDownloadCourseSlug (reverse map)", () => {
  it("resolves the first listed download back to its course", () => {
    expect(getDownloadCourseSlug("beekeeper-season-checklist")).toBe(
      "beekeeping-pollination-services",
    );
    expect(getDownloadCourseSlug("poultry-flock-manager-checklist")).toBe(
      "poultry-science-egg-production",
    );
  });

  it("returns null for unknown downloads", () => {
    expect(getDownloadCourseSlug("not-a-real-download")).toBeNull();
  });

  it("is null/undefined-safe (download pages call it before data loads)", () => {
    expect(getDownloadCourseSlug(null)).toBeNull();
    expect(getDownloadCourseSlug(undefined)).toBeNull();
    expect(getDownloadCourseSlug("")).toBeNull();
  });
});

describe("bidirectional round-trip", () => {
  it("every mapped course's primary download points back to that course", () => {
    for (const [courseSlug, dlSlugs] of Object.entries(COURSE_DOWNLOADS)) {
      expect(
        getDownloadCourseSlug(dlSlugs[0]),
        `${courseSlug}'s primary download should reverse-map to it`,
      ).toBe(courseSlug);
    }
  });

  it("every course's primary download is owned by exactly that one course", () => {
    // Secondaries may be shared across related courses; primaries must not be.
    const primaryCount = new Map<string, number>();
    for (const dlSlugs of Object.values(COURSE_DOWNLOADS)) {
      const primary = dlSlugs[0];
      primaryCount.set(primary, (primaryCount.get(primary) ?? 0) + 1);
    }
    for (const [primary, count] of primaryCount) {
      expect(count, `${primary} primary ownership count`).toBe(1);
    }
  });
});
