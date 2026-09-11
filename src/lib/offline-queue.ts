/**
 * Offline submission queue — the write side of offline support.
 *
 * Reading offline was already handled (src/lib/offline.ts saves course
 * content to localStorage). This module handles WRITES: quiz submissions
 * (and future mutations like comments or field-journal entries) made while
 * offline are queued durably in localStorage, then flushed to Convex by the
 * sync engine (OfflineSyncProvider) when connectivity returns. Nothing a
 * student does in the field is lost anymore.
 *
 * Design notes:
 * - Idempotency: each submission gets a client-generated id (crypto.randomUUID)
 *   that is sent to the server as part of the mutation, so a replayed flush
 *   can never double-count an attempt.
 * - Dedupe: re-submitting the same quiz replaces the queued attempt (the
 *   student changed their answers before regaining signal).
 * - Resilience: corrupt localStorage entries are dropped, never thrown.
 */

export type QueuedSubmissionKind = "quiz";

export interface QueuedSubmission {
  /** Client-generated unique id (uuid) — the idempotency key. */
  id: string;
  kind: QueuedSubmissionKind;
  createdAt: number;
  attempts: number; // flush attempts so far (informational)
  lastError?: string;
  /** quiz payload */
  courseId: string;
  quizIndex: number;
  answers: number[];
  textAnswers?: string[];
}

const QUEUE_KEY = "agriskills:offline-submissions";

function readQueue(): QueuedSubmission[] {
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    // Drop anything that doesn't minimally validate.
    return parsed.filter(
      (item): item is QueuedSubmission =>
        !!item &&
        typeof item === "object" &&
        typeof (item as QueuedSubmission).id === "string" &&
        typeof (item as QueuedSubmission).kind === "string" &&
        typeof (item as QueuedSubmission).courseId === "string" &&
        typeof (item as QueuedSubmission).quizIndex === "number",
    );
  } catch {
    return [];
  }
}

function writeQueue(items: QueuedSubmission[]): void {
  try {
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  } catch {
    // Storage full — dropping writes beats crashing the reader.
  }
}

/** Generate a client-side idempotency key. */
export function newSubmissionId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  // Very old browsers: timestamp + random is fine for this purpose.
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Queue a quiz submission made while offline. Dedupes per quiz. */
export function enqueueQuizSubmission(input: {
  courseId: string;
  quizIndex: number;
  answers: number[];
  textAnswers?: string[];
}): QueuedSubmission {
  const entry: QueuedSubmission = {
    id: newSubmissionId(),
    kind: "quiz",
    createdAt: Date.now(),
    attempts: 0,
    ...input,
    textAnswers: input.textAnswers ?? [],
  };
  // One pending attempt per (courseId, quizIndex): a re-submission replaces
  // the queued one — the student refined their answers offline.
  const remaining = readQueue().filter(
    (item) =>
      !(
        item.kind === "quiz" &&
        item.courseId === input.courseId &&
        item.quizIndex === input.quizIndex
      ),
  );
  writeQueue([entry, ...remaining]);
  return entry;
}

/** Snapshot of everything waiting to sync, oldest first. */
export function listQueuedSubmissions(): QueuedSubmission[] {
  return readQueue().sort((a, b) => a.createdAt - b.createdAt);
}

/** Number of submissions waiting to sync. */
export function queuedSubmissionCount(): number {
  return readQueue().length;
}

/** Whether a specific quiz has a submission waiting to sync. */
export function isQuizQueued(courseId: string, quizIndex: number): boolean {
  return readQueue().some(
    (item) =>
      item.kind === "quiz" &&
      item.courseId === courseId &&
      item.quizIndex === quizIndex,
  );
}

/** Remove one queued submission after a successful flush. */
export function dequeueSubmission(id: string): void {
  writeQueue(readQueue().filter((item) => item.id !== id));
}

/** Record a failed flush attempt (kept in queue for the next drain). */
export function markSubmissionFailed(id: string, error: string): void {
  writeQueue(
    readQueue().map((item) =>
      item.id === id
        ? { ...item, attempts: item.attempts + 1, lastError: error }
        : item,
    ),
  );
}

export interface FlushResult {
  flushed: number;
  failed: number;
  remaining: number;
}

/**
 * Drain the queue into Convex via the supplied submit function (the bound
 * api.quizzes.submitQuizSubmitOffline mutation). Each entry is flushed
 * independently: one bad record never blocks the rest. Entries that fail
 * with a permanent error (invalid answer, deleted quiz, …) are kept — the
 * server's idempotency check makes retries safe.
 */
export async function flushQueue(
  submit: (payload: {
    submissionId: string;
    courseId: string;
    quizIndex: number;
    answers: number[];
    textAnswers: string[];
  }) => Promise<unknown>,
): Promise<FlushResult> {
  const queue = listQueuedSubmissions();
  let flushed = 0;
  let failed = 0;
  for (const entry of queue) {
    try {
      await submit({
        submissionId: entry.id,
        courseId: entry.courseId,
        quizIndex: entry.quizIndex,
        answers: entry.answers,
        textAnswers: entry.textAnswers ?? [],
      });
      dequeueSubmission(entry.id);
      flushed += 1;
    } catch (error) {
      failed += 1;
      markSubmissionFailed(
        entry.id,
        error instanceof Error ? error.message : String(error),
      );
    }
  }
  return { flushed, failed, remaining: queuedSubmissionCount() };
}
