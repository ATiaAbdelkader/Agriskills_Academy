"use client";
import Link from "next/link";
import { useState, useMemo } from "react";
import { useQuery } from "@/lib/convex-react-safe";
import { api } from "../convex/_generated/api";
import { Search, BookOpen, ChevronRight, ChevronDown, FileText, Lightbulb, Tag } from "lucide-react";

type ContentItem = {
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  category: string;
  moduleTitle: string;
  moduleIndex: number;
  type: string;
  text?: string;
  items?: string[];
  title?: string;
};

const CATEGORY_COLORS: Record<string, string> = {
  Foundations: "bg-terminal-green/10 text-terminal-green border-terminal-green/20",
  "Soil & Water": "bg-cyan-500/10 text-cyan-700 border-cyan-500/20",
  "Crops & Plant Health": "bg-teal-500/10 text-teal-500 border-teal-500/20",
  "Livestock & Aquaculture": "bg-orange-500/10 text-agri-earth border-orange-500/20",
  "Agribusiness & Management": "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  "Sustainable Agriculture": "bg-agri-green/10 text-agri-green border-green-500/20",
  "Innovative & Specialty Farming": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "AgTech & AI": "bg-blue-500/10 text-blue-700 border-blue-500/20",
  "Post-Harvest & Food Safety": "bg-violet-500/10 text-violet-700 border-violet-500/20",
  "Practical Skills & Safety": "bg-amber-500/10 text-amber-700 border-amber-500/20",
};

/** Build the searchable items for one full course document. */
function itemsFromCourse(course: any): ContentItem[] {
  const items: ContentItem[] = [];
  const modules =
    course.modules && course.modules.length > 0
      ? course.modules
      : [{ title: "Course content", content: course.content ?? [] }];
  modules.forEach((mod: any, mi: number) => {
    for (const block of mod.content ?? []) {
      if (block.type === "paragraph" && block.text) {
        items.push({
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
      if (block.type === "list" && block.items) {
        items.push({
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
      if (block.type === "quiz" && block.title) {
        items.push({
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
  });
  return items;
}

/** Loads one course's full content only while the course is expanded. */
function CourseContent({
  courseId,
  searchQuery,
}: {
  courseId: string;
  searchQuery: string;
}) {
  const course = useQuery(api.courses.getById, { courseId });
  if (course === undefined) {
    return (
      <div className="border-t border-border p-4">
        <p className="font-mono text-xs text-muted-foreground animate-pulse">
          loading content...
        </p>
      </div>
    );
  }
  if (!course) return null;
  const items = itemsFromCourse(course);
  return (
    <div className="border-t border-border p-4">
      <ModuleItems items={items} searchQuery={searchQuery} />
    </div>
  );
}

function ModuleItems({
  items,
  searchQuery,
}: {
  items: ContentItem[];
  searchQuery: string;
}) {
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const moduleTitles = useMemo(
    () => Array.from(new Set(items.map((i) => i.moduleTitle))),
    [items],
  );

  if (items.length === 0) {
    return (
      <p className="font-mono text-xs text-muted-foreground">
        No lesson content in this course yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {moduleTitles.map((modTitle) => {
        const modItems = items.filter((i) => i.moduleTitle === modTitle);
        const isModExpanded = expandedModule === modTitle;

        return (
          <div key={modTitle} className="ml-4">
            <button
              onClick={() => setExpandedModule(isModExpanded ? null : modTitle)}
              className="flex items-center gap-2 text-left hover:text-terminal-green transition-colors"
            >
              {isModExpanded ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
              <span className="font-mono text-xs font-medium">{modTitle}</span>
              <span className="font-mono text-[10px] text-muted-foreground">
                ({modItems.length} items)
              </span>
            </button>

            {isModExpanded && (
              <div className="ml-6 mt-2 space-y-2">
                {modItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded bg-muted/30 border-l-2 border-terminal-green/30"
                  >
                    {item.type === "paragraph" && item.text && (
                      <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                        {searchQuery
                          ? highlightText(item.text, searchQuery)
                          : item.text}
                      </p>
                    )}
                    {item.type === "list" && item.items && (
                      <ul className="space-y-1">
                        {item.items.map((listItem, li) => (
                          <li
                            key={li}
                            className="flex items-start gap-2 font-mono text-xs text-muted-foreground"
                          >
                            <span className="text-terminal-green mt-0.5">•</span>
                            <span>
                              {searchQuery
                                ? highlightText(listItem, searchQuery)
                                : listItem}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.type === "quiz" && item.title && (
                      <div className="flex items-center gap-2">
                        <Lightbulb className="h-3 w-3 text-amber-500" />
                        <span className="font-mono text-xs text-amber-700">
                          Quiz: {item.title}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function KnowledgeBase() {
  const courses = useQuery(api.courses.list);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const q = searchQuery.trim();
  const searchActive = q.length > 0;

  // Search runs on the server and returns only matching items (no full
  // catalog download). Browsing loads one course's content when expanded.
  const searchResults = useQuery(
    api.courses.searchContent,
    searchActive
      ? { q, ...(selectedCategory ? { category: selectedCategory } : {}) }
      : "skip",
  ) as ContentItem[] | undefined;

  const published = useMemo(
    () => (courses ?? []).filter((c: any) => c.published),
    [courses],
  );

  const categories = useMemo(() => {
    const cats = new Set<string>();
    for (const c of published) cats.add(c.category);
    return Array.from(cats).sort();
  }, [published]);

  const listedCourses = useMemo(
    () =>
      selectedCategory
        ? published.filter((c: any) => c.category === selectedCategory)
        : published,
    [published, selectedCategory],
  );

  const groupedResults = useMemo(() => {
    if (!searchResults) return null;
    const groups = new Map<
      string,
      {
        courseId: string;
        courseTitle: string;
        courseSlug: string;
        category: string;
        items: ContentItem[];
      }
    >();
    for (const item of searchResults) {
      const group = groups.get(item.courseId) ?? {
        courseId: item.courseId,
        courseTitle: item.courseTitle,
        courseSlug: item.courseSlug,
        category: item.category,
        items: [],
      };
      group.items.push(item);
      groups.set(item.courseId, group);
    }
    return groups;
  }, [searchResults]);

  const stats = useMemo(() => {
    const courseCount = listedCourses.length;
    const moduleCount = listedCourses.reduce(
      (sum: number, c: any) => sum + (c.moduleCount ?? 0),
      0,
    );
    const paragraphCount = listedCourses.reduce(
      (sum: number, c: any) => sum + (c.paragraphCount ?? 0),
      0,
    );
    return { courseCount, moduleCount, paragraphCount };
  }, [listedCourses]);

  if (courses === undefined) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="font-mono text-sm text-muted-foreground animate-pulse">
          Loading knowledge base...
        </div>
      </div>
    );
  }

  const hasResults = searchActive
    ? (groupedResults?.size ?? 0) > 0
    : listedCourses.length > 0;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-terminal-green" />
          <h1 className="font-mono text-2xl md:text-3xl font-bold tracking-tight">
            Knowledge Base
          </h1>
        </div>
        <p className="font-mono text-sm text-muted-foreground">
          Searchable reference from {stats.courseCount} courses, {stats.moduleCount} modules, and{" "}
          {stats.paragraphCount} content sections.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search across all courses, modules, and content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 font-mono text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-terminal-green/30 focus:border-terminal-green"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs font-mono"
          >
            clear
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
            !selectedCategory
              ? "bg-terminal-green text-white border-terminal-green"
              : "bg-background text-muted-foreground border-border hover:border-terminal-green/50"
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              selectedCategory === cat
                ? "bg-terminal-green text-white border-terminal-green"
                : CATEGORY_COLORS[cat] || "bg-background text-muted-foreground border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {searchActive && groupedResults === null ? (
        <div className="text-center py-12">
          <p className="font-mono text-sm text-muted-foreground animate-pulse">
            Searching...
          </p>
        </div>
      ) : !hasResults ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="font-mono text-sm text-muted-foreground">
            {searchActive
              ? "No results found. Try different keywords."
              : "No content available yet."}
          </p>
        </div>
      ) : searchActive && groupedResults ? (
        <div className="space-y-4">
          {Array.from(groupedResults.entries()).map(([courseId, group]) => {
            const isExpanded = expandedCourse === courseId;
            const uniqueModules = Array.from(
              new Set(group.items.map((i) => i.moduleTitle)),
            );

            return (
              <div
                key={courseId}
                className="border border-border rounded-lg overflow-hidden bg-card"
              >
                <button
                  onClick={() => setExpandedCourse(isExpanded ? null : courseId)}
                  className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 text-left">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                    <div>
                      <h3 className="font-mono text-sm font-semibold">
                        {group.courseTitle}
                      </h3>
                      <p className="font-mono text-xs text-muted-foreground mt-0.5">
                        {group.items.length} content items across {uniqueModules.length} modules
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        CATEGORY_COLORS[group.category] ||
                        "bg-background text-muted-foreground border-border"
                      }`}
                    >
                      {group.category}
                    </span>
                    <Link
                      href={`/courses/${group.courseSlug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-mono text-terminal-green hover:underline px-2"
                    >
                      view course
                    </Link>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-border p-4">
                    <ModuleItems items={group.items} searchQuery={q} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {listedCourses.map((course: any) => {
            const isExpanded = expandedCourse === course._id;

            return (
              <div
                key={course._id}
                className="border border-border rounded-lg overflow-hidden bg-card"
              >
                <button
                  onClick={() => setExpandedCourse(isExpanded ? null : course._id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 text-left">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                    <div>
                      <h3 className="font-mono text-sm font-semibold">{course.title}</h3>
                      <p className="font-mono text-xs text-muted-foreground mt-0.5">
                        {course.moduleCount ?? 0} modules · {course.paragraphCount ?? 0} content sections
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        CATEGORY_COLORS[course.category] ||
                        "bg-background text-muted-foreground border-border"
                      }`}
                    >
                      {course.category}
                    </span>
                    <Link
                      href={`/courses/${course.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-mono text-terminal-green hover:underline px-2"
                    >
                      view course
                    </Link>
                  </div>
                </button>

                {isExpanded && (
                  <CourseContent courseId={course._id} searchQuery="" />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Stats Footer */}
      <div className="flex items-center justify-center gap-6 py-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Tag className="h-3 w-3 text-muted-foreground" />
          <span className="font-mono text-xs text-muted-foreground">
            {stats.courseCount} courses
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="h-3 w-3 text-muted-foreground" />
          <span className="font-mono text-xs text-muted-foreground">
            {stats.paragraphCount} sections
          </span>
        </div>
      </div>
    </div>
  );
}

function highlightText(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-terminal-green/20 text-terminal-green rounded px-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}
