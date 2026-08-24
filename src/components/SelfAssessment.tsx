"use client";
import { useState } from "react";
import type { Competency, CompetencyLevel } from "@/lib/competencies";
import { getLevelLabel, getLevelColor, getAssessmentIcon } from "@/lib/competencies";
import { CheckCircle2, Circle, ArrowRight } from "lucide-react";

interface SelfAssessmentProps {
  competencies: Competency[];
  onComplete: (results: Record<string, CompetencyLevel>) => void;
}

/**
 * Self-Assessment Checklist
 * 
 * Students rate their confidence in each competency.
 * This helps identify learning gaps and personalize their path.
 * 
 * Based on the "learning-based competence" approach:
 * - Students reflect on what they CAN DO
 * - Not what they've memorized
 * - Builds metacognition (awareness of own learning)
 */
export function SelfAssessment({ competencies, onComplete }: SelfAssessmentProps) {
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState<Record<string, CompetencyLevel>>({});

  const comp = competencies[current];
  const isLast = current >= competencies.length - 1;
  const progress = ((current + 1) / competencies.length) * 100;

  const handleSelect = (level: CompetencyLevel) => {
    if (!comp) return;
    setResults((prev) => ({ ...prev, [comp.id]: level }));
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(results);
    } else {
      setCurrent((c) => c + 1);
    }
  };

  const currentLevel = comp ? results[comp.id] : undefined;

  if (!comp) return null;

  return (
    <div className="mx-auto max-w-lg">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Question {current + 1} of {competencies.length}
          </span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-muted">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-agri-green to-agri-leaf transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Competency card */}
      <div className="rounded-2xl border border-border/60 bg-card p-6">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-md bg-agri-green/10 px-2 py-0.5 text-[10px] font-medium capitalize text-agri-green">
            {comp.category}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight">
          {comp.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {comp.description}
        </p>

        {/* Assessment methods hint */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {comp.assessmentMethods.map((method) => (
            <span
              key={method}
              className="flex items-center gap-1 rounded-lg bg-muted/50 px-2 py-1 text-[11px] text-muted-foreground"
            >
              {getAssessmentIcon(method)} {method.replace("_", " ")}
            </span>
          ))}
        </div>

        {/* Self-rating question */}
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">
            How confident are you in this competency?
          </p>
          <div className="space-y-2">
            {([0, 1, 2, 3, 4, 5] as CompetencyLevel[]).map((level) => (
              <button
                key={level}
                onClick={() => handleSelect(level)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                  currentLevel === level
                    ? "border-agri-green/40 bg-agri-green/5"
                    : "border-border/40 hover:border-border/60 hover:bg-accent/30"
                }`}
              >
                {currentLevel === level ? (
                  <CheckCircle2 className="size-5 shrink-0 text-agri-green" />
                ) : (
                  <Circle className="size-5 shrink-0 text-muted-foreground/30" />
                )}
                <div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${getLevelColor(level)}`}
                  >
                    Level {level}
                  </span>
                  <span className="ml-2 text-sm font-medium">
                    {getLevelLabel(level)}
                  </span>
                </div>
                <div className="ml-auto text-xs text-muted-foreground">
                  {level === 0 && "Haven't started"}
                  {level === 1 && "Exposed to it"}
                  {level === 2 && "Can explain it"}
                  {level === 3 && "Can do with help"}
                  {level === 4 && "Can do independently"}
                  {level === 5 && "Can teach others"}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="rounded-xl px-4 py-2 text-sm text-muted-foreground transition-all hover:bg-accent disabled:opacity-30"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentLevel === undefined}
          className="flex items-center gap-1.5 rounded-xl bg-agri-green px-4 py-2 text-sm font-medium text-white transition-all hover:bg-agri-green/90 disabled:opacity-30"
        >
          {isLast ? "Complete Assessment" : "Next"}
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
