import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = "src/convex";
const outDir = "/tmp/quiz_audit";
mkdirSync(outDir, { recursive: true });

type Block = Record<string, unknown>;
type Module = { title: string; objectives?: string[]; content?: Block[] };
type Course = { title: string; order: number; modules?: Module[]; content?: Block[] };

const extraFiles = readdirSync(dir)
  .filter((f) => /^extra_course_\d+\.ts$/.test(f))
  .sort((a, b) => Number(a.match(/\d+/)![0]) - Number(b.match(/\d+/)![0]));

const extraCourses: { name: string; value: Course }[] = [];
for (const f of extraFiles) {
  const n = f.match(/\d+/)![0];
  const mod = await import(join(process.cwd(), dir, f));
  const key = Object.keys(mod).find((k) => k.startsWith("extraCourse"));
  if (!key) throw new Error("no export in " + f);
  extraCourses.push({ name: key, value: mod[key] });
}

const coursesSrc = readFileSync(join(dir, "courses.ts"), "utf8");
const marker = "const seedCatalog: SeedCourse[] = [";
const start = coursesSrc.indexOf(marker) + marker.length - 1;
const endMarker = "\nfunction atHour(";
const end = coursesSrc.indexOf(endMarker, start);
let arrayText = coursesSrc.slice(start, end).trim();
if (arrayText.endsWith(";")) arrayText = arrayText.slice(0, -1);

const names = extraCourses.map((e) => e.name);
const values = extraCourses.map((e) => e.value);
const inline: Course[] = new Function(...names, `return (${arrayText});`)(...values);

const all: Course[] = [...inline].filter(
  (c) => c && typeof c === "object" && c.modules,
);
all.sort((a, b) => a.order - b.order);
console.log("courses:", all.length);

function blockText(b: Block): string {
  const t = b.type as string;
  const bits: string[] = [];
  if (typeof b.title === "string" && b.title) bits.push(`[${t}] ${b.title}`);
  else bits.push(`[${t}]`);
  const push = (s: unknown) => {
    if (typeof s === "string" && s.trim()) bits.push(s.trim());
  };
  push(b.text);
  if (Array.isArray(b.items)) {
    for (const it of b.items) {
      if (typeof it === "string") push("• " + it);
      else if (it && typeof it === "object") {
        const o = it as Record<string, unknown>;
        push("• " + [o.label, o.url, o.note, o.text].filter(Boolean).join(" — "));
      }
    }
  }
  if (Array.isArray(b.rows)) {
    for (const r of b.rows) push("| " + (Array.isArray(r) ? r.join(" | ") : JSON.stringify(r)));
  }
  if (Array.isArray(b.headers)) push("| " + b.headers.join(" | "));
  if (Array.isArray(b.columns)) push("| " + b.columns.join(" | "));
  push(b.caption);
  push(b.prompt);
  push(b.explanation);
  if (typeof b.question === "string") push("Q: " + b.question);
  if (Array.isArray(b.questions)) {
    for (const q of b.questions as Record<string, unknown>[]) {
      if (typeof q.question === "string") push("Q: " + q.question);
      if (Array.isArray(q.options)) {
        (q.options as string[]).forEach((o, i) =>
          push(`${i === q.answerIndex ? "*" : " "}${String.fromCharCode(65 + i)}. ${o}${i === q.answerIndex ? ` [answerIndex=${q.answerIndex}]` : ""}`),
        );
      }
    }
  }
  return bits.join("\n");
}

type QRow = {
  order: number;
  course: string;
  module: string;
  block: string;
  qi: number;
  question: string;
  options: string[];
  answerIndex: number;
  lesson: string;
};

const qrows: QRow[] = [];
let totalBlocks = 0;

for (const course of all) {
  const lines: string[] = [];
  lines.push(`# COURSE ${course.order}: ${course.title}`);
  lines.push(`Source: src/convex/${course.order >= 10 ? `extra_course_${course.order}.ts` : "courses.ts (inline seedCatalog)"}`);
  const mods: Module[] =
    course.modules && course.modules.length > 0
      ? course.modules
      : [{ title: "Course content", content: course.content ?? [] }];
  let qCount = 0;
  for (const mod of mods) {
    lines.push("", `## MODULE: ${mod.title}`);
    if (mod.objectives?.length) {
      lines.push("Objectives:");
      for (const o of mod.objectives) lines.push(" - " + o);
    }
    const lessonParts: string[] = [];
    for (const b of mod.content ?? []) {
      totalBlocks++;
      lines.push("", blockText(b));
      if (b.type !== "quiz") lessonParts.push(blockText(b));
    }
    const lesson = lessonParts.join("\n");
    for (const b of mod.content ?? []) {
      if (b.type === "quiz" && Array.isArray(b.questions)) {
        let qi = 0;
        for (const q of b.questions as Record<string, unknown>[]) {
          qi++;
          const options = (q.options as string[]) ?? [];
          const answerIndex = Number(q.answerIndex);
          qrows.push({
            order: course.order,
            course: course.title,
            module: mod.title,
            block: typeof b.title === "string" ? b.title : "quiz",
            qi,
            question: String(q.question ?? ""),
            options,
            answerIndex,
            lesson,
          });
          qCount++;
        }
      }
    }
  }
  const safe = String(course.order).padStart(2, "0");
  writeFileSync(join(outDir, `course_${safe}.txt`), lines.join("\n"));
  console.log(`course ${course.order}: ${course.title} — ${qCount} questions`);
}

console.log("total questions:", qrows.length);
writeFileSync(join(outDir, "questions.json"), JSON.stringify(qrows, null, 2));
