"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { reportError } from "@/lib/error-report";

/**
 * Route-level error boundary. Catches errors thrown while rendering any route
 * under the root layout, so a single failing page never blanks the whole app.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, "route");
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-destructive/10">
          <AlertTriangle className="size-7 text-destructive" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred while rendering this page. You can try
          again or head back home.
        </p>
        {error.digest ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground/70">
            ref: {error.digest}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={reset} size="sm" className="cursor-pointer gap-1.5 rounded-xl">
            <RotateCcw className="size-3.5" />
            Try again
          </Button>
          <Button asChild variant="outline" size="sm" className="cursor-pointer rounded-xl">
            <Link href="/" className="gap-1.5">
              <Home className="size-3.5" />
              Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
