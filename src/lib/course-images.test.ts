/**
 * Contract tests for course cover images. Local covers listed in the
 * manifest must cover every catalog course; when a slug has no local cover,
 * `getCourseImage` falls back to the Unsplash photo -> category -> default
 * chain so cards never render without an image.
 */
import { describe, expect, it } from "vitest";
import {
  categoryImages,
  courseImages,
  defaultCourseImage,
  getCourseImage,
  getFallbackCourseImage,
  handleCourseImageError,
  localCourseImages,
} from "./course-images";
import { fallbackCatalog } from "./seed-catalog";

const UNSPLASH_URL =
  /^https:\/\/images\.unsplash\.com\/photo-[0-9a-z-]+\?(w=600&h=400&fit=crop&auto=format&q=80)$/;
const LOCAL_COVER_URL = /^\/course-images\/\d{2}-[a-z0-9-]+\.png$/;

describe("localCourseImages", () => {
  it("lists a local cover for every course in the catalog", () => {
    expect(Object.keys(localCourseImages)).toHaveLength(90);
    const catalogSlugs = fallbackCatalog.map((c) => c.slug).sort();
    expect(Object.keys(localCourseImages).sort()).toEqual(catalogSlugs);
  });

  it("maps each slug to a numbered local PNG path", () => {
    for (const [slug, url] of Object.entries(localCourseImages)) {
      expect(slug, `slug ${slug} must be kebab-case`).toMatch(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
      );
      expect(url, `local cover for ${slug}`).toMatch(LOCAL_COVER_URL);
    }
  });
});

describe("courseImages", () => {
  it("maps every slug to a canonical Unsplash crop URL", () => {
    // Fallback photos for local covers that are not present yet.
    expect(Object.keys(courseImages).length).toBeGreaterThan(40);
    for (const [slug, url] of Object.entries(courseImages)) {
      expect(slug, `slug ${slug} must be kebab-case`).toMatch(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
      );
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
  it("prefers the local cover when one is listed", () => {
    const slug = "welcome-to-agriskills-academy";
    expect(getCourseImage(slug)).toBe(localCourseImages[slug]);
    expect(getCourseImage(slug, "Foundations")).toBe(localCourseImages[slug]);
  });

  it("resolves a curated Unsplash slug when no local cover is listed", () => {
    const slug = Object.keys(courseImages).find(
      (key) => !(key in localCourseImages),
    ) as string;
    expect(getCourseImage(slug)).toBe(courseImages[slug]);
  });

  it("falls back to the category image for unmapped slugs", () => {
    expect(getCourseImage("no-such-course", "AgTech & AI")).toBe(
      categoryImages["AgTech & AI"],
    );
  });

  it("ignores unknown categories in the chain", () => {
    expect(getCourseImage("no-such-course", "Mystery Category")).toBe(
      defaultCourseImage,
    );
  });

  it("never returns undefined for any input", () => {
    expect(getCourseImage("anything")).toBe(defaultCourseImage);
    expect(getCourseImage("")).toBe(defaultCourseImage);
    expect(getCourseImage("", undefined)).toBe(defaultCourseImage);
  });

  it("exposes the Unsplash fallback separately for missing local files", () => {
    expect(
      getFallbackCourseImage("welcome-to-agriskills-academy", "Foundations"),
    ).toBe(categoryImages["Foundations"]);
  });

  it("replaces a missing local cover only once", () => {
    const slug = "welcome-to-agriskills-academy";
    const image = {
      dataset: {} as DOMStringMap,
      src: localCourseImages[slug],
    } as HTMLImageElement;
    handleCourseImageError(image, slug, "Foundations");
    expect(image.src).toBe(categoryImages["Foundations"]);
    image.src = "fallback-already-tried";
    handleCourseImageError(image, slug, "Foundations");
    expect(image.src).toBe("fallback-already-tried");
  });
});
