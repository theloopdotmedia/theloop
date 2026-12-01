"use client";

import { scrollToTop, useLenis } from "@/components/providers/smooth-scroll";
import { ui } from "@/config/ui";

export function BackToTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => scrollToTop(lenis.current, 1.8)}
      className="self-start text-left label transition-colors hover:text-foreground sm:self-auto"
    >
      {ui.backToTop} ↑
    </button>
  );
}
