"use client";

import { useEffect } from "react";

/**
 * Registers /sw.js (the PWA service worker) once, in production only.
 *
 * Without this the service worker file ships but is never installed, so the
 * offline-cache and installability claims are not true. Registering in
 * production only keeps the dev server free of stale-cache headaches.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Registration failed (e.g. unsupported origin) — the app still
        // works online, so this is non-fatal.
      });
    };

    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
}
