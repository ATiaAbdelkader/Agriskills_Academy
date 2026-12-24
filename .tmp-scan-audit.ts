const q = JSON.parse(await Bun.file("E:/tmp/quiz_audit/questions.json").text());

const STOP = new Set(
  `a an the and or but if then than that this these those of in on at to for from by with without into over under about as is are was were be been being it its it's their there they them we our you your he she his her not no nor so such can could may might must shall should will would do does did done have has had having also more most much many few some any each every all both either neither one two three first second third use used using`.split(
    /\s+/,
  ),
);

function toks(s: string): string[] {
  return (s.toLowerCase().match(/[a-z0-9]+(?:\.[0-9]+)?/g) ?? []).filter(
    (w) => w.length > 2 && !STOP.has(w),
  );
}
function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s")) return w.slice(0, -1);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith("ing")) return w.slice(0, -3);
  return w;
}
const learnerStop = new Set(
  `option options answer answers question questions quiz correct incorrect true false following statement statements best describes describe described primarily main mainly purpose`.split(
    /\s+/,
  ),
);

type Q = {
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

const all = q as Q[];
const rows: {
  q: Q;
  score: number;
  reason: string[];
  markedCover: number;
  bestOtherCover: number;
  bestOtherIndex: number;
  markedLen: number;
  avgOtherLen: number;
}[] = [];

const absurd =
  /^(it looks|it is required by law|it reduces server costs|it uses only one|it eliminates the need|it requires less|it makes|rate limits are arbitrary|arbitrary|no effect|none of the above|all of the above|never|always|only in|only when|both a and b|all of these|cannot|does not|doesn't|no difference)\b/i;

for (const question of all) {
  const ai = question.answerIndex;
  const opts = question.options;
  if (!Number.isInteger(ai) || ai < 0 || ai >= opts.length) continue;
  const lessonTokens = new Set(toks(question.lesson + " " + question.module + " " + question.course).map(stem));
  const covers = opts.map((o) => {
    const ts = toks(o).map(stem).filter((w) => !learnerStop.has(w));
    if (ts.length === 0) return 0;
    let hit = 0;
    for (const t of ts) if (lessonTokens.has(t)) hit++;
    return hit / ts.length;
  });
  const markedCover = covers[ai];
  let bestOtherIndex = -1;
  let bestOtherCover = -1;
  for (let i = 0; i < opts.length; i++) {
    if (i === ai) continue;
    if (covers[i] > bestOtherCover) {
      bestOtherCover = covers[i];
      bestOtherIndex = i;
    }
  }
  const marked = opts[ai] ?? "";
  const others = opts.filter((_, i) => i !== ai);
  const markedLen = marked.length;
  const avgOtherLen = others.reduce((s, o) => s + o.length, 0) / Math.max(1, others.length);
  const reasons: string[] = [];
  let score = 0;

  if (bestOtherCover - markedCover > 0.2) {
    reasons.push(`cover gap ${(bestOtherCover - markedCover).toFixed(2)}`);
    score += (bestOtherCover - markedCover) * 50;
  }
  if (markedLen < 45 && avgOtherLen > markedLen * 2.5) {
    reasons.push(`short correct (${markedLen} vs avg ${Math.round(avgOtherLen)})`);
    score += 8;
  }
  if (absurd.test(marked.trim())) {
    reasons.push("absurd-correct?");
    score += 6;
  }
  const absWords = /\b(never|always|only|all|none|impossible|irrelevant|no effect|does not|cannot)\b/i;
  if (absWords.test(marked) && !/not\b|never\b|except\b/i.test(question.question)) {
    reasons.push("absolute wording in key");
    score += 2;
  }
  if (/not\b|except\b|incorrect|false|least\b/i.test(question.question)) {
    reasons.push("negative question");
    score += 1;
  }
  if (marked.trim().endsWith("?")) {
    reasons.push("key is question?");
    score += 1;
  }
  // numeric mismatch: key has numbers not in lesson, another option has numbers in lesson
  const nums = (s: string) => (s.match(/\d+(?:\.\d+)?/g) ?? []);
  const lessonNums = new Set(nums(question.lesson));
  const kNums = nums(marked);
  if (kNums.length > 0 && kNums.some((n) => !lessonNums.has(n))) {
    const otherMatch = opts.some(
      (o, i) => i !== ai && nums(o).length > 0 && nums(o).some((n) => lessonNums.has(n)),
    );
    if (otherMatch) {
      reasons.push("numeric key absent from lesson");
      score += 4;
    }
  }
  if (reasons.length > 0) {
    rows.push({
      q: question,
      score,
      reason: reasons,
      markedCover,
      bestOtherCover,
      bestOtherIndex,
      markedLen,
      avgOtherLen,
    });
  }
}

rows.sort((a, b) => b.score - a.score);
console.log("total", all.length, "candidates", rows.length);
for (const [i, r] of rows.slice(0, 180).entries()) {
  const { q: x } = r;
  console.log(
    `\n#${i} [${x.order} ${x.course} / ${x.module} / ${x.block} q${x.qi}] score=${r.score.toFixed(1)} :: ${r.reason.join("; ")}`,
  );
  console.log(`Q: ${x.question}`);
  x.options.forEach((o, oi) =>
    console.log(
      `${oi === x.answerIndex ? "*" : " "}${String.fromCharCode(65 + oi)}. ${o}${oi === x.answerIndex ? ` [key]` : ""}`,
    ),
  );
}
await Bun.write("E:/tmp/quiz_audit/candidates.json", JSON.stringify(rows, null, 2));
