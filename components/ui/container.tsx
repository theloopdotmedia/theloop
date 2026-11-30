import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

/** Wide editorial container with the site's side gutter. */
export function Container({
  as: Tag = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-10",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
