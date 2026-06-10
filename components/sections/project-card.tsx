import Link from "next/link";

import { Card } from "@/components/ui/card";
import type { Project } from "@/config/projects";

/**
 * Project tile linking to its case study. The cover area is a placeholder
 * gradient today — drop in `project.cover` imagery later without changing
 * the surrounding layout.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full focus-visible:outline-none"
    >
      <Card interactive className="h-full p-0">
        <div
          aria-hidden
          className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-card bg-gradient-to-br from-surface-raised to-background"
        >
          <span className="font-display text-7xl text-foreground/10 transition-transform duration-500 group-hover:scale-105">
            {project.title}
          </span>
          <span className="absolute top-4 left-4 rounded-full border border-border-strong bg-background/40 px-3 py-1 text-xs text-foreground/70">
            {project.category}
          </span>
        </div>
        <div className="p-6 sm:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <span className="text-sm text-foreground/40">{project.year}</span>
          </div>
          <p className="mt-1 text-sm text-foreground/50">{project.client}</p>
          <p className="mt-3 text-pretty text-foreground/70">
            {project.summary}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-orange">
            View case study
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </Card>
    </Link>
  );
}
