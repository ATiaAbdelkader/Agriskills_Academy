"use client";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";
import { useAuth } from "@/hooks/use-auth";
import { useMutation, useQuery } from "@/lib/convex-react-safe";
import { useTranslation } from "@/lib/i18n/provider";
import { getDownloadCourseSlug } from "@/lib/course-downloads";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lock,
  Printer,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

type DownloadDoc = Doc<"downloads">;
type DocType = DownloadDoc["docType"];

const TYPE_LABEL: Record<DocType, string> = {
  guide: "field guide",
  checklist: "competence checklist",
  calendar: "seasonal calendar",
  template: "template",
};

const FILTERS: Array<{ key: DocType | "all"; label: string }> = [
  { key: "all", label: "all" },
  { key: "checklist", label: "checklists" },
  { key: "guide", label: "guides" },
  { key: "calendar", label: "calendars" },
  { key: "template", label: "templates" },
];

export default function Downloads() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  if (slug) return <DownloadDetail slug={slug} />;
  return <DownloadsCatalog />;
}

function DownloadsCatalog() {
  const { t } = useTranslation();
  const downloads = useQuery(api.downloads.list);
  const [filter, setFilter] = useState<DocType | "all">("all");

  const visible = useMemo(() => {
    const all = downloads ?? [];
    return filter === "all" ? all : all.filter((d) => d.docType === filter);
  }, [downloads, filter]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader path="~/downloads" />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-xs text-term-green">[ok] printable field tools — free for students</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          {t("page.downloads.title")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Competence checklists, field guides, calendars, and templates you can
          print and take to the field. Each one maps to the skills taught in the
          academy courses — tick the boxes, prove the skill.
        </p>

        {/* Filter chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`border px-2.5 py-1 text-[11px] uppercase tracking-wider transition-colors ${
                filter === f.key
                  ? "border-term-green/60 bg-term-green/10 text-term-green"
                  : "border-border text-muted-foreground hover:border-term-green/40 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto self-center text-[11px] text-muted-foreground">
            {visible.length} item{visible.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {downloads === undefined &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border border-border bg-card p-5">
                <div className="h-4 w-1/3 animate-pulse bg-muted" />
                <div className="mt-3 h-5 w-4/5 animate-pulse bg-muted" />
                <div className="mt-3 h-3 w-full animate-pulse bg-muted" />
                <div className="mt-2 h-3 w-2/3 animate-pulse bg-muted" />
              </div>
            ))}
          {downloads !== undefined && downloads.length === 0 && (
            <div className="border border-border bg-card px-6 py-12 text-center sm:col-span-3">
              <p className="text-sm text-muted-foreground">
                <span className="text-term-green">[ok]</span> no downloads yet —
                check back soon.
              </p>
            </div>
          )}
          {visible.map((d) => (
            <Link
              key={d._id}
              href={`/downloads/${d.slug}`}
              className="group flex flex-col border border-border bg-card p-5 transition-colors hover:border-term-green/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="border border-term-green/30 bg-term-green/[0.06] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-term-green">
                  {TYPE_LABEL[d.docType]}
                </span>
                {d.popular && (
                  <span className="flex items-center gap-1 text-[10px] text-term-amber">
                    <Star className="size-3 fill-term-amber text-term-amber" />
                    popular
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-base font-semibold leading-snug">
                {d.title}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-muted-foreground">
                {d.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[11px] text-term-green">
                  {d.priceCents === 0 ? "free" : `$${(d.priceCents / 100).toFixed(2)}`}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground transition-colors group-hover:text-term-green">
                  open <ArrowRight className="size-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

function DownloadDetail({ slug }: { slug: string }) {
  const { t } = useTranslation();
  const download = useQuery(api.downloads.getBySlug, { slug });
  const myPurchases = useQuery(api.downloads.myPurchases);
  const purchase = useMutation(api.downloads.purchase);
  const courseSlug = getDownloadCourseSlug(slug);
  const pairedCourse = useQuery(
    api.courses.getBySlug,
    courseSlug ? { slug: courseSlug } : "skip",
  );
  const { isAuthenticated } = useAuth();
  const [unlocking, setUnlocking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const unlocked = useMemo(() => {
    if (!download || !myPurchases) return false;
    return myPurchases.some(
      (p) =>
        p.download?._id === download._id &&
        p.purchase.paymentStatus !== "pending",
    );
  }, [download, myPurchases]);

  const handleUnlock = async () => {
    if (!download) return;
    setUnlocking(true);
    setError(null);
    try {
      await purchase({ downloadId: download._id });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not unlock this resource.");
    } finally {
      setUnlocking(false);
    }
  };

  if (download === undefined || myPurchases === undefined) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <AppHeader path="~/downloads" />
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
          <div className="space-y-3">
            <div className="h-4 w-24 animate-pulse bg-muted" />
            <div className="h-8 w-3/4 animate-pulse bg-muted" />
            <div className="h-3 w-full animate-pulse bg-muted" />
            <div className="h-40 w-full animate-pulse bg-muted" />
          </div>
        </div>
      </main>
    );
  }

  if (download === null) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <AppHeader path="~/downloads" />
        <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            <span className="text-term-amber">[warn]</span> resource not found.
          </p>
          <Link
            href="/downloads"
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-term-green hover:underline"
          >
            <ArrowLeft className="size-3" /> back to downloads
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="print:hidden">
        <AppHeader path="~/downloads" />
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        {/* Action bar (hidden when printing) */}
        <div className="print:hidden">
          <Link
            href="/downloads"
            className="inline-flex items-center gap-1.5 text-xs text-term-green hover:underline"
          >
            <ArrowLeft className="size-3" /> all downloads
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2 border border-border bg-card p-3">
            <span className="border border-term-green/30 bg-term-green/[0.06] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-term-green">
              {TYPE_LABEL[download.docType]}
            </span>
            {download.popular && (
              <span className="flex items-center gap-1 text-[10px] text-term-amber">
                <Star className="size-3 fill-term-amber text-term-amber" /> popular
              </span>
            )}
            <span className="text-[11px] text-term-green">
              {download.priceCents === 0 ? "free" : `$${(download.priceCents / 100).toFixed(2)}`}
            </span>
            <div className="ml-auto flex items-center gap-2">
              {unlocked ? (
                <span className="flex items-center gap-1 text-[11px] text-term-green">
                  <CheckCircle2 className="size-3.5" /> unlocked
                </span>
              ) : isAuthenticated ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 gap-1.5 text-[11px]"
                  onClick={() => void handleUnlock()}
                  disabled={unlocking}
                >
                  <Lock className="size-3" />
                  {unlocking ? "unlocking…" : "unlock for free"}
                </Button>
              ) : (
                <Link
                  href={`/auth?returnTo=/downloads/${download.slug}`}
                  className="inline-flex h-8 items-center gap-1.5 border border-border px-2.5 text-[11px] transition-colors hover:border-term-green/50 hover:text-term-green"
                >
                  <Lock className="size-3" /> sign in to unlock
                </Link>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 text-[11px]"
                onClick={() => window.print()}
                disabled={!unlocked}
                title={unlocked ? "print or save as PDF" : "unlock first to print"}
              >
                <Printer className="size-3" /> print / save pdf
              </Button>
            </div>
          </div>
          {error && (
            <div className="mt-2 border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2 text-[11px] text-term-amber">
              {error}
            </div>
          )}
          {!unlocked && (
            <p className="mt-2 text-[11px] text-muted-foreground">
              <span className="text-term-amber">[!]</span> print stays locked
              until you unlock this resource (free for students).
            </p>
          )}
        </div>

        {/* Printable document */}
        <article className="mt-6 border border-border bg-card print:mt-0 print:border-0">
          <header className="border-b border-border bg-muted px-6 py-5 print:bg-white">
            <p className="text-[10px] uppercase tracking-wider text-term-green">
              agriskills academy — {TYPE_LABEL[download.docType]}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
              {download.title}
            </h1>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {download.description}
            </p>
            {pairedCourse && (
              <p className="print:hidden mt-2 text-[11px] text-term-green">
                pairs with the course{" "}
                <Link
                  href={`/courses/${pairedCourse.slug}`}
                  className="underline underline-offset-2 hover:text-term-amber"
                >
                  {pairedCourse.title}
                </Link>
              </p>
            )}
          </header>

          <div className="px-6 py-6">
            {download.sections.map((section, i) => (
              <section
                key={i}
                className="mb-6 break-inside-avoid last:mb-0"
              >
                <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                  <span className="text-[11px] text-term-green">
                    [{String(i + 1).padStart(2, "0")}]
                  </span>
                  {section.heading}
                </h2>
                {section.body && (
                  <p className="mt-2 text-sm leading-6 text-foreground/80">
                    {section.body}
                  </p>
                )}
                {section.items && section.items.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2.5 text-sm leading-6"
                      >
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center border border-term-green/40 text-term-green">
                          <ClipboardCheck className="size-2.5" />
                        </span>
                        <span className="text-foreground/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <footer className="border-t border-border px-6 py-4 text-[10px] uppercase tracking-wider text-muted-foreground print:border-0">
            <FileText className="mr-1 inline size-3" />
            agriskills academy · printable field tool · tick what you can do
          </footer>
        </article>
      </div>
    </main>
  );
}