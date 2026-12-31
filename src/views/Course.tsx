"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter, useParams, usePathname, useSearchParams } from "next/navigation";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { AiAssistant, AssistantToggle } from "@/components/AiAssistant";
import { CelebrationBurst } from "@/components/CelebrationBurst";
import { Mascot } from "@/components/Mascot";
import { AppHeader } from "@/components/AppHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { formatMoney, formatSession } from "@/lib/format";
import { fadeIn } from "@/lib/motion";
import { fallbackCatalog } from "@/lib/seed-catalog";
import { isConvexConfigured } from "@/hooks/use-catalog";
import { getCourseDownloadSlugs } from "@/lib/course-downloads";
import {
  getOfflineCourse,
  isSavedOffline,
  removeOfflineCourse,
  saveCourseForOffline,
} from "@/lib/offline";
import { useAction, useMutation, useQuery } from "@/lib/convex-react-safe";
import { useTranslation, useI18n } from "@/lib/i18n/provider";
import { LOCALE_META } from "@/lib/i18n/translations";
import {
  dequeueSubmission,
  enqueueQuizSubmission,
  getQueuedQuizSubmission,
  isQuizQueued,
  newSubmissionId,
} from "@/lib/offline-queue";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  Flag,
  FlaskConical,
  Languages,
  Layers,
  Loader2,
  MessageSquare,
  Lock,
  NotebookPen,
  Sparkles,
  Sprout,
  Star,
  Stethoscope,
  Trash2,
  UserRound,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ContentBlock } from "@/convex/schema";
import { toast } from "sonner";
import { getCourseImage, handleCourseImageError } from "@/lib/course-images";
import { applyModuleTranslation } from "@/lib/course-translation";

function WindowDots() {
  return (
    <span className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-full border border-border bg-muted" />
      <span className="size-2.5 rounded-full border border-border bg-muted" />
      <span className="size-2.5 rounded-full border border-border bg-muted" />
    </span>
  );
}

function CodeBlock({ block }: { block: Extract<ContentBlock, { type: "code" }> }) {
  const lines = block.text.split("\n");
  return (
    <pre className="overflow-x-auto border border-border border-l-2 border-l-term-green bg-card px-4 py-3 text-[13px] leading-6">
      {lines.map((line, i) => (
        <span key={i} className="block whitespace-pre">
          {i === 0 && block.prompt ? (
            <>
              <span className="text-term-green">$ </span>
              <span className="text-foreground">{line}</span>
            </>
          ) : (
            <span className="text-foreground/80">{line}</span>
          )}
        </span>
      ))}
    </pre>
  );
}

function VideoBlock({
  block,
}: {
  block: Extract<ContentBlock, { type: "video" }>;
}) {
  const url = block.url.trim();
  let embedUrl: string | null = null;
  const yt = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/,
  );
  if (yt) {
    embedUrl = `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  } else {
    const vm = url.match(/vimeo\.com\/(\d+)/);
    if (vm) {
      embedUrl = `https://player.vimeo.com/video/${vm[1]}`;
    }
  }
  const isDirect = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  return (
    <figure>
      <div className="border border-border bg-muted/30">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={block.caption ?? "Course video"}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : isDirect ? (
          <video src={url} controls className="aspect-video w-full" />
        ) : (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-8 text-center text-xs text-term-green underline-offset-4 hover:underline"
          >
            ▸ open video — {url}
          </a>
        )}
      </div>
      {block.caption && (
        <figcaption className="mt-2 text-xs text-muted-foreground">
          {block.caption}
        </figcaption>
      )}
      {block.summary && (
        <p className="mt-2 text-sm leading-6 text-foreground/80">
          {block.summary}
        </p>
      )}
    </figure>
  );
}

function ResourcesBlock({
  block,
}: {
  block: Extract<ContentBlock, { type: "resources" }>;
}) {
  return (
    <div className="mt-6 rounded-lg border border-term-green/25 bg-term-green/[0.04]">
      <div className="flex items-center gap-2 border-b border-term-green/20 px-3 py-2">
        <span className="text-term-green">[resources]</span>
        <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
          {block.title ?? "Go deeper"}
        </span>
      </div>
      <ul className="space-y-2.5 px-3 py-3">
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
                className="font-medium text-term-green underline decoration-term-green/40 underline-offset-2 hover:decoration-term-green"
              >
                {item.label}
              </a>
              {item.note ? (
                <p className="text-xs leading-5 text-foreground/60">
                  {item.note}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NoteBlock({ block }: { block: Extract<ContentBlock, { type: "note" }> }) {
  const warn = block.tone === "warn";
  return (
    <div
      className={`border px-4 py-3 ${
        warn
          ? "border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07]"
          : "border-term-green/40 border-l-2 border-l-term-green bg-term-green/[0.07]"
      }`}
    >
      <p
        className={`text-[11px] font-semibold uppercase tracking-wider ${
          warn ? "text-term-amber" : "text-term-green"
        }`}
      >
        {warn ? "> caution" : "> note"}
      </p>
      <p className="mt-1 text-sm leading-6 text-foreground/85">{block.text}</p>
    </div>
  );
}

/** Private study notes for one course. Keyed by the progress entry id in the
 *  parent so it always initializes from the freshest saved note without an
 *  effect. */
function NotesPanel({
  courseId,
  initialNote,
}: {
  courseId: Id<"courses">;
  initialNote: string;
}) {
  const setNote = useMutation(api.progress.setNote);
  const { t } = useTranslation();
  const [draft, setDraft] = useState(initialNote);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await setNote({ courseId, note: draft });
      setSaved(true);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save notes.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-2 border-t border-border pt-3">
      <p className="text-[11px] font-medium text-muted-foreground">
        my notes — private to you
      </p>
      <Textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={3}
        placeholder={t("course.notesPlaceholder")}
        maxLength={5000}
        className="resize-none text-xs"
      />
      <div className="flex items-center justify-end gap-2">
        {draft !== initialNote && (
          <span className="mr-auto text-[10px] text-term-amber">unsaved</span>
        )}
        <Button
          variant="outline"
          size="sm"
          className="h-7 text-[11px]"
          disabled={saving || draft === initialNote}
          onClick={() => setDraft(initialNote)}
        >
          discard
        </Button>
        <Button
          size="sm"
          className="h-7 text-[11px]"
          disabled={saving || draft === initialNote}
          onClick={() => void handleSave()}
        >
          {saving ? (
            <Loader2 className="size-3 animate-spin" />
          ) : (
            "save notes"
          )}
        </Button>
      </div>
      {saved && (
        <p className="text-[10px] text-term-green">[ok] notes saved</p>
      )}
    </div>
  );
}

function QuizBlock({
  block,
  courseId,
  index,
}: {
  block: Extract<ContentBlock, { type: "quiz" }>;
  courseId: Id<"courses">;
  index: number;
}) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const submitQuiz = useMutation(api.quizzes.submitQuiz);
  const results = useQuery(
    api.quizzes.myQuizResults,
    isAuthenticated ? { courseId } : "skip",
  );

  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array.from({ length: block.questions.length }, () => null),
  );
  const [textAnswers, setTextAnswers] = useState<string[]>(() =>
    Array.from({ length: block.questions.length }, () => ""),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offlineQueued, setOfflineQueued] = useState(() =>
    isQuizQueued(courseId, index),
  );
  const [lastResult, setLastResult] = useState<{
    correct: number;
    total: number;
    percent: number;
    passed: boolean;
    passPercent: number;
    pendingReview?: boolean;
    // Server reveal after submission (learner payloads carry a -1
    // sentinel answerIndex, so the correct option comes from here).
    perQuestion?: { correct: boolean | null; correctIndex: number | null }[];
  } | null>(null);
  // One-question-at-a-time stepper (Duolingo-style).
  const [step, setStep] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const ask = useAction(api.ai.ask);
  // Per-question AI explanations, indexed by question ordinal.
  const [explanations, setExplanations] = useState<
    Record<number, { loading: boolean; text?: string; error?: string }>
  >({});

  useEffect(() => {
    if (results === undefined) return;
     
    setOfflineQueued(isQuizQueued(courseId, index));
  }, [results, courseId, index]);

  const attempts = (results ?? []).filter((a) => a.quizIndex === index);
  const passed = attempts.some((a) => a.passed);
  const awaitingReview = attempts.some((a) => a.pendingReview);
  const latestOpenGrades = attempts[0]?.openGrades ?? null;
  const answered = block.questions.every((question, qi) =>
    question.open
      ? textAnswers[qi].trim().length > 0
      : answers[qi] !== null,
  );
  const currentQuestion = block.questions[step];
  const currentAnswered = currentQuestion
    ? currentQuestion.open
      ? textAnswers[step].trim().length > 0
      : answers[step] !== null
    : false;
  const onLastStep = step === block.questions.length - 1;

  const handleSubmit = async () => {
    if (!answered || submitting) return;
    // Offline: queue the attempt for background sync instead of erroring —
    // field work shouldn't lose progress. The sync engine drains the queue
    // when connectivity returns (OfflineSyncProvider).
    if (typeof window !== "undefined" && !window.navigator.onLine) {
      enqueueQuizSubmission({
        courseId,
        quizIndex: index,
        answers: answers.map((a) => a ?? 0),
        textAnswers,
      });
      setOfflineQueued(true);
      setLastResult(null);
      setError(null);
      toast.info(
        "You're offline — answers saved and will sync automatically.",
      );
      return;
    }
    setSubmitting(true);
    setError(null);
    // Reuse the queued id when present so an online retry and a background
    // flush can never record the same attempt twice.
    const queued = getQueuedQuizSubmission(courseId, index);
    const submissionId = queued?.id ?? newSubmissionId();
    try {
      const result = await submitQuiz({
        courseId,
        quizIndex: index,
        answers: answers.map((a) => a ?? 0),
        textAnswers,
        submissionId,
      });
      if (queued) dequeueSubmission(queued.id);
      setLastResult(result);
      if (result.passed) setCelebrate(true);
      setOfflineQueued(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not submit the quiz.");
    } finally {
      setSubmitting(false);
    }
  };

  // Duolingo-Max-style "explain my answer": the assistant unpacks why the
  // chosen option was wrong and what the misconception is.
  const explainAnswer = async (qi: number) => {
    const question = block.questions[qi];
    if (!question || question.open) return;
    // Correct option: server reveal after submit, falling back to the
    // payload's answerIndex only when it is a real index (admins / legacy
    // offline cache); the learner sentinel is -1.
    const correctIndex =
      lastResult?.perQuestion?.[qi]?.correctIndex ??
      (question.answerIndex >= 0 ? question.answerIndex : null);
    if (correctIndex === null) return;
    setExplanations((prev) => ({ ...prev, [qi]: { loading: true } }));
    try {
      const result = await ask({
        courseId,
        question: [
          "Explain why my quiz answer was wrong, in 2-4 concise sentences.",
          `Question: ${question.question}`,
          `Options: ${question.options.map((o, i) => `${i + 1}) ${o}`).join(" | ")}`,
          `My answer: ${
            answers[qi] != null ? question.options[answers[qi]!] : "none"
          }`,
          `Correct answer: ${question.options[correctIndex]}`,
          "Say why the correct answer is right and what misconception my choice reflects.",
        ].join("\n"),
      });
      if (result && result.ok) {
        setExplanations((prev) => ({
          ...prev,
          [qi]: { loading: false, text: result.answer },
        }));
      } else {
        setExplanations((prev) => ({
          ...prev,
          [qi]: {
            loading: false,
            error:
              (result && result.error) || "Could not get an explanation.",
          },
        }));
      }
    } catch (e) {
      setExplanations((prev) => ({
        ...prev,
        [qi]: {
          loading: false,
          error:
            e instanceof Error ? e.message : "Could not get an explanation.",
        },
      }));
    }
  };

  return (
    <div className="relative border border-border bg-muted/20">
      <CelebrationBurst show={celebrate} onDone={() => setCelebrate(false)} />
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

      {/* Progress: fills as you step through the questions */}
      <div className="h-1 w-full bg-muted">
        <div
          className="h-full bg-term-green transition-all"
          style={{
            width: `${
              lastResult
                ? 100
                : Math.round(
                    ((step + (currentAnswered ? 1 : 0)) /
                      Math.max(1, block.questions.length)) *
                      100,
                  )
            }%`,
          }}
        />
      </div>

      <div className="space-y-4 px-4 py-4">
        {block.instructions && (
          <p className="text-xs text-muted-foreground">
            {block.instructions}
          </p>
        )}

        {offlineQueued && !passed && (
          <p className="border border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
            [queued] saved offline — this attempt will sync automatically when
            you're back online. Submitting again before then replaces the
            saved attempt.
          </p>
        )}

        {passed && (
          <div className="flex items-center gap-3 border border-term-green/40 border-l-2 border-l-term-green bg-term-green/[0.07] px-3 py-2">
            <Mascot mood="happy" size={36} />
            <p className="text-xs text-term-green">
              Nicely done - passed{lastResult ? ` with ${lastResult.percent}%` : ""}! You can retake anytime.
            </p>
          </div>
        )}
        {awaitingReview && !passed && (
          <p className="border border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
            [warn] submitted — an instructor is reviewing your written answers.
            The next module unlocks once the review is graded.
          </p>
        )}

        {!lastResult && block.questions.length > 1 && (
          <p className="text-[11px] text-muted-foreground">
            question {step + 1} of {block.questions.length}
          </p>
        )}

        {(lastResult ? block.questions : block.questions.slice(step, step + 1)).map(
          (question, offset) => {
            const qi = lastResult ? offset : step + offset;
          // Post-submit the server reveals the correct option; pre-submit
          // (and for the -1 learner sentinel) there is nothing to show.
          const correctIndex =
            lastResult?.perQuestion?.[qi]?.correctIndex ??
            (question.answerIndex >= 0 ? question.answerIndex : null);
          const review = question.open
            ? latestOpenGrades && latestOpenGrades[qi] !== null
              ? latestOpenGrades[qi]
              : null
            : lastResult
              ? (lastResult.perQuestion?.[qi]?.correct ??
                (correctIndex !== null ? answers[qi] === correctIndex : null))
              : null;
          return (
            <div key={qi} className="space-y-2">
              <p className="text-sm font-medium">
                <span className="mr-2 text-[11px] text-term-green">
                  Q{qi + 1}
                </span>
                {question.question}
                {question.open && (
                  <span className="ml-2 border border-term-amber/40 bg-term-amber/10 px-1 py-0.5 text-[9px] font-medium uppercase tracking-wider text-term-amber">
                    written answer
                  </span>
                )}
              </p>
              {question.open ? (
                <Textarea
                  value={textAnswers[qi]}
                  onChange={(e) => {
                    setTextAnswers((prev) =>
                      prev.map((t, i) => (i === qi ? e.target.value : t)),
                    );
                    setLastResult(null);
                    setError(null);
                  }}
                  rows={3}
                  placeholder="Write your answer — an instructor will review it."
                  className="resize-y text-sm"
                />
              ) : (
                <RadioGroup
                  aria-label={`Question ${qi + 1}`}
                  value={answers[qi] != null ? String(answers[qi]) : ""}
                  onValueChange={(value) => {
                    setAnswers((prev) =>
                      prev.map((a, i) => (i === qi ? Number(value) : a)),
                    );
                    setLastResult(null);
                    setError(null);
                  }}
                  className="gap-1.5"
                >
                  {question.options.map((option, oi) => (
                    <div key={oi} className="flex items-center gap-2 text-sm">
                      <RadioGroupItem
                        id={`quiz-${index}-q${qi}-o${oi}`}
                        value={String(oi)}
                      />
                      <label
                        htmlFor={`quiz-${index}-q${qi}-o${oi}`}
                        className={`flex items-center gap-1.5 ${
                          review === null
                            ? "text-foreground/85"
                            : oi === correctIndex
                              ? "text-term-green"
                              : oi === answers[qi]
                                ? "text-term-amber"
                                : "text-muted-foreground/60"
                        }`}
                      >
                        {review !== null && oi === correctIndex && (
                          <Check className="size-3.5" />
                        )}
                        {review !== null &&
                          oi === answers[qi] &&
                          oi !== correctIndex && (
                            <X className="size-3.5" />
                          )}
                        {option}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              )}
              {question.open && review === null && (
                <p className="text-[11px] text-muted-foreground">
                  awaiting instructor review
                </p>
              )}
              {review !== null && (
                <p
                  className={`text-[11px] ${
                    review ? "text-term-green" : "text-term-amber"
                  }`}
                >
                  {question.open
                    ? review
                      ? "instructor graded: correct"
                      : "instructor graded: revisit this topic"
                    : review
                      ? "correct"
                      : "incorrect"}
                </p>
              )}
              {lastResult &&
                !question.open &&
                correctIndex !== null &&
                answers[qi] !== correctIndex && (
                  <div className="space-y-2">
                    {!explanations[qi]?.text && !explanations[qi]?.error && (
                      <button
                        type="button"
                        onClick={() => void explainAnswer(qi)}
                        disabled={explanations[qi]?.loading}
                        className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-term-green/40 hover:text-term-green disabled:opacity-60"
                      >
                        {explanations[qi]?.loading ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          <Sparkles className="size-3" />
                        )}
                        explain with AI
                      </button>
                    )}
                    {explanations[qi]?.error && (
                      <p className="text-[11px] text-term-amber">
                        {explanations[qi].error}
                      </p>
                    )}
                    {explanations[qi]?.text && (
                      <div className="border border-term-green/30 bg-term-green/[0.05] px-3 py-2 text-xs leading-5 text-foreground/85">
                        <span className="font-medium text-term-green">
                          AI:{" "}
                        </span>
                        {explanations[qi].text}
                      </div>
                    )}
                  </div>
                )}
            </div>
          );
        })}

        {error && (
          <p className="border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
            {error}
          </p>
        )}

        {lastResult && !lastResult.passed && !lastResult.pendingReview && (
          <div className="flex items-center gap-3 border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2">
            <Mascot mood="encouraging" size={36} />
            <p className="text-xs text-term-amber">
              Not quite - {lastResult.percent}% (pass is{" "}
              {lastResult.passPercent}%). Review the answers above and give it
              another go.
            </p>
          </div>
        )}

        {!isAuthenticated ? (
          <p className="text-xs text-muted-foreground">
            <Link
              href={`/auth?returnTo=${encodeURIComponent(pathname)}`}
              className="text-term-green underline-offset-4 hover:underline"
            >
              Sign in
            </Link>{" "}
            to take the quiz and track your result.
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {!lastResult && step > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                back
              </Button>
            )}
            {!lastResult && !onLastStep && (
              <Button
                size="sm"
                className="text-xs"
                disabled={!currentAnswered}
                onClick={() => setStep((s) => s + 1)}
              >
                next question
              </Button>
            )}
            {(lastResult || onLastStep) && (
              <Button
                size="sm"
                className="text-xs"
                disabled={!answered || submitting}
                onClick={() => void handleSubmit()}
              >
                {submitting ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  "submit answers"
                )}
              </Button>
            )}
            {lastResult && (
              <span
                className={`text-xs font-medium ${
                  lastResult.passed ? "text-term-green" : "text-term-amber"
                }`}
              >
                {lastResult.pendingReview
                  ? `${lastResult.percent}% auto-graded — written answers awaiting instructor review`
                  : `${lastResult.percent}% — ${lastResult.correct}/${lastResult.total} correct · ${lastResult.passed ? "passed" : `need ${lastResult.passPercent}%`}`}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const FIELD_TASK_ACTIONS = {
  simulator: {
    href: "/farm-simulator",
    cta: "Open the farm simulator",
    icon: Sprout,
  },
  "virtual-lab": {
    href: "/labs",
    cta: "Open the virtual lab",
    icon: FlaskConical,
  },
  "crop-doctor": {
    href: "/crop-doctor",
    cta: "Diagnose with Crop Doctor",
    icon: Stethoscope,
  },
  "field-journal": {
    href: "/field-journal",
    cta: "Log it in your field journal",
    icon: NotebookPen,
  },
  flashcards: {
    href: "/flashcards",
    cta: "Review your flashcards",
    icon: Layers,
  },
} as const;

/**
 * A practice step inside the lesson: reading about a technique is not the
 * same as doing it, so the task sends the learner to the simulator / lab /
 * diagnostic / journal / flashcards with concrete instructions.
 */
function FieldTaskBlock({
  block,
}: {
  block: Extract<ContentBlock, { type: "fieldTask" }>;
}) {
  const action = FIELD_TASK_ACTIONS[block.action];
  const Icon = action.icon;
  return (
    <div className="border border-border border-l-2 border-l-term-green bg-term-green/[0.05] px-4 py-4">
      <div className="flex items-center gap-2">
        <Icon className="size-4 shrink-0 text-term-green" />
        <p className="text-sm font-semibold tracking-tight">{block.title}</p>
        {block.crop ? (
          <span className="ml-auto border border-term-green/40 bg-term-green/10 px-2 py-0.5 text-[11px] font-medium text-term-green">
            {block.crop}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm leading-6 text-foreground/85">{block.text}</p>
      <Link
        href={action.href}
        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border border-term-green/50 px-3 py-1.5 text-xs font-medium text-term-green transition-colors hover:bg-term-green/10"
      >
        {action.cta}
        <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}

function BlockView({
  block,
  courseId,
  quizIndex,
}: {
  block: ContentBlock;
  courseId?: Id<"courses">;
  quizIndex?: number;
}) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-8 flex items-baseline gap-2 text-xl font-bold tracking-tight first:mt-0">
          <span className="text-term-green">##</span>
          <span>{block.text}</span>
        </h2>
      );
    case "paragraph":
      return (
        <p className="text-sm leading-7 text-foreground/85">{block.text}</p>
      );
    case "code":
      return <CodeBlock block={block} />;
    case "list":
      return (
        <ul className="space-y-2">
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
    case "resources":
      return <ResourcesBlock block={block} />;
    case "note":
      return <NoteBlock block={block} />;
    case "video":
      return <VideoBlock block={block} />;
    case "fieldTask":
      return <FieldTaskBlock block={block} />;
    case "quiz":
      return (
        <QuizBlock
          block={block}
          courseId={courseId ?? ("" as Id<"courses">)}
          index={quizIndex ?? 0}
        />
      );
    default:
      return null;
  }
}

export default function Course() {
  const { t, locale } = useTranslation();
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const navigate = useRouter();
  const rawSearchParams = useSearchParams();
  const searchParams = useMemo(
    () => rawSearchParams ?? new URLSearchParams(),
    [rawSearchParams],
  );
  const { isAuthenticated } = useAuth();
  const { dir } = useI18n();
  const contentLocale = locale === "en" ? null : locale; // null = read in English

  const liveCourse = useQuery(api.courses.getBySlug, { slug: slug ?? "" });
  // Demo mode (no Convex URL configured): resolve the slug against the
  // static fallback catalog so catalog links don't dead-end. undefined =
  // not applicable (Convex configured), null = resolved not found.
  const fallbackCourse = useMemo<Doc<"courses"> | null | undefined>(() => {
    if (!slug || isConvexConfigured()) return undefined;
    const found = fallbackCatalog.find((c) => c.slug === slug);
    if (!found) return null;
    return { ...found, modules: [], content: [] } as unknown as Doc<"courses">;
  }, [slug]);
  const allDownloads = useQuery(api.downloads.list);
  const printableDownloads = useMemo(() => {
    const wanted = getCourseDownloadSlugs(slug);
    if (wanted.length === 0) return [];
    return (allDownloads ?? []).filter((d) => wanted.includes(d.slug));
  }, [allDownloads, slug]);
  const [offlineCourse, setOfflineCourse] = useState<Doc<"courses"> | null>(
    null,
  );
  const [isOffline, setIsOffline] = useState(
    () => typeof window !== "undefined" && !window.navigator.onLine,
  );
  const [savedOffline, setSavedOffline] = useState(false);
  // Loading (liveCourse undefined) must not resolve to null/404 — only fall
  // through to the offline copy, then the demo-mode fallback. Use an explicit
  // check because `??` would turn a live `null` (not found) into undefined.
  const course =
    liveCourse !== undefined ? liveCourse : (offlineCourse ?? fallbackCourse);
  const sessions = useQuery(
    api.bookings.listSessionsForCourse,
    course ? { courseId: course._id } : "skip",
  );
  const comments = useQuery(
    api.comments.listForCourse,
    course ? { courseId: course._id } : "skip",
  );
  const reviewSummaries = useQuery(api.reviews.summaries);
  const reviews = useQuery(
    api.reviews.listForCourse,
    course ? { courseId: course._id } : "skip",
  );
  const myReview = useQuery(
    api.reviews.myReview,
    isAuthenticated && course ? { courseId: course._id } : "skip",
  );
  const reviewPermission = useQuery(
    api.reviews.canReview,
    isAuthenticated && course ? { courseId: course._id } : "skip",
  );

  const bookSession = useMutation(api.bookings.bookSession);
  const postComment = useMutation(api.comments.post);
  const postReview = useMutation(api.reviews.post);
  const setProgress = useMutation(api.progress.setStatus);
  const recordModule = useMutation(api.progress.recordModule);
  const joinWaitlist = useMutation(api.waitlist.join);
  const leaveWaitlist = useMutation(api.waitlist.leave);
  const sendConfirmation = useAction(api.notifications.sendBookingConfirmation);

  // ── Course content translation (rating gap #1) ───────────────────
  // Cached AI translations for this course in the student's UI locale;
  // undefined while loading, [] when nothing is cached yet.
  const translations = useQuery(
    api.contentTranslations.getForCourse,
    course && contentLocale
      ? { courseId: course._id, locale: contentLocale }
      : "skip",
  );
  const translateMeta = useAction(
    api.contentTranslationsAi.translateCourseMeta,
  );
  const translateModuleAction = useAction(
    api.contentTranslationsAi.translateModule,
  );
  const [translatingScope, setTranslatingScope] = useState<string | null>(
    null,
  );
  const courseMetaTranslation = translations?.find(
    (tr) => tr.scope === "course",
  );
  const moduleTranslation = (mi: number) =>
    translations?.find((tr) => tr.scope === `module:${mi}`)?.module;
  const [showOriginal, setShowOriginal] = useState(false);
  const runTranslate = async (
    scope: string,
    fn: () => Promise<{ ok?: boolean; error?: string; partial?: boolean }>,
  ) => {
    setTranslatingScope(scope);
    try {
      const result = await fn();
      if (result.ok) {
        toast.success(
          result.partial
            ? "Translated with a few fallbacks — retry for a cleaner pass."
            : "Translation ready.",
        );
      } else {
        toast.error(result.error ?? "Translation failed. Try again.");
      }
    } catch {
      toast.error("Translation failed. Try again.");
    } finally {
      setTranslatingScope(null);
    }
  };

  const progress = useQuery(
    api.progress.myProgress,
    isAuthenticated ? {} : "skip",
  );
  const quizResults = useQuery(
    api.quizzes.myQuizResults,
    isAuthenticated && course ? { courseId: course._id } : "skip",
  );

  const [selectedSession, setSelectedSession] = useState<
    Id<"sessions"> | null
  >(null);
  const waitlistState = useQuery(
    api.waitlist.forSession,
    selectedSession ? { sessionId: selectedSession } : "skip",
  );
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [posting, setPosting] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [postingReview, setPostingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Offline reading: track connectivity and fall back to the saved copy.
  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset local view state when the course changes
    setSavedOffline(slug ? isSavedOffline(slug) : false);
    setOfflineCourse(null);
    setSelectedSession(null);
    setBookingError(null);
  }, [slug]);

  useEffect(() => {
    if (!slug || !isOffline || liveCourse !== undefined) return;
    const cached = getOfflineCourse(slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fall back to cached course from local store
    setOfflineCourse(cached ? (cached as Doc<"courses">) : null);
  }, [slug, isOffline, liveCourse]);

  const handleSaveOffline = () => {
    if (!slug || !liveCourse) return;
    saveCourseForOffline(slug, liveCourse);
    setSavedOffline(true);
    toast.success("Course saved for offline reading.");
  };

  const handleRemoveOffline = () => {
    if (!slug) return;
    removeOfflineCourse(slug);
    setSavedOffline(false);
    toast.success("Offline copy removed.");
  };

  // Bundle coupons arrive as ?coupon=CODE; carry them into the booking page.
  useEffect(() => {
    const coupon = searchParams.get("coupon");
    if (coupon) {
      window.sessionStorage.setItem("agriskills:pending-coupon", coupon);
    }
  }, [searchParams]);

  // Resume learning: watch which module sections the student actually reads
  // and bookmark the furthest one (drives the dashboard resume card and the
  // admin drop-off report).
  const moduleRefs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (!isAuthenticated || !course) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const mi = Number(el.dataset.moduleIndex);
          if (Number.isInteger(mi)) {
            void recordModule({ courseId: course._id, moduleIndex: mi }).catch(
              () => {},
            );
            // Sync ?module=N so the AI assistant follows the module being
            // read (it reads the param from the URL). replaceState avoids
            // pushing history entries for every scroll.
            const url = new URL(window.location.href);
            if (url.searchParams.get("module") !== String(mi)) {
              url.searchParams.set("module", String(mi));
              window.history.replaceState(
                {},
                "",
                url.pathname + url.search,
              );
            }
          }
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0.35 },
    );
    moduleRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [isAuthenticated, course, quizResults, recordModule]);

  // ?module=N (from the dashboard resume card) jumps straight to that module.
  // Run once per course: scroll tracking also writes ?module=N, and that must
  // not re-trigger scrolling while the student reads.
  const resumeModule = searchParams.get("module");
  const resumedCourseRef = useRef<string | null>(null);
  useEffect(() => {
    if (!course || resumedCourseRef.current === course._id) return;
    // Wait for quiz results so passed modules unlock before we look for the
    // target section.
    if (isAuthenticated && quizResults === undefined) return;
    resumedCourseRef.current = course._id;
    if (resumeModule === null) return;
    const mi = Number(resumeModule);
    if (!Number.isInteger(mi)) return;
    const el = moduleRefs.current[mi];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      void recordModule({ courseId: course._id, moduleIndex: mi }).catch(
        () => {},
      );
    }
  }, [resumeModule, course, isAuthenticated, quizResults, recordModule]);

  useEffect(() => {
    if (
      sessions !== undefined &&
      selectedSession &&
      !sessions.some((s) => s._id === selectedSession)
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- drop a selection that no longer exists in sessions
      setSelectedSession(null);
      setBookingError(null);
    }
  }, [sessions, selectedSession]);

  const progressEntry = course
    ? progress?.find((p) => p.courseId === course._id)
    : undefined;
  const reviewSummary = course
    ? reviewSummaries?.find((s) => s.courseId === course._id)
    : undefined;
  // Modules — legacy flat content renders as a single module. When a
  // translation for the student's locale is cached (or just generated),
  // module titles/content/quiz text are swapped in; structure and quiz
  // answer keys always come from the original English source.
  // Legacy courses store one flat content list; fallback demo courses have
  // neither modules nor content, so they must not fake an empty module.
  const modules =
    course && course.modules && course.modules.length > 0
      ? course.modules
      : course && course.content && course.content.length > 0
        ? [{ title: "Course content", content: course.content }]
        : [];
  const localizedModules = modules.map((m, mi) => {
    if (!contentLocale || showOriginal) return m;
    const translated = moduleTranslation(mi);
    if (!translated) return m;
    // Always keep structure and quiz answer keys from the live English
    // source; cached translations may predate seed answer-key fixes.
    return applyModuleTranslation(m, translated) as typeof m;
  });
  // Flatten quiz blocks in reading order; each module's quiz ordinal is its
  // index among all quiz blocks (the backend grades against this ordering).
  const quizBlocks: {
    ordinal: number;
    moduleIndex: number;
  }[] = [];
  const firstQuizOrdinal: number[] = [];
  let quizCounter = 0;
  modules.forEach((m, mi) => {
    firstQuizOrdinal.push(quizCounter);
    m.content.forEach((block) => {
      if (block.type === "quiz") {
        quizBlocks.push({ ordinal: quizCounter, moduleIndex: mi });
        quizCounter += 1;
      }
    });
  });
  const passedQuizIndexes = new Set(
    (quizResults ?? []).filter((a) => a.passed).map((a) => a.quizIndex),
  );
  const moduleUnlocked = (mi: number) => {
    if (mi === 0) return true;
    for (let o = 0; o < firstQuizOrdinal[mi]; o += 1) {
      if (!passedQuizIndexes.has(o)) return false;
    }
    return true;
  };
  const moduleComplete = (mi: number) =>
    quizBlocks
      .filter((qb) => qb.moduleIndex === mi)
      .every((qb) => passedQuizIndexes.has(qb.ordinal));
  const quizzesPassed = quizBlocks.filter((qb) =>
    passedQuizIndexes.has(qb.ordinal),
  ).length;
  const allQuizzesPassed =
    quizBlocks.length === 0 || quizzesPassed === quizBlocks.length;
  const modulesPassed = modules.filter((_, mi) => moduleComplete(mi)).length;
  const modulesBar =
    modules.length === 0
      ? ""
      : `${Math.round((modulesPassed / modules.length) * 100)}% [${modulesPassed}/${modules.length} modules]`;

  const selectedSessionData =
    sessions?.find((s) => s._id === selectedSession) ?? null;
  const selectedIsFull = selectedSessionData
    ? selectedSessionData.bookedCount >= selectedSessionData.capacity
    : false;
  const onWaitlist = waitlistState?.position != null;

  const handleBook = async (sessionId: Id<"sessions">) => {
    setBooking(true);
    setBookingError(null);
    try {
      const bookingId = await bookSession({ sessionId });
      // Free courses confirm instantly; send the confirmation email in the
      // background (idempotent, so this is safe to fire from the client).
      if (course?.priceCents === 0) {
        void sendConfirmation({
          bookingId,
          origin: window.location.origin,
        }).catch(() => {});
      }
      const pendingCoupon = window.sessionStorage.getItem(
        "agriskills:pending-coupon",
      );
      window.sessionStorage.removeItem("agriskills:pending-coupon");
      navigate.push(
        pendingCoupon
          ? `/booking/${bookingId}?coupon=${encodeURIComponent(pendingCoupon)}`
          : `/booking/${bookingId}`,
      );
    } catch (error) {
      setBookingError(
        error instanceof Error ? error.message : "Could not book this session.",
      );
      setBooking(false);
    }
  };

  const handleSetProgress = async (
    status: "started" | "completed" | null,
  ) => {
    if (!course) return;
    try {
      await setProgress({ courseId: course._id, status });
      toast.success(
        status === "completed"
          ? "Course marked complete."
          : status === "started"
            ? "Course marked in progress."
            : "Progress cleared.",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update progress.",
      );
    }
  };

  const handleJoinWaitlist = async () => {
    if (!selectedSession) return;
    setBookingError(null);
    try {
      await joinWaitlist({ sessionId: selectedSession });
      toast.success("You're on the waitlist — we'll hold the next freed seat.");
    } catch (error) {
      setBookingError(
        error instanceof Error ? error.message : "Could not join the waitlist.",
      );
    }
  };

  const handleLeaveWaitlist = async () => {
    if (!selectedSession) return;
    try {
      await leaveWaitlist({ sessionId: selectedSession });
      toast.success("Removed from the waitlist.");
    } catch (error) {
      setBookingError(
        error instanceof Error ? error.message : "Could not leave the waitlist.",
      );
    }
  };

  const handlePostComment = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!course || commentText.trim().length === 0 || posting) return;
    setPosting(true);
    try {
      await postComment({ courseId: course._id, text: commentText });
      setCommentText("");
      setCommentError(null);
    } catch (error) {
      setCommentError(
        error instanceof Error ? error.message : "Could not post the comment.",
      );
    } finally {
      setPosting(false);
    }
  };

  const handlePostReview = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!course || postingReview) return;
    setPostingReview(true);
    setReviewError(null);
    try {
      await postReview({
        courseId: course._id,
        rating: reviewRating,
        comment: reviewComment.trim() || undefined,
      });
      setReviewComment("");
    } catch (error) {
      setReviewError(
        error instanceof Error ? error.message : "Could not post the review.",
      );
    } finally {
      setPostingReview(false);
    }
  };

  // Only admins receive a draft course from the API now.
  const unavailable = Boolean(course && !course.published);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader path={`~/courses/${slug}`} />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        {/* ── Back ──────────────────────────────────────────────── */}
        <Link href="/courses"
          className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-term-green"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          ../catalog
        </Link>

        {course === undefined && (
          <div className="mt-6 space-y-4 border border-border bg-card p-8">
            <div className="h-8 w-2/3 animate-pulse bg-muted" />
            <div className="h-4 w-full animate-pulse bg-muted" />
            <div className="h-4 w-5/6 animate-pulse bg-muted" />
            <div className="h-24 animate-pulse bg-muted" />
          </div>
        )}

        {course === null && (
          <div className="mt-6 border border-border bg-card px-6 py-12 text-center">
            <p className="text-sm">
              <span className="text-term-amber">cat:</span> courses/{slug}: No
              such course in the catalog
            </p>
            <Button asChild variant="outline" size="sm" className="mt-5 text-xs">
              <Link href="/courses">{t("course.backToCatalog")}</Link>
            </Button>
          </div>
        )}

        {course && (
          <>
            {isOffline && (
              <div className="mt-6 flex items-start gap-3 border border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07] px-4 py-3 text-sm">
                <WifiOff className="mt-0.5 size-4 shrink-0 text-term-amber" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-term-amber">
                    offline mode
                  </p>
                  <p className="mt-1 text-xs leading-5 text-foreground/85">
                    You're viewing the saved copy of this lesson. Text and
                    quizzes read fine without a connection — videos and quiz
                    submissions need to come back online.
                  </p>
                </div>
              </div>
            )}
            {unavailable && (
              <div className="mt-6 border border-term-amber/40 border-l-2 border-l-term-amber bg-term-amber/[0.07] px-4 py-3 text-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-term-amber">
                  {">"} draft
                </span>
                <p className="mt-1 text-foreground/85">
                  This course is not yet published. Only administrators can
                  view it, and it cannot be booked.
                </p>
              </div>
            )}

            <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_22rem]">
              {/* ── Lesson window ────────────────────────────────── */}
              <div className="border border-border bg-card shadow-[6px_6px_0_0_color-mix(in_oklch,var(--term-green)_10%,transparent)]">
                <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
                  <span className="truncate text-xs text-muted-foreground">
                    cat courses/{course.slug}.md
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-6 gap-1 px-2 text-[10px]"
                      onClick={
                        savedOffline ? handleRemoveOffline : handleSaveOffline
                      }
                    >
                      {savedOffline ? (
                        <>
                          <Trash2 className="size-3" />
                          remove offline
                        </>
                      ) : (
                        <>
                          <Download className="size-3 text-term-green" />
                          save offline
                        </>
                      )}
                    </Button>
                    <WindowDots />
                  </span>
                </div>

                {/* Hero image */}
                <motion.div variants={fadeIn} initial="hidden" animate="show" className="overflow-hidden">
                  <img
                    src={getCourseImage(course.slug, course.category)}
                    alt={course.title}
                    className="h-48 w-full object-cover sm:h-64"
                    loading="lazy"
                    onError={(event) =>
                      handleCourseImageError(
                        event.currentTarget,
                        course.slug,
                        course.category,
                      )
                    }
                  />
                </motion.div>

                <div className="px-4 py-6 sm:px-8 sm:py-8">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="text-term-green">
                      track/{course.category.toLowerCase().replace(/[^a-z]+/g, "-")}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="size-3" />
                      ~{course.durationMinutes} min
                    </span>
                    <span>·</span>
                    <Badge
                      variant="secondary"
                      className={`gap-1.5 text-[10px] font-medium ${
                        course.published
                          ? "border-term-green/30 bg-term-green/10 text-term-green"
                          : "border-term-amber/30 bg-term-amber/10 text-term-amber"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          course.published
                            ? "bg-term-green-bright"
                            : "bg-term-amber"
                        }`}
                      />
                      {course.published ? "OPEN" : "DRAFT"}
                    </Badge>
                  </div>
                  <h1
                  className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
                  dir={
                    contentLocale && courseMetaTranslation && !showOriginal
                      ? dir
                      : undefined
                  }
                >
                    {contentLocale && courseMetaTranslation && !showOriginal
                      ? courseMetaTranslation.title
                      : course.title}
                  </h1>
                  <p
                    className="mt-2 text-sm leading-6 text-muted-foreground"
                    dir={
                      contentLocale && courseMetaTranslation && !showOriginal
                        ? dir
                        : undefined
                    }
                  >
                    {contentLocale && courseMetaTranslation && !showOriginal
                      ? courseMetaTranslation.description
                      : course.description}
                  </p>

                  {contentLocale && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Languages className="size-3.5 text-term-green" />
                      {courseMetaTranslation ? (
                        <span>
                          showing {LOCALE_META[contentLocale].label} translation
                          —{" "}
                          <button
                            type="button"
                            className="font-medium text-term-green underline-offset-4 hover:underline"
                            onClick={() => setShowOriginal((v) => !v)}
                          >
                            {showOriginal ? "show translation" : "show original"}
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="font-medium text-term-green underline-offset-4 hover:underline disabled:opacity-50"
                          disabled={translatingScope !== null}
                          onClick={() =>
                            runTranslate("course", () =>
                              translateMeta({
                                courseId: course._id,
                                locale: contentLocale,
                              }),
                            )
                          }
                        >
                          {translatingScope === "course" ? (
                            <span className="inline-flex items-center gap-1.5">
                              <Loader2 className="size-3 animate-spin" />
                              translating…
                            </span>
                          ) : (
                            `translate this course into ${LOCALE_META[contentLocale].label}`
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  {reviewSummary && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Star className="size-3.5 fill-term-amber text-term-amber" />
                      <span className="font-medium text-foreground/80">
                        {reviewSummary.avgRating.toFixed(1)}
                      </span>
                      <span>
                        · {reviewSummary.reviewCount}{" "}
                        {reviewSummary.reviewCount === 1
                          ? "review"
                          : "reviews"}
                      </span>
                    </p>
                  )}

                  {course.instructor && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <UserRound className="size-3.5 text-term-green" />
                      instructor:
                      <Link href="/instructors"
                        className="font-medium text-foreground/80 underline-offset-4 hover:text-term-green hover:underline"
                      >
                        {course.instructor}
                      </Link>
                      {course.instructorTitle ? (
                        <span>· {course.instructorTitle}</span>
                      ) : null}
                    </p>
                  )}

                  {isAuthenticated && modules.length > 0 && (
                    <div className="mt-6 border border-border bg-muted/30">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          course progress
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            allQuizzesPassed
                              ? "text-term-green"
                              : "text-term-amber"
                          }`}
                        >
                          {modulesBar}
                        </span>
                      </div>
                      <div className="h-2 bg-muted">
                        <div
                          className={`h-full transition-all ${
                            allQuizzesPassed
                              ? "bg-term-green"
                              : "bg-term-amber"
                          }`}
                          style={{
                            width: `${Math.round(
                              (modules.length
                                ? modulesPassed / modules.length
                                : 0) * 100,
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {modules.length === 0 ? (
                    <div className="mt-8 border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
                      <p className="text-sm font-semibold">
                        Lesson content is not available in demo mode
                      </p>
                      <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
                        This preview shows catalog details only. Connect the
                        Convex backend and run the seed to load this course's
                        modules, videos, and quizzes.
                      </p>
                    </div>
                  ) : (
                  <div className="mt-8 space-y-6">
                    {localizedModules.map((m, mi) =>
                      moduleUnlocked(mi) ? (
                        <section
                          key={mi}
                          ref={(el) => {
                            moduleRefs.current[mi] = el;
                          }}
                          data-module-index={mi}
                          className="scroll-mt-16 border border-border bg-muted/20"
                        >
                          <header className="flex items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2.5">
                            <span className="flex items-baseline gap-2 text-xs font-semibold">
                              <span className="shrink-0 text-term-green">
                                module {String(mi + 1).padStart(2, "0")}
                              </span>
                              <span className="text-foreground/85">
                                {m.title}
                              </span>
                            </span>
                            {moduleComplete(mi) && (
                              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-term-green">
                                <CheckCircle2 className="size-3.5" />
                                complete
                              </span>
                            )}
                          </header>
                          {contentLocale && !moduleTranslation(mi) && (
                            <div className="border-b border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
                              <button
                                type="button"
                                className="font-medium text-term-green underline-offset-4 hover:underline disabled:opacity-50"
                                disabled={translatingScope !== null}
                                onClick={() =>
                                  runTranslate(`module:${mi}`, () =>
                                    translateModuleAction({
                                      courseId: course._id,
                                      locale: contentLocale,
                                      moduleIndex: mi,
                                    }),
                                  )
                                }
                              >
                                {translatingScope === `module:${mi}` ? (
                                  <span className="inline-flex items-center gap-1.5">
                                    <Loader2 className="size-3 animate-spin" />
                                    translating module {mi + 1}…
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5">
                                    <Languages className="size-3" />
                                    translate module {mi + 1} into{" "}
                                    {LOCALE_META[contentLocale].label}
                                  </span>
                                )}
                              </button>
                            </div>
                          )}
                          {m.objectives && m.objectives.length > 0 && (
                            <div className="border-b border-border px-4 py-3 sm:px-6">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-term-green">
                                [objectives] on passing this module you will be
                                able to
                              </p>
                              <ul className="mt-2 space-y-1.5">
                                {m.objectives.map((obj, oi) => (
                                  <li
                                    key={oi}
                                    className="flex items-start gap-2.5 text-[13px] leading-6 text-foreground/80"
                                  >
                                    <span className="mt-1 shrink-0 font-mono text-[10px] text-term-amber">
                                      {String(oi + 1).padStart(2, "0")}
                                    </span>
                                    <span>{obj}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <div className="space-y-4 px-4 py-5 sm:px-6">
                            {m.content.map((block, bi) => {
                              let quizIndex = -1;
                              if (block.type === "quiz") {
                                const before = m.content
                                  .slice(0, bi)
                                  .filter((b) => b.type === "quiz").length;
                                quizIndex = firstQuizOrdinal[mi] + before;
                              }
                              return (
                                <BlockView
                                  key={bi}
                                  block={block}
                                  courseId={course._id}
                                  quizIndex={quizIndex}
                                />
                              );
                            })}
                          </div>
                        </section>
                      ) : (
                        <section
                          key={mi}
                          className="flex items-center justify-between gap-3 border border-dashed border-border bg-muted/30 px-4 py-4"
                        >
                          <p className="flex items-center gap-2 text-xs font-semibold text-foreground/70">
                            <Lock className="size-3.5 shrink-0 text-term-amber" />
                            module {String(mi + 1).padStart(2, "0")} —{" "}
                            {m.title}
                          </p>
                          <p className="shrink-0 text-[11px] text-muted-foreground">
                            pass the previous module's quiz to unlock
                          </p>
                        </section>
                      ),
                    )}
                  </div>
                  )}

                  <div className="mt-8">
                    <AssistantToggle
                      open={assistantOpen}
                      onToggle={() => setAssistantOpen((open) => !open)}
                    />
                    {assistantOpen && (
                      <div className="mt-3">
                        <AiAssistant
                          courseId={course._id}
                          courseTitle={course.title}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ── Booking panel ────────────────────────────────── */}
              <aside className="lg:sticky lg:top-20 lg:self-start">
                <div className="border border-border bg-card">
                  <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-2.5">
                    <span className="text-xs font-semibold">
                      book session
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {formatMoney(course.priceCents)}
                    </span>
                  </div>

                  <div className="px-4 py-4">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      upcoming sessions
                    </p>

                    {sessions === undefined && (
                      <div className="mt-3 space-y-2">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-12 animate-pulse border border-border bg-muted/50"
                          />
                        ))}
                      </div>
                    )}

                    {sessions !== undefined && sessions.length === 0 && (
                      <p className="mt-3 border border-border bg-muted/50 px-3 py-3 text-xs text-muted-foreground">
                        <span className="text-term-amber">[warn]</span> no
                        sessions scheduled yet — check back soon.
                      </p>
                    )}

                    {sessions !== undefined && sessions.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {sessions.map((session) => {
                          const seatsLeft =
                            session.capacity - session.bookedCount;
                          const full = seatsLeft <= 0;
                          const selected =
                            selectedSession === session._id;
                          return (
                            <button
                              key={session._id}
                              type="button"
                              onClick={() => setSelectedSession(session._id)}
                              className={`w-full border px-3 py-2.5 text-left text-xs transition-colors ${
                                selected
                                  ? "border-term-green bg-term-green/10"
                                  : "border-border hover:border-term-green/50 hover:bg-accent/40"
                              }`}
                            >
                              <span className="flex items-center justify-between gap-2">
                                <span className="font-medium">
                                  {formatSession(session.startsAt)}
                                </span>
                                {selected && (
                                  <Check className="size-3.5 text-term-green" />
                                )}
                              </span>
                              <span
                                className={`mt-1 flex items-center gap-1.5 text-[11px] ${
                                  full
                                    ? "text-term-amber"
                                    : "text-muted-foreground"
                                }`}
                              >
                                <Users className="size-3" />
                                {full
                                  ? "full — waitlist open"
                                  : seatsLeft === 1
                                    ? "1 seat left"
                                    : `${seatsLeft} seats left`}
                              </span>
                              {session.venue && (
                                <span className="mt-1 block truncate text-[10px] text-muted-foreground/80">
                                  @ {session.venue}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {bookingError && (
                      <p className="mt-3 border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
                        {bookingError}
                      </p>
                    )}

                    <div className="mt-4">
                      {unavailable ? (
                        <Button disabled className="w-full text-sm">
                          not yet available
                        </Button>
                      ) : selectedIsFull ? (
                        !isAuthenticated ? (
                          <Button asChild className="w-full text-sm">
                            <Link href={`/auth?returnTo=/courses/${course.slug}`}
                            >
                              sign in to join waitlist
                              <ArrowLeft className="rotate-180" />
                            </Link>
                          </Button>
                        ) : onWaitlist ? (
                          <div className="space-y-2">
                            <p className="border border-term-green/40 bg-term-green/[0.07] px-3 py-2 text-xs text-term-green">
                              on waitlist — position {waitlistState?.position}
                            </p>
                            <Button
                              variant="outline"
                              onClick={handleLeaveWaitlist}
                              className="w-full text-xs"
                            >
                              leave waitlist
                            </Button>
                          </div>
                        ) : (
                          <Button
                            onClick={handleJoinWaitlist}
                            disabled={!selectedSession}
                            className="w-full text-sm"
                          >
                            join waitlist — get the next freed seat
                          </Button>
                        )
                      ) : !isAuthenticated ? (
                        <Button asChild className="w-full text-sm">
                          <Link href={`/auth?returnTo=/courses/${course.slug}`}
                          >
                            sign in to book <ArrowLeft className="rotate-180" />
                          </Link>
                        </Button>
                      ) : (
                        <Button
                          disabled={!selectedSession || booking}
                          onClick={() =>
                            selectedSession && handleBook(selectedSession)
                          }
                          className="w-full text-sm"
                        >
                          {booking ? (
                            <>
                              <Loader2 className="size-4 animate-spin" />
                              reserving…
                            </>
                          ) : (
                            <>
                              {course.priceCents === 0
                                ? "book free session"
                                : `book for ${formatMoney(course.priceCents)}`}
                              <ArrowLeft className="rotate-180" />
                            </>
                          )}
                        </Button>
                      )}
                      <p className="mt-2 text-center text-[11px] text-muted-foreground">
                        {selectedIsFull
                          ? "session full — seats are offered to the waitlist first"
                          : course.priceCents === 0
                            ? "free course — confirmed instantly"
                            : "payment via secure checkout after booking"}
                      </p>
                    </div>
                  </div>
                </div>

                {isAuthenticated && (
                  <div className="mt-4 border border-border bg-card">
                    <div className="border-b border-border bg-muted px-4 py-2.5">
                      <span className="text-xs font-semibold">my progress</span>
                    </div>
                    <div className="space-y-2 px-4 py-3">
                      <p className="text-xs text-muted-foreground">
                        {progressEntry
                          ? progressEntry.status === "completed"
                            ? "completed"
                            : "in progress"
                          : "not started"}
                      </p>
                      {quizBlocks.length > 0 && (
                        <p
                          className={`flex items-center gap-1.5 text-[11px] ${
                            allQuizzesPassed
                              ? "text-term-green"
                              : "text-term-amber"
                          }`}
                        >
                          <CheckCircle2 className="size-3" />
                          quizzes {quizzesPassed}/{quizBlocks.length} passed
                        </p>
                      )}
                      <div className="flex gap-2">
                        <Button
                          variant={
                            progressEntry?.status === "started"
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={() => handleSetProgress("started")}
                        >
                          <Flag className="size-3.5" />
                          started
                        </Button>
                        <Button
                          variant={
                            progressEntry?.status === "completed"
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          className="flex-1 text-xs"
                          disabled={
                            quizBlocks.length > 0 && !allQuizzesPassed
                          }
                          title={
                            quizBlocks.length > 0 && !allQuizzesPassed
                              ? "Pass every quiz in this course first"
                              : undefined
                          }
                          onClick={() => handleSetProgress("completed")}
                        >
                          <CheckCircle2 className="size-3.5" />
                          completed
                        </Button>
                      </div>
                      {quizBlocks.length > 0 && !allQuizzesPassed && (
                        <p className="text-[11px] text-term-amber">
                          pass every quiz above to mark this course completed
                        </p>
                      )}
                      {progressEntry?.status === "completed" && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="w-full text-xs"
                        >
                          <Link href={`/certificate/${course._id}`}>
                            <Award className="size-3.5" />
                            view certificate
                          </Link>
                        </Button>
                      )}
                      {printableDownloads.length > 0 && (
                        <div className="rounded-md border border-term-green/30 bg-term-green/5 p-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-term-green">
                            <Download className="size-3" />
                            // printable toolkit
                          </p>
                          <ul className="mt-2 space-y-1">
                            {printableDownloads.map((d) => (
                              <li key={d._id}>
                                <Link
                                  href={`/downloads/${d.slug}`}
                                  className="flex items-baseline justify-between gap-2 text-xs text-term-green hover:underline"
                                >
                                  <span className="min-w-0 truncate">{d.title}</span>
                                  <span className="shrink-0 text-[10px] text-term-amber">free</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {progressEntry && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full text-xs text-muted-foreground"
                          onClick={() => handleSetProgress(null)}
                        >
                          clear progress
                        </Button>
                      )}

                      <NotesPanel
                        key={progressEntry?._id ?? "none"}
                        courseId={course._id}
                        initialNote={progressEntry?.note ?? ""}
                      />
                    </div>
                  </div>
                )}
              </aside>
            </div>

            {/* ── Comments ───────────────────────────────────────── */}
            <section className="mt-12">
              <p className="flex items-center gap-1.5 text-xs text-term-green">
                <MessageSquare className="size-3.5" />
                // questions & comments
              </p>
              <h2 className="mt-2 text-lg font-bold tracking-tight">
                Discussion
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Our team answers every question within one business day.
              </p>

              <div className="mt-5 border border-border bg-card">
                <div className="border-b border-border bg-muted px-4 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {comments === undefined
                    ? "loading…"
                    : `${comments.length} ${
                        comments.length === 1 ? "comment" : "comments"
                      }`}
                </div>

                {isAuthenticated ? (
                  <form
                    onSubmit={handlePostComment}
                    className="space-y-3 border-b border-border px-4 py-4"
                  >
                    {commentError && (
                      <p className="border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
                        {commentError}
                      </p>
                    )}
                    <Textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Ask a question or leave a note…"
                      rows={3}
                      maxLength={2000}
                      className="resize-none"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">
                        {commentText.length}/2000
                      </span>
                      <Button
                        type="submit"
                        size="sm"
                        className="text-xs"
                        disabled={posting || commentText.trim().length === 0}
                      >
                        {posting ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          "post comment"
                        )}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="border-b border-border px-4 py-4 text-xs text-muted-foreground">
                    <Link href={`/auth?returnTo=/courses/${course.slug}`}
                      className="text-term-green underline-offset-4 hover:underline"
                    >
                      Sign in
                    </Link>{" "}
                    to join the discussion.
                  </div>
                )}

                {comments !== undefined && comments.length === 0 && (
                  <div className="px-4 py-8 text-center text-xs text-muted-foreground">
                    <p>
                      <span className="text-term-green">[ok]</span> no comments
                      yet — start the conversation.
                    </p>
                  </div>
                )}

                {comments !== undefined &&
                  comments.length > 0 &&
                  comments.map((comment) => (
                    <div
                      key={comment._id}
                      className="border-b border-border px-4 py-3 last:border-b-0"
                    >
                      <p className="flex items-baseline gap-2 text-[11px]">
                        <span className="font-semibold text-term-green">
                          {comment.authorName}
                        </span>
                        <span className="text-muted-foreground">
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                      </p>
                      <p className="mt-1.5 text-sm leading-6 text-foreground/85">
                        {comment.text}
                      </p>
                    </div>
                  ))}
              </div>
            </section>

            {/* ── Reviews ────────────────────────────────────────── */}
            <section className="mt-12">
              <p className="flex items-center gap-1.5 text-xs text-term-green">
                <Star className="size-3.5" />
                // reviews & ratings
              </p>
              <h2 className="mt-2 text-lg font-bold tracking-tight">
                {reviewSummary
                  ? `${reviewSummary.avgRating.toFixed(1)} / 5 · ${
                      reviewSummary.reviewCount
                    } ${reviewSummary.reviewCount === 1 ? "review" : "reviews"}`
                  : "Reviews"}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Ratings come from students with a confirmed booking for this
                course.
              </p>

              <div className="mt-5 border border-border bg-card">
                {isAuthenticated &&
                  myReview === null &&
                  reviewPermission?.allowed && (
                    <form
                      onSubmit={handlePostReview}
                      className="space-y-3 border-b border-border px-4 py-4"
                    >
                      <div className="flex items-center gap-1">
                        <span className="mr-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                          your rating
                        </span>
                        {[1, 2, 3, 4, 5].map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setReviewRating(value)}
                            className="p-0.5 transition-transform hover:scale-110"
                            aria-label={`${value} star${value === 1 ? "" : "s"}`}
                          >
                            <Star
                              className={`size-4 ${
                                value <= reviewRating
                                  ? "fill-term-amber text-term-amber"
                                  : "text-muted-foreground/40"
                              }`}
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs font-medium">
                          {reviewRating}/5
                        </span>
                      </div>
                      <Textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="What did the course do well? (optional)"
                        rows={2}
                        maxLength={1000}
                        className="resize-none"
                      />
                      {reviewError && (
                        <p className="border border-term-amber/40 bg-term-amber/[0.07] px-3 py-2 text-xs text-term-amber">
                          {reviewError}
                        </p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-muted-foreground">
                          {reviewComment.length}/1000
                        </span>
                        <Button
                          type="submit"
                          size="sm"
                          className="text-xs"
                          disabled={postingReview}
                        >
                          {postingReview ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            "post review"
                          )}
                        </Button>
                      </div>
                    </form>
                  )}

                {isAuthenticated && myReview !== undefined && myReview !== null && (
                  <div className="border-b border-border px-4 py-3">
                    <p className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-semibold text-term-green">
                        your review
                      </span>
                      <span className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((value) => (
                          <Star
                            key={value}
                            className={`size-3 ${
                              value <= myReview.rating
                                ? "fill-term-amber text-term-amber"
                                : "text-muted-foreground/40"
                            }`}
                          />
                        ))}
                      </span>
                    </p>
                    {myReview.comment && (
                      <p className="mt-1.5 text-sm leading-6 text-foreground/85">
                        {myReview.comment}
                      </p>
                    )}
                  </div>
                )}

                {isAuthenticated &&
                  myReview === null &&
                  reviewPermission !== undefined &&
                  !reviewPermission.allowed && (
                    <div className="border-b border-border px-4 py-3 text-xs text-muted-foreground">
                      {reviewPermission.reason}
                    </div>
                  )}

                {reviews !== undefined && reviews.length === 0 && (
                  <div className="px-4 py-8 text-center text-xs text-muted-foreground">
                    <p>
                      <span className="text-term-green">[ok]</span> no reviews
                      yet — be the first to rate this course.
                    </p>
                  </div>
                )}

                {reviews !== undefined &&
                  reviews.length > 0 &&
                  reviews.map((review) => (
                    <div
                      key={review._id}
                      className="border-b border-border px-4 py-3 last:border-b-0"
                    >
                      <p className="flex items-baseline gap-2 text-[11px]">
                        <span className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((value) => (
                            <Star
                              key={value}
                              className={`size-3 ${
                                value <= review.rating
                                  ? "fill-term-amber text-term-amber"
                                  : "text-muted-foreground/40"
                              }`}
                            />
                          ))}
                        </span>
                        <span className="font-semibold text-term-green">
                          {review.authorName}
                        </span>
                        <span className="text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </p>
                      {review.comment && (
                        <p className="mt-1.5 text-sm leading-6 text-foreground/85">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
