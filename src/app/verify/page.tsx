import type { Metadata } from "next";
import ClientPage from "./page.client";

export const dynamic = "force-dynamic";

/**
 * When someone shares /verify?code=AGS-XXXX-YYYY, crawlers ask for this
 * page's metadata. We render og:image pointing at the branded share card
 * (/api/og?code=...) so LinkedIn, X, WhatsApp and Facebook show a rich
 * preview instead of a bare link.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}): Promise<Metadata> {
  const { code } = await searchParams;
  const certId = code?.trim().toUpperCase();
  return {
    title: certId
      ? `Certificate ${certId} · AgriSkills Academy`
      : "Verify a Certificate · AgriSkills Academy",
    description:
      "Confirm any AgriSkills Academy certificate is genuine on the public ledger.",
    openGraph: {
      title: certId
        ? `Certificate ${certId} — AgriSkills Academy`
        : "Verify a Certificate",
      description: "AgriSkills Academy verified credential — check the public ledger.",
      type: "website",
      images: certId
        ? [
            {
              url: `/api/og?code=${encodeURIComponent(certId)}`,
              width: 1200,
              height: 630,
              alt: `Certificate ${certId} — AgriSkills Academy`,
            },
          ]
        : [],
    },
  };
}

export default function PageWrapper() {
  return <ClientPage />;
}