"use client";

import { useAuth } from "@/hooks/use-auth";
import { useAuthActions } from "@convex-dev/auth/react";
import { Loader2 } from "lucide-react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";

/**
 * TEMPORARY REVIEW MODE: the sign-in wall is disabled. Any visitor hitting a
 * protected route is silently signed in as a guest (the same anonymous
 * identity the "Continue as guest" button creates), so courses and content
 * can be reviewed end to end without an account.
 *
 * To restore normal auth: delete the autoGuest effect below and the
 * autoGuestFailed branch, reverting this component to a plain redirect to
 * /auth (git history has the original).
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useAuth();
  // During SSR/prerendering, ConvexAuthProvider is not in the tree, so
  // useAuthActions() returns undefined (same guard as use-auth.ts).
  const authActions = useAuthActions();
  const signIn = authActions?.signIn;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const autoGuestStarted = useRef(false);
  const [autoGuestFailed, setAutoGuestFailed] = useState(false);

  // Silently sign the visitor in as a guest — no sign-in screen.
  useEffect(() => {
    if (!isLoading && !isAuthenticated && !autoGuestStarted.current && signIn) {
      autoGuestStarted.current = true;
      signIn("anonymous").catch(() => {
        // Guest sign-in failed — fall back to the normal /auth redirect.
        setAutoGuestFailed(true);
      });
    }
  }, [isLoading, isAuthenticated, signIn]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && (autoGuestFailed || !autoGuestStarted.current)) {
      const returnTo = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
      router.replace(`/auth?returnTo=${encodeURIComponent(returnTo)}`);
    }
  }, [isLoading, isAuthenticated, autoGuestFailed, router, pathname, searchParams]);

  if (isLoading || (autoGuestStarted.current && !autoGuestFailed && !isAuthenticated)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
