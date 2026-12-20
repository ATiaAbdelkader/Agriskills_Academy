import { Loader2 } from "lucide-react";

/**
 * Route-level loading fallback shown while a page (or its data) is loading.
 * Per project convention: spinner, not a skeleton.
 */
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </main>
  );
}
