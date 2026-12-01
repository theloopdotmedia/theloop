"use client";

import { type SpringOptions, useMotionValue, useSpring } from "motion/react";

/** An x/y pair of motion values, each with a spring that trails it. */
export function useSpringPoint(spring: SpringOptions, initial = 0) {
  const x = useMotionValue(initial);
  const y = useMotionValue(initial);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);
  return { x, y, springX, springY };
}
