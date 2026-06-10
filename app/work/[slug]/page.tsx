import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Cta } from "@/components/sections/cta";
import { Container } from "@/components/ui/container";
import { Display, Eyebrow, Lead } from "@/components/ui/typography";
import { getProjectBySlug, projects } from "@/config/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Not found" };
  }

  return {
    title: `${project.title} — ${project.client}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <Link
            href="/work"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            ← All work
          </Link>
          <div className="reveal mt-8 max-w-3xl">
            <Eyebrow>
              {project.category} · {project.year}
            </Eyebrow>
            <Display as="h1" className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
              {project.title}
            </Display>
            <Lead className="mt-6 max-w-2xl">{project.summary}</Lead>
          </div>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div
              aria-hidden
              className="flex aspect-[16/9] items-center justify-center rounded-card border border-border bg-gradient-to-br from-surface-raised to-background"
            >
              <span className="font-display text-8xl text-foreground/10">
                {project.title}
              </span>
            </div>
            <h2 className="mt-12 text-sm font-medium tracking-wide text-orange">
              Overview
            </h2>
            <p className="mt-4 text-lg text-pretty text-foreground/80">
              {project.description}
            </p>
          </div>

          <aside className="space-y-8 lg:border-l lg:border-border lg:pl-12">
            <div>
              <h3 className="text-sm font-medium text-foreground/50">Client</h3>
              <p className="mt-2 text-foreground">{project.client}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground/50">
                Services
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-border px-3 py-1 text-xs text-foreground/70"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground/50">
                Outcomes
              </h3>
              <ul className="mt-3 space-y-2">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex gap-3 text-pretty text-foreground/80"
                  >
                    <span aria-hidden className="text-orange">
                      —
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>

      <Cta title="Want results like these?" />
    </>
  );
}
