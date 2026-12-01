import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Cursor } from "@/components/motion/cursor";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { siteConfig } from "@/config/site";

/*
 * Type system: Geist for everything (the wordmark is drawn from it),
 * Geist Mono for labels, numbers and the live clock.
 */
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${siteConfig.name} — ${siteConfig.positioning}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AI studio",
    "AI product development",
    "agentic systems",
    "MCP servers",
    "RAG",
    "branding agency",
    "product design",
    "Bangalore",
  ],
  openGraph: {
    title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    creator: siteConfig.socials.x.handle,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efea" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

/*
 * Applies the saved (or system-preferred) theme before first paint so light
 * users never see a dark flash. Dark is the default, so no-JS visitors get
 * the core brand theme.
 */
const themeInitScript = `try {
  var theme = localStorage.getItem("theme");
  if (theme === "light" || (!theme && matchMedia("(prefers-color-scheme: light)").matches)) {
    document.documentElement.classList.add("light");
  }
} catch (e) {}`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  email: siteConfig.email,
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.country,
  },
  sameAs: Object.values(siteConfig.socials).map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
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
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
