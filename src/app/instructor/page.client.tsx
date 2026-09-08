"use client";
import Link from "next/link";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { AppHeader } from "@/components/AppHeader";
import { RequireAuth } from "@/components/RequireAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { useMutation, useQuery } from "@/lib/convex-react-safe";
import { formatDate } from "@/lib/format";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Loader2,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Workspace = {
  courses: Array<{
    courseId: Id<"courses">;
    title: string;
    slug: string;
    category: string;
    published: boolean;
    moduleCount: number;
    students: number;
    pendingGrading: number;
  }>;
  queue: Array<{
    attemptId: Id<"quizAttempts">;
    courseTitle: string;
    studentName: string;
    quizTitle: string;
    createdAt: number;
    mcScore: string;
    questions: Array<{
      questionIndex: number;
      question: string;
      modelAnswer: string;
      answer: string;
      grade: boolean | null;
    }>;
  }>;
};

function TerminalHeader({
  prompt,
  title,
  subtitle,
}: {
  prompt: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6">
      <p className="text-xs text-term-green">{prompt}</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const styles =
    status === "approved"
      ? "border-term-green/40 bg-term-green/10 text-term-green"
      : status === "rejected"
        ? "border-destructive/40 bg-destructive/10 text-destructive"
        : "border-term-amber/40 bg-term-amber/10 text-term-amber";
  return (
    <span className={`border px-1.5 py-0.5 text-[10px] font-medium ${styles}`}>
      {status.toUpperCase()}
    </span>
  );
}

function ApplicationForm() {
  const apply = useMutation(api.instructors.applyToTeach);
  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("");
  const [expertise, setExpertise] = useState("");
  const [bio, setBio] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await apply({
        name,
        headline,
        expertise: expertise
          .split(",")
          .map((topic) => topic.trim())
          .filter(Boolean),
        bio,
      });
      toast.success("Application submitted — the academy team will review it.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not submit application.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card">
      <div className="border-b border-border bg-muted px-4 py-2.5">
        <span className="text-xs font-semibold">apply to teach</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="apply-name">teaching name</Label>
          <Input
            id="apply-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mara Ellison"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="apply-headline">credentials</Label>
          <Input
            id="apply-headline"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder='e.g. "Agronomist, 12 years field work"'
            required
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="apply-expertise">topic areas (comma separated)</Label>
          <Input
            id="apply-expertise"
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            placeholder="soil health, irrigation, crop rotation"
            required
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="apply-bio">teaching background</Label>
          <Textarea
            id="apply-bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            placeholder="Who have you taught, and what will students get from your modules?"
            required
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="sm" disabled={submitting}>
            {submitting ? <Loader2 className="size-3.5 animate-spin" /> : null}
            submit application
          </Button>
        </div>
      </div>
    </form>
  );
}

function GradingQueue({
  queue,
}: {
  queue: Workspace["queue"];
}) {
  const grade = useMutation(api.instructors.gradeAnswer);
  const [busy, setBusy] = useState<string | null>(null);

  const handleGrade = async (
    attemptId: Id<"quizAttempts">,
    questionIndex: number,
    correct: boolean,
  ) => {
    setBusy(`${attemptId}:${questionIndex}`);
    try {
      const result = await grade({ attemptId, questionIndex, correct });
      if (result.pending) {
        toast.success("Answer graded — more open answers remain in this attempt.");
      } else {
        toast.success(
          result.passed
            ? `Attempt finalized: passed at ${result.percent}%.`
            : `Attempt finalized: ${result.percent}% — below pass mark.`,
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not record the grade.",
      );
    } finally {
      setBusy(null);
    }
  };

  if (queue.length === 0) {
    return (
      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
          grading queue
        </div>
        <div className="px-4 py-10 text-center text-sm text-muted-foreground">
          <p>
            <span className="text-term-green">[ok]</span> nothing to grade — open
            answers appear here as students submit quizzes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        <span className="text-term-amber">[!]</span> {queue.length} attempt
        {queue.length === 1 ? "" : "s"} waiting — grade the student's written
        answers against the model answer. The attempt finalizes once every open
        question has a verdict.
      </p>
      {queue.map((entry) => (
        <div key={entry.attemptId} className="border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2">
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">
                {entry.studentName}
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {entry.courseTitle} · {entry.quizTitle} · multiple choice{" "}
                {entry.mcScore} · submitted {formatDate(entry.createdAt)}
              </span>
            </span>
            <span className="border border-term-amber/40 bg-term-amber/10 px-1.5 py-0.5 text-[10px] font-medium text-term-amber">
              PENDING
            </span>
          </div>
          <div className="space-y-3 p-4">
            {entry.questions.map((question) => (
              <div
                key={question.questionIndex}
                className="space-y-2 border border-border bg-background/50 p-3"
              >
                <p className="text-sm font-medium">{question.question}</p>
                {question.modelAnswer && (
                  <div className="border-l-2 border-term-green/50 pl-3">
                    <p className="text-[10px] uppercase tracking-wider text-term-green">
                      model answer
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {question.modelAnswer}
                    </p>
                  </div>
                )}
                <div className="border-l-2 border-term-amber/50 pl-3">
                  <p className="text-[10px] uppercase tracking-wider text-term-amber">
                    student answer
                  </p>
                  <p className="mt-1 text-xs">{question.answer || "—"}</p>
                </div>
                {question.grade === null ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="h-7 gap-1 px-2 text-[11px]"
                      disabled={busy === `${entry.attemptId}:${question.questionIndex}`}
                      onClick={() =>
                        handleGrade(entry.attemptId, question.questionIndex, true)
                      }
                    >
                      {busy === `${entry.attemptId}:${question.questionIndex}` ? (
                        <Loader2 className="size-3 animate-spin" />
                      ) : (
                        <Check className="size-3" />
                      )}
                      correct
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 gap-1 px-2 text-[11px] text-destructive hover:text-destructive"
                      disabled={busy === `${entry.attemptId}:${question.questionIndex}`}
                      onClick={() =>
                        handleGrade(entry.attemptId, question.questionIndex, false)
                      }
                    >
                      <X className="size-3" />
                      incorrect
                    </Button>
                  </div>
                ) : (
                  <p className="text-[11px] text-muted-foreground">
                    <span className={question.grade ? "text-term-green" : "text-destructive"}>
                      {question.grade ? "[pass]" : "[fail]"}
                    </span>{" "}
                    graded — waiting on remaining questions.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MyCourses({ courses }: { courses: Workspace["courses"] }) {
  if (courses.length === 0) {
    return (
      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
          my courses
        </div>
        <div className="px-4 py-10 text-center text-sm text-muted-foreground">
          <p>
            <span className="text-term-green">[ok]</span> no courses assigned yet
            — the academy team assigns courses after approval.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="border border-border bg-card">
      <div className="border-b border-border bg-muted px-4 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        my courses
      </div>
      {courses.map((course) => (
        <div
          key={course.courseId}
          className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border px-4 py-3 last:border-b-0 sm:grid-cols-[1fr_5rem_5rem_5rem_auto]"
        >
          <span className="min-w-0">
            <Link
              href={`/courses/${course.slug}`}
              className="block truncate text-sm font-medium underline-offset-4 hover:underline"
            >
              {course.title}
            </Link>
            <span className="block truncate text-[11px] text-muted-foreground">
              {course.category} · {course.moduleCount} modules
            </span>
          </span>
          <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
            <Users className="size-3" />
            {course.students}
          </span>
          <span className="hidden items-center gap-1 text-xs sm:flex">
            {course.published ? (
              <span className="text-term-green">open</span>
            ) : (
              <span className="text-term-amber">draft</span>
            )}
          </span>
          <span className="flex items-center justify-end gap-1 text-xs">
            {course.pendingGrading > 0 ? (
              <span className="border border-term-amber/40 bg-term-amber/10 px-1.5 py-0.5 text-[10px] font-medium text-term-amber">
                {course.pendingGrading} to grade
              </span>
            ) : (
              <span className="text-term-green">
                <CheckCircle2 className="size-3.5" />
              </span>
            )}
          </span>
          <Link
            href={`/courses/${course.slug}`}
            className="hidden text-xs text-term-green underline-offset-4 hover:underline sm:block"
          >
            open →
          </Link>
        </div>
      ))}
    </div>
  );
}

function InstructorConsole() {
  const { user } = useAuth();
  const role = user?.role;
  const workspace = useQuery(api.instructors.workspace);
  const application = useQuery(api.instructors.myApplication);

  if (workspace === undefined || application === undefined) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <AppHeader path="~/instructor" />
        <div className="mx-auto flex min-h-[60vh] w-full max-w-5xl items-center justify-center px-4">
          <Loader2 className="size-6 animate-spin text-term-green" />
        </div>
      </main>
    );
  }

  if (workspace === null) {
    // Not yet an instructor — show application state.
    return (
      <main className="min-h-screen bg-background text-foreground">
        <AppHeader path="~/instructor" />
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
          <TerminalHeader
            prompt="[ok] instructor pipeline — teach at the academy"
            title="Teach at AgriSkills"
            subtitle="Practitioners run our modules. Apply with your background, and the academy team reviews every application before course access is granted."
          />
          {application ? (
            <div className="border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-2.5">
                <span className="text-xs font-semibold">your application</span>
                <StatusChip status={application.status} />
              </div>
              <div className="space-y-3 p-4 text-sm">
                <p>
                  <span className="text-muted-foreground">teaching as:</span>{" "}
                  {application.name} — {application.headline}
                </p>
                <p>
                  <span className="text-muted-foreground">topics:</span>{" "}
                  {application.expertise.join(", ")}
                </p>
                <p className="text-muted-foreground">{application.bio}</p>
                <p className="text-[11px] text-muted-foreground">
                  submitted {formatDate(application.createdAt)}
                </p>
                {application.status === "rejected" && application.reviewNote && (
                  <div className="border-l-2 border-destructive/50 pl-3">
                    <p className="text-[10px] uppercase tracking-wider text-destructive">
                      reviewer note
                    </p>
                    <p className="mt-1 text-xs">{application.reviewNote}</p>
                  </div>
                )}
                {application.status === "pending" && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="size-3.5 text-term-amber" />
                    under review — you can update your answers below while it is
                    pending.
                  </p>
                )}
              </div>
            </div>
          ) : null}
          {(!application || application.status === "pending") && (
            <div className="mt-6">
              <ApplicationForm />
            </div>
          )}
          {application?.status === "rejected" && (
            <p className="mt-4 text-xs text-muted-foreground">
              Questions about the decision? Reply in the community forum or
              reapply with a stronger background.
            </p>
          )}
        </div>
      </main>
    );
  }

  const pendingTotal = workspace.courses.reduce(
    (sum, course) => sum + course.pendingGrading,
    0,
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader path="~/instructor" />
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <TerminalHeader
          prompt="[ok] instructor console — grading & courses"
          title={`Welcome, ${user?.name?.trim() || user?.email?.split("@")[0] || "Instructor"}`}
          subtitle="Grade open quiz answers in your courses and keep an eye on enrollment."
        />

        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <div className="border border-border bg-card px-4 py-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              assigned courses
            </p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
              <BookOpen className="size-5 text-term-green" />
              {workspace.courses.length}
            </p>
          </div>
          <div className="border border-border bg-card px-4 py-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              students enrolled
            </p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
              <Users className="size-5 text-term-green" />
              {workspace.courses.reduce((sum, c) => sum + c.students, 0)}
            </p>
          </div>
          <div className="border border-border bg-card px-4 py-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              answers to grade
            </p>
            <p
              className={`mt-2 flex items-center gap-2 text-2xl font-bold ${
                pendingTotal > 0 ? "text-term-amber" : "text-term-green"
              }`}
            >
              <GraduationCap className="size-5" />
              {pendingTotal}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <GradingQueue queue={workspace.queue} />
          <MyCourses courses={workspace.courses} />
        </div>
      </div>
    </main>
  );
}

function Page() {
  return (
    <RequireAuth>
      <InstructorConsole />
    </RequireAuth>
  );
}

export default Page;
