"use client";

import { useState } from "react";

import { siteConfig } from "@/config/site";
import { ui } from "@/config/ui";
import { cn } from "@/lib/utils";

/**
 * The studio email as a link, with a button that copies it. Falls back to
 * selecting the text if the clipboard is unavailable.
 */
export function CopyEmail({
  className,
  linkClassName,
}: {
  className?: string;
  linkClassName?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const link = event.currentTarget.previousElementSibling;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      if (link) window.getSelection()?.selectAllChildren(link);
    }
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={`mailto:${siteConfig.email}`}
        className={cn("transition-colors hover:text-accent", linkClassName)}
      >
        {siteConfig.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-border-strong px-3 py-1.5 label text-muted transition-colors hover:border-foreground hover:text-foreground"
      >
        <span aria-live="polite">
          {copied ? ui.copyEmail.copied : ui.copyEmail.copy}
        </span>
      </button>
    </div>
  );
}
