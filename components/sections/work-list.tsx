"use client";

import { AnimatePresence, m, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { ProjectCover } from "@/components/ui/project-cover";
import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

/**
 * Large numbered rows. On fine pointers, a cover preview follows the cursor
 * while you hover a row; on touch, each row shows its cover inline.
 */
export function WorkList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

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
              data-cursor="View"
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setActive(project)
              }
              onFocus={() => setActive(null)}
              className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 py-6 transition-colors sm:py-9"
            >
              <div className="col-span-12 mb-3 overflow-hidden rounded-md md:hidden">
                <ProjectCover project={project} showTitle={false} />
              </div>
              <span className="col-span-2 label text-dim sm:col-span-1">
                {(index + 1).toString().padStart(2, "0")}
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
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md shadow-2xl shadow-black/40",
                "w-[min(30vw,26rem)]",
              )}
            >
              <ProjectCover project={active} showTitle={false} />
            </m.div>
          ) : null}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
