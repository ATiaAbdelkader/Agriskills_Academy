import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const convex = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL ||
    "https://preview.placeholder.convex.cloud",
);

const INK = "#1c1f1a";
const MUTED = "#6b7268";
const GREEN = "#2d6a3f";
const PAPER = "#f6f5ef";
const LINE = "#d8d4c6";

const fmtDate = (ms: number) =>
  new Date(ms).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

/**
 * Branded share card for a verified certificate. Crawlers (LinkedIn, X,
 * WhatsApp, Facebook) render this PNG when someone shares the verify URL —
 * /verify?code=AGS-XXXX-YYYY — which the verify page advertises via
 * og:image. Terminal theme: off-white paper, green status accents.
 */
export async function GET(request: NextRequest) {
  const code = (request.nextUrl.searchParams.get("code") ?? "")
    .trim()
    .toUpperCase();
  if (!code) {
    return new Response("missing certificate code", { status: 400 });
  }

  const result = await convex.query(api.certificates.verify, { code });
  if (!result?.valid) {
    return new Response("certificate not found", { status: 404 });
  }

  const expired = result.expiresAt <= Date.now();

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: PAPER,
          color: INK,
          display: "flex",
          flexDirection: "column",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        {/* Outer frame — double border like the printed certificate */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            border: `3px double ${LINE}`,
            padding: 28,
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              border: `1px solid ${LINE}`,
              padding: "36px 44px",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1px solid ${LINE}`,
                paddingBottom: 22,
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 30, fontWeight: 700 }}>
                  AgriSkills
                </span>
                <span style={{ fontSize: 22, color: MUTED }}>Academy</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: GREEN,
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: 1,
                }}
              >
                <span>●</span>
                <span>
                  {expired ? "[warn] expired credential" : "[ok] verified credential"}
                </span>
              </div>
            </div>

            {/* Body */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: "28px 0",
              }}
            >
              <div
                style={{
                  fontSize: 17,
                  letterSpacing: 6,
                  color: GREEN,
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                certificate of completion
              </div>

              <div
                style={{
                  marginTop: 26,
                  fontSize: 62,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  maxWidth: 920,
                }}
              >
                {result.studentName}
              </div>

              <div
                style={{
                  marginTop: 22,
                  fontSize: 20,
                  color: MUTED,
                }}
              >
                has successfully completed
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  border: `2px solid ${GREEN}`,
                  background: "#ffffff",
                  padding: "16px 34px",
                  fontSize: 28,
                  fontWeight: 600,
                }}
              >
                <span style={{ color: GREEN, fontSize: 22 }}>$</span>
                {result.courseTitle}
                <span
                  style={{
                    width: 14,
                    height: 26,
                    background: GREEN,
                    opacity: 0.9,
                  }}
                />
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: `1px solid ${LINE}`,
                paddingTop: 22,
                fontSize: 17,
                color: MUTED,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 13,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#9aa093",
                  }}
                >
                  certificate no.
                </div>
                <div style={{ marginTop: 6, fontSize: 20, fontWeight: 600, color: INK }}>
                  {result.certId}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#9aa093",
                  }}
                >
                  completed
                </div>
                <div style={{ marginTop: 6, fontSize: 20, fontWeight: 600, color: INK }}>
                  {fmtDate(result.completedAt)}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#9aa093",
                  }}
                >
                  valid through
                </div>
                <div style={{ marginTop: 6, fontSize: 20, fontWeight: 600, color: INK }}>
                  {fmtDate(result.expiresAt)}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <div
                  style={{
                    fontSize: 15,
                    color: GREEN,
                    fontWeight: 600,
                  }}
                >
                  verify: {result.certId}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}