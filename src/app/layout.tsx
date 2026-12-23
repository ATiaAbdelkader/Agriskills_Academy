import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import ClientProviders from "@/components/ClientProviders";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

// Cairo covers both Latin and Arabic, so it is the single app-wide font for
// every locale (including Arabic / RTL).
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
});

export const metadata: Metadata = {
  title: "AgriSkills Academy — Agriculture Training Platform",
  description:
    "Master modern agriculture with expert-led courses, hands-on farm simulators, AI crop diagnostics, and a thriving community of farmers.",
  // The manifest lives in public/ (Next only auto-links app/manifest.*),
  // so reference it explicitly or the PWA is never installable.
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cairo.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ClientProviders>
            {children}
          </ClientProviders>
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
