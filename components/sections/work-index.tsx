"use client";

import Link from "next/link";
import { useState } from "react";

import { WorkList } from "@/components/sections/work-list";
import { ProjectCover } from "@/components/ui/project-cover";
import { workPage } from "@/config/projects";
import { ui } from "@/config/ui";
import type { ProjectSummary } from "@/lib/content";
import { cn, pad } from "@/lib/utils";

type View = "list" | "grid";

const ALL = "all";

/**
 * Filterable project index with a list ↔ grid toggle. Filters are the
 * disciplines the projects use, in the order they first appear, so an empty
 * filter never shows.
 */
export function WorkIndex({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState(ALL);
  const [view, setView] = useState<View>("list");

  const disciplines = projects.flatMap((project) => project.disciplines);
  const filters = [
    { id: ALL, label: workPage.allFilter },
    ...[...new Map(disciplines.map((d) => [d.key, d.shortName]))].map(
      ([id, label]) => ({ id, label }),
    ),
  ];

  const matches = (id: string) =>
    id === ALL
      ? projects
      : projects.filter((project) =>
          project.disciplines.some((discipline) => discipline.key === id),
        );
  const visible = matches(filter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div
          role="group"
          aria-label={workPage.filterLabel}
          className="flex flex-wrap gap-2"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2.5 label transition-colors",
                filter === item.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong text-muted hover:border-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <sup className="text-[0.625rem] opacity-60">
                {matches(item.id).length}
              </sup>
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label={workPage.layoutLabel}
          className="flex gap-1 label text-muted"
        >
          {(["list", "grid"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={cn(
                "rounded-full px-3 py-2 transition-colors",
                view === option ? "text-foreground" : "hover:text-foreground",
              )}
            >
              {option === view ? "● " : ""}
              {option}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {workPage.showing(visible.length)}
      </p>

      <div className="mt-10">
        {view === "list" ? (
          <WorkList projects={visible} />
        ) : (
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {visible.map((project, index) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor={ui.cursor.view}
                  className="group grid gap-5"
                >
                  <ProjectCover
                    project={project}
                    zoom
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="display-sm">
                      {project.title}
                      <span aria-hidden className="stop" />
                    </h2>
                    <span className="label text-dim">{pad(index + 1)}</span>
                  </div>
                  <p className="max-w-[48ch] text-pretty text-muted">
                    {project.summary}
                  </p>
                  <p className="label text-muted">
                    {project.category} · {project.year}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
