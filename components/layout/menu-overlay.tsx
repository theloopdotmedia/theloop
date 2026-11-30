"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { useLenis } from "@/components/providers/smooth-scroll";
import { Container } from "@/components/ui/container";
import { CopyEmail } from "@/components/ui/copy-email";
import { LiveClock, StatusDot } from "@/components/ui/live-clock";
import { mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const socials = Object.values(siteConfig.socials);

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen menu for small screens. Large staggered links, contact details
 * underneath. Locks scroll while open and closes on Escape.
 */
export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const lenis = useLenis();
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const instance = lenis.current;
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
    firstLink.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      instance?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      className="fixed inset-0 z-40 overflow-y-auto bg-background pt-(--header-h) md:hidden"
    >
      <Container className="flex min-h-full flex-col justify-between gap-12 pt-8 pb-10">
        <ul className="flex flex-col">
          {mainNav.map((item, index) => (
            <li
              key={item.href}
              className="overflow-hidden border-b border-border"
            >
              <Link
                ref={index === 0 ? firstLink : undefined}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-baseline justify-between py-4 text-[clamp(2.75rem,13vw,4.5rem)] leading-none font-medium tracking-[-0.05em]",
                )}
                style={
                  open
                    ? {
                        animation: `menu-link-in 0.8s var(--ease-out-expo) ${index * 60}ms both`,
                      }
                    : undefined
                }
              >
                <span>
                  {item.label}
                  <span aria-hidden className="stop" />
                </span>
                <span className="label text-dim">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="grid gap-8">
          <CopyEmail linkClassName="text-xl font-medium" />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 label text-muted">
            {socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-between gap-3 label text-muted">
            <span>
              {siteConfig.location.city} · <LiveClock />
            </span>
            <StatusDot>{siteConfig.status}</StatusDot>
          </div>
        </div>
      </Container>
    </div>
  );
}
