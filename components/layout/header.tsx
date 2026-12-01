"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { MenuOverlay } from "@/components/layout/menu-overlay";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Wordmark } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { mainNav } from "@/config/nav";
import { ui } from "@/config/ui";
import { cn } from "@/lib/utils";

/**
 * Fixed header that tucks away on scroll down and returns on scroll up.
 * Transparent over the top of the page, frosted once you scroll.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const { scrollY } = useScroll();

  // Close the menu on navigation by adjusting state during render.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    if (open) return;
    if (current > previous && current > 160) setHidden(true);
    else if (current < previous - 4) setHidden(false);
  });

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-60 -translate-y-20 rounded-full bg-signal px-4 py-3 label text-ink focus:translate-y-0"
      >
        {ui.skipLink}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open
            ? "border-b border-border bg-background/75 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <Container
          as="nav"
          aria-label={ui.landmarks.main}
          className="flex h-(--header-h) items-center justify-between gap-6"
        >
          <Link
            href="/"
            aria-label={ui.homeLabel}
            className="relative z-10 shrink-0 text-foreground"
          >
            <Wordmark className="h-6 w-[3.42rem] sm:h-7 sm:w-[3.98rem]" />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {mainNav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-2 rounded-full px-4 py-2 text-[0.9375rem] transition-colors",
                      active
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-1.5 w-1.5 rounded-full bg-signal transition-transform duration-300 ease-out-expo",
                        active ? "scale-100" : "scale-0 group-hover:scale-100",
                      )}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="relative z-10 flex items-center gap-2">
            <ThemeToggle />
            <Button href="/contact" size="sm" className="max-md:hidden">
              {ui.startProject}
            </Button>
            <button
              type="button"
              className="flex h-9 items-center gap-2 rounded-full border border-border-strong px-4 label text-foreground transition-colors hover:border-foreground md:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span
                aria-hidden
                className={cn(
                  "h-1.5 w-1.5 rounded-full bg-signal transition-transform duration-300",
                  open && "scale-150",
                )}
              />
              {open ? ui.menu.close : ui.menu.open}
            </button>
          </div>
        </Container>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
