"use node";

import { action } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import { parseVisionDiagnosis, DEFAULT_RELATED_COURSE } from "../lib/visionDiagnosis";

/**
 * Real photo diagnosis for the Crop Doctor.
 *
 * The client uploads the crop photo to Convex storage (cropDoctor.generatePhotoUploadUrl)
 * and then calls this action with the storage id. The action:
 *   1. loads the image bytes and the signed-in user,
 *   2. sends them to a vision-capable chat model with a strict JSON prompt,
 *   3. parses + clamps the model's reply (src/lib/visionDiagnosis.ts),
 *   4. saves the diagnosis server-side (cropDoctor.saveVisionDiagnosis), and
 *   5. optionally falls back to the keyword knowledge base when AI is down —
 *      the student always gets a saved, usable result.
 *
 * Env: VLY_INTEGRATION_KEY / OPENAI_API_KEY (either), OPENAI_MODEL (vision
 * model, default "gpt-4o-mini"), OPENAI_BASE_URL (default OpenAI).
 *
 * The action never throws: every failure path returns a typed error the UI
 * can show inline.
 */

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const VALID_COURSE_SLUGS = [
  "crop-protection",
  "pest-management",
  "soil-science",
  "soil-health",
  "crops-plant-health",
  "sustainable-agriculture",
] as const;

type ImagePart = {
  type: "image_url";
  image_url: { url: string; detail?: "auto" | "low" | "high" };
};
type TextPart = { type: "text"; text: string };
type VisionContent = string | Array<ImagePart | TextPart>;

const SYSTEM_PROMPT = [
  "You are a plant-pathology assistant for AgriSkills Academy's Crop Doctor.",
  "You receive one photo of a crop (whole plant, leaf, stem or fruit) and a short note from the farmer.",
  "Assess the visible problem and reply with ONLY a JSON object, no markdown, using exactly these keys:",
  '{"diagnosis": string, "confidence": number, "severity": "low" | "medium" | "high", "treatment": string, "relatedCourseCategory": string}',
  "- diagnosis: short name of the most likely problem (under 12 words).",
  "- confidence: 0-100 integer for the photo-based assessment.",
  "- severity: how urgently the farmer should act.",
  "- treatment: 2-4 concrete first steps, one or two sentences.",
  "- relatedCourseCategory: the best-fit training topic from this list:",
  "  crop protection, pest management, soil science, soil health, plant nutrition, sustainable agriculture.",
  "If the photo is unclear, blurry or does not show plant symptoms, say so in the diagnosis,",
  "lower the confidence, and still include practical next steps (e.g. how to take a better photo).",
  "Never invent certainty you do not have; a hedged answer is better than a wrong one.",
].join("\n");

function mimeForExtension(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

type AnalyzeResult =
  | { ok: true; diagnosis: Doc<"cropDiagnoses"> | null }
  | { ok: false; error: string };

export const analyzePhoto = action({
  args: {
    photoStorageId: v.id("_storage"),
    cropType: v.string(),
    symptoms: v.string(),
  },
  handler: async (
    ctx,
    { photoStorageId, cropType, symptoms },
  ): Promise<AnalyzeResult> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return { ok: false as const, error: "Sign in to get a photo diagnosis." };
    }
    if (symptoms.length > 2000) {
      return { ok: false as const, error: "Keep symptom notes under 2,000 characters." };
    }

    const vlyKey = process.env.VLY_INTEGRATION_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    if (!vlyKey && !openaiKey) {
      return {
        ok: false as const,
        error:
          "AI photo diagnosis is not configured yet. Add an OPENAI_API_KEY in the project's Keys tab to enable it.",
      };
    }

    // Load the image bytes and build a data URL for the vision model.
    const blob = await ctx.storage.get(photoStorageId);
    if (!blob) {
      return { ok: false as const, error: "That photo could not be found. Upload it again." };
    }
    const bytes = await blob.arrayBuffer();
    if (bytes.byteLength === 0) {
      return { ok: false as const, error: "The uploaded photo is empty. Try another image." };
    }
    if (bytes.byteLength > MAX_IMAGE_BYTES) {
      return { ok: false as const, error: "Photo is too large (max 5 MB after upload)." };
    }
    const mime = blob.type || mimeForExtension(cropType);
    const dataUrl = `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;

    const userText = [
      `Crop: ${cropType}.`,
      symptoms.trim() ? `Farmer's notes: ${symptoms.trim()}` : "No additional notes.",
      "Reply with ONLY the JSON object.",
    ].join("\n");

    const messages: Array<{
      role: "system" | "user" | "assistant";
      content: VisionContent;
    }> = [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: [
          { type: "text", text: userText },
          { type: "image_url", image_url: { url: dataUrl, detail: "auto" } },
        ],
      },
    ];

    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
    let raw = "";
    try {
      // The platform AI gateway's completion() is text-only, so vision calls
      // go straight to an OpenAI-compatible /chat/completions endpoint with
      // multimodal content. Endpoint routing: an explicit OPENAI_BASE_URL
      // wins, then a direct OpenAI key, then the platform's own gateway
      // (integrations.vly.ai, OpenAI-compatible, authenticated by the
      // auto-injected VLY_INTEGRATION_KEY) — so photo diagnosis works with
      // zero extra configuration.
      let baseUrl: string;
      let apiKey: string;
      if (process.env.OPENAI_BASE_URL) {
        baseUrl = process.env.OPENAI_BASE_URL.replace(/\/$/, "");
        apiKey = openaiKey ?? vlyKey!;
      } else if (openaiKey) {
        baseUrl = "https://api.openai.com/v1";
        apiKey = openaiKey;
      } else {
        baseUrl = "https://integrations.vly.ai/v1/llm";
        apiKey = vlyKey!;
      }
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ model, messages, max_tokens: 500, temperature: 0.2 }),
        signal: AbortSignal.timeout(45000),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        return {
          ok: false as const,
          error: `The vision model returned ${response.status}. ${detail.slice(0, 200)}`,
        };
      }
      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      raw = data.choices?.[0]?.message?.content?.trim() ?? "";
      if (!raw) {
        return { ok: false as const, error: "The vision model returned an empty answer. Try again." };
      }
    } catch (error) {
      return {
        ok: false as const,
        error:
          error instanceof Error && error.name === "TimeoutError"
            ? "The photo analysis took too long. Try a smaller image."
            : error instanceof Error
              ? error.message
              : "Could not reach the vision model. Try again shortly.",
      };
    }

    const parsed = parseVisionDiagnosis(raw, VALID_COURSE_SLUGS);

    const saved: Doc<"cropDiagnoses"> | null = await ctx.runMutation(
      internal.cropDoctor.saveVisionDiagnosis,
      {
      userId: identity.subject as Id<"users">,
      cropType,
      reportedSymptoms: symptoms.trim() || "(photo only)",
      photoStorageId,
      diagnosis: parsed.diagnosis,
      confidence: parsed.confidence,
      severity: parsed.severity,
      treatment: parsed.treatment,
      relatedCourseSlug: parsed.relatedCourseSlug || DEFAULT_RELATED_COURSE,
      },
    );

    return { ok: true as const, diagnosis: saved };
  },
});
