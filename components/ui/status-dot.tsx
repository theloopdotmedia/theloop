/** Pulsing Signal dot + status text. */
export function StatusDot({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden
        className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-signal"
      />
      {children}
    </span>
  );
}
