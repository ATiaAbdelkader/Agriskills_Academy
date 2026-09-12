import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import {
  issuerProfileJsonLd,
  type IssuerProfileData,
} from "@/lib/openbadges";

export const dynamic = "force-dynamic";

const convex = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL ||
    "https://preview.placeholder.convex.cloud",
);

/**
 * The Open Badges 3.0 issuer Profile, served as JSON-LD at a stable URL
 * referenced by every assertion. The profile is the admin-editable
 * organization identity (orgProfile table); when Convex is unreachable
 * (e.g. demo mode) the built-in defaults are served so verification
 * documents remain valid.
 */
export async function GET(request: NextRequest) {
  const origin = new URL(request.url).origin;
  let issuerData: IssuerProfileData | undefined;
  try {
    const profile = await convex.query(api.orgProfile.get, {});
    if (profile) {
      issuerData = {
        name: profile.name,
        description: profile.description,
        websiteUrl: profile.websiteUrl ?? undefined,
        email: profile.email ?? undefined,
        phone: profile.phone ?? undefined,
        logoUrl: profile.logoUrl ?? undefined,
        address: profile.address ?? undefined,
        accreditation: profile.accreditation ?? undefined,
        partnerships: profile.partnerships ?? undefined,
      };
    }
  } catch {
    // Demo mode / Convex unreachable: serve defaults.
  }
  return new NextResponse(issuerProfileJsonLd(origin, issuerData), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
