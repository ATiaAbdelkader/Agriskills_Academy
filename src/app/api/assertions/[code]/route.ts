import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { buildOpenBadgeAssertion } from "@/lib/openbadges";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const convex = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL ||
    "https://preview.placeholder.convex.cloud",
);

/**
 * Canonical, fetchable Open Badges 3.0 assertion for one certificate.
 * Open Badges wallets (and LinkedIn's import flow) dereference this URL to
 * read the credential as JSON-LD.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;
  const result = await convex.query(api.certificates.verify, { code });
  if (!result?.valid) {
    return NextResponse.json(
      { error: "certificate not found" },
      { status: 404 },
    );
  }
  const origin = new URL(request.url).origin;
  const doc = buildOpenBadgeAssertion({
    certId: result.certId,
    studentName: result.studentName,
    courseTitle: result.courseTitle,
    courseCategory: result.category,
    completedAt: result.completedAt,
    expiresAt: result.expiresAt,
    origin,
  });
  return new NextResponse(JSON.stringify(doc, null, 2), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}