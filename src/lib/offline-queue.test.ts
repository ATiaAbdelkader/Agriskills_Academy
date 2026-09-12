/**
 * Unit tests for the offline submission queue. localStorage is stubbed with
 * an in-memory map (same pattern as offline.test.ts) so enqueue/dedupe/
 * flush behavior is verified without a browser.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  dequeueSubmission,
  enqueueJournalEntry,
  enqueueQuizSubmission,
  flushQueue,
  isQuizQueued,
  listQueuedSubmissions,
  markSubmissionFailed,
  queuedSubmissionCount,
  type FlushPayload,
  type QueuedJournalSubmission,
} from "./offline-queue";

const store = new Map<string, string>();

vi.stubGlobal("window", {
  localStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  },
});
vi.stubGlobal("crypto", {
  randomUUID: () => `uuid-${Math.random().toString(36).slice(2, 10)}`,
});

beforeEach(() => {
  store.clear();
});

function quiz(courseId: string, quizIndex: number, answers: number[] = [0]) {
  return { courseId, quizIndex, answers, textAnswers: [] as string[] };
}

function journalEntry(title = "Compost turn") {
  return {
    title,
    location: "Plot 4",
    date: Date.now(),
    notes: "Turned the heap, added dry matter.",
    moisture: 40,
  };
}

describe("enqueueQuizSubmission", () => {
  it("queues a submission and reports count", () => {
    enqueueQuizSubmission(quiz("c1", 0));
    expect(queuedSubmissionCount()).toBe(1);
    expect(isQuizQueued("c1", 0)).toBe(true);
  });

  it("re-submission replaces the queued attempt for the same quiz", () => {
    enqueueQuizSubmission(quiz("c1", 0, [0]));
    enqueueQuizSubmission(quiz("c1", 0, [1]));
    expect(queuedSubmissionCount()).toBe(1);
    const [entry] = listQueuedSubmissions();
    expect(entry.kind).toBe("quiz");
    if (entry.kind !== "quiz") throw new Error("expected quiz");
    expect(entry.answers).toEqual([1]);
  });

  it("keeps submissions for different quizzes separate", () => {
    enqueueQuizSubmission(quiz("c1", 0));
    enqueueQuizSubmission(quiz("c1", 1));
    enqueueQuizSubmission(quiz("c2", 0));
    expect(queuedSubmissionCount()).toBe(3);
  });

  it("assigns unique ids", () => {
    const a = enqueueQuizSubmission(quiz("c1", 0));
    const b = enqueueQuizSubmission(quiz("c1", 1));
    expect(a.id).not.toBe(b.id);
  });
});

describe("enqueueJournalEntry", () => {
  it("queues a journal entry alongside quiz submissions", () => {
    enqueueQuizSubmission(quiz("c1", 0));
    const j = enqueueJournalEntry(journalEntry());
    expect(queuedSubmissionCount()).toBe(2);
    expect(j.kind).toBe("journal");
    expect(isQuizQueued("c1", 0)).toBe(true); // quiz dedupe unaffected
  });

  it("each save enqueues a new independent entry", () => {
    enqueueJournalEntry(journalEntry("First"));
    enqueueJournalEntry(journalEntry("Second"));
    const items = listQueuedSubmissions();
    expect(items).toHaveLength(2);
    expect(items.filter((i) => i.kind === "journal")).toHaveLength(2);
    const titles = items
      .filter((i): i is QueuedJournalSubmission => i.kind === "journal")
      .map((i) => i.entry.title);
    expect(titles).toContain("First");
    expect(titles).toContain("Second");
  });
});

describe("flushQueue", () => {
  it("flushes everything and empties the queue", async () => {
    enqueueQuizSubmission(quiz("c1", 0));
    enqueueQuizSubmission(quiz("c1", 1));
    const submit = vi.fn().mockResolvedValue(undefined);
    const result = await flushQueue(submit);
    expect(result).toEqual({ flushed: 2, failed: 0, remaining: 0 });
    expect(submit).toHaveBeenCalledTimes(2);
    expect(submit.mock.calls[0][0].submissionId).toBeTruthy();
  });

  it("dispatches quiz and journal payloads with the right shapes", async () => {
    enqueueQuizSubmission(quiz("c1", 0));
    enqueueJournalEntry(journalEntry("Mulching"));
    const payloads: FlushPayload[] = [];
    await flushQueue(async (p) => {
      payloads.push(p);
    });
    expect(payloads).toHaveLength(2);
    const quizPayload = payloads.find((p) => p.kind === "quiz");
    const journalPayload = payloads.find((p) => p.kind === "journal");
    expect(quizPayload).toMatchObject({
      kind: "quiz",
      courseId: "c1",
      quizIndex: 0,
    });
    expect(journalPayload).toMatchObject({
      kind: "journal",
      entry: { title: "Mulching", location: "Plot 4" },
    });
    // The flush payload's id doubles as the server idempotency key.
    expect(journalPayload?.submissionId).toBeTruthy();
    expect(queuedSubmissionCount()).toBe(0);
  });

  it("one failing submission does not block the rest", async () => {
    enqueueQuizSubmission(quiz("c1", 0));
    await new Promise((r) => setTimeout(r, 5)); // distinct createdAt
    enqueueQuizSubmission(quiz("c1", 1));
    const submit = vi
      .fn()
      .mockRejectedValueOnce(new Error("quiz deleted"))
      .mockResolvedValueOnce(undefined);
    const result = await flushQueue(submit);
    expect(result.flushed).toBe(1);
    expect(result.failed).toBe(1);
    expect(result.remaining).toBe(1);
    const [kept] = listQueuedSubmissions();
    if (kept.kind !== "quiz") throw new Error("expected quiz");
    expect(kept.quizIndex).toBe(0);
    expect(kept.attempts).toBe(1);
    expect(kept.lastError).toBe("quiz deleted");
  });

  it("a failed journal entry stays queued and can flush later", async () => {
    enqueueJournalEntry(journalEntry("Offline save"));
    const failing = vi.fn().mockRejectedValue(new Error("network"));
    const first = await flushQueue(failing);
    expect(first.flushed).toBe(0);
    expect(first.failed).toBe(1);
    expect(queuedSubmissionCount()).toBe(1);
    const succeeding = vi.fn().mockResolvedValue(undefined);
    const second = await flushQueue(succeeding);
    expect(second.flushed).toBe(1);
    expect(queuedSubmissionCount()).toBe(0);
  });

  it("retries are safe — failed entry can be flushed later", async () => {
    enqueueQuizSubmission(quiz("c1", 0));
    const failing = vi.fn().mockRejectedValue(new Error("offline"));
    await flushQueue(failing);
    const succeeding = vi.fn().mockResolvedValue(undefined);
    const result = await flushQueue(succeeding);
    expect(result.flushed).toBe(1);
    expect(queuedSubmissionCount()).toBe(0);
  });

  it("flushes oldest first across kinds", async () => {
    enqueueQuizSubmission(quiz("c1", 0));
    // Force a later timestamp.
    await new Promise((r) => setTimeout(r, 5));
    enqueueJournalEntry(journalEntry("Later entry"));
    const order: string[] = [];
    await flushQueue(async (p) => {
      order.push(p.kind);
    });
    expect(order).toEqual(["quiz", "journal"]);
  });
});

describe("resilience", () => {
  it("survives corrupt stored data", () => {
    store.set("agriskills:offline-submissions", "{{{not json");
    expect(queuedSubmissionCount()).toBe(0);
    enqueueQuizSubmission(quiz("c1", 0));
    expect(queuedSubmissionCount()).toBe(1);
  });

  it("drops malformed entries on read", () => {
    store.set(
      "agriskills:offline-submissions",
      JSON.stringify([
        { id: "x", kind: "quiz", courseId: "c1", quizIndex: 0, createdAt: 1, answers: [0] },
        { garbage: true },
        null,
        { id: "y", kind: "quiz", courseId: "c2", quizIndex: 0, answers: [0] },
        { id: 42, kind: "quiz", courseId: "c2", quizIndex: "no", createdAt: 3, answers: [] },
      ]),
    );
    const items = listQueuedSubmissions();
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("x");
  });

  it("drops journal entries missing required fields", () => {
    store.set(
      "agriskills:offline-submissions",
      JSON.stringify([
        { id: "j1", kind: "journal", createdAt: 1, entry: { title: "no location or notes" } },
        { id: "j2", kind: "journal", createdAt: 2, entry: journalEntry() },
      ]),
    );
    const items = listQueuedSubmissions();
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("j2");
  });

  it("dequeue removes only the target entry", () => {
    const a = enqueueQuizSubmission(quiz("c1", 0));
    const b = enqueueQuizSubmission(quiz("c1", 1));
    dequeueSubmission(a.id);
    expect(listQueuedSubmissions().map((i) => i.id)).toEqual([b.id]);
  });

  it("markSubmissionFailed records the error", () => {
    const a = enqueueQuizSubmission(quiz("c1", 0));
    markSubmissionFailed(a.id, "boom");
    const [entry] = listQueuedSubmissions();
    expect(entry.attempts).toBe(1);
    expect(entry.lastError).toBe("boom");
  });
});
