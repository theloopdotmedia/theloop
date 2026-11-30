"use client";

import Link from "next/link";
import { useState } from "react";

import { WorkList } from "@/components/sections/work-list";
import { ProjectCover } from "@/components/ui/project-cover";
import type { Project } from "@/config/projects";
import { pillars } from "@/config/services";
import { cn } from "@/lib/utils";

type Filter = "all" | (typeof pillars)[number]["id"];
type View = "list" | "grid";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...pillars.map((pillar) => ({ id: pillar.id, label: pillar.short })),
];

/** Filterable project index with a list ↔ grid toggle. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>("list");

  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.disciplines.includes(filter));

  const count = (id: Filter) =>
    id === "all"
      ? projects.length
      : projects.filter((project) => project.disciplines.includes(id)).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div
          role="group"
          aria-label="Filter by discipline"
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
              <sup className="text-[0.625rem] opacity-60">{count(item.id)}</sup>
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Layout"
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
        Showing {visible.length} projects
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
                  data-cursor="View"
                  className="group grid gap-5"
                >
                  <div className="overflow-hidden rounded-md">
                    <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
                      <ProjectCover project={project} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="display-sm">
                      {project.title}
                      <span aria-hidden className="stop" />
                    </h2>
                    <span className="label text-dim">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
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
