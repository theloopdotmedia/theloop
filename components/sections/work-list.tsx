"use client";

import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { ProjectCover } from "@/components/ui/project-cover";
import { ui } from "@/config/ui";
import type { ProjectSummary } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useSpringPoint } from "@/lib/use-spring-point";
import { cn, pad } from "@/lib/utils";

/**
 * Large numbered rows. On fine pointers, a cover preview follows the cursor
 * while you hover a row; on touch, each row shows its cover inline.
 */
export function WorkList({ projects }: { projects: ProjectSummary[] }) {
  const [active, setActive] = useState<ProjectSummary | null>(null);
  const { x, y, springX, springY } = useSpringPoint({
    stiffness: 300,
    damping: 30,
    mass: 0.6,
  });

  function handleMove(event: React.PointerEvent) {
    x.set(event.clientX);
    y.set(event.clientY);
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={() => setActive(null)}>
      <ul className="border-b border-border">
        {projects.map((project, index) => (
          <li key={project.slug} className="border-t border-border">
            <Link
              href={`/work/${project.slug}`}
              data-cursor={ui.cursor.view}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setActive(project)
              }
              onFocus={() => setActive(null)}
              className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 py-6 transition-colors sm:py-9"
            >
              <ProjectCover
                project={project}
                showTitle={false}
                className="col-span-12 mb-3 md:hidden"
              />
              <span className="col-span-2 label text-dim sm:col-span-1">
                {pad(index + 1)}
              </span>
              <h3 className="col-span-10 text-[clamp(2rem,5.6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.05em] transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-3 sm:col-span-6">
                {project.title}
                <span
                  aria-hidden
                  className="stop opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </h3>
              <p className="col-span-6 col-start-3 label text-muted sm:col-span-3 sm:col-start-auto">
                {project.category}
              </p>
              <p className="col-span-4 flex items-center justify-end gap-3 label text-muted sm:col-span-2">
                {project.year}
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview (desktop) */}
      <m.div
        aria-hidden
        style={{ x: springX, y: springY }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block"
      >
        <AnimatePresence>
          {active ? (
            <m.div
              key={active.slug}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md shadow-2xl shadow-black/40",
                "w-[min(30vw,26rem)]",
              )}
            >
              <ProjectCover project={active} showTitle={false} sizes="26rem" />
            </m.div>
          ) : null}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
