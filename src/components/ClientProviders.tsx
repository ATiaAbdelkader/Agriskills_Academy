"use client";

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
            <Toaster />
          </OfflineSyncProvider>
        </I18nProvider>
      </ConvexClientProvider>
    </PrerenderSafe>
  );
}
