import { NextRequest, NextResponse } from "next/server";
import { issuerProfileJsonLd } from "@/lib/openbadges";

export const dynamic = "force-dynamic";

/**
 * The Open Badges 3.0 issuer Profile for AgriSkills Academy, served as
 * JSON-LD at a stable URL referenced by every assertion.
 */
export function GET(request: NextRequest) {
  const origin = new URL(request.url).origin;
  return new NextResponse(issuerProfileJsonLd(origin), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}