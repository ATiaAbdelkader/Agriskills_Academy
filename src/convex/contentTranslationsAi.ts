"use node";

import { action } from "./_generated/server";
import { api, internal } from "./_generated/api";
import { v } from "convex/values";
import { vly } from "../lib/vly-integrations";
// Relative imports: Convex's bundler does not resolve the "@/" alias.
import {
  buildTranslationPrompt,
  flattenCourseMeta,
  flattenModule,
  mergeCourseMeta,
  mergeModule,
  parseTranslationReply,
} from "../lib/course-translation";
import { LOCALE_META } from "../lib/i18n/translations";

/**
 * AI course-content translation (gap #1 — the largest adoption blocker).
 *
 * Signed-in students translate a course's metadata or a single module into
 * their UI language on demand. Results are cached in contentTranslations
 * and served to every future student from the cache — the academy pays for
 * each string once, not per reader. Merging runs through the strict
 * shape guards in src/lib/course-translation.ts, so a bad model response
 * degrades to per-line English fallbacks and quiz answerIndex values are
 * never invalidated.
 *
 * Uses the platform AI gateway (VLY_INTEGRATION_KEY, auto-injected) with a
 * direct OpenAI fallback (OPENAI_API_KEY / OPENAI_BASE_URL), matching
 * src/convex/ai.ts.
 */

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

async function runCompletion(
  messages: ChatMessage[],
  maxTokens: number,
): Promise<{ ok: true; text: string } | { ok: false; error: string }> {
  const vlyKey = process.env.VLY_INTEGRATION_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!vlyKey && !openaiKey) {
    return {
      ok: false,
      error:
        "Translation is not configured yet. Add an OPENAI_API_KEY in the project's Keys tab to enable it.",
    };
  }
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
  try {
    if (vlyKey) {
      const completion = await vly.ai.completion({
        model,
        messages,
        temperature: 0.2,
        maxTokens,
      });
      if (!completion.success || !completion.data) {
        return {
          ok: false,
          error: completion.error ?? "The translator failed. Try again.",
        };
      }
      const text = completion.data.choices?.[0]?.message?.content?.trim();
      return text
        ? { ok: true, text }
        : { ok: false, error: "The translator returned an empty answer." };
    }
    const baseUrl = (
      process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1"
    ).replace(/\/$/, "");
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({ model, messages, max_tokens: maxTokens, temperature: 0.2 }),
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) {
      return {
        ok: false,
        error: `The translation API returned ${response.status}.`,
      };
    }
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text
      ? { ok: true, text }
      : { ok: false, error: "The translator returned an empty answer." };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error && error.name === "TimeoutError"
          ? "Translation took too long. Try again shortly."
          : error instanceof Error
            ? error.message
            : "Could not reach the translator. Try again shortly.",
    };
  }
}

const localeArg = v.union(
  v.literal("ar"),
  v.literal("fr"),
  v.literal("es"),
  v.literal("sw"),
  v.literal("pt"),
  v.literal("hi"),
);

/** Translate course title/description/category and cache it. */
export const translateCourseMeta = action({
  args: { courseId: v.id("courses"), locale: localeArg },
  handler: async (ctx, { courseId, locale }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return { ok: false as const, error: "Sign in to translate a course." };
    }
    const course = await ctx.runQuery(api.courses.getById, { courseId });
    if (!course) {
      return { ok: false as const, error: "Course not found." };
    }

    const { lines } = flattenCourseMeta({
      title: course.title,
      description: course.description,
      category: course.category,
    });
    const expectedPaths = new Set(lines.map((l) => l.path));
    const label = LOCALE_META[locale].label;
    const messages: ChatMessage[] = [
      {
        role: "system",
        content: `You are a professional translator specializing in agriculture training material. Target language: ${label} (${locale}). Output only the requested TAB-separated lines.`,
      },
      { role: "user", content: buildTranslationPrompt(lines, locale) },
    ];

    const result = await runCompletion(messages, 800);
    if (!result.ok) {
      return { ok: false as const, error: result.error };
    }
    const parsed = parseTranslationReply(result.text, expectedPaths);
    if (!parsed) {
      return {
        ok: false as const,
        error: "The translator returned an unreadable response. Try again.",
      };
    }
    const { doc, fallbacks } = mergeCourseMeta(
      {
        title: course.title,
        description: course.description,
        category: course.category,
      },
      parsed,
    );

    await ctx.runMutation(internal.contentTranslations.putInternal, {
      courseId,
      locale,
      scope: "course",
      title: doc.title,
      description: doc.description,
      category: doc.category,
    });

    const complete = fallbacks.length === 0;
    return {
      ok: true as const,
      cached: true,
      partial: !complete,
      fallbacks: complete ? undefined : fallbacks,
    };
  },
});

/** Translate one module (title, objectives, content, quiz text) and cache it. */
export const translateModule = action({
  args: {
    courseId: v.id("courses"),
    locale: localeArg,
    moduleIndex: v.number(),
  },
  handler: async (ctx, { courseId, locale, moduleIndex }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return { ok: false as const, error: "Sign in to translate a module." };
    }
    // Read the raw course, not the learner query: learner payloads carry a
    // -1 answerIndex sentinel, which must not leak into cached translations.
    const course = await ctx.runQuery(
      internal.contentTranslations.getCourseForTranslation,
      { courseId },
    );
    if (!course) {
      return { ok: false as const, error: "Course not found." };
    }
    const mod = course.modules?.[moduleIndex];
    if (!mod) {
      return { ok: false as const, error: "Module not found." };
    }

    const { lines } = flattenModule(mod);
    if (lines.length === 0) {
      return { ok: false as const, error: "This module has no text." };
    }
    // A module can hold a full lesson; cap runaway requests.
    if (lines.length > 220) {
      return {
        ok: false as const,
        error:
          "This module is too long to translate in one pass. Ask an admin to split it.",
      };
    }

    const expectedPaths = new Set(lines.map((l) => l.path));
    const label = LOCALE_META[locale].label;
    const messages: ChatMessage[] = [
      {
        role: "system",
        content: `You are a professional translator specializing in agriculture training material for farmers. Target language: ${label} (${locale}). Output only the requested TAB-separated lines.`,
      },
      { role: "user", content: buildTranslationPrompt(lines, locale) },
    ];

    const result = await runCompletion(messages, 6000);
    if (!result.ok) {
      return { ok: false as const, error: result.error };
    }
    const parsed = parseTranslationReply(result.text, expectedPaths);
    if (!parsed) {
      return {
        ok: false as const,
        error: "The translator returned an unreadable response. Try again.",
      };
    }
    const { doc, fallbacks } = mergeModule(mod, parsed);

    await ctx.runMutation(internal.contentTranslations.putInternal, {
      courseId,
      locale,
      scope: `module:${moduleIndex}`,
      module: doc,
    });

    const complete = fallbacks.length === 0;
    return {
      ok: true as const,
      cached: true,
      partial: !complete,
      fallbacks: complete ? undefined : fallbacks,
    };
  },
});
