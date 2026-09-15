import Link from "next/link";
import {
  courseStats,
  getSourceCourse,
  isThin,
  sourceCourses,
  type ContentBlock,
  type SourceModule,
} from "@/lib/content-source";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const course = getSourceCourse(slug);
  return { title: course ? `${course.title} — source review` : "Source review" };
}

function Block({ block, index }: { block: ContentBlock; index: number }) {
  switch (block.type) {
    case "heading":
      return (
        <h3 className="mt-6 flex items-baseline gap-2 text-base font-bold tracking-tight first:mt-0">
          <span className="text-term-green">##</span>
          <span>{block.text}</span>
        </h3>
      );
    case "paragraph":
      return <p className="text-sm leading-7 text-foreground/85">{block.text}</p>;
    case "code":
      return (
        <pre className="overflow-x-auto border border-border border-l-2 border-l-term-green bg-muted/40 px-4 py-3 text-[13px] leading-6">
          {block.text.split("\n").map((line, i) => (
            <span key={i} className="block whitespace-pre text-foreground/85">
              {i === 0 && block.prompt ? <span className="text-term-green">$ </span> : null}
              {line}
            </span>
          ))}
        </pre>
      );
    case "list":
      return (
        <ul className="space-y-1.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-6">
              <span className="mt-0.5 shrink-0 text-[11px] text-term-green">
                [{String(i + 1).padStart(2, "0")}]
              </span>
              <span className="text-foreground/85">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "note":
      return (
        <div
          className={`border px-4 py-3 ${
            block.tone === "warn"
              ? "border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07]"
              : "border-term-green/40 border-l-2 border-l-term-green bg-term-green/[0.07]"
          }`}
        >
          <p
            className={`text-[11px] font-semibold uppercase tracking-wider ${
              block.tone === "warn" ? "text-term-amber" : "text-term-green"
            }`}
          >
            {block.tone === "warn" ? "> caution" : "> note"}
          </p>
          <p className="mt-1 text-sm leading-6 text-foreground/85">{block.text}</p>
        </div>
      );
    case "resources":
      return (
        <div className="border border-term-green/25 bg-term-green/[0.04]">
          <div className="flex items-center gap-2 border-b border-term-green/20 px-3 py-2">
            <span className="text-term-green">[resources]</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground/70">
              {block.title ?? "Go deeper"}
            </span>
          </div>
          <ul className="space-y-2 px-3 py-3">
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm leading-6">
                <span className="mt-0.5 shrink-0 text-[11px] text-term-green">
                  [{String(i + 1).padStart(2, "0")}]
                </span>
                <div className="min-w-0">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-term-green underline decoration-term-green/40 underline-offset-2"
                  >
                    {item.label}
                  </a>
                  <span className="ml-2 break-all text-[10px] text-muted-foreground">
                    {item.url}
                  </span>
                  {item.note ? (
                    <p className="text-xs leading-5 text-foreground/60">{item.note}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
    case "video":
      return (
        <figure className="border border-border bg-muted/30 px-4 py-3">
          <a
            href={block.url}
            target="_blank"
            rel="noreferrer"
            className="break-all text-xs text-term-green hover:underline"
          >
            ▸ {block.url}
          </a>
          {block.caption ? (
            <figcaption className="mt-1 text-xs text-muted-foreground">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "quiz":
      return (
        <div className="border border-border bg-muted/20">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2.5">
            <span className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-term-green">[quiz]</span>
              {block.title || `Knowledge check ${index + 1}`}
            </span>
            <span className="text-[11px] text-muted-foreground">
              pass mark {block.passPercent}% · {block.questions.length}{" "}
              {block.questions.length === 1 ? "question" : "questions"}
            </span>
          </div>
          <div className="space-y-4 px-4 py-4">
            {block.instructions ? (
              <p className="text-xs text-muted-foreground">{block.instructions}</p>
            ) : null}
            {block.questions.map((question, qi) => (
              <div key={qi} className="space-y-1.5">
                <p className="text-sm font-medium">
                  <span className="mr-2 text-[11px] text-term-green">Q{qi + 1}</span>
                  {question.question}
                  {question.open ? (
                    <span className="ml-2 border border-term-amber/40 bg-term-amber/10 px-1 py-0.5 text-[9px] font-medium uppercase tracking-wider text-term-amber">
                      written answer
                    </span>
                  ) : null}
                </p>
                <ul className="space-y-1">
                  {question.options.map((option, oi) => {
                    const correct = oi === question.answerIndex;
                    return (
                      <li
                        key={oi}
                        className={`flex items-start gap-2 text-sm leading-6 ${
                          correct ? "text-term-green" : "text-foreground/70"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[10px]">
                          {correct ? "[✓]" : "[ ]"}
                        </span>
                        <span>{option}</span>
                      </li>
                    );
                  })}
                </ul>
                {question.open ? (
                  <p className="text-[11px] text-muted-foreground">
                    graded by an instructor — no answer key
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

function Module({ module, index }: { module: SourceModule; index: number }) {
  let quizCount = 0;
  return (
    <section className="border border-border bg-muted/10">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2.5">
        <span className="flex items-baseline gap-2 text-xs font-semibold">
          <span className="shrink-0 text-term-green">
            module {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-foreground/85">{module.title}</span>
        </span>
        <span className="text-[11px] text-muted-foreground">
          {module.content.length} blocks
          {module.objectives?.length ? ` · ${module.objectives.length} objectives` : ""}
        </span>
      </header>
      <div className="space-y-4 px-4 py-5 sm:px-6">
        {module.objectives?.length ? (
          <div className="border border-term-green/25 bg-term-green/[0.04] px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-term-green">
              by the end of this module
            </p>
            <ul className="mt-1.5 space-y-1">
              {module.objectives.map((objective, i) => (
                <li key={i} className="flex items-start gap-2 text-xs leading-5 text-foreground/80">
                  <span className="mt-0.5 shrink-0 text-term-green">·</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-[11px] text-term-amber">
            [warn] no learning objectives declared for this module
          </p>
        )}
        {module.content.map((block, bi) => {
          if (block.type === "quiz") quizCount += 1;
          return <Block key={bi} block={block} index={quizCount} />;
        })}
      </div>
    </section>
  );
}

export default async function ContentCoursePage({ params }: { params: Params }) {
  const { slug } = await params;
  const course = getSourceCourse(slug);

  if (!course) {
    return (
      <main className="min-h-screen bg-background px-4 py-16 font-mono text-foreground">
        <div className="mx-auto max-w-2xl border border-border bg-card px-6 py-10 text-center">
          <p className="text-sm">
            <span className="text-term-amber">cat:</span> courses/{slug}: not in the
            source catalog
          </p>
          <Link
            href="/content"
            className="mt-5 inline-block border border-term-green bg-term-green/10 px-3 py-1.5 text-xs text-term-green"
          >
            ← back to source review
          </Link>
        </div>
      </main>
    );
  }

  const stats = courseStats(course);
  const thin = isThin(course);
  const position = sourceCourses.findIndex((c) => c.slug === course.slug);
  const previous = sourceCourses[position - 1];
  const next = sourceCourses[position + 1];

  return (
    <main className="min-h-screen bg-background font-mono text-foreground">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-xs">
          <Link href="/content" className="text-term-green hover:underline">
            ← source review
          </Link>
          <Link href={`/courses/${course.slug}`} className="text-muted-foreground hover:text-term-green">
            open live course →
          </Link>
        </div>

        <p className="mt-5 text-[11px] text-muted-foreground">
          <span className="text-term-green">
            track/{course.category.toLowerCase().replace(/[^a-z]+/g, "-")}
          </span>
          {" · "}
          {course.durationMinutes} min
          {" · "}
          {course.priceCents === 0
            ? "free"
            : `$${(course.priceCents / 100).toFixed(2)}`}
          {" · "}
          order {course.order}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          {course.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {course.description}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          instructor: {course.instructor} · {course.instructorTitle}
        </p>

        <section className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {[
            ["modules", stats.modules],
            ["blocks", stats.blocks],
            ["words", stats.words.toLocaleString()],
            ["quizzes", stats.quizzes],
            ["questions", stats.questions],
            ["open", stats.openQuestions],
            ["objectives", stats.objectives],
            ["videos", stats.videos],
            ["resources", stats.resources],
          ].map(([label, value]) => (
            <div key={String(label)} className="border border-border bg-card px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-0.5 text-lg font-semibold">{value}</p>
            </div>
          ))}
        </section>

        {thin && (
          <p className="mt-3 border border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
            [warn] thin content — under 800 words or fewer than 8 blocks
          </p>
        )}

        {course.origin === "catalog-only" && (
          <p className="mt-5 border border-border border-l-2 border-l-term-amber bg-muted/40 px-4 py-4 text-xs leading-6 text-foreground/80">
            This course is seeded from <code>src/convex/courses.ts</code>, where its
            lessons are defined inline alongside Convex functions, so they cannot be
            read without the database. Use{" "}
            <Link href={`/courses/${course.slug}`} className="text-term-green hover:underline">
              the live course page
            </Link>{" "}
            once the backend is running.
          </p>
        )}

        <div className="mt-6 space-y-6">
          {course.modules.map((module, index) => (
            <Module key={index} module={module} index={index} />
          ))}
        </div>

        <nav className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
          {previous ? (
            <Link
              href={`/content/${previous.slug}`}
              className="text-muted-foreground hover:text-term-green"
            >
              ← {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/content/${next.slug}`}
              className="text-right text-muted-foreground hover:text-term-green"
            >
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </main>
  );
}
