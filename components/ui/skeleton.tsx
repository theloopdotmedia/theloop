import { cn } from "@/lib/utils";

/**
 * A static placeholder block for loading states. Size it in `em` inside a
 * type utility (e.g. `display-xl`) so it matches the text it stands in for.
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block rounded-md bg-surface", className)}
    />
  );
}
