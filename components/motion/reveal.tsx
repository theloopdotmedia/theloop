"use client";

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
