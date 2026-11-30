"use client";

import { useEffect, useRef, useState } from "react";

interface InViewOptions {
  /** Keep observing after the first hit (default: trigger once). */
  repeat?: boolean;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Tracks whether an element is on screen. Content hidden before reveal is
 * gated behind `@media (scripting: enabled)`, so nothing stays hidden if
 * this never fires.
 */
export function useInView<T extends Element>({
  repeat = false,
  rootMargin = "0px 0px -10% 0px",
  threshold = 0.1,
}: InViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (!repeat) observer.disconnect();
        } else if (repeat) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [repeat, rootMargin, threshold]);

  return [ref, inView] as const;
}

/** True when the visitor asked for reduced motion. Safe during SSR. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
