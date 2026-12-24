const q = JSON.parse(await Bun.file("E:/tmp/quiz_audit/questions.json").text()) as {
  order: number;
  course: string;
  module: string;
  block: string;
  qi: number;
  question: string;
  options: string[];
  answerIndex: number;
  lesson: string;
}[];

const rows: any[] = [];
for (const x of q) {
  const opts = x.options;
  const ai = x.answerIndex;
  if (ai < 0 || ai >= opts.length) continue;
  const key = opts[ai];
  const others = opts.filter((_, i) => i !== ai);
  const maxOther = Math.max(...others.map((o) => o.length));
  const maxOtherIdx = opts.findIndex((o, i) => i !== ai && o.length === maxOther);
  const ratio = maxOther / Math.max(1, key.length);
  const flags: string[] = [];
  let score = 0;

  if (ratio >= 1.8 && key.length < 90) {
    flags.push(`short-key(${key.length}) vs long-other(${maxOther})`);
    score += ratio * 4;
  }
  if (
    /\b(never|always|no effect|does not|doesn't|cannot|not needed|no need|nothing|eliminates|eliminate|arbitrary|guarantees?|impossible|irrelevant|only)\b/i.test(
      key,
    ) &&
    !/\b(not|never|except|least|incorrect|false)\b/i.test(x.question)
  ) {
    flags.push("absolute/negation in key");
    score += 3;
  }
  if (/^(it\s|they\s|this\s)/i.test(key) && key.length < 60) {
    flags.push("vague key");
    score += 2;
  }
  if (/^(all|none|both|neither)\b/i.test(key)) {
    flags.push("all/none key");
    score += 3;
  }
  if (/\?$/.test(key.trim())) {
    flags.push("question key");
    score += 1;
  }
  if (flags.length) {
    rows.push({ x, ai, key, maxOtherIdx, flags, score, ratio });
  }
}
rows.sort((a, b) => b.score - a.score);
console.log("candidates", rows.length);
for (const [i, r] of rows.entries()) {
  const x = r.x;
  console.log(
    `\n#${i} [${x.order} ${x.course} / ${x.module} / ${x.block} q${x.qi}] score=${r.score.toFixed(1)} :: ${r.flags.join("; ")}`,
  );
  console.log(`Q: ${x.question}`);
  x.options.forEach((o: string, oi: number) =>
    console.log(`${oi === x.answerIndex ? "*" : " "}${String.fromCharCode(65 + oi)}. ${o}`),
  );
}
await Bun.write("E:/tmp/quiz_audit/candidates2.json", JSON.stringify(rows, null, 2));
