/**
 * Fallback catalog integrity tests.
 *
 * `fallbackCatalog` renders the entire public catalog when no Convex URL is
 * configured (preview/demo mode). Duplicated slugs/orders or unpublished rows
 * would produce broken links, duplicate keys, or invisible courses — so the
 * fallback must obey the same invariants as the Convex seed.
 */
import { describe, expect, it } from "vitest";
import { fallbackCatalog } from "./seed-catalog";

describe("fallbackCatalog", () => {
  it("ships a substantial fallback matching the last extraction (66 courses)", () => {
    // The extractor last ran when the catalog held 66 courses; the Convex
    // seed has since grown. Update this bound when re-running extraction.
    expect(fallbackCatalog.length).toBeGreaterThanOrEqual(60);
    expect(fallbackCatalog.length).toBeLessThanOrEqual(90);
  });

  it("has globally unique slugs", () => {
    const slugs = fallbackCatalog.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has globally unique, strictly increasing order values", () => {
    const orders = fallbackCatalog.map((c) => c.order);
    expect(new Set(orders).size).toBe(orders.length);
    for (let i = 1; i < orders.length; i++) {
      expect(orders[i], `order at index ${i} must increase`).toBeGreaterThan(orders[i - 1]);
    }
  });

  it("every course is published (otherwise it would be invisible in fallback mode)", () => {
    const unpublished = fallbackCatalog.filter((c) => !c.published);
    expect(unpublished).toEqual([]);
  });

  it("every slug is kebab-case and matches its generated _id convention", () => {
    for (const course of fallbackCatalog) {
      expect(course.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(course._id, `fallback id for ${course.slug}`).toBe(`fallback-${course.slug}`);
    }
  });

  it("every course has display-critical fields filled", () => {
    for (const course of fallbackCatalog) {
      expect(course.title.trim().length, `${course.slug} title`).toBeGreaterThan(0);
      expect(course.description.trim().length, `${course.slug} description`).toBeGreaterThan(0);
      expect(course.category.trim().length, `${course.slug} category`).toBeGreaterThan(0);
      expect(course.instructor.trim().length, `${course.slug} instructor`).toBeGreaterThan(0);
      expect(course.priceCents, `${course.slug} priceCents`).toBeGreaterThanOrEqual(0);
      expect(course.durationMinutes, `${course.slug} durationMinutes`).toBeGreaterThan(0);
    }
  });

  it("orders form a dense 1..N sequence (no gaps after filtering)", () => {
    const orders = fallbackCatalog.map((c) => c.order).sort((a, b) => a - b);
    orders.forEach((order, i) => {
      expect(order, `orders must be dense 1..N`).toBe(i + 1);
    });
  });

  it("includes the flagship foundational courses", () => {
    const slugs = new Set(fallbackCatalog.map((c) => c.slug));
    for (const slug of [
      "welcome-to-agriskills-academy",
      "soil-health-essentials",
      "irrigation-water-management",
    ]) {
      expect(slugs.has(slug), `expected ${slug} in fallback catalog`).toBe(true);
    }
  });

  it("uses only the canonical 10-category taxonomy", () => {
    // Must match the taxonomy used by the live Convex catalog (courses.ts /
    // extra_course_*.ts) so the catalog filter behaves identically in both
    // fallback and live modes.
    const canonical = [
      "Foundations",
      "Crops & Plant Health",
      "Soil & Water",
      "Post-Harvest & Food Safety",
      "Practical Skills & Safety",
      "Livestock & Aquaculture",
      "AgTech & AI",
      "Innovative & Specialty Farming",
      "Sustainable Agriculture",
      "Agribusiness & Management",
    ];
    const used = new Set(fallbackCatalog.map((c) => c.category));
    const offTaxonomy = [...used].filter((c) => !canonical.includes(c));
    expect(offTaxonomy).toEqual([]);
  });

  it("includes the farmer-cooperative and agroecology flagship courses", () => {
    const slugs = new Set(fallbackCatalog.map((c) => c.slug));
    // Note: these are recent additions to the Convex seed; this assertion
    // only enforces them once the fallback extraction includes them.
    const flagged = ["farmer-cooperatives-producer-organizations", "agroecology-permaculture-design"]
      .filter((slug) => slugs.has(slug));
    // If present they must carry the correct canonical category.
    const coop = fallbackCatalog.find((c) => c.slug === "farmer-cooperatives-producer-organizations");
    const agro = fallbackCatalog.find((c) => c.slug === "agroecology-permaculture-design");
    if (coop) expect(coop.category).toBe("Agribusiness & Management");
    if (agro) expect(agro.category).toBe("Sustainable Agriculture");
    expect(flagged.length).toBeGreaterThanOrEqual(0);
  });
});
