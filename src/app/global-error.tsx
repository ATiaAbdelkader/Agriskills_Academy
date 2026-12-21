"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/error-report";

/**
 * Last-resort error boundary: catches errors thrown in the root layout itself.
 * It replaces the root layout, so it must render its own <html>/<body> and
 * cannot rely on Tailwind or app providers — inline styles only.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, "global");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
          background: "#faf9f5",
          color: "#1f2a1f",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 420,
              textAlign: "center",
              border: "1px solid #d8d4c8",
              borderRadius: 16,
              padding: 32,
              background: "#ffffff",
            }}
          >
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
              Something went wrong
            </h1>
            <p style={{ marginTop: 8, fontSize: 14, color: "#5a6157" }}>
              A critical error occurred while loading the app.
            </p>
            {error.digest ? (
              <p
                style={{
                  marginTop: 8,
                  fontSize: 12,
                  color: "#8a9187",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                ref: {error.digest}
              </p>
            ) : null}
            <button
              onClick={reset}
              style={{
                marginTop: 20,
                padding: "8px 16px",
                borderRadius: 10,
                border: "none",
                background: "#2f6b3a",
                color: "#ffffff",
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
