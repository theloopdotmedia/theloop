import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Render without the inner Container (for full-bleed content). */
  bleed?: boolean;
}

/** Vertical rhythm wrapper for page sections. */
export function Section({
  className,
  bleed = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-28", className)} {...props}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/** Standard eyebrow + title + description block used atop most sections. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="mb-4 text-sm font-medium tracking-wide text-orange">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg text-pretty text-foreground/70">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
