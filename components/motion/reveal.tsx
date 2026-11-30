"use client";

import { Fragment } from "react";

import { useInView } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  /** Milliseconds to hold before the entrance starts (for staggered grids). */
  delay?: number;
}

/**
 * Fades and lifts children in the first time they scroll into view.
 * The hidden state lives behind `@media (scripting: enabled)` in globals.css,
 * so content stays visible for crawlers and no-JS visitors.
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      className={cn("reveal", inView && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...props}
    >
      {children}
    </Tag>
  );
}

export interface Segment {
  text: string;
  /** "dim" renders the segment one step back, per the two-tone headline rule. */
  tone?: "default" | "dim";
}

interface SplitTextProps {
  as?: React.ElementType;
  /** A plain string, or two-tone segments. */
  text: string | Segment[];
  /** End on the Signal full stop. */
  stop?: boolean;
  className?: string;
  /** Extra delay in ms before the first word rises. */
  delay?: number;
  /** Start immediately instead of waiting to scroll into view. */
  immediate?: boolean;
  id?: string;
}

/**
 * Word-mask reveal: each word rises from behind its own clip, staggered.
 * Renders real text (no aria tricks needed) and stays fully visible without JS.
 */
export function SplitText({
  as: Tag = "p",
  text,
  stop = false,
  className,
  delay = 0,
  immediate = false,
  id,
}: SplitTextProps) {
  const [ref, inView] = useInView<HTMLElement>();
  const segments: Segment[] =
    typeof text === "string" ? [{ text, tone: "default" }] : text;

  const words = segments.flatMap((segment) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, tone: segment.tone ?? "default" })),
  );

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn("split", (inView || immediate) && "is-visible", className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {words.map(({ word, tone }, index) => {
        const last = index === words.length - 1;
        return (
          <Fragment key={`${word}-${index}`}>
            <span className="split-word">
              <span
                className={tone === "dim" ? "text-dim" : undefined}
                style={{ "--i": index } as React.CSSProperties}
              >
                {word}
                {last && stop ? <span aria-hidden className="stop" /> : null}
              </span>
            </span>
            {last ? null : " "}
          </Fragment>
        );
      })}
    </Tag>
  );
}
