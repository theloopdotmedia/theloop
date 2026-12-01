import { cn } from "@/lib/utils";

type Size = "md" | "lg";

const sizes: Record<Size, string> = {
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-36",
};

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** `lg` for home page sections, `md` for inner pages. */
  size?: Size;
}

/** A page section with the site's vertical rhythm. */
export function Section({
  size = "md",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sizes[size], className)} {...props}>
      {children}
    </section>
  );
}
