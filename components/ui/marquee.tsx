"use client";

import { useState } from "react";

import { ui } from "@/config/ui";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: React.ReactNode[];
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  itemClassName?: string;
  /** Show a pause/play control (needed for content that keeps moving). */
  pausable?: boolean;
  label?: string;
  /** Position classes for the pause control. */
  controlClassName?: string;
}

/**
 * CSS-only infinite marquee. The list is rendered twice and shifted by half,
 * so the loop is seamless. Pauses on hover, via the control, and stops for
 * reduced-motion visitors.
 */
export function Marquee({
  items,
  duration = 40,
  className,
  itemClassName,
  pausable = true,
  label = ui.marquee.label,
  controlClassName = "right-0 -bottom-9",
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item, index) => (
        <li
          key={index}
          className={cn("flex shrink-0 items-center", itemClassName)}
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("relative", className)}>
      <div
        className="marquee overflow-hidden"
        data-paused={paused}
        role="region"
        aria-label={label}
      >
        <div
          className="marquee-track flex w-max"
          style={
            { "--marquee-duration": `${duration}s` } as React.CSSProperties
          }
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
      {pausable ? (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className={cn(
            "absolute label text-muted transition-colors hover:text-foreground",
            controlClassName,
          )}
        >
          {paused ? ui.marquee.play : ui.marquee.pause}
        </button>
      ) : null}
    </div>
  );
}
