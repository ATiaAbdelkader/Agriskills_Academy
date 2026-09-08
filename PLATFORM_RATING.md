# AgriSkills Academy — Honest Platform Assessment

*Last audited: September 2026 (v1 scope: host lessons for students)*

## What this document is

A feature-by-feature comparison against the platforms a student would actually
choose between, based on what the codebase **actually does** — every claim
below was verified against source. This replaces an earlier self-rating
("8.7/10, most feature-rich platform in the world") that scored marketing
fiction instead of shipped software.

## What the platform actually has (verified in source)

| Capability | Status | Evidence |
|---|---|---|
| Course catalog | ✅ Strong | 90 courses, each 4–7 modules with Bloom's-taxonomy objectives, structured content blocks, and a gated 4-question quiz per module (`src/convex/courses.ts`, `extra_course_*.ts`) |
| Progression model | ✅ Solid | Quiz-gated module unlocking, course progress, certificates on completion (`src/views/Course.tsx`, `src/convex/progress.ts`) |
| Certificates | ✅ Genuinely good | Open Badges 3.0 Verifiable Credentials, public verification page, fetchable JSON-LD assertion, OG share image (`src/lib/openbadges.ts`, `/api/assertions`, `/verify`) |
| Gamification | ✅ Real | XP, badges, streaks, leaderboards, points store, weekly challenges (`src/convex/gamification.ts`, `leaderboard.ts`, `store.ts`) |
| Community | ✅ Real | Forum, study groups, learning buddies, mentorship, peer review/teaching, showcase wall |
| AI study assistant | ✅ Real | Grounded chat over course content via the platform AI gateway, with persisted history (`src/convex/ai.ts`, `aiChat.ts`) |
| Adaptive quiz / insights | ✅ Present | Basic adaptive quiz logic and learning insights (not "AI-powered NLP analysis" — keep the claim modest) |
| Farm tools | ⚠️ Present but simple | Farm simulator (rules-based), virtual labs (guided exercises), soil reports, ROI calculator, field journal. These are teaching aids, not farm-management software |
| Crop Doctor | ⚠️ Overclaimed in the past | A 10-disease keyword matcher over a curated knowledge base (`src/convex/cropDoctor.ts`) — useful as a study tool; **not** image-based AI diagnosis. UI copy has been corrected to match |
| PWA / offline | ⚠️ Was broken, now fixed | `public/sw.js` was never registered — offline caching and installability were not real until this audit. Now registered in production (`ServiceWorkerRegister.tsx`); localStorage-based lesson saving works |
| i18n | ⚠️ UI-only | 7 locales × 197 keys cover navigation/chrome. **All course content is English-only.** The FAO comparison below runs 40+ languages with translated content |
| Payments | ⚠️ Schema-level | `priceCents`, coupons, revenue reporting exist; there is no wired external payment gateway for real money handling |
| Content authoring | ❌ Missing | Instructors cannot author/preview/grade in-app; the catalog is code-seeded. Admin pages are analytics-only |

## Honest comparison (who a student would actually pick)

| Category | AgriSkills | FAO eLearning | Coursera (ag specialization) | Plantix |
|---|---|---|---|---|
| Depth per course | **9** — structured, quiz-gated, progressive | 6 — broad but shallow per course | 8 — rigorous | n/a |
| Catalog breadth | 7 — 90 niche courses | **10** — 600+ courses | 6 — small ag subset | n/a |
| Credentials | **8** — Open Badges 3.0, verifiable, free | 7 — respected, free | 9 — university-branded | 1 |
| Practice tools | **8** — simulators, labs, journals | 2 — none | 4 | 8 — excellent diagnosis |
| Language reach | 3 — UI only; content English | **10** — 40+ languages | 8 | 8 |
| Interactivity/gamification | **9** | 2 | 5 | 5 |
| Offline/mobile | 6 — now a real PWA, no native app | 7 | 9 | **10** |
| Community | **8** | 4 | 6 | 6 |
| Recognition/brand trust | 3 — unknown issuer | **9** — FAO brand | 9 | 6 |
| Price | **10** — free catalog | 10 | 5 | 8 |
| **Overall** | **7.2** | **7.1** | **7.2** | **6.4** |

### Verdict

AgriSkills Academy is a **credible specialist LMS with unusually strong
curriculum structure and the best-in-class verifiable-credential story for its
segment** — roughly at parity with FAO eLearning and Coursera's agriculture
shelf on overall usefulness, ahead of both on interactivity, behind both on
brand recognition and language reach. It is **not** the most feature-rich
platform in the world; its farm tools are teaching aids, its AI features are a
mix of one real LLM integration and several simple heuristics, and content
authoring/institutional trust are real gaps.

## The gaps, in priority order (what would move the needle)

1. **Translated course content** — the single largest adoption blocker for the
   smallholder audience the catalog targets. UI translations exist; content
   doesn't.
2. **Instructor authoring + grading** — the platform hosts lessons; it cannot
   yet onboard an instructor who isn't a developer.
3. **Real image-based diagnosis** — the AI gateway is already wired
   (`ai.ts`); extending Crop Doctor to accept a photo and route through a
   vision model would make its headline feature real instead of approximate.
4. **Payments** — coupons and pricing exist end-to-end except the money; wire
   a checkout gateway if monetization matters in v2.
5. **Offline depth** — background sync and queued quiz submissions, so field
   work doesn't require connectivity to record progress.
6. **Institutional recognition** — credentials are technically excellent
   (Open Badges 3.0) but issued by an unknown issuer; partnerships are what
   make a badge mean something to an employer.

*Scoring reflects verified capability, not aspiration. Update this file when
a gap above is closed — with the source that proves it.*
