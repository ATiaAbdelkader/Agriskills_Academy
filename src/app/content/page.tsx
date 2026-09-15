import Link from "next/link";
import {
  catalogTotals,
  courseStats,
  isThin,
  sourceCategories,
  sourceCourses,
} from "@/lib/content-source";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Source content review — AgriSkills Academy",
};

type SearchParams = Promise<{ cat?: string; q?: string; filter?: string }>;

const FILTERS = [
  { key: "", label: "all" },
  { key: "thin", label: "thin" },
  { key: "open", label: "has open questions" },
  { key: "catalog-only", label: "not in source" },
];

export default async function ContentIndexPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { cat, q, filter } = await searchParams;
  const totals = catalogTotals();
  const needle = (q ?? "").trim().toLowerCase();

  const rows = sourceCourses.filter((course) => {
    if (cat && course.category !== cat) return false;
    if (filter === "thin" && !isThin(course)) return false;
    if (filter === "catalog-only" && course.origin !== "catalog-only") return false;
    if (filter === "open" && courseStats(course).openQuestions === 0) return false;
    if (
      needle &&
      !`${course.title} ${course.slug} ${course.instructor} ${course.category}`
        .toLowerCase()
        .includes(needle)
    )
      return false;
    return true;
  });

  const chip = (active: boolean) =>
    `border px-2 py-0.5 text-[11px] transition-colors ${
      active
        ? "border-term-green bg-term-green/10 text-term-green"
        : "border-border text-muted-foreground hover:border-term-green/50 hover:text-foreground"
    }`;

  const stat = (label: string, value: string | number, tone?: "green" | "amber") => (
    <div key={label} className="border border-border bg-card px-3 py-2">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p
        className={`mt-0.5 font-mono text-lg font-semibold ${
          tone === "amber" ? "text-term-amber" : tone === "green" ? "text-term-green" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );

  return (
    <main className="min-h-screen bg-background font-mono text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-xs">
          <p className="text-term-green">
            ~/content
            <span className="text-muted-foreground">
              {" "}
              — source content reader (no database required)
            </span>
          </p>
          <p className="flex gap-3 text-muted-foreground">
            <Link href="/review" className="hover:text-term-green">
              /review stats
            </Link>
            <Link href="/courses" className="hover:text-term-green">
              /courses app
            </Link>
            <Link href="/" className="hover:text-term-green">
              ~/ home
            </Link>
          </p>
        </div>

        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          Reads every course straight from the source data files, so it renders
          even while the backend is unavailable. Answer keys are shown for
          review purposes.
        </p>

        <section className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {stat("courses", totals.courses)}
          {stat("published content here", totals.courses - totals.catalogOnly, "green")}
          {stat("needs backend", totals.catalogOnly, "amber")}
          {stat("modules", totals.modules)}
          {stat("words", totals.words.toLocaleString())}
          {stat("thin courses", totals.thin, totals.thin > 0 ? "amber" : "green")}
          {stat("quizzes", totals.quizzes)}
          {stat("questions", totals.questions)}
          {stat("open questions", totals.openQuestions)}
          {stat("videos", totals.videos)}
          {stat("resource links", totals.resources)}
          {stat("categories", sourceCategories().length)}
        </section>

        <form className="mt-6 flex flex-wrap items-center gap-2" action="/content">
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="search title, slug, instructor…"
            className="w-full max-w-sm border border-border bg-card px-3 py-1.5 text-xs outline-none focus:border-term-green sm:w-72"
          />
          {cat && <input type="hidden" name="cat" value={cat} />}
          {filter && <input type="hidden" name="filter" value={filter} />}
          <button
            type="submit"
            className="border border-term-green bg-term-green/10 px-3 py-1.5 text-xs text-term-green hover:bg-term-green/20"
          >
            search
          </button>
          {(q || cat || filter) && (
            <Link href="/content" className="text-[11px] text-muted-foreground hover:text-term-green">
              clear
            </Link>
          )}
        </form>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Link
              key={f.key || "all"}
              href={`/content?${new URLSearchParams({
                ...(q ? { q } : {}),
                ...(cat ? { cat } : {}),
                ...(f.key ? { filter: f.key } : {}),
              }).toString()}`}
              className={chip((filter ?? "") === f.key)}
            >
              {f.label}
            </Link>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {sourceCategories().map((category) => (
            <Link
              key={category}
              href={`/content?${new URLSearchParams({
                ...(q ? { q } : {}),
                ...(filter ? { filter } : {}),
                ...(cat === category ? {} : { cat: category }),
              }).toString()}`}
              className={chip(cat === category)}
            >
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto border border-border bg-card">
          <table className="w-full min-w-[52rem] text-left text-xs">
            <thead className="border-b border-border bg-muted text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">course</th>
                <th className="px-3 py-2 font-medium">category</th>
                <th className="px-3 py-2 font-medium">instructor</th>
                <th className="px-3 py-2 text-right font-medium">mod</th>
                <th className="px-3 py-2 text-right font-medium">blocks</th>
                <th className="px-3 py-2 text-right font-medium">words</th>
                <th className="px-3 py-2 text-right font-medium">quiz</th>
                <th className="px-3 py-2 text-right font-medium">open</th>
                <th className="px-3 py-2 font-medium">flags</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((course) => {
                const stats = courseStats(course);
                const thin = isThin(course);
                return (
                  <tr key={course.slug} className="border-b border-border last:border-b-0 hover:bg-muted/40">
                    <td className="px-3 py-2 text-muted-foreground">{course.order}</td>
                    <td className="px-3 py-2">
                      <Link
                        href={`/content/${course.slug}`}
                        className="font-medium text-term-green hover:underline"
                      >
                        {course.title}
                      </Link>
                      <span className="ml-2 text-[10px] text-muted-foreground">
                        /{course.slug}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{course.category}</td>
                    <td className="px-3 py-2 text-muted-foreground">{course.instructor}</td>
                    <td className="px-3 py-2 text-right">{stats.modules}</td>
                    <td className="px-3 py-2 text-right">{stats.blocks}</td>
                    <td
                      className={`px-3 py-2 text-right ${
                        thin ? "text-term-amber" : ""
                      }`}
                    >
                      {stats.words.toLocaleString()}
                    </td>
                    <td className="px-3 py-2 text-right">{stats.quizzes}</td>
                    <td className="px-3 py-2 text-right">{stats.openQuestions}</td>
                    <td className="px-3 py-2">
                      <span className="flex flex-wrap gap-1">
                        {thin && (
                          <span className="border border-term-amber/40 bg-term-amber/10 px-1 text-[10px] text-term-amber">
                            thin
                          </span>
                        )}
                        {stats.quizzes === 0 && course.origin === "source" && (
                          <span className="border border-term-amber/40 bg-term-amber/10 px-1 text-[10px] text-term-amber">
                            no quiz
                          </span>
                        )}
                        {course.origin === "catalog-only" && (
                          <span className="border border-border bg-muted px-1 text-[10px] text-muted-foreground">
                            backend
                          </span>
                        )}
                        {course.priceCents === 0 && (
                          <span className="border border-term-green/40 bg-term-green/10 px-1 text-[10px] text-term-green">
                            free
                          </span>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-3 py-10 text-center text-muted-foreground">
                    no courses match this filter
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground">
          showing {rows.length} of {sourceCourses.length} catalog courses
          {totals.catalogOnly > 0 &&
            ` · ${totals.catalogOnly} intro courses keep their lessons inside the Convex seed file and still need the backend to read`}
        </p>
      </div>
    </main>
  );
}
