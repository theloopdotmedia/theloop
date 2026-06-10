import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  title?: string;
}

/**
 * The Loop symbol — an open ring with rounded caps and a gap at the base.
 * Drawn with `currentColor` so it inherits text color (beige on dark,
 * black on beige) wherever it is placed.
 */
export function LogoMark({ className, title = "Loop" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      className={cn("h-8 w-8", className)}
      fill="none"
    >
      <path
        d="M37 85.7 A38 38 0 1 1 63 85.7"
        stroke="currentColor"
        strokeWidth={11}
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoProps {
  /** Show the LOOP wordmark beside the mark. */
  withWordmark?: boolean;
  className?: string;
}

/** Mark plus optional wordmark, for use in the header, footer, and hero. */
export function Logo({ withWordmark = true, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/* Spins a full turn when a wrapping link has the `group` class. */}
      <LogoMark className="h-7 w-7 transition-transform duration-700 ease-in-out group-hover:rotate-360" />
      {withWordmark ? (
        <span className="font-display text-2xl leading-none tracking-wide">
          {siteConfig.wordmark}
        </span>
      ) : null}
    </span>
  );
}
