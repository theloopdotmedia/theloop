import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.055em]",
  md: "text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.06em]",
  lg: "text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] tracking-[-0.06em]",
};

interface StatProps {
  label: string;
  size?: Size;
  children: React.ReactNode;
}

/**
 * A figure and its label, for use inside a `<dl>` cell. The label comes
 * first in the markup so screen readers announce it before the number.
 */
export function Stat({ label, size = "md", children }: StatProps) {
  return (
    <>
      <dt className="order-2 label text-muted">{label}</dt>
      <dd className={cn("order-1 font-medium", sizes[size])}>{children}</dd>
    </>
  );
}
