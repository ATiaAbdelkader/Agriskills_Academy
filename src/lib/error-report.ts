/**
 * Minimal client-side error reporter.
 *
 * Logs to the console and, when running in the browser, sends a small JSON
 * payload to /api/errors so server logs capture real user failures. This is a
 * dependency-free stand-in for a hosted error-tracking service.
 */
export function reportError(error: Error & { digest?: string }, context?: string) {
  const payload = {
    message: error?.message ?? String(error),
    digest: error?.digest,
    stack: error?.stack,
    context,
    url: typeof window !== "undefined" ? window.location.href : undefined,
    at: new Date().toISOString(),
  };

  console.error("[error]", payload);

  if (typeof window === "undefined") return;
  try {
    void fetch("/api/errors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Reporting must never throw.
  }
}
