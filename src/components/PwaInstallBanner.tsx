"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Download, X, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if already dismissed
    try {
      if (localStorage.getItem("agriskills-pwa-dismissed") === "true") {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time localStorage read on mount
        setDismissed(true);
        return;
      }
    } catch {
      // ignore
    }

    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show banner after a short delay
      setTimeout(() => setShowBanner(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const handleDismiss = useCallback(() => {
    setShowBanner(false);
    setDismissed(true);
    try {
      localStorage.setItem("agriskills-pwa-dismissed", "true");
    } catch {
      // ignore
    }
  }, []);

  if (!showBanner || dismissed || !deferredPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 sm:left-auto sm:right-6 sm:max-w-sm">
      <div className="rounded-2xl border border-agri-green/20 bg-card p-4 shadow-lg shadow-black/[0.06]">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-agri-green/10">
            <Smartphone className="size-5 text-agri-green" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Install AgriSkills</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              Add to your home screen for offline access and a native app experience.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Button
                size="sm"
                className="gap-1.5 rounded-xl text-xs"
                onClick={handleInstall}
              >
                <Download className="size-3.5" />
                Install
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-xs text-muted-foreground"
                onClick={handleDismiss}
              >
                Not now
              </Button>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="shrink-0 p-1 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
