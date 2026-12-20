/**
 * Offline submission queue — the write side of offline support.
 *
 * Reading offline was already handled (src/lib/offline.ts saves course
 * content to localStorage). This module handles WRITES: quiz submissions
 * and field-journal entries made while offline are queued durably in
 * localStorage, then flushed to Convex by the sync engine
 * (OfflineSyncProvider) when connectivity returns. Nothing a student does
 * in the field is lost anymore.
 *
 * Design notes:
 * - Idempotency: each submission gets a client-generated id (crypto.randomUUID)
 *   that is sent to the server as part of the mutation, so a replayed flush
 *   can never double-count an attempt or duplicate a journal entry.
 * - Dedupe: re-submitting the same quiz replaces the queued attempt (the
 *   student changed their answers before regaining signal). Journal entries
 *   are independent records, so each save enqueues a new item.
 * - Resilience: corrupt localStorage entries are dropped, never thrown.
 */

export type QueuedSubmissionKind = "quiz" | "journal";

/** Journal entry payload, mirroring api.fieldJournal.create args. */
export interface JournalEntryInput {
  title: string;
  location: string;
  date: number;
  soilType?: string;
  moisture?: number;
  temperature?: number;
  ph?: number;
  notes: string;
  cropStage?: string;
  weather?: string;
  actions?: string[];
}

interface QueuedSubmissionBase {
  /** Client-generated unique id (uuid) — the idempotency key. */
  id: string;
  kind: QueuedSubmissionKind;
  createdAt: number;
  attempts: number; // flush attempts so far (informational)
  lastError?: string;
}

export interface QueuedQuizSubmission extends QueuedSubmissionBase {
  kind: "quiz";
  /** quiz payload */
  courseId: string;
  quizIndex: number;
  answers: number[];
  textAnswers?: string[];
}

export interface QueuedJournalSubmission extends QueuedSubmissionBase {
  kind: "journal";
  entry: JournalEntryInput;
}

export type QueuedSubmission = QueuedQuizSubmission | QueuedJournalSubmission;

/** Clean payload handed to the flush submitter, discriminated by kind. */
export type FlushPayload =
  | {
      kind: "quiz";
      submissionId: string;
      courseId: string;
      quizIndex: number;
      answers: number[];
      textAnswers: string[];
    }
  | {
      kind: "journal";
      submissionId: string;
      entry: JournalEntryInput;
    };

const QUEUE_KEY = "agriskills:offline-submissions";

function isValidSubmission(item: unknown): item is QueuedSubmission {
  if (!item || typeof item !== "object") return false;
  const s = item as Partial<QueuedSubmission>;
  if (
    typeof s.id !== "string" ||
    typeof s.kind !== "string" ||
    typeof s.createdAt !== "number"
  ) {
    return false;
  }
  if (s.kind === "quiz") {
    const q = s as Partial<QueuedQuizSubmission>;
    return (
      typeof q.courseId === "string" &&
      typeof q.quizIndex === "number" &&
      Array.isArray(q.answers)
    );
  }
  if (s.kind === "journal") {
    const j = s as Partial<QueuedJournalSubmission>;
    const e = j.entry;
    return (
      !!e &&
      typeof e === "object" &&
      typeof e.title === "string" &&
      typeof e.location === "string" &&
      typeof e.notes === "string" &&
      typeof e.date === "number"
    );
  }
  return false;
}

function readQueue(): QueuedSubmission[] {
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    // Drop anything that doesn't validate.
    return parsed.filter(isValidSubmission);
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
}): QueuedQuizSubmission {
  const entry: QueuedQuizSubmission = {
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

/**
 * Queue a field-journal entry created while offline. Entries are
 * independent records, so every save enqueues a new item; the server-side
 * clientRef check makes replayed flushes idempotent.
 */
export function enqueueJournalEntry(
  entry: JournalEntryInput,
): QueuedJournalSubmission {
  const item: QueuedJournalSubmission = {
    id: newSubmissionId(),
    kind: "journal",
    createdAt: Date.now(),
    attempts: 0,
    entry,
  };
  writeQueue([item, ...readQueue()]);
  return item;
}

/** Snapshot of everything waiting to sync, oldest first. */
export function listQueuedSubmissions(): QueuedSubmission[] {
  return readQueue().sort((a, b) => a.createdAt - b.createdAt);
}

/** Number of submissions waiting to sync. */
export function queuedSubmissionCount(): number {
  return readQueue().length;
}

/** Return the pending offline submission for one quiz, if any. */
export function getQueuedQuizSubmission(
  courseId: string,
  quizIndex: number,
): QueuedQuizSubmission | undefined {
  return readQueue().find(
    (item): item is QueuedQuizSubmission =>
      item.kind === "quiz" &&
      item.courseId === courseId &&
      item.quizIndex === quizIndex,
  );
}

/** Whether a specific quiz has a submission waiting to sync. */
export function isQuizQueued(courseId: string, quizIndex: number): boolean {
  return getQueuedQuizSubmission(courseId, quizIndex) !== undefined;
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
 * Drain the queue. Each entry is flushed independently: one bad record
 * never blocks the rest. Entries that fail are kept — server-side
 * idempotency (quizzes: submissionId; journal: clientRef) makes retries
 * safe.
 */
export async function flushQueue(
  submit: (payload: FlushPayload) => Promise<unknown>,
): Promise<FlushResult> {
  const queue = listQueuedSubmissions();
  let flushed = 0;
  let failed = 0;
  for (const entry of queue) {
    try {
      if (entry.kind === "quiz") {
        await submit({
          kind: "quiz",
          submissionId: entry.id,
          courseId: entry.courseId,
          quizIndex: entry.quizIndex,
          answers: entry.answers,
          textAnswers: entry.textAnswers ?? [],
        });
      } else {
        await submit({
          kind: "journal",
          submissionId: entry.id,
          entry: entry.entry,
        });
      }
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
