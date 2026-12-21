"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "@/lib/convex-react-safe";
import { formatSession } from "@/lib/format";
import { Loader2 } from "lucide-react";

/**
 * Read-only view of the admin audit log: who changed what, and when.
 * Shows the newest 100 entries.
 */
export function AuditTab() {
  const logs = useQuery(api.audit.list, { limit: 100 });

  if (logs === undefined) {
    return (
      <div className="flex items-center justify-center border border-border bg-muted/30 py-12 text-muted-foreground">
        <Loader2 className="mr-2 size-4 animate-spin" />
        loading audit log…
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="border border-border bg-muted/30 px-4 py-10 text-center text-xs text-muted-foreground">
        No admin actions recorded yet.
      </div>
    );
  }

  return (
    <div className="border border-border bg-card">
      <div className="grid grid-cols-[10rem_12rem_1fr_8rem] items-center gap-3 border-b border-border bg-muted px-4 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>time</span>
        <span>action</span>
        <span>target / details</span>
        <span>actor</span>
      </div>
      <div className="divide-y divide-border">
        {logs.map((log) => (
          <div
            key={log._id}
            className="grid grid-cols-[10rem_12rem_1fr_8rem] items-center gap-3 px-4 py-2 text-xs"
          >
            <span className="font-mono text-[11px] text-muted-foreground">
              {formatSession(log.createdAt)}
            </span>
            <span className="font-mono text-term-green">{log.action}</span>
            <span className="truncate text-muted-foreground">
              <span className="text-foreground">{log.targetType}</span>
              {log.targetId ? ` · ${log.targetId}` : ""}
              {log.details ? ` — ${log.details}` : ""}
            </span>
            <span className="truncate">{log.actorName}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
