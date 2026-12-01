import "./globals.css";

import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { Cursor } from "@/components/motion/cursor";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { JsonLd } from "@/components/ui/json-ld";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { brandHex } from "@/lib/og";
import { openGraphBase, siteJsonLd } from "@/lib/seo";
import { themeInitScript } from "@/lib/theme";

const title = `${siteConfig.name} — ${siteConfig.positioning}`;
const titleTemplate = `%s — ${siteConfig.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: titleTemplate },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    // Let search show the large share images and full snippets.
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    ...openGraphBase,
    title: { default: title, template: titleTemplate },
    description: siteConfig.description,
    url: "/",
  },
  // Title, description and image fill in from each page's Open Graph.
  twitter: {
    card: "summary_large_image",
    site: siteConfig.socials.x.handle,
    creator: siteConfig.socials.x.handle,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: brandHex.paper },
    { media: "(prefers-color-scheme: dark)", color: brandHex.ink },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={siteJsonLd} />
        <MotionProvider>
          <SmoothScroll>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <ScrollProgress />
            <Cursor />
            <CookieConsent />
            <PreviewBanner />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
