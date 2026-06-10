import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  interactive?: boolean;
}

/**
 * Surface container with brand border and radius. Set `interactive` for the
 * hover treatment used by linked cards (projects, services).
 */
export function Card({
  as: Tag = "div",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-card border border-border bg-surface p-6 sm:p-8",
        interactive &&
          "transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:bg-surface-raised hover:shadow-xl hover:shadow-black/30",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
