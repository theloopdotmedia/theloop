import { draftMode } from "next/headers";

import { StatusDot } from "@/components/ui/status-dot";
import { ui } from "@/config/ui";

/** Shown only in Draft Mode, so editors know they're seeing unpublished content. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;

  return (
    <div className="fixed top-[calc(var(--header-h)+0.75rem)] left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full border border-border-strong bg-surface px-4 py-2.5 label text-muted">
      <StatusDot>{ui.preview.label}</StatusDot>
      {/* A plain link: the route sets a cookie, so it must not be prefetched. */}
      <a
        href="/api/draft/disable"
        className="text-foreground transition-colors hover:text-accent"
      >
        {ui.preview.exit}
      </a>
    </div>
  );
}
