// One-time codemod: wires useTranslation into views and replaces hardcoded H1 titles.
// Run: node src/lib/wire-i18n.js
const fs = require("fs");
const path = require("path");

const VIEWS_DIR = path.join(__dirname, "..", "views");

const map = {
  "Gamification.tsx": ["Gamification Hub", "page.gamification.title"],
  "Leaderboard.tsx": ["Leaderboard", "page.leaderboard.title"],
  "Badges.tsx": ["Skill Badges & Milestones", "page.badges.title"],
  "Certificates.tsx": ["Certificates", "page.certificates.title"],
  "Store.tsx": ["Store", "page.store.title"],
  "CropDoctor.tsx": ["AI Crop Doctor", "page.cropdoctor.title"],
  "FarmTools.tsx": ["Farm Tools", "page.farmtools.title"],
  "Tools.tsx": ["Farm Tools", "page.farmtools.title"],
  "FarmSimulator.tsx": ["Farm Simulator", "page.farmsimulator.title"],
  "FieldJournal.tsx": ["Field Journal", "page.fieldjournal.title"],
  "StudyPlan.tsx": ["Study Plans", "page.studyplan.title"],
  "Flashcards.tsx": ["Flashcards", "page.flashcards.title"],
  "Settings.tsx": ["Settings", "page.settings.title"],
  "CommunityForum.tsx": ["Community Forum", "page.community.title"],
  "GrowingCalendar.tsx": ["Growing Calendar", "page.calendar.title"],
  "GrantFinder.tsx": ["Grants & Subsidies", "page.grants.title"],
  "JobBoard.tsx": ["AgriJobs Board", "page.jobs.title"],
  "Competencies.tsx": ["My Skills", "page.competencies.title"],
  "VirtualLabs.tsx": ["Interactive Labs", "page.virtuallabs.title"],
  "Mentorship.tsx": ["Mentorship", "page.mentorship.title"],
  "StudyGroups.tsx": ["Study Groups", "page.studygroups.title"],
  "Buddies.tsx": ["Learning Buddies", "page.buddies.title"],
  "PeerReviews.tsx": ["Peer Reviews", "page.peerreviews.title"],
  "Portfolio.tsx": ["My Learning Portfolio", "page.portfolio.title"],
  "Advisory.tsx": ["Farm Advisory", "page.advisory.title"],
  "Assessments.tsx": ["Practical Skill Assessments", "page.assessments.title"],
  "LiveSessions.tsx": ["Live Sessions", "page.livesessions.title"],
  "Instructors.tsx": ["Instructors", "page.instructors.title"],
  "Bundles.tsx": ["Course Bundles", "page.bundles.title"],
  "Challenges.tsx": ["Weekly Challenges", "page.challenges.title"],
};

let wired = 0;
const skipped = [];

for (const [file, [title, key]] of Object.entries(map)) {
  const fp = path.join(VIEWS_DIR, file);
  if (!fs.existsSync(fp)) { skipped.push(`${file}: MISSING`); continue; }
  let src = fs.readFileSync(fp, "utf8");

  if (src.includes("@/lib/i18n/provider")) { skipped.push(`${file}: already wired`); continue; }
  // Collision guard: an existing top-level-ish `const t =` would break the hook name.
  if (/const t\s*=/.test(src)) { skipped.push(`${file}: 'const t' collision`); continue; }

  // 1) Insert import after "use client"; or at top of file
  if (src.startsWith('"use client";')) {
    src = src.replace(
      '"use client";',
      '"use client";\nimport { useTranslation } from "@/lib/i18n/provider";'
    );
  } else {
    src = 'import { useTranslation } from "@/lib/i18n/provider";\n' + src;
  }

  // 2) Insert hook into the default export component
  const fnRe = /export default function (\w+)\s*\(([^)]*)\)\s*\{/;
  const m = src.match(fnRe);
  if (!m) { skipped.push(`${file}: no default export fn`); continue; }
  const replacement = `export default function ${m[1]}(${m[2]}) {\n  const { t } = useTranslation();`;
  src = src.replace(fnRe, replacement);

  // 3) Replace the hardcoded H1 title
  const escTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const h1Re = new RegExp(`(<h1\\b[^>]*>)${escTitle}(</h1>)`);
  if (!h1Re.test(src)) { skipped.push(`${file}: h1 "${title}" not matched (hook + import added)`); }
  src = src.replace(h1Re, `$1{t("${key}")}$2`);

  fs.writeFileSync(fp, src);
  wired++;
}

console.log(`Wired ${wired} views.`);
console.log(skipped.length ? "Skipped:\n" + skipped.join("\n") : "No skips.");
