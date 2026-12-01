"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const LenisContext = createContext<React.RefObject<Lenis | null> | null>(null);

/**
 * Ref to the active Lenis instance. Read `.current` when you act (in an event
 * handler or effect); it is null on touch-only setups and for reduced motion.
 */
export function useLenis() {
  const ref = useContext(LenisContext);
  if (!ref) throw new Error("useLenis must be used inside <SmoothScroll>.");
  return ref;
}

/** Scroll to the top, smoothly when Lenis is running. */
export function scrollToTop(lenis: Lenis | null, duration = 1.6) {
  if (lenis) lenis.scrollTo(0, { duration });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Inertial smooth scrolling via Lenis. Lenis drives the native scroll
 * position, so Motion's useScroll and sticky positioning keep working.
 * Disabled for reduced-motion visitors.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: { offset: -80 },
      autoRaf: true,
    });
    lenisRef.current = instance;

    return () => {
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page, new scroll position.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
  );
}
