"use client";

import { domAnimation, LazyMotion } from "motion/react";

/**
 * Loads Motion's animation features lazily and enforces the lightweight `m`
 * component (via `strict`), keeping the library's bundle cost to a few kB.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
