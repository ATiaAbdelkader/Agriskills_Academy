import { readFileSync } from "fs";

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Universe of real slugs
const slugs = new Set();
const seed = readFileSync("src/lib/seed-catalog.ts", "utf8");
for (const m of seed.matchAll(/"slug":\s*"([^"]+)"/g)) slugs.add(m[1]);
for (let i = 10; i <= 79; i++) {
  const s = readFileSync(`src/convex/extra_course_${i}.ts`, "utf8");
  const m = s.match(/^  title: "(.+)",$/m);
  if (m) slugs.add(slugify(m[1]));
}

// Competency keys from both files
const comp =
  readFileSync("src/lib/course-competencies.ts", "utf8") +
  readFileSync("src/lib/course-competencies-batch.ts", "utf8");
const keys = [...comp.matchAll(/^  "([a-z0-9-]+)": \[$/gm)].map((m) => m[1]);

const norm = (s) => s.replace(/-c2$/, "").replaceAll("-and-", "-");

console.log("=== RENAMES (key -> real slug) ===");
const renames = {};
for (const k of keys) {
  if (slugs.has(k)) continue;
  const cands = [...slugs].filter((s) => norm(s) === norm(k));
  if (cands.length === 1) {
    renames[k] = cands[0];
    console.log(`  ${k} -> ${cands[0]}`);
  } else if (cands.length > 1) {
    console.log(`  AMBIGUOUS ${k}: ${cands.join(", ")}`);
  }
}

console.log("\n=== ORPHANS (no candidate course) ===");
for (const k of keys) {
  if (!slugs.has(k) && !renames[k]) console.log("  -", k);
}

const covered = new Set(keys.map((k) => renames[k] ?? k).filter((s) => slugs.has(s)));
console.log(`\nTotal keys=${keys.length}, matched after rename=${covered.size}, real slugs=${slugs.size}`);
console.log("=== STILL UNCOVERED COURSES ===");
for (const u of [...slugs].filter((s) => !covered.has(s)).sort()) console.log("  -", u);
