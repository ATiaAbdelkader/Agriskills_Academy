import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "@/lib/convex-react-safe";
import { fallbackCatalog } from "@/lib/seed-catalog";
import { useEffect, useRef } from "react";

/**
 * Returns true when the Convex client is pointing at a real deployment
 * (not the placeholder URL baked into ConvexClientProvider).
 */
export function isConvexConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  return Boolean(url && url !== "" && !url.includes("placeholder"));
}

/** Memoised flag — computed once per module load. */
const CONVEX_READY = isConvexConfigured();

/**
 * Subscribes to the training catalog. `courses.list` returns lightweight
 * summaries (metadata and module outline); the course reader loads the full
 * content for one course through `courses.getBySlug`.
 *
 * Seeding is a server-side concern: scheduled.ts re-applies all canonical
 * seed content every 12 hours (idempotent), so deployments receive new
 * courses and content upgrades without any client involvement.
 *
 * The client only bootstraps a brand-new, empty deployment once — when the
 * catalog query returns zero rows — so a fresh database is never blank
 * while waiting for the first cron tick. After that first run the seeds are
 * never triggered from the browser again.
 */
export function useCatalog() {
  const convexCourses = useQuery(api.courses.list);

  const seed = useMutation(api.courses.seed);
  const seedBundles = useMutation(api.bundles.seed);
  const seedDownloads = useMutation(api.downloads.seed);
  const seedStore = useMutation(api.store.seedStore);
  const seedMicroCreds = useMutation(api.microCredentials.seed);
  const seedMicroLessons = useMutation(api.microLessons.seed);
  const seedOfficeHours = useMutation(api.officeHours.seed);
  const seedCaseStudies = useMutation(api.caseStudies.seed);
  const seedCompetencies = useMutation(api.competencies.seedCompetencies);
  const seedLabs = useMutation(api.virtualLabs.seed);
  const seedCertTemplates = useMutation(api.certTemplates.seedTemplate);

  const attempted = useRef(false);

  // Bootstrap only when Convex is configured AND the catalog is empty.
  useEffect(() => {
    if (
      convexCourses !== undefined &&
      convexCourses.length === 0 &&
      !attempted.current &&
      CONVEX_READY
    ) {
      attempted.current = true;
      const bootstrap = async () => {
        let batch = 0;
         
        while (true) {
          const result = await seed({ batch });
          if (result.done) break;
          batch++;
        }
        await Promise.allSettled([
          seedBundles(),
          seedDownloads(),
          seedStore(),
          seedMicroCreds(),
          seedMicroLessons(),
          seedOfficeHours(),
          seedCaseStudies(),
          seedCompetencies(),
          seedLabs(),
          seedCertTemplates(),
        ]);
      };
      void bootstrap();
    }
  }, [
    convexCourses,
    seed,
    seedBundles,
    seedDownloads,
    seedStore,
    seedMicroCreds,
    seedMicroLessons,
    seedOfficeHours,
    seedCaseStudies,
    seedCompetencies,
    seedLabs,
    seedCertTemplates,
  ]);

  // Priority: Convex live data > fallback > undefined (loading)
  if (convexCourses !== undefined) return convexCourses;
  if (!CONVEX_READY) return fallbackCatalog;
  return undefined;
}
