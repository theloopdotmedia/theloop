import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { siteConfig } from "@/config/site";

/*
 * Type system.
 * `--font-aeonik` is the primary geometric-sans slot. Manrope stands in as a
 * free, geometric substitute for Aeonik — swap the loader here for a licensed
 * Aeonik (e.g. next/font/local) and nothing else needs to change.
 * Bebas Neue drives display titles and accents.
 */
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-aeonik",
  display: "swap",
});

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — AI studio`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AI studio",
    "AI products",
    "agentic systems",
    "MCP servers",
    "RAG",
    "AI integration",
    "fine-tuning",
  ],
  openGraph: {
    title: `${siteConfig.name} — AI studio`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI studio`,
    description: siteConfig.description,
    creator: siteConfig.socials.x.handle,
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ScrollProgress />
        </MotionProvider>
      </body>
    </html>
  );
}
