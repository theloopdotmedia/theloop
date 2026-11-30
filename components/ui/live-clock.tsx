"use client";

import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: siteConfig.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/**
 * Studio local time, ticking every second. Renders a placeholder on the
 * server so there's no hydration mismatch, then fills in on mount.
 */
export function LiveClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className={className} suppressHydrationWarning>
      <span className="tabular-nums">{time ?? "--:--:--"}</span>{" "}
      {siteConfig.location.zoneLabel}
    </time>
  );
}

/** Pulsing Signal dot + status text. */
export function StatusDot({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden
        className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-signal"
      />
      {children}
    </span>
  );
}
