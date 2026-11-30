"use client";

import { animate } from "motion";
import { useEffect, useRef } from "react";

import { useInView } from "@/lib/use-in-view";

interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

/**
 * Counts up to `value` when scrolled into view. Server-renders the final
 * number, so no-JS visitors and crawlers see the real figure.
 */
export function Counter({ value, suffix = "", className }: CounterProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = numberRef.current;
    if (!inView || !node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = Math.round(latest).toString();
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      <span ref={numberRef} className="tabular-nums">
        {value}
      </span>
      {suffix}
    </span>
  );
}
