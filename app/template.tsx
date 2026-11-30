"use client";

import { useEffect, useState } from "react";

import { Mark } from "@/components/ui/logo";

/*
 * Module state survives route changes but not a full reload, so the first
 * page paints immediately (good for LCP) and only client-side navigations
 * get the wipe.
 */
let hasNavigated = false;

/**
 * Remounts on every route change. A Signal panel with the mark covers the
 * screen and wipes upward, then the page rises in beneath it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [wipe] = useState(() => hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {wipe ? (
        <div
          aria-hidden
          className="page-wipe pointer-events-none fixed inset-0 z-90 flex items-center justify-center bg-signal"
        >
          <Mark
            className="h-16 w-16 text-ink"
            knockout="var(--color-signal)"
            dotClassName="fill-ink"
          />
        </div>
      ) : null}
      <div className={wipe ? "page-in" : undefined}>{children}</div>
    </>
  );
}
