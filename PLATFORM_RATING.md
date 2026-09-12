# AgriSkills Academy — Honest Platform Assessment

*Last audited: September 2026 (v1 scope: host lessons for students; updated
after the instructor-pipeline build — gap #2 from the previous revision is
closed — and again after the content-translation build, closing gap #1;
photo-diagnosis gap #3 was closed earlier)*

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
| Photo diagnosis (vision) | ✅ Real | Upload a crop photo → stored in Convex file storage → sent to a vision model → parsed, clamped JSON diagnosis saved server-side with source tagging and keyword-library fallback (`src/convex/cropDoctorVision.ts`, `cropDoctor.ts`, `src/lib/visionDiagnosis.ts`). Still one model call per photo — not a continuous monitoring product |
| Adaptive quiz / insights | ✅ Present | Basic adaptive quiz logic and learning insights (not "AI-powered NLP analysis" — keep the claim modest) |
| Farm tools | ⚠️ Present but simple | Farm simulator (rules-based), virtual labs (guided exercises), soil reports, ROI calculator, field journal. These are teaching aids, not farm-management software |
| Crop Doctor | ✅ Two real paths | Text path: guided keyword matching over a curated 10-disease knowledge base. Photo path: real vision-model analysis with graceful degradation when AI is unconfigured (`src/convex/cropDoctor.ts`, `cropDoctorVision.ts`). Results are labeled with their source in the UI |
| PWA / offline | ✅ Real | Installable PWA with asset caching (`ServiceWorkerRegister.tsx`, `public/sw.js`). Lessons save for offline reading (`src/lib/offline.ts`). Quiz submissions made offline are queued durably (`src/lib/offline-queue.ts`) and drained by a background sync engine on reconnect (`OfflineSyncProvider`), with client-generated idempotency keys so replays can't double-count attempts. Videos and live sessions still need connectivity |
| i18n | ✅ UI + course content | 7 locales × 197 keys cover navigation/chrome. Course content now translates on demand: the reader offers per-module and course-level translation into the student's UI locale via the AI gateway, caches every result server-side (`contentTranslations` table), and serves it to all future students. Shape guards keep quiz option counts/answerIndex valid; unverifiable lines fall back to English per-string. AI quality — not human-reviewed like FAO's 40+ languages, but real content reach |
| Payments | ⚠️ Wired, key-gated | Full Stripe Checkout flow exists: hosted checkout → server-side verification → booking settlement → admin refunds (`src/convex/bookings.ts`). Hardened: refunds are admin-only, checkout/verification are owner-only, and settlement runs through internal mutations so payment state can't be spoofed from the client. **Webhook reconciliation is live** (`/stripe_webhook`, signature-verified, idempotent — `src/convex/stripeWebhook*.ts`): a paid booking settles even when the redirect back is interrupted. Activates by adding `STRIPE_SECRET_KEY` (+ optional `STRIPE_WEBHOOK_SECRET`) in the Keys tab |
| Content authoring | ✅ Instructor pipeline | Admin course CRUD and a full content editor (modules, content blocks, quizzes, AI outline drafting) are role-gated. Instructors now apply at `/instructor`, admins approve and assign courses (`src/convex/instructors.ts`), and assigned instructors grade open quiz answers from their own console — no admin rights needed |

## Honest comparison (who a student would actually pick)

| Category | AgriSkills | FAO eLearning | Coursera (ag specialization) | Plantix |
|---|---|---|---|---|
| Depth per course | **9** — structured, quiz-gated, progressive | 6 — broad but shallow per course | 8 — rigorous | n/a |
| Catalog breadth | 7 — 90 niche courses | **10** — 600+ courses | 6 — small ag subset | n/a |
| Credentials | **8** — Open Badges 3.0, verifiable, free | 7 — respected, free | 9 — university-branded | 1 |
| Practice tools | **9** — simulators, labs, journals, real photo diagnosis | 2 — none | 4 | 8 — excellent diagnosis |
| Language reach | 7 — on-demand AI content translation + 7-locale UI | **10** — 40+ human-translated languages | 8 | 8 |
| Interactivity/gamification | **9** | 2 | 5 | 5 |
| Offline/mobile | 8 — real PWA: offline reading + queued sync for submissions; no native app | 7 | 9 | **10** |
| Community | **8** | 4 | 6 | 6 |
| Recognition/brand trust | 3 — unknown issuer | **9** — FAO brand | 9 | 6 |
| Price | **10** — free catalog | 10 | 5 | 8 |
| **Overall** | **7.9** | **7.1** | **7.2** | **6.4** |

### Verdict

AgriSkills Academy is a **credible specialist LMS with unusually strong
curriculum structure and the best-in-class verifiable-credential story for its
segment** — roughly at parity with FAO eLearning and Coursera's agriculture
shelf on overall usefulness, ahead of both on interactivity, behind both on
brand recognition and language reach. It is **not** the most feature-rich
platform in the world; its farm tools are teaching aids, its AI features are
two real integrations (study assistant, vision diagnosis) plus several simple
heuristics, and instructor workflow/institutional trust remain real gaps.

## The gaps, in priority order (what would move the needle)

1. ~~**Translated course content**~~ — **closed.** The course reader offers
   one-click translation of the course header and any module into the
   student's UI locale (ar/fr/es/sw/pt/hi). Translations run through the
   platform AI gateway (`src/convex/contentTranslationsAi.ts`), are cached
   in the `contentTranslations` table, and are served from cache to every
   future student — each string is paid for once. Merging is guarded by
   `src/lib/course-translation.ts` (12 unit tests): structure always comes
   from the source, so quiz option counts and `answerIndex` stay valid, and
   any unverifiable line falls back to English individually. A
   show-original toggle lets students compare. Honest limits: machine
   quality, not human-reviewed; regeneration/review tooling for admins is
   future work.
2. ~~**Instructor workflow**~~ — **closed.** Students apply to teach at
   `/instructor`; admins review applications, grant the instructor role, and
   assign courses in the admin console's Instructors tab
   (`src/convex/instructors.ts`, `src/components/admin/InstructorsTab.tsx`);
   assigned instructors grade open quiz answers in `/instructor` with the
   same attempt-finalization rules as the admin path. Grading is scoped
   server-side: an instructor can only touch attempts in courses assigned to
   them.
3. **Sign-in reliability** — **closed.** The bundled email-OTP provider's
   relay rejected all real recipients (unverified sending domain), so
   verification codes never arrived. Auth now uses Convex Auth's built-in
   Password provider (email + password, Scrypt-hashed) plus anonymous guest
   sign-in — no email dependency. Password reset awaits a working sender.
4. **Payments** — the Stripe flow is built, hardened, and webhook-backed (see
   table above); it goes live the moment `STRIPE_SECRET_KEY` is set in the
   Keys tab. Remaining hardening: a mobile-money rail (Paystack/Flutterwave)
   for markets where Stripe has no merchant support (e.g. Kenya, Nigeria).
5. ~~**Offline depth**~~ — **closed.** Quiz submissions made offline are
   queued in localStorage with per-quiz dedupe (a refined offline retake
   replaces the queued attempt), then flushed by a background sync engine
   mounted app-wide (`src/components/OfflineSyncProvider.tsx`) on reconnect,
   on mount, and on a periodic sweep. Server-side idempotency
   (`quizAttempts.submissionId` + duplicate check in `submitQuiz`) makes
   replayed flushes harmless. Journal entries queue too (per-entry records
   flushed through `fieldJournal.create` with a `clientRef` idempotency
   key — replayed flushes never duplicate an entry), so field observations
   written with no signal are saved and synced automatically. 17 unit
   tests cover the queue. Remaining honest limits: comments don't queue
   yet, and videos/live sessions are inherently online.
6. **Institutional recognition** — **code side closed; partnership pending.**
   The issuer identity behind every Open Badge is now admin-editable
   (`orgProfile` table): name, description, contact, logo, and
   accreditation/partnership lines flow into `/api/issuer`, every badge
   assertion, and the public verify page (edit via Admin → Organization).
   What remains is the human work this tooling exists for: sign a real
   accrediting/partner institution and record it in that profile.

*Scoring reflects verified capability, not aspiration. Update this file when
a gap above is closed — with the source that proves it.*

*Scoring reflects verified capability, not aspiration. Update this file when
a gap above is closed — with the source that proves it.*
