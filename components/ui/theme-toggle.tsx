"use client";

/**
 * Light/dark theme switch. The current theme lives as a `light` class on
 * `<html>` (set before paint by the inline script in app/layout.tsx), so this
 * component holds no state — both icons render and CSS shows the right one,
 * which also keeps server and client markup identical.
 */
export function ThemeToggle() {
  const toggle = () => {
    const isLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for the session.
    }
  };

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      onClick={toggle}
      className="flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
    >
      {/* Sun — shown in dark mode, i.e. the theme this button switches to is light. */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="h-5 w-5 light:hidden"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
      </svg>
      {/* Moon — shown in light mode. */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hidden h-5 w-5 light:block"
      >
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
