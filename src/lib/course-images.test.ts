/**
 * Contract tests for the curated course image map. Every entry must be a
 * real Unsplash CDN URL in the canonical format; `getCourseImage` must fall
 * back slug → category → default so cards never render without an image.
 */
import { describe, expect, it } from "vitest";
import {
  categoryImages,
  courseImages,
  defaultCourseImage,
  getCourseImage,
} from "./course-images";

const UNSPLASH_URL =
  /^https:\/\/images\.unsplash\.com\/photo-[0-9a-z-]+\?(w=600&h=400&fit=crop&auto=format&q=80)$/;

describe("courseImages", () => {
  it("maps every slug to a canonical Unsplash crop URL", () => {
    // 44 curated course photos + category/default fallbacks for the rest.
    expect(Object.keys(courseImages).length).toBeGreaterThan(40);
    for (const [slug, url] of Object.entries(courseImages)) {
      expect(slug, `slug ${slug} must be kebab-case`).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(url, `image URL for ${slug}`).toMatch(UNSPLASH_URL);
    }
  });
});

describe("categoryImages", () => {
  it("maps every catalog category to a canonical URL", () => {
    // Must mirror the consolidated 10-category taxonomy exactly.
    expect(Object.keys(categoryImages)).toEqual([
      "Foundations",
      "Soil & Water",
      "Crops & Plant Health",
      "Livestock & Aquaculture",
      "Agribusiness & Management",
      "Sustainable Agriculture",
      "Innovative & Specialty Farming",
      "AgTech & AI",
      "Post-Harvest & Food Safety",
      "Practical Skills & Safety",
    ]);
    for (const url of Object.values(categoryImages)) {
      expect(url).toMatch(UNSPLASH_URL);
    }
  });
});

describe("getCourseImage fallback chain", () => {
  it("resolves a curated course slug directly", () => {
    const slug = Object.keys(courseImages)[0];
    expect(getCourseImage(slug)).toBe(courseImages[slug]);
  });

  it("falls back to the category image for unmapped slugs", () => {
    expect(getCourseImage("no-such-course", "AgTech & AI")).toBe(
      categoryImages["AgTech & AI"],
    );
  });

  it("ignores unknown categories in the chain", () => {
    expect(getCourseImage("no-such-course", "Mystery Category")).toBe(defaultCourseImage);
  });

  it("never returns undefined for any input", () => {
    expect(getCourseImage("anything")).toBe(defaultCourseImage);
    expect(getCourseImage("")).toBe(defaultCourseImage);
    expect(getCourseImage("", undefined)).toBe(defaultCourseImage);
  });
});
