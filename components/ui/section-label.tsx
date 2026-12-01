import { cn, pad } from "@/lib/utils";

/** Where a section sits in the page's numbered sequence, e.g. 2 of 6. */
export interface SectionPosition {
  index: number;
  total: number;
}

interface SectionLabelProps extends Partial<SectionPosition> {
  children: React.ReactNode;
  /** Right-aligned meta, e.g. "04 projects · 2024–2025". */
  meta?: React.ReactNode;
  className?: string;
}

/** Mono label row with a hairline — opens every section. */
export function SectionLabel({
  index,
  total,
  children,
  meta,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-6 border-t border-border pt-4 label text-muted",
        className,
      )}
    >
      <p className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
        {index !== undefined ? (
          <span className="text-accent">
            {pad(index)}
            {total ? <span className="text-dim"> / {pad(total)}</span> : null}
          </span>
        ) : null}
        <span>{children}</span>
      </p>
      {meta ? <p className="min-w-0 text-right text-balance">{meta}</p> : null}
    </div>
  );
}
