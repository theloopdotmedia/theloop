"use client";

import Link from "next/link";
import Script from "next/script";

import { Button } from "@/components/ui/button";
import { legalNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { saveConsent, useConsent } from "@/lib/consent";

/**
 * Cookie banner that gates Google Analytics: the gtag script is never
 * requested until the visitor accepts.
 */
export function CookieConsent() {
  const consent = useConsent();
  const { gaId, cookies } = siteConfig;

  if (!gaId || consent === "pending" || consent === "denied") return null;

  if (consent === "granted") {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "${gaId}");`}
        </Script>
      </>
    );
  }

  return (
    <section
      aria-label={cookies.region}
      className="page-in fixed inset-x-4 bottom-4 z-50 rounded-2xl border border-border bg-surface/90 p-5 backdrop-blur-md sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
    >
      <p className="label text-muted">{cookies.label}</p>
      <p className="mt-3 text-sm text-foreground">
        {cookies.message}{" "}
        <Link
          href={legalNav.privacy.href}
          className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
        >
          {cookies.policy}
        </Link>
      </p>
      <div className="mt-5 flex gap-2">
        <Button size="sm" arrow="none" onClick={() => saveConsent("granted")}>
          {cookies.accept}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          arrow="none"
          onClick={() => saveConsent("denied")}
        >
          {cookies.decline}
        </Button>
      </div>
    </section>
  );
}
