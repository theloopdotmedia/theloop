"use client";

import { siteConfig } from "@/config/site";
import { resetConsent } from "@/lib/consent";

/** Footer link that reopens the cookie banner so visitors can change their choice. */
export function CookieSettings() {
  if (!siteConfig.gaId) return null;

  return (
    <button
      type="button"
      onClick={resetConsent}
      className="text-left label transition-colors hover:text-foreground"
    >
      {siteConfig.cookies.settings}
    </button>
  );
}
