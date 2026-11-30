"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * A Signal dot that trails the pointer — the logo's dot, following you.
 * It grows over links and shows a label over anything with
 * `data-cursor="Label"`. The native cursor is kept, so nothing is lost if the
 * dot lags. Only mounts for fine pointers without reduced motion.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const query = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    function onMove(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest(
        "a, button, [role='button'], label, select, summary",
      );
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(Boolean(interactive));
    }

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-100"
    >
      <div
        className={cn(
          "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal text-ink transition-[width,height,opacity] duration-300 ease-out-expo",
          visible ? "opacity-100" : "opacity-0",
          label
            ? "h-20 w-20"
            : hovering
              ? "h-10 w-10 opacity-60"
              : "h-2.5 w-2.5",
        )}
      >
        {label ? <span className="label text-[0.6875rem]">{label}</span> : null}
      </div>
    </m.div>
  );
}
