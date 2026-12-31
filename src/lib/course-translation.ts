/**
 * AI course-content translation helpers.
 *
 * Course content is stored as structured blocks; translation must preserve
 * the exact structure so quizzes stay gradeable. The pattern: flatten a
 * scope (course metadata or one module) into `path<TAB>text` lines, send
 * only those lines to the model, then merge the translated lines back by
 * path. Every merge goes through guards — if the model drops, adds, or
 * empties a translation, the original English text is kept instead. The
 * merged document always has the source shape exactly (same block types,
 * same option counts), so quiz answerIndex values stay valid.
 */

// Relative imports only: this module is bundled both by the Next.js client
// and by Convex actions, and Convex's bundler does not resolve "@/" aliases.
import type { ContentBlock, CourseModule } from "../convex/schema";
import { AVAILABLE_LOCALES, type Locale } from "./i18n/translations";

export const TRANSLATABLE_LOCALES = AVAILABLE_LOCALES.filter(
  (locale) => locale !== "en",
);

/** Flatten result: ordered list of path→text pairs. */
export interface FlatLines {
  lines: { path: string; text: string }[];
}

/** Merge result: translated doc plus the paths where the original was kept. */
export interface MergeResult<T> {
  doc: T;
  /** paths where a translation existed but was unusable (original kept) */
  fallbacks: string[];
}

const isNonEmptyString = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;

/**
 * Resolve one translated string. Key absent → original, no complaint
 * (the model legitimately returns fewer lines for e.g. URLs). Key present
 * but empty → original + fallback logged.
 */
function mergeText(
  map: Map<string, string>,
  path: string,
  original: string,
  fallbacks: string[],
): string {
  if (!map.has(path)) return original;
  const value = map.get(path);
  if (!isNonEmptyString(value)) {
    fallbacks.push(path);
    return original;
  }
  // Strip control characters (prompt artifacts), trim.
  const cleaned = value
    // eslint-disable-next-line no-control-regex -- intentionally matching control characters to strip them
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim();
  if (!cleaned) {
    fallbacks.push(path);
    return original;
  }
  return cleaned;
}

/** Optional-string variant: returns undefined when the original was absent. */
function mergeOptionalText(
  map: Map<string, string>,
  path: string,
  original: string | undefined,
  fallbacks: string[],
): string | undefined {
  if (original === undefined && !map.has(path)) return undefined;
  return mergeText(map, path, original ?? "", fallbacks);
}

/** Flatten course metadata (title / description / category). */
export function flattenCourseMeta(course: {
  title: string;
  description?: string;
  category?: string;
}): FlatLines {
  const lines: { path: string; text: string }[] = [
    { path: "title", text: course.title },
  ];
  if (course.description) {
    lines.push({ path: "description", text: course.description });
  }
  if (course.category) {
    lines.push({ path: "category", text: course.category });
  }
  return { lines };
}

/** Merge translated course metadata back onto the original. */
export function mergeCourseMeta(
  original: { title: string; description?: string; category?: string },
  translations: Record<string, string>,
): MergeResult<{ title: string; description?: string; category?: string }> {
  const map = new Map(Object.entries(translations));
  const fallbacks: string[] = [];
  return {
    doc: {
      title: mergeText(map, "title", original.title, fallbacks),
      description: mergeOptionalText(
        map,
        "description",
        original.description,
        fallbacks,
      ),
      category: mergeOptionalText(
        map,
        "category",
        original.category,
        fallbacks,
      ),
    },
    fallbacks,
  };
}

/** Flatten one course module (title, objectives, every content block). */
export function flattenModule(module: CourseModule): FlatLines {
  const lines: { path: string; text: string }[] = [
    { path: "title", text: module.title },
  ];
  module.objectives?.forEach((objective, i) =>
    lines.push({ path: `objective:${i}`, text: objective }),
  );
  module.content.forEach((block, bi) => {
    if (block.type === "resources") {
      // URLs stay untranslated; only the title and item labels go.
      if (block.title !== undefined) {
        lines.push({ path: `block:${bi}:title`, text: block.title });
      }
      block.items.forEach((item, i) =>
        lines.push({ path: `block:${bi}:item:${i}:label`, text: item.label }),
      );
      return;
    }
    if (block.type === "video") {
      if (block.caption !== undefined) {
        lines.push({ path: `block:${bi}:caption`, text: block.caption });
      }
      if (block.summary !== undefined) {
        lines.push({ path: `block:${bi}:summary`, text: block.summary });
      }
      return;
    }
    if (block.type === "quiz") {
      lines.push({ path: `block:${bi}:title`, text: block.title });
      if (block.instructions !== undefined) {
        lines.push({
          path: `block:${bi}:instructions`,
          text: block.instructions,
        });
      }
      block.questions.forEach((q, qi) => {
        lines.push({
          path: `block:${bi}:q:${qi}:question`,
          text: q.question,
        });
        q.options.forEach((opt, oi) =>
          lines.push({ path: `block:${bi}:q:${qi}:opt:${oi}`, text: opt }),
        );
        // modelAnswer is not translated: it is grader-facing reference text.
      });
      return;
    }
    if (block.type === "list") {
      // List blocks carry items only (no text field in the schema).
      block.items.forEach((item, i) =>
        lines.push({ path: `block:${bi}:list:${i}`, text: item }),
      );
      return;
    }
    // heading / paragraph / code / note
    lines.push({ path: `block:${bi}:text`, text: block.text });
  });
  return { lines };
}

/**
 * Merge translated lines back onto the original module. All structure
 * (block types, order, question/option counts, answerIndex) comes from the
 * ORIGINAL — translations only replace strings by path.
 */
export function mergeModule(
  original: CourseModule,
  translations: Record<string, string>,
): MergeResult<CourseModule> {
  const map = new Map(Object.entries(translations));
  const fallbacks: string[] = [];

  const title = mergeText(map, "title", original.title, fallbacks);

  const objectives = original.objectives?.map((obj, i) =>
    mergeText(map, `objective:${i}`, obj, fallbacks),
  );

  const content: ContentBlock[] = original.content.map(
    (block, bi): ContentBlock => {
      switch (block.type) {
        case "resources": {
          return {
            type: "resources",
            title: mergeOptionalText(
              map,
              `block:${bi}:title`,
              block.title,
              fallbacks,
            ),
            items: block.items.map((item, i) => ({
              ...item,
              label: mergeText(
                map,
                `block:${bi}:item:${i}:label`,
                item.label,
                fallbacks,
              ),
            })),
          };
        }
        case "video": {
          return {
            type: "video",
            url: block.url,
            caption: mergeOptionalText(
              map,
              `block:${bi}:caption`,
              block.caption,
              fallbacks,
            ),
            summary: mergeOptionalText(
              map,
              `block:${bi}:summary`,
              block.summary,
              fallbacks,
            ),
          };
        }
        case "quiz": {
          return {
            type: "quiz",
            title: mergeText(map, `block:${bi}:title`, block.title, fallbacks),
            instructions: mergeOptionalText(
              map,
              `block:${bi}:instructions`,
              block.instructions,
              fallbacks,
            ),
            passPercent: block.passPercent,
            questions: block.questions.map((q, qi) => ({
              ...q,
              question: mergeText(
                map,
                `block:${bi}:q:${qi}:question`,
                q.question,
                fallbacks,
              ),
              options: q.options.map((opt, oi) =>
                mergeText(
                  map,
                  `block:${bi}:q:${qi}:opt:${oi}`,
                  opt,
                  fallbacks,
                ),
              ),
            })),
          };
        }
        case "list": {
          return {
            type: "list",
            items: block.items.map((item, i) =>
              mergeText(map, `block:${bi}:list:${i}`, item, fallbacks),
            ),
          };
        }
        case "note": {
          return {
            type: "note",
            tone: block.tone,
            text: mergeText(map, `block:${bi}:text`, block.text, fallbacks),
          };
        }
        case "code": {
          return {
            type: "code",
            prompt: block.prompt,
            text: mergeText(map, `block:${bi}:text`, block.text, fallbacks),
          };
        }
        case "heading": {
          return {
            type: "heading",
            text: mergeText(map, `block:${bi}:text`, block.text, fallbacks),
          };
        }
        case "paragraph": {
          return {
            type: "paragraph",
            text: mergeText(map, `block:${bi}:text`, block.text, fallbacks),
          };
        }
        default: {
          // Unknown future block type: pass through untouched.
          return block;
        }
      }
    },
  );

  return { doc: { title, objectives, content }, fallbacks };
}

/**
 * Overlay a cached translated module onto the current English source module
 * for display. Source structure always wins: block types, counts, URLs,
 * passPercent, open flags, modelAnswer and every quiz answerIndex are copied
 * from `source`. Translated text is used only when the translated block has
 * the same shape. This keeps readers safe from stale cached translations
 * after seed edits and from translations built from sanitized courses.
 */
export function applyModuleTranslation(
  source: CourseModule,
  translated: CourseModule | undefined,
): CourseModule {
  if (!translated) return source;
  const text = (value: string | undefined, fallback: string): string =>
    isNonEmptyString(value) ? value.trim() : fallback;

  const objectives =
    source.objectives &&
    translated.objectives &&
    translated.objectives.length === source.objectives.length
      ? source.objectives.map((objective, i) =>
          text(translated.objectives?.[i], objective),
        )
      : source.objectives;

  const content: ContentBlock[] = source.content.map(
    (block, bi): ContentBlock => {
      const tr = translated.content[bi];
      if (!tr || tr.type !== block.type) return block;
      switch (block.type) {
        case "resources": {
          if (tr.type !== "resources" || tr.items.length !== block.items.length) {
            return block;
          }
          return {
            type: "resources",
            title:
              block.title === undefined
                ? undefined
                : text(tr.title, block.title),
            items: block.items.map((item, i) => ({
              ...item,
              label: text(tr.items[i]?.label, item.label),
            })),
          };
        }
        case "video": {
          if (tr.type !== "video") return block;
          return {
            type: "video",
            url: block.url,
            caption:
              block.caption === undefined
                ? undefined
                : text(tr.caption, block.caption),
            summary:
              block.summary === undefined
                ? undefined
                : text(tr.summary, block.summary),
          };
        }
        case "quiz": {
          if (
            tr.type !== "quiz" ||
            tr.questions.length !== block.questions.length
          ) {
            return block;
          }
          return {
            type: "quiz",
            title: text(tr.title, block.title),
            instructions:
              block.instructions === undefined
                ? undefined
                : text(tr.instructions, block.instructions),
            passPercent: block.passPercent,
            questions: block.questions.map((question, qi) => {
              const tq = tr.questions[qi];
              if (!tq) return question;
              return {
                ...question,
                question: text(tq.question, question.question),
                options:
                  tq.options.length === question.options.length
                    ? question.options.map((option, oi) =>
                        text(tq.options[oi], option),
                      )
                    : question.options,
              };
            }),
          };
        }
        case "list": {
          if (tr.type !== "list" || tr.items.length !== block.items.length) {
            return block;
          }
          return {
            type: "list",
            items: block.items.map((item, i) => text(tr.items[i], item)),
          };
        }
        case "note": {
          if (tr.type !== "note") return block;
          return {
            type: "note",
            tone: block.tone,
            text: text(tr.text, block.text),
          };
        }
        case "code": {
          if (tr.type !== "code") return block;
          return {
            type: "code",
            prompt: block.prompt,
            text: text(tr.text, block.text),
          };
        }
        case "heading": {
          if (tr.type !== "heading") return block;
          return { type: "heading", text: text(tr.text, block.text) };
        }
        case "paragraph": {
          if (tr.type !== "paragraph") return block;
          return { type: "paragraph", text: text(tr.text, block.text) };
        }
        default: {
          return block;
        }
      }
    },
  );

  return {
    ...source,
    title: text(translated.title, source.title),
    objectives,
    content,
  };
}

/** Number of translatable lines in a module (used to size AI requests). */
export function moduleLineCount(module: CourseModule): number {
  return flattenModule(module).lines.length;
}

/** The exact instruction block sent to the translation model. */
export function buildTranslationPrompt(
  lines: { path: string; text: string }[],
  targetLocale: Locale,
): string {
  const body = lines.map((line) => `${line.path}\t${line.text}`).join("\n");
  return [
    `Translate each line below from English into ${targetLocale}.`,
    "The input is course material for an agriculture training academy.",
    "Rules:",
    "- Keep agricultural terminology natural for farmers.",
    "- Keep numbers, units, URLs, and code snippets unchanged.",
    "- Do not add explanations, quotes, or extra lines.",
    "- Return exactly one line per input line, in the same order, formatted as:",
    "path<TAB>translation",
    "",
    body,
  ].join("\n");
}

/**
 * Parse the model's TAB-separated reply into a path→translation map.
 * Unknown paths and malformed rows are ignored. Returns null when the
 * reply contains nothing usable.
 */
export function parseTranslationReply(
  reply: string,
  expectedPaths: Set<string>,
): Record<string, string> | null {
  if (!reply || reply.trim().length === 0) return null;
  const map: Record<string, string> = {};
  for (const row of reply.split("\n")) {
    const tabIndex = row.indexOf("\t");
    if (tabIndex === -1) continue;
    const path = row.slice(0, tabIndex).trim();
    const text = row.slice(tabIndex + 1).trim();
    if (!path || !text) continue;
    if (!expectedPaths.has(path)) continue;
    map[path] = text;
  }
  return Object.keys(map).length > 0 ? map : null;
}
