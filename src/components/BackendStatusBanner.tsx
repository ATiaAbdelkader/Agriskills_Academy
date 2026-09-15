"use client";

import { useConvexConnectionState } from "convex/react";
import { useEffect, useState } from "react";

/**
 * Surfaces a backend that isn't responding.
 *
 * When the Convex deployment is unreachable — most commonly because it is
 * paused, or because NEXT_PUBLIC_CONVEX_URL points somewhere that doesn't
 * exist — queries stay `undefined` forever and auth actions never resolve.
 * Without this, the app looks like it is loading indefinitely with no clue
 * why. The banner appears only after the WebSocket has been down for a few
 * seconds, so a normal reconnect never flashes it.
 */
export function BackendStatusBanner() {
  const { isWebSocketConnected, hasEverConnected } = useConvexConnectionState();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isWebSocketConnected) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(true), 5000);
    return () => clearTimeout(timer);
  }, [isWebSocketConnected]);

  if (!show) return null;

  const deployment = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-3">
      <div className="pointer-events-auto max-w-2xl rounded border border-amber-500/60 bg-amber-50/95 px-4 py-3 font-mono text-xs leading-relaxed text-amber-900 shadow-lg backdrop-blur">
        <p className="font-semibold">
          [!] backend unreachable — live data cannot load
        </p>
        <p className="mt-1">
          {hasEverConnected
            ? "Connection to the database was lost."
            : "No connection to the database has been established."}{" "}
          Queries stay empty and sign-in never completes until it responds.
          Usual cause: the Convex deployment is <strong>paused</strong> — resume
          it in the Convex dashboard, then reload. Also check that{" "}
          <code>NEXT_PUBLIC_CONVEX_URL</code> is set for this environment.
        </p>
        {deployment && (
          <p className="mt-1 text-amber-700/90">
            target: {deployment.replace(/^https?:\/\//, "")}
          </p>
        )}
      </div>
    </div>
  );
}
