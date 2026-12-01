import { cn } from "@/lib/utils";

interface TagProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
}

/** Small outlined mono pill for deliverables, durations and keywords. */
export function Tag({ as: Tag = "span", className, ...props }: TagProps) {
  return (
    <Tag
      className={cn(
        "rounded-full border border-border-strong px-3 py-1.5 label text-muted",
        className,
      )}
      {...props}
    />
  );
}
