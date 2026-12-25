"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useMutation } from "@/lib/convex-react-safe";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import {
  flushQueue,
  queuedSubmissionCount,
  type FlushResult,
} from "@/lib/offline-queue";
import { toast } from "sonner";

/**
 * Queued journal entries flush through the same create mutation as online
 * saves; the queue's submission id travels as `clientRef` so the server can
 * dedupe replayed flushes (fieldJournal.create).
 */

interface OfflineSyncValue {
  /** Submissions waiting to sync. */
  pendingCount: number;
  /** Whether the browser currently reports being offline. */
  isOffline: boolean;
  /** Try to drain the queue now (also runs automatically on reconnect). */
  flushNow: () => Promise<FlushResult | null>;
}

const OfflineSyncContext = createContext<OfflineSyncValue>({
  pendingCount: 0,
  isOffline: false,
  flushNow: async () => null,
});

/**
 * Background sync for the offline submission queue (src/lib/offline-queue.ts).
 *
 * Mounts once in ClientProviders. Drains queued quiz submissions when the
 * browser comes back online (plus a periodic safety sweep and on mount, so
 * submissions queued in a previous session also sync). Each flush is
 * idempotent server-side (submissionId), so aggressive retries are safe.
 */
export function OfflineSyncProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const submitQuiz = useMutation(api.quizzes.submitQuiz);
  const createJournalEntry = useMutation(api.fieldJournal.create);
  const [pendingCount, setPendingCount] = useState(0);
  const [isOffline, setIsOffline] = useState(
    () => typeof window !== "undefined" && !window.navigator.onLine,
  );
  const flushingRef = useRef(false);

  const flushNow = useCallback(async (): Promise<FlushResult | null> => {
    if (flushingRef.current) return null;
    if (typeof window !== "undefined" && !window.navigator.onLine) return null;
    if (!queuedSubmissionCount()) return null;
    flushingRef.current = true;
    try {
      const result = await flushQueue(async (payload) => {
        if (payload.kind === "quiz") {
          await submitQuiz({
            courseId: payload.courseId as never,
            quizIndex: payload.quizIndex,
            answers: payload.answers,
            textAnswers: payload.textAnswers,
            submissionId: payload.submissionId,
          });
        } else {
          await createJournalEntry({
            ...payload.entry,
            clientRef: payload.submissionId,
          });
        }
      });
      setPendingCount(result.remaining);
      if (result.flushed > 0) {
        toast.success(
          result.flushed === 1
            ? "Offline submission synced."
            : `${result.flushed} offline submissions synced.`,
        );
      }
      return result;
    } catch {
      // Per-entry failures are handled inside flushQueue; a throw here means
      // the mutation hook itself is unavailable (e.g. signed out).
      return null;
    } finally {
      flushingRef.current = false;
    }    }, [submitQuiz, createJournalEntry]);

  // Count whatever is queued as soon as we mount (client-only).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time count read from the local queue on mount
    setPendingCount(queuedSubmissionCount());
  }, []);

  // Drain a previous session's queue once auth has resolved.
  useEffect(() => {
    if (isLoading || !isAuthenticated) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- drain the offline queue once auth resolves
    void flushNow();
  }, [isAuthenticated, isLoading, flushNow]);

  // Reconnect + periodic safety sweep.
  useEffect(() => {
    const goOnline = () => {
      setIsOffline(false);
      void flushNow();
    };
    const goOffline = () => setIsOffline(true);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    const timer = window.setInterval(() => {
      void flushNow();
    }, 60_000);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
      window.clearInterval(timer);
    };
  }, [flushNow]);

  const value: OfflineSyncValue = {
    pendingCount,
    isOffline,
    flushNow,
  };

  return (
    <OfflineSyncContext.Provider value={value}>
      {children}
    </OfflineSyncContext.Provider>
  );
}

/** Access the offline sync state (pending count, connectivity, manual flush). */
export function useOfflineSync(): OfflineSyncValue {
  return useContext(OfflineSyncContext);
}
