import Link from "next/link";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-medium whitespace-nowrap transition-colors duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-signal text-ink",
  secondary:
    "border border-border-strong text-foreground hover:border-foreground",
  inverse: "bg-foreground text-background",
};

const sizes: Record<Size, string> = {
  sm: "h-9 pl-4 pr-3.5 text-sm",
  md: "h-12 pl-6 pr-5 text-[0.9375rem]",
  lg: "h-16 pl-8 pr-7 text-lg",
};

type Arrow = "right" | "down" | "up-right" | "none";

type Direction = Exclude<Arrow, "none">;

/** Path, plus the classes that slide one copy out and the next one in. */
const arrows: Record<Direction, { d: string; exit: string; enter: string }> = {
  right: {
    d: "M3 8h10M9 4l4 4-4 4",
    exit: "group-hover/btn:translate-x-[150%]",
    enter: "-translate-x-[150%] group-hover/btn:translate-x-0",
  },
  down: {
    d: "M8 3v10M4 9l4 4 4-4",
    exit: "group-hover/btn:translate-y-[150%]",
    enter: "-translate-y-[150%] group-hover/btn:translate-y-0",
  },
  "up-right": {
    d: "M4.5 11.5l7-7M5.5 4.5h6v6",
    exit: "group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%]",
    enter: "-translate-x-[150%] translate-y-[150%] group-hover/btn:translate-0",
  },
};

/** An arrow that slides out and back in on hover. */
function ArrowIcon({ direction }: { direction: Direction }) {
  const { d, exit, enter } = arrows[direction];

  const svg = (className: string) => (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "absolute inset-0 h-4 w-4 transition-transform duration-500 ease-out-expo",
        className,
      )}
    >
      <path d={d} />
    </svg>
  );

  return (
    <span aria-hidden className="relative h-4 w-4 overflow-hidden">
      {svg(exit)}
      {svg(enter)}
    </span>
  );
}

interface SharedProps {
  variant?: Variant;
  size?: Size;
  arrow?: Arrow;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: never;
  };

type ButtonAsLink = SharedProps &
  Omit<React.ComponentProps<typeof Link>, keyof SharedProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Pill button. Renders a Next `Link` when `href` is set, otherwise a native
 * `button`. The label slides up on hover and the arrow loops through.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow = "right",
    className,
    children,
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      {arrow === "none" ? null : <ArrowIcon direction={arrow} />}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      variant: _v,
      size: _s,
      arrow: _a,
      className: _c,
      ...rest
    } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    arrow: _a,
    className: _c,
    href: _h,
    ...rest
  } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
