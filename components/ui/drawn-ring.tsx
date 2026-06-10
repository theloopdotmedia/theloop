"use client";

import { m, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

interface DrawnRingProps {
  className?: string;
  strokeWidth?: number;
  /** Seconds to wait before the stroke starts drawing. */
  delay?: number;
}

/**
 * The Loop ring drawn on with an animated stroke — same path as LogoMark.
 * Decorative only (aria-hidden); renders fully drawn for users who prefer
 * reduced motion.
 */
export function DrawnRing({
  className,
  strokeWidth = 11,
  delay = 0,
}: DrawnRingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      className={cn("h-8 w-8", className)}
    >
      <m.path
        d="M37 85.7 A38 38 0 1 1 63 85.7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
      />
    </svg>
  );
}
