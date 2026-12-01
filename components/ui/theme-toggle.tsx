"use client";

import { ui } from "@/config/ui";
import { THEME_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Light/dark switch. The theme lives as a `light` class on `<html>` (set
 * before paint by the inline script in app/layout.tsx), so this holds no
 * state — both labels render and CSS shows the right one.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const isLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    } catch {
      // Storage can be unavailable (private mode); the toggle still works.
    }
  };

  return (
    <button
      type="button"
      aria-label={ui.themeToggle}
      onClick={toggle}
      className={cn(
        "group flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:border-foreground",
        className,
      )}
    >
      {/* Half-filled disc that rotates on toggle. */}
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 transition-transform duration-700 ease-out-expo light:rotate-180"
      >
        <circle
          cx="8"
          cy="8"
          r="6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M8 1.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor" />
      </svg>
    </button>
  );
}
