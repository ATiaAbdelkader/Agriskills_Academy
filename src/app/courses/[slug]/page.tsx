import type { Metadata } from "next";
import ClientPage from "./page.client";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `${title} | AgriSkills Academy`,
    description: `Learn ${title} with AgriSkills Academy — practical agriculture training with modules, quizzes, and certificates.`,
  };
}

export default function PageWrapper() {
  return <ClientPage />;
}