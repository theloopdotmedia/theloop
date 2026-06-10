import { cn } from "@/lib/utils";

/** Small uppercase-free label, used to introduce a section. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn("text-sm font-medium tracking-wide text-orange", className)}
    >
      {children}
    </p>
  );
}

interface DisplayProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

/**
 * Oversized display heading using Bebas Neue. For hero and page titles.
 * Used sparingly, per the brand's "uppercase/bold for emphasis" guidance.
 */
export function Display({ children, className, as: Tag = "h1" }: DisplayProps) {
  return (
    <Tag
      className={cn(
        "font-display text-6xl leading-[0.92] tracking-tight text-balance sm:text-7xl lg:text-8xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Body copy in sentence case with comfortable measure. */
export function Lead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-lg text-pretty text-foreground/70 sm:text-xl",
        className,
      )}
    >
      {children}
    </p>
  );
}
