/**
 * Unit tests for the offline-course store. `window.localStorage` is stubbed
 * with an in-memory map so the pure storage logic (dedupe, ordering,
 * corrupt-data resilience) is verified without a browser.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getOfflineCourse,
  isSavedOffline,
  listOfflineCourses,
  removeOfflineCourse,
  saveCourseForOffline,
} from "./offline";

const store = new Map<string, string>();

vi.stubGlobal("window", {
  localStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  },
});

function course(slug: string): Record<string, unknown> {
  return { slug, title: `Course ${slug}`, modules: [1, 2, 3] };
}

beforeEach(() => {
  store.clear();
});

describe("offline course store", () => {
  it("starts empty", () => {
    expect(listOfflineCourses()).toEqual([]);
    expect(isSavedOffline("any")).toBe(false);
    expect(getOfflineCourse("any")).toBeNull();
  });

  it("saves and retrieves a course", () => {
    saveCourseForOffline("soil-basics", course("soil-basics"));
    expect(isSavedOffline("soil-basics")).toBe(true);
    expect(getOfflineCourse("soil-basics")).toEqual(course("soil-basics"));
  });

  it("lists most-recently-saved first", () => {
    saveCourseForOffline("a", course("a"));
    saveCourseForOffline("b", course("b"));
    saveCourseForOffline("c", course("c"));
    expect(listOfflineCourses().map((c) => c.slug)).toEqual(["c", "b", "a"]);
  });

  it("re-saving a course refreshes it without duplicating", () => {
    saveCourseForOffline("a", course("a"));
    saveCourseForOffline("b", course("b"));
    saveCourseForOffline("a", { ...course("a"), title: "Updated" });
    expect(listOfflineCourses().map((c) => c.slug)).toEqual(["a", "b"]);
    expect(getOfflineCourse("a")).toEqual({ ...course("a"), title: "Updated" });
  });

  it("removes a saved course", () => {
    saveCourseForOffline("a", course("a"));
    removeOfflineCourse("a");
    expect(isSavedOffline("a")).toBe(false);
    expect(listOfflineCourses()).toEqual([]);
  });

  it("removing an unknown slug is a safe no-op", () => {
    expect(() => removeOfflineCourse("ghost")).not.toThrow();
  });

  it("survives corrupted storage contents", () => {
    store.set("agriskills:offline-courses", "{{{not json");
    expect(listOfflineCourses()).toEqual([]);
    expect(isSavedOffline("a")).toBe(false);
    // And can recover by saving fresh data over the corruption.
    expect(() => saveCourseForOffline("a", course("a"))).not.toThrow();
    expect(isSavedOffline("a")).toBe(true);
  });

  it("ignores non-array storage payloads", () => {
    store.set("agriskills:offline-courses", JSON.stringify({ evil: true }));
    expect(listOfflineCourses()).toEqual([]);
  });
});
