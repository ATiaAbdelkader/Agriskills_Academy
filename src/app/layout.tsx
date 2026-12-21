import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import ClientProviders from "@/components/ClientProviders";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Display serif for headings: warm, organic, agricultural character while
// staying modern. Data/labels keep the existing mono treatment.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgriSkills Academy — Agriculture Training Platform",
  description:
    "Master modern agriculture with expert-led courses, hands-on farm simulators, AI crop diagnostics, and a thriving community of farmers.",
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
        className={`${inter.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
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
