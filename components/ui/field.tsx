import { cn } from "@/lib/utils";

const fieldBase =
  "w-full border-0 border-b border-border-strong bg-transparent px-0 py-3 text-lg text-foreground placeholder:text-dim transition-colors focus:border-foreground focus:outline-none focus-visible:outline-none sm:text-xl";

interface FieldWrapProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string | null;
  children: React.ReactNode;
}

/** Mono label + underlined control + optional hint or error. */
export function FieldWrap({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: FieldWrapProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="label text-muted">
        {label}
        {required ? <span className="ml-1 text-accent">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-accent" id={`${htmlFor}-error`}>
          {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(fieldBase, "min-h-36 resize-y", className)}
      {...props}
    />
  );
}

interface ChipProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  type: "checkbox" | "radio";
  children: React.ReactNode;
}

/** Selectable pill backed by a real checkbox/radio for accessibility. */
export function Chip({ type, children, className, ...props }: ChipProps) {
  return (
    <label className={cn("relative cursor-pointer", className)}>
      <input type={type} className="peer sr-only" {...props} />
      <span className="flex h-12 items-center rounded-full border border-border-strong px-5 text-[0.9375rem] transition-colors duration-200 peer-checked:border-signal peer-checked:bg-signal peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-signal hover:border-foreground">
        {children}
      </span>
    </label>
  );
}
