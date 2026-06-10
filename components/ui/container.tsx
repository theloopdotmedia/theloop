import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

/** Centered max-width wrapper with consistent horizontal padding. */
export function Container({
  as: Tag = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-6xl px-6 sm:px-8", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
