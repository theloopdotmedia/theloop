"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  DOT,
  dotPosition,
  GLYPHS,
  MARK_PATH,
  MARK_VIEWBOX,
  RING_OFFSET_X,
  ringCenterlinePath,
  WORDMARK_VIEWBOX,
} from "@/lib/brand";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const REST = dotPosition(DOT.restAngle);

/**
 * Moves an SVG group around the o's centre line with requestAnimationFrame.
 * Pauses off-screen and for reduced-motion visitors (the dot then rests at
 * 45°, which is also what the server renders). `delay` holds the dot at rest
 * first, so an intro animation can finish before it starts moving.
 */
function useOrbit(
  groupRef: React.RefObject<SVGGElement | null>,
  {
    enabled,
    period,
    offsetX,
    delay = 0,
  }: { enabled: boolean; period: number; offsetX: number; delay?: number },
) {
  useEffect(() => {
    const group = groupRef.current;
    if (!enabled || !group) return;
    if (prefersReducedMotion()) return;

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
    const timer = window.setTimeout(() => {
      if (svg) observer.observe(svg);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [enabled, groupRef, period, offsetX, delay]);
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
  /** The ring draws itself on, then the dot pops in at its resting point. */
  draw?: boolean;
  /** Seconds for one orbit. */
  period?: number;
  title?: string;
  /** Fill class for the dot — e.g. "fill-ink" for the one-color mark on Signal. */
  dotClassName?: string;
  /** The dot drops off the ring and lands below it (error states). */
  fall?: boolean;
}

const CENTERLINE = ringCenterlinePath();
/** Slightly longer than the path (~1397) so the finished stroke closes. */
const CENTERLINE_LENGTH = 1400;
/** Wide enough to cover the o's thickest stroke (110) with room to spare. */
const MASK_STROKE = 220;
const DRAW_MS = 1400;
const DRAW_DELAY_MS = 200;
const DOT_IN_MS = 1450;

/**
 * The mark on its own: the "o" with the dot riding it.
 *
 * With `draw`, the real glyph is revealed through a mask whose stroke sweeps
 * around the o's centre line. Only the true letterform is ever painted, so
 * there is no stand-in shape to swap out at the end (which used to flicker).
 */
export function Mark({
  className,
  knockout,
  orbit = false,
  draw = false,
  period = 9000,
  title,
  dotClassName,
  fall = false,
}: MarkProps) {
  const dotRef = useRef<SVGGElement>(null);
  const maskId = `mark-draw-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  // Drop the mask once the sweep is done: its two ends meet at the start
  // point and leave a hairline seam that shows once the dot moves away.
  const [drawing, setDrawing] = useState(draw);
  useEffect(() => {
    if (!draw) return;
    const timer = window.setTimeout(
      () => setDrawing(false),
      DRAW_DELAY_MS + DRAW_MS + 100,
    );
    return () => window.clearTimeout(timer);
  }, [draw]);
  useOrbit(dotRef, {
    enabled: orbit,
    period,
    offsetX: 0,
    // Let the dot settle at rest after the intro before it starts orbiting.
    delay: draw ? DOT_IN_MS + 700 : 0,
  });

  return (
    <svg
      viewBox={MARK_VIEWBOX}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("block overflow-visible", className)}
    >
      {drawing ? (
        <defs>
          {/* Explicit region: the glyph sits at negative y (above the baseline),
              outside a mask's default area, which would clip it. */}
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={-300}
            y={-900}
            width={1300}
            height={1300}
          >
            <path
              d={CENTERLINE}
              fill="none"
              stroke="white"
              strokeWidth={MASK_STROKE}
              strokeDasharray={CENTERLINE_LENGTH}
              style={
                {
                  "--len": CENTERLINE_LENGTH,
                  animation: `draw-ring ${DRAW_MS}ms var(--ease-in-out-quart) ${DRAW_DELAY_MS}ms both`,
                } as React.CSSProperties
              }
            />
          </mask>
        </defs>
      ) : null}
      <path
        d={MARK_PATH}
        fill="currentColor"
        mask={drawing ? `url(#${maskId})` : undefined}
      />
      <g ref={dotRef} transform={`translate(${REST.x} ${REST.y})`}>
        <g
          className={fall ? "dot-fall" : undefined}
          style={
            draw
              ? {
                  animation: `dot-in 0.6s var(--ease-out-expo) ${DOT_IN_MS}ms both`,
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
