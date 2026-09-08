/**
 * Parsing helpers for the Crop Doctor vision diagnosis (cropDoctorVision.ts).
 * Kept dependency-free so the model-output handling can be unit tested
 * without running a Convex action or calling any AI service.
 *
 * The vision model is asked for strict JSON, but real models drift: they wrap
 * JSON in markdown fences, add commentary, or answer in prose. These helpers
 * degrade gracefully — a bad reply yields a usable "needs review" diagnosis
 * instead of a thrown error.
 */

export type Severity = "low" | "medium" | "high";

export type VisionDiagnosis = {
  diagnosis: string;
  confidence: number;
  severity: Severity;
  treatment: string;
  relatedCourseSlug: string;
};

export const SEVERITY_RANK: Record<Severity, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

/** Safest course to point a student at when nothing better matched. */
export const DEFAULT_RELATED_COURSE = "crop-protection";

/**
 * Pick the related course whose slug (and slug words) overlap most with the
 * AI's named problem area. Ties resolve to the earliest match so the result
 * is deterministic. Falls back to DEFAULT_RELATED_COURSE, then to the first
 * valid slug, when nothing overlaps at all.
 */
export function matchRelatedCourse(
  category: string | undefined,
  validSlugs: readonly string[],
): string {
  if (validSlugs.length === 0) return DEFAULT_RELATED_COURSE;
  if (!validSlugs.includes(DEFAULT_RELATED_COURSE)) {
    // Caller supplied an unexpected slug list — keep the result inside it.
    if (!category) return validSlugs[0];
  }
  const haystack = (category ?? "").toLowerCase();
  if (!haystack) {
    return validSlugs.includes(DEFAULT_RELATED_COURSE)
      ? DEFAULT_RELATED_COURSE
      : validSlugs[0];
  }
  const words = new Set(
    haystack
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3),
  );
  let best = validSlugs.includes(DEFAULT_RELATED_COURSE)
    ? DEFAULT_RELATED_COURSE
    : validSlugs[0];
  let bestScore = 0;
  for (const slug of validSlugs) {
    const slugWords = slug.toLowerCase().split(/[^a-z0-9]+/);
    let score = slugWords.some((w) => w && haystack.includes(w)) ? 1 : 0;
    for (const w of slugWords) {
      if (w.length > 3 && words.has(w)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = slug;
    }
  }
  return best;
}

function clampConfidence(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return 45;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function clean(value: unknown, fallback: string, maxLength: number): string {
  const s = typeof value === "string" ? value.trim() : "";
  if (!s) return fallback;
  return s.length > maxLength ? `${s.slice(0, maxLength - 1)}…` : s;
}

function asSeverity(value: unknown): Severity {
  return value === "low" || value === "high" ? value : "medium";
}

/**
 * Extract the first balanced JSON object from a model reply, tolerating
 * markdown fences and surrounding commentary. Returns null when the reply
 * contains no object at all (pure prose → caller keeps the raw text).
 */
export function extractJsonObject(raw: string): Record<string, unknown> | null {
  const start = raw.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < raw.length; i++) {
    const ch = raw[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        try {
          const parsed: unknown = JSON.parse(raw.slice(start, i + 1));
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            return parsed as Record<string, unknown>;
          }
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

/**
 * Turn a raw vision-model reply into a typed diagnosis. If the reply is not
 * JSON, the whole text is kept as the assessment so the student still sees
 * what the model said. Fields are clamped and defaulted — never trusted.
 */
export function parseVisionDiagnosis(
  raw: string,
  validSlugs: readonly string[],
): VisionDiagnosis {
  const obj = extractJsonObject(raw);
  const problemArea =
    obj && typeof obj["relatedCourseCategory"] === "string"
      ? (obj["relatedCourseCategory"] as string)
      : undefined;
  // No JSON at all: keep the model's prose as the assessment so the student
  // still sees what the model said, rather than discarding it.
  const diagnosisFallback = obj
    ? "Needs review — the AI photo analysis was inconclusive"
    : raw.trim() || "Needs review — the AI photo analysis was inconclusive";
  return {
    diagnosis: clean(obj?.["diagnosis"], diagnosisFallback, 140),
    confidence: clampConfidence(obj?.["confidence"]),
    severity: asSeverity(obj?.["severity"]),
    treatment: clean(
      obj?.["treatment"],
      "Compare the symptoms against the module material and describe what you see in more detail.",
      1200,
    ),
    relatedCourseSlug: matchRelatedCourse(problemArea, validSlugs),
  };
}
