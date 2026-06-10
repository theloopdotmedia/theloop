"use client";

import { m, useScroll, useSpring, useTransform } from "motion/react";

const RING_PATH = "M37 85.7 A38 38 0 1 1 63 85.7";

/**
 * Floating back-to-top button whose Loop ring fills with scroll progress.
 * Fades in once the reader is past the hero and stays out of the way on
 * small screens.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0.04, 0.12], [0, 1]);
  const pointerEvents = useTransform(scrollYProgress, (value) =>
    value > 0.08 ? ("auto" as const) : ("none" as const),
  );

  return (
    <m.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{ opacity, pointerEvents }}
      className="fixed right-5 bottom-5 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-sm transition-colors hover:border-border-strong sm:flex"
    >
      <svg viewBox="0 0 100 100" fill="none" aria-hidden className="h-6 w-6">
        <path
          d={RING_PATH}
          stroke="currentColor"
          strokeOpacity={0.15}
          strokeWidth={11}
          strokeLinecap="round"
          className="text-foreground"
        />
        <m.path
          d={RING_PATH}
          stroke="currentColor"
          strokeWidth={11}
          strokeLinecap="round"
          className="text-orange"
          style={{ pathLength }}
        />
      </svg>
    </m.button>
  );
}
