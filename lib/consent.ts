import { useSyncExternalStore } from "react";

import { siteConfig } from "@/config/site";

type Consent = "granted" | "denied";

const STORAGE_KEY = "cookie-consent";
const listeners = new Set<() => void>();
// Keeps the choice for this visit when storage is blocked (private mode).
let fallback: Consent | null = null;

const parse = (value: string | null): Consent | null =>
  value === "granted" || value === "denied" ? value : null;

function read() {
  try {
    return parse(localStorage.getItem(STORAGE_KEY)) ?? fallback;
  } catch {
    return fallback;
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/*
 * A loaded gtag script can't be unloaded, so withdrawing consent uses GA's
 * documented opt-out flag and deletes the `_ga` cookies it already set.
 */
function setAnalyticsDisabled(disabled: boolean) {
  if (!siteConfig.gaId) return;
  (window as unknown as Record<string, boolean>)[
    `ga-disable-${siteConfig.gaId}`
  ] = disabled;
  if (!disabled) return;

  // GA sets cookies on the top-level domain, so clear both scopes.
  const host = location.hostname;
  const scopes = [
    "",
    `; domain=${host}`,
    `; domain=.${host.replace(/^www\./, "")}`,
  ];
  for (const cookie of document.cookie.split("; ")) {
    const [name = ""] = cookie.split("=");
    if (!name.startsWith("_ga")) continue;
    for (const scope of scopes) {
      document.cookie = `${name}=; max-age=0; path=/${scope}`;
    }
  }
}

function update(value: Consent | null) {
  fallback = value;
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is unavailable; the in-memory fallback covers this visit.
  }
  listeners.forEach((notify) => notify());
}

/** Records the visitor's analytics choice. */
export function saveConsent(value: Consent) {
  setAnalyticsDisabled(value === "denied");
  update(value);
}

/** Clears the stored choice so the banner asks again. */
export function resetConsent() {
  update(null);
}

/** The stored choice; "pending" on the server and during hydration. */
export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => "pending" as const);
}
