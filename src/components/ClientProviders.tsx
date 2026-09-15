"use client";

import { BackendStatusBanner } from "@/components/BackendStatusBanner";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { OfflineSyncProvider } from "@/components/OfflineSyncProvider";
import { PrerenderSafe } from "@/components/PrerenderSafe";
import { I18nProvider } from "@/lib/i18n/provider";
import { ReactNode } from "react";
import { Toaster } from "sonner";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <PrerenderSafe>
      <ConvexClientProvider>
        <I18nProvider>
          <OfflineSyncProvider>
            {children}
            <BackendStatusBanner />
            <Toaster />
          </OfflineSyncProvider>
        </I18nProvider>
      </ConvexClientProvider>
    </PrerenderSafe>
  );
}
