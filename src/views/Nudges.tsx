import { useQuery } from "@/lib/convex-react-safe";
import { api } from "../convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { Flame, Clock, Zap, Target, BookOpen, Coffee, Bell, TrendingUp, AlertTriangle } from "lucide-react";

const NUDE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  streak: Flame,
  course: BookOpen,
  flashcard: Target,
  quiz: Zap,
  milestone: TrendingUp,
  break: Coffee,
};

const PRIORITY_COLORS: Record<string, string> = {
  high: "bg-destructive/10 border-destructive/30 text-destructive",
  medium: "bg-agri-amber/10 border-agri-amber/30 text-agri-amber",
  low: "bg-agri-green/10 border-agri-green/30 text-agri-green",
};

export default function Nudges() {
  useAuth();
  const nudges = useQuery(api.nudges.myNudges);
  // Derive the summary from the same list so one query feeds both the cards
  // and the list (no second buildNudges run, counts always match).
  const summary = nudges
    ? {
        total: nudges.length,
        high: nudges.filter((n) => n.priority === "high").length,
      }
    : undefined;

  return (
    <div className="min-h-screen bg-background font-mono">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-6 h-6 text-agri-green" />
          <h1 className="text-2xl font-bold tracking-tight">Learning Streaks & Nudges</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Flame className="w-6 h-6 text-agri-amber mx-auto mb-1" />
            <div className="text-2xl font-bold">{summary?.total ?? 0}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Active Nudges</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <AlertTriangle className="w-6 h-6 text-destructive mx-auto mb-1" />
            <div className="text-2xl font-bold">{summary?.high ?? 0}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">High Priority</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-agri-amber mx-auto mb-1" />
            <div className="text-2xl font-bold">{nudges?.length ?? 0}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Suggestions</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Clock className="w-6 h-6 text-agri-sky mx-auto mb-1" />
            <div className="text-2xl font-bold">{new Date().toLocaleDateString("en-US", { weekday: "short" })}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Today</div>
          </div>
        </div>

        {/* Nudges List */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted">
            <h2 className="font-bold text-sm uppercase tracking-wider">Personalized Nudges</h2>
          </div>
          <div className="divide-y divide-border">
            {nudges && nudges.length > 0 ? (
              nudges.map((nudge) => {
                const Icon = NUDE_ICONS[nudge.type] ?? Bell;
                return (
                  <div key={nudge.id} className={`px-4 py-3 flex items-start gap-3 border-l-4 ${PRIORITY_COLORS[nudge.priority] ?? "border-border bg-card"}`}>
                    <Icon className="w-5 h-5 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm">{nudge.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{nudge.message}</div>
                    </div>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground shrink-0">
                      {nudge.type}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="px-4 py-8 text-center text-muted-foreground text-sm">
                No nudges yet. Complete some lessons to get personalized suggestions!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
