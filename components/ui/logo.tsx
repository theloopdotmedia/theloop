"use client";

import { useEffect, useRef } from "react";

import {
  DOT,
  dotPosition,
  GLYPHS,
  MARK_PATH,
  MARK_VIEWBOX,
  RING,
  RING_OFFSET_X,
  ringCenterlinePath,
  WORDMARK_VIEWBOX,
} from "@/lib/brand";
import { cn } from "@/lib/utils";

const REST = dotPosition(DOT.restAngle);

/**
 * Moves an SVG group around the o's centre line with requestAnimationFrame.
 * Pauses off-screen and for reduced-motion visitors (the dot then rests at
 * 45°, which is also what the server renders).
 */
function useOrbit(
  groupRef: React.RefObject<SVGGElement | null>,
  {
    enabled,
    period,
    offsetX,
  }: { enabled: boolean; period: number; offsetX: number },
) {
  useEffect(() => {
    const group = groupRef.current;
    if (!enabled || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const svg = group.ownerSVGElement;
    let frame = 0;
    let running = false;
    let start = 0;
    let elapsed = 0;

    const tick = (now: number) => {
      const t = elapsed + (now - start);
      const angle = DOT.restAngle - ((t / period) % 1) * 360;
      const { x, y } = dotPosition(angle, offsetX);
      group.setAttribute("transform", `translate(${x} ${y})`);
      frame = requestAnimationFrame(tick);
    };

    const play = () => {
      if (running) return;
      running = true;
      start = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      if (!running) return;
      running = false;
      elapsed += performance.now() - start;
      cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(([entry]) =>
      entry?.isIntersecting ? play() : pause(),
    );
    if (svg) observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [enabled, groupRef, period, offsetX]);
}

/** The Signal dot with its knockout, drawn at the origin of its group. */
function Dot({
  knockout = "var(--color-background)",
  className = "fill-signal",
}: {
  knockout?: string;
  className?: string;
}) {
  return (
    <>
      <circle r={DOT.knockout} fill={knockout} />
      <circle r={DOT.r} className={className} />
    </>
  );
}

interface WordmarkProps {
  className?: string;
  /** Color behind the logo — the gap around the dot is cut in this color. */
  knockout?: string;
  /** Let the dot ride around the o. */
  orbit?: boolean;
  /** Letters rise and the dot drops in on mount (hero / footer). */
  intro?: boolean;
  title?: string;
}

/**
 * The "loop" wordmark, outlined from Geist so the ring is the real "o" and
 * every letter shares one baseline. Inherits `currentColor`.
 */
export function Wordmark({
  className,
  knockout,
  orbit = false,
  intro = false,
  title = "loop",
}: WordmarkProps) {
  const dotRef = useRef<SVGGElement>(null);
  useOrbit(dotRef, { enabled: orbit, period: 9000, offsetX: RING_OFFSET_X });

  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      role="img"
      aria-label={title}
      className={cn("block h-auto overflow-visible", className)}
    >
      {GLYPHS.map((glyph, index) => (
        <path
          key={index}
          d={glyph.d}
          fill="currentColor"
          style={
            intro
              ? {
                  animation: `glyph-rise 1.1s var(--ease-out-expo) ${index * 70}ms both`,
                  transformBox: "fill-box",
                }
              : undefined
          }
        />
      ))}
      <g
        ref={dotRef}
        transform={`translate(${REST.x + RING_OFFSET_X} ${REST.y})`}
      >
        <g
          style={
            intro
              ? {
                  animation: "dot-in 0.7s var(--ease-out-expo) 0.55s both",
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
              : undefined
          }
        >
          <Dot knockout={knockout} />
        </g>
      </g>
    </svg>
  );
}

interface MarkProps {
  className?: string;
  knockout?: string;
  orbit?: boolean;
  /** Ring draws itself, then the dot pops in. */
  draw?: boolean;
  /** Seconds for one orbit. */
  period?: number;
  title?: string;
  /** Fill class for the dot — e.g. "fill-ink" for the one-color mark on Signal. */
  dotClassName?: string;
}

const CENTERLINE = ringCenterlinePath();
const CENTERLINE_LENGTH = 1400;

/**
 * The mark on its own: the "o" with the dot riding it.
 * With `draw`, a stroked centre line draws on and cross-fades to the real
 * glyph, so the finished mark is pixel-identical to the logo.
 */
export function Mark({
  className,
  knockout,
  orbit = false,
  draw = false,
  period = 9000,
  title,
  dotClassName,
}: MarkProps) {
  const dotRef = useRef<SVGGElement>(null);
  useOrbit(dotRef, { enabled: orbit, period, offsetX: 0 });

  return (
    <svg
      viewBox={MARK_VIEWBOX}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("block overflow-visible", className)}
    >
      {draw ? (
        <path
          d={CENTERLINE}
          fill="none"
          stroke="currentColor"
          strokeWidth={RING.stroke}
          strokeLinecap="round"
          strokeDasharray={CENTERLINE_LENGTH}
          style={
            {
              "--len": CENTERLINE_LENGTH,
              animation:
                "draw-ring 1.4s var(--ease-in-out-quart) 0.2s both, fade-in 0.3s linear 1.5s reverse both",
            } as React.CSSProperties
          }
        />
      ) : null}
      <path
        d={MARK_PATH}
        fill="currentColor"
        style={
          draw ? { animation: "fade-in 0.3s linear 1.5s both" } : undefined
        }
      />
      <g ref={dotRef} transform={`translate(${REST.x} ${REST.y})`}>
        <g
          style={
            draw
              ? {
                  animation: "dot-in 0.6s var(--ease-out-expo) 1.45s both",
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
              : undefined
          }
        >
          <Dot knockout={knockout} className={dotClassName} />
        </g>
      </g>
    </svg>
  );
}
