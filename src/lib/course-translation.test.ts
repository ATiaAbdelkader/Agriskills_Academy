import { describe, expect, it } from "vitest";
import {
  buildTranslationPrompt,
  flattenCourseMeta,
  flattenModule,
  mergeCourseMeta,
  mergeModule,
  moduleLineCount,
  parseTranslationReply,
  TRANSLATABLE_LOCALES,
} from "@/lib/course-translation";
import type { CourseModule } from "@/convex/schema";

const fullModule: CourseModule = {
  title: "Soil basics",
  objectives: ["Identify soil types", "Read a soil test"],
  content: [
    { type: "heading", text: "What is soil" },
    { type: "paragraph", text: "Soil is a living system." },
    { type: "code", text: "pH 6.0 - 7.0", prompt: true },
    { type: "list", items: ["Sand", "Silt", "Clay"] },
    { type: "note", text: "Test before fertilizing.", tone: "warn" },
    {
      type: "resources",
      title: "Further reading",
      items: [{ label: "Soil guide", url: "https://example.com/g", note: "PDF" }],
    },
    { type: "video", url: "https://example.com/v.mp4", caption: "Soil tour" },
    {
      type: "quiz",
      title: "Module quiz",
      instructions: "Pass at 70%.",
      passPercent: 70,
      questions: [
        {
          question: "Which soil particle is largest?",
          options: ["Clay", "Sand", "Silt"],
          answerIndex: 1,
        },
        {
          question: "Why test soil?",
          options: ["To guess", "To know nutrients"],
          answerIndex: 1,
          open: true,
          modelAnswer: "To learn nutrient levels.",
        },
      ],
    },
  ],
};

describe("TRANSLATABLE_LOCALES", () => {
  it("excludes English", () => {
    expect(TRANSLATABLE_LOCALES).not.toContain("en");
    expect(TRANSLATABLE_LOCALES.length).toBeGreaterThan(0);
  });
});

describe("flattenModule / moduleLineCount", () => {
  it("covers every translatable string exactly once", () => {
    const { lines } = flattenModule(fullModule);
    const paths = lines.map((l) => l.path);
    expect(paths[0]).toBe("title");
    expect(paths).toContain("objective:0");
    expect(paths).toContain("objective:1");
    expect(paths).toContain("block:0:text");
    expect(paths).toContain("block:3:list:2");
    expect(paths).toContain("block:5:item:0:label");
    expect(paths).toContain("block:6:caption");
    expect(paths).toContain("block:7:q:0:opt:2");
    expect(paths).toContain("block:7:q:1:question");
    // modelAnswer and URLs are never translated
    expect(paths.some((p) => p.includes("modelAnswer"))).toBe(false);
    expect(paths.some((p) => p.includes("url"))).toBe(false);
    expect(moduleLineCount(fullModule)).toBe(lines.length);
  });

  it("handles a module without objectives", () => {
    const { lines } = flattenModule({
      title: "Only quiz",
      content: [
        {
          type: "quiz",
          title: "Q",
          passPercent: 50,
          questions: [
            { question: "1+1?", options: ["2", "3"], answerIndex: 0 },
          ],
        },
      ],
    });
    expect(lines.map((l) => l.path)).toEqual([
      "title",
      "block:0:title",
      "block:0:q:0:question",
      "block:0:q:0:opt:0",
      "block:0:q:0:opt:1",
    ]);
  });
});

describe("mergeModule", () => {
  it("replaces every string when translations are complete", () => {
    const translations: Record<string, string> = {
      title: "Bases du sol",
      "objective:0": "Identifier les types de sol",
      "objective:1": "Lire une analyse de sol",
      "block:0:text": "Qu'est-ce que le sol",
      "block:1:text": "Le sol est un système vivant.",
      "block:2:text": "pH 6,0 - 7,0",
      "block:3:text": "Textures",
      "block:3:list:0": "Sable",
      "block:3:list:1": "Limon",
      "block:3:list:2": "Argile",
      "block:4:text": "Analysez avant de fertiliser.",
      "block:5:title": "Pour aller plus loin",
      "block:5:item:0:label": "Guide du sol",
      "block:6:caption": "Visite du sol",
      "block:7:title": "Quiz du module",
      "block:7:instructions": "Réussite à 70 %.",
      "block:7:q:0:question": "Quelle particule est la plus grande ?",
      "block:7:q:0:opt:0": "Argile",
      "block:7:q:0:opt:1": "Sable",
      "block:7:q:0:opt:2": "Limon",
      "block:7:q:1:question": "Pourquoi analyser le sol ?",
      "block:7:q:1:opt:0": "Pour deviner",
      "block:7:q:1:opt:1": "Pour connaître les nutriments",
    };
    const { doc, fallbacks } = mergeModule(fullModule, translations);
    expect(fallbacks).toEqual([]);
    expect(doc.title).toBe("Bases du sol");
    expect(doc.objectives?.[0]).toBe("Identifier les types de sol");
    expect(doc.content[3]).toEqual({
      type: "list",
      items: ["Sable", "Limon", "Argile"],
    });
    const quiz = doc.content[7];
    if (quiz.type !== "quiz") throw new Error("expected quiz");
    expect(quiz.questions[0].answerIndex).toBe(1);
    expect(quiz.questions[0].options[1]).toBe("Sable");
    expect(quiz.questions[1].modelAnswer).toBe("To learn nutrient levels.");
  });

  it("keeps original shape when translations are missing or empty", () => {
    const { doc, fallbacks } = mergeModule(fullModule, {
      title: "Bases du sol",
      "block:1:text": "   ", // empty → fallback
      // everything else missing → original kept silently
      "block:7:q:0:opt:0": "",
    });
    expect(doc.title).toBe("Bases du sol");
    expect(doc.content[1]).toEqual({
      type: "paragraph",
      text: "Soil is a living system.",
    });
    expect(doc.content[3]).toEqual({ type: "list", items: ["Sand", "Silt", "Clay"] });
    const quiz = doc.content[7];
    if (quiz.type !== "quiz") throw new Error("expected quiz");
    expect(quiz.questions[0].options[0]).toBe("Clay"); // original kept
    expect(fallbacks).toContain("block:1:text");
    expect(fallbacks).toContain("block:7:q:0:opt:0");
  });

  it("preserves quiz option count even with garbage input", () => {
    const { doc } = mergeModule(fullModule, {
      "block:7:q:0:opt:0": "Argile",
      "block:7:q:0:opt:1": "Sable",
      "block:7:q:0:opt:2": "Limon",
      "block:7:q:0:opt:99": "INJECTED EXTRA OPTION",
    });
    const quiz = doc.content[7];
    if (quiz.type !== "quiz") throw new Error("expected quiz");
    expect(quiz.questions[0].options).toHaveLength(3);
    expect(quiz.questions[0].options.join("|")).not.toContain("INJECTED");
  });

  it("strips control characters from model output", () => {
    const { doc } = mergeModule(fullModule, {
      "block:1:text": "bad\u0000text",
    });
    expect(doc.content[1]).toEqual({
      type: "paragraph",
      text: "badtext",
    });
  });
});

describe("mergeCourseMeta", () => {
  it("merges meta and falls back per field", () => {
    const original = {
      title: "Soil Health",
      description: "Learn soil.",
      category: "Agronomy",
    };
    const ok = mergeCourseMeta(original, {
      title: "Santé du sol",
      description: "Apprenez le sol.",
      category: "Agronomie",
    });
    expect(ok.doc.title).toBe("Santé du sol");
    expect(ok.doc.category).toBe("Agronomie");

    const partial = mergeCourseMeta(original, { title: "" });
    expect(partial.doc.title).toBe("Soil Health");
    expect(partial.doc.description).toBe("Learn soil.");
    expect(partial.fallbacks).toContain("title");
  });
});

describe("parseTranslationReply", () => {
  it("parses TAB rows and ignores junk", () => {
    const expected = new Set(["title", "block:0:text"]);
    const map = parseTranslationReply(
      "title\tLe titre\nblock:0:text\tLe texte\njunkline\npath\t\n",
      expected,
    );
    expect(map).toEqual({ title: "Le titre", "block:0:text": "Le texte" });
  });

  it("returns null on empty reply", () => {
    expect(parseTranslationReply("", new Set(["title"]))).toBeNull();
    expect(parseTranslationReply("   \n", new Set(["title"]))).toBeNull();
  });

  it("ignores unknown paths", () => {
    const map = parseTranslationReply(
      "evil:drop-table\tHACK\ntitle\tTitre",
      new Set(["title"]),
    );
    expect(map).toEqual({ title: "Titre" });
  });
});

describe("buildTranslationPrompt", () => {
  it("includes every line and the TAB format rule", () => {
    const { lines } = flattenModule(fullModule);
    const prompt = buildTranslationPrompt(lines, "fr");
    expect(prompt).toContain("path<TAB>translation");
    expect(prompt).toContain("Soil basics");
    expect(prompt).toContain("Sand");
  });
});
