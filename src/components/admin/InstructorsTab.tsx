"use client";
import Link from "next/link";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMutation, useQuery } from "@/lib/convex-react-safe";
import { formatDate } from "@/lib/format";
import { GraduationCap, Loader2, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Admin console tab for the instructor pipeline: review teaching
 * applications, grant the instructor role, and assign approved instructors
 * to the courses they can grade.
 */
export function InstructorsTab({
  onOpenStudent,
}: {
  onOpenStudent: (userId: Id<"users">) => void;
}) {
  const applications = useQuery(api.instructors.adminListApplications);
  const assignments = useQuery(api.instructors.adminListCourseAssignments);
  const users = useQuery(api.users.adminListUsers);
  const review = useMutation(api.instructors.reviewApplication);
  const assign = useMutation(api.instructors.assignCourse);
  const unassign = useMutation(api.instructors.unassignCourse);

  const [reviewNote, setReviewNote] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [assignCourseId, setAssignCourseId] = useState<Id<"courses"> | null>(null);
  const [assignInstructorId, setAssignInstructorId] = useState("");
  const [assigning, setAssigning] = useState(false);

  const instructors = (users ?? []).filter(
    (u) => u.role === "instructor" || u.role === "admin",
  );

  const handleReview = async (
    applicationId: Id<"instructorApplications">,
    approve: boolean,
  ) => {
    if (!approve && !window.confirm("Reject this application?")) return;
    setBusy(applicationId);
    try {
      await review({
        applicationId,
        approve,
        note: reviewNote.trim() || undefined,
      });
      setReviewNote("");
      toast.success(
        approve ? "Approved — instructor role granted." : "Application rejected.",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not record the review.",
      );
    } finally {
      setBusy(null);
    }
  };

  const handleAssign = async () => {
    if (!assignCourseId || !assignInstructorId) {
      toast.error("Pick a course and an instructor.");
      return;
    }
    setAssigning(true);
    try {
      await assign({
        courseId: assignCourseId,
        instructorId: assignInstructorId as Id<"users">,
      });
      toast.success("Course assigned.");
      setAssignCourseId(null);
      setAssignInstructorId("");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not assign the course.",
      );
    } finally {
      setAssigning(false);
    }
  };

  const handleUnassign = async (courseId: Id<"courses">) => {
    if (!window.confirm("Remove the assigned instructor from this course?"))
      return;
    try {
      await unassign({ courseId });
      toast.success("Instructor removed from course.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update the course.",
      );
    }
  };

  const pending = (applications ?? []).filter((a) => a.status === "pending");
  const reviewed = (applications ?? []).filter((a) => a.status !== "pending");

  return (
    <div className="space-y-6">
      {/* pending applications */}
      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2.5">
          <span className="text-xs font-semibold">
            pending applications ({pending.length})
          </span>
        </div>
        {applications === undefined && (
          <div className="space-y-2 p-4">
            <div className="h-4 animate-pulse bg-muted" />
          </div>
        )}
        {applications !== undefined && pending.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            <p>
              <span className="text-term-green">[ok]</span> no pending
              applications — new ones appear here when students apply at{" "}
              <Link href="/instructor" className="underline">
                /instructor
              </Link>
              .
            </p>
          </div>
        )}
        {pending.map((application) => (
          <div
            key={application._id}
            className="border-b border-border px-4 py-3 last:border-b-0"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold">{application.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  {application.headline} · {application.email ?? "no email"} ·
                  applied {formatDate(application.createdAt)}
                </p>
              </div>
              {application.userId && (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1 px-2 text-[11px]"
                  onClick={() => onOpenStudent(application.userId)}
                >
                  <UserRound className="size-3" />
                  profile
                </Button>
              )}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              <span className="text-term-green">topics:</span>{" "}
              {application.expertise.join(", ")}
            </p>
            <p className="mt-1 text-xs">{application.bio}</p>
            <div className="mt-3 flex flex-wrap items-end gap-2">
              <div className="min-w-48 flex-1 space-y-1">
                <Label htmlFor={`note-${application._id}`} className="text-[11px]">
                  reviewer note (sent with the decision)
                </Label>
                <Input
                  id={`note-${application._id}`}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="optional — visible to the applicant"
                  className="h-8 text-xs"
                />
              </div>
              <Button
                size="sm"
                className="h-8 gap-1 text-[11px]"
                disabled={busy === application._id}
                onClick={() => handleReview(application._id, true)}
              >
                {busy === application._id ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <GraduationCap className="size-3" />
                )}
                approve & grant role
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-[11px] text-destructive hover:text-destructive"
                disabled={busy === application._id}
                onClick={() => handleReview(application._id, false)}
              >
                reject
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* course assignment */}
      <div className="border border-border bg-card">
        <div className="border-b border-border bg-muted px-4 py-2.5">
          <span className="text-xs font-semibold">
            course assignment — who can grade what
          </span>
        </div>
        {assignments !== undefined && instructors.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            <p>
              <span className="text-term-green">[ok]</span> no approved
              instructors yet — approve an application above first.
            </p>
          </div>
        )}
        {assignments !== undefined && instructors.length > 0 && (
          <div className="flex flex-wrap items-end gap-3 border-b border-border bg-muted/50 p-4">
            <div className="w-64 space-y-1.5">
              <Label className="text-[11px]">course</Label>
              <Select
                value={assignCourseId ?? ""}
                onValueChange={(value) => setAssignCourseId(value as Id<"courses">)}
              >
                <SelectTrigger className="h-8 w-full cursor-pointer text-xs">
                  <SelectValue placeholder="select course" />
                </SelectTrigger>
                <SelectContent className="max-h-64">
                  {assignments.map((course) => (
                    <SelectItem key={course.courseId} value={course.courseId}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-64 space-y-1.5">
              <Label className="text-[11px]">instructor</Label>
              <Select value={assignInstructorId} onValueChange={setAssignInstructorId}>
                <SelectTrigger className="h-8 w-full cursor-pointer text-xs">
                  <SelectValue placeholder="select instructor" />
                </SelectTrigger>
                <SelectContent>
                  {instructors.map((instructor) => (
                    <SelectItem key={instructor._id} value={instructor._id}>
                      {instructor.name?.trim() || instructor.email || "Account"}
                      {instructor.role === "admin" ? " (admin)" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              size="sm"
              className="h-8 cursor-pointer text-[11px]"
              disabled={assigning}
              onClick={handleAssign}
            >
              {assigning ? <Loader2 className="size-3 animate-spin" /> : null}
              assign
            </Button>
          </div>
        )}
        {assignments !== undefined && (
          <div>
            {assignments
              .filter((course) => course.instructorId)
              .map((course) => (
                <div
                  key={course.courseId}
                  className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border px-4 py-2.5 last:border-b-0"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{course.title}</span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      taught by {course.instructorName ?? "—"}
                    </span>
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 cursor-pointer px-2 text-[11px]"
                    onClick={() => handleUnassign(course.courseId)}
                  >
                    remove
                  </Button>
                </div>
              ))}
            {assignments.filter((course) => course.instructorId).length === 0 && (
              <div className="px-4 py-6 text-center text-xs text-muted-foreground">
                <p>
                  <span className="text-term-green">[ok]</span> no courses
                  assigned yet — assigned instructors can grade that course's
                  open quiz answers from their console.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* reviewed history */}
      {reviewed.length > 0 && (
        <div className="border border-border bg-card">
          <div className="border-b border-border bg-muted px-4 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
            reviewed applications ({reviewed.length})
          </div>
          {reviewed.map((application) => (
            <div
              key={application._id}
              className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 last:border-b-0"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm">{application.name}</span>
                <span className="block truncate text-[11px] text-muted-foreground">
                  {application.headline}
                  {application.reviewNote ? ` · "${application.reviewNote}"` : ""}
                </span>
              </span>
              <span
                className={`border px-1.5 py-0.5 text-[10px] font-medium ${
                  application.status === "approved"
                    ? "border-term-green/40 bg-term-green/10 text-term-green"
                    : "border-destructive/40 bg-destructive/10 text-destructive"
                }`}
              >
                {application.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
