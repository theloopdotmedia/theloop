"use client";

import { m, useScroll, useSpring, useTransform } from "motion/react";

import { scrollToTop, useLenis } from "@/components/providers/smooth-scroll";
import { ui } from "@/config/ui";
import { MARK_VIEWBOX, RING, ringCenterlinePath } from "@/lib/brand";

const TRACK = ringCenterlinePath();

/**
 * Floating back-to-top button. The "o" of the mark fills with scroll
 * progress. Fades in once the reader is past the hero.
 */
export function ScrollProgress() {
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0.04, 0.1], [0, 1]);
  const pointerEvents = useTransform(scrollYProgress, (value) =>
    value > 0.06 ? ("auto" as const) : ("none" as const),
  );

  const toTop = () => scrollToTop(lenis.current);

  return (
    <m.button
      type="button"
      aria-label={ui.backToTop}
      onClick={toTop}
      style={{ opacity, pointerEvents }}
      className="fixed right-5 bottom-5 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-md transition-colors hover:border-border-strong sm:flex"
    >
      <svg viewBox={MARK_VIEWBOX} fill="none" aria-hidden className="h-6 w-6">
        <path
          d={TRACK}
          stroke="currentColor"
          strokeOpacity={0.15}
          strokeWidth={RING.stroke}
        />
        <m.path
          d={TRACK}
          className="stroke-signal"
          strokeWidth={RING.stroke}
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </m.button>
  );
}
