import { cronJobs } from "convex/server";
import { api, internal } from "./_generated/api";

const crons = cronJobs();

// Every Monday 00:00 UTC: rotate weekly leagues (promote top / demote bottom
// of each tier) and reset weekly XP.
crons.weekly(
  "league-rotation",
  { dayOfWeek: "monday", hourUTC: 0, minuteUTC: 0 },
  internal.gamification.rotateLeagues,
);

// Every 30 minutes: send 24-hour and 1-hour session reminders. Each session
// and booking is only emailed once thanks to the marker fields.
crons.interval(
  "session-reminders",
  { minutes: 30 },
  api.notifications.sendSessionReminders,
);

// Every 12 hours: re-apply canonical seed content — new courses, content
// version upgrades, printable downloads, store items, micro-credentials,
// micro-lessons, labs, case studies, competencies. Each seed is idempotent
// and only writes when data is missing or a content version is stale, so the
// cadence is safe. This replaces the old per-visit client seeding (which
// burned Convex bandwidth on every first app load).
crons.interval("content-seed-courses-0", { hours: 12 }, internal.courses.seedInternal, { batch: 0 });
crons.interval("content-seed-courses-1", { hours: 12 }, internal.courses.seedInternal, { batch: 1 });
crons.interval("content-seed-courses-2", { hours: 12 }, internal.courses.seedInternal, { batch: 2 });
crons.interval("content-seed-courses-3", { hours: 12 }, internal.courses.seedInternal, { batch: 3 });
crons.interval("content-seed-courses-4", { hours: 12 }, internal.courses.seedInternal, { batch: 4 });
crons.interval("content-seed-courses-5", { hours: 12 }, internal.courses.seedInternal, { batch: 5 });
crons.interval("content-seed-courses-6", { hours: 12 }, internal.courses.seedInternal, { batch: 6 });
crons.interval("content-seed-courses-7", { hours: 12 }, internal.courses.seedInternal, { batch: 7 });
crons.interval("content-seed-courses-8", { hours: 12 }, internal.courses.seedInternal, { batch: 8 });
crons.interval("content-seed-bundles", { hours: 12 }, api.bundles.seed);
crons.interval("content-seed-downloads", { hours: 12 }, api.downloads.seed);
crons.interval("content-seed-store", { hours: 12 }, api.store.seedStore);
crons.interval("content-seed-microcredentials", { hours: 12 }, api.microCredentials.seed);
crons.interval("content-seed-microlessons", { hours: 12 }, api.microLessons.seed);
crons.interval("content-seed-officehours", { hours: 12 }, api.officeHours.seed);
crons.interval("content-seed-casestudies", { hours: 12 }, api.caseStudies.seed);
crons.interval("content-seed-competencies", { hours: 12 }, api.competencies.seedCompetencies);
crons.interval("content-seed-labs", { hours: 12 }, api.virtualLabs.seed);
crons.interval("content-seed-certtemplates", { hours: 12 }, api.certTemplates.seedTemplate);

export default crons;
