import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Cta } from "@/components/sections/cta";
import { Container } from "@/components/ui/container";
import { ProjectCover } from "@/components/ui/project-cover";
import { SectionLabel } from "@/components/ui/section-label";
import { getNextProject, getProjectBySlug, projects } from "@/config/projects";
import { pad } from "@/lib/utils";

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
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const next = getNextProject(project.slug);
  const story = [
    { label: "Challenge", body: project.challenge },
    { label: "Approach", body: project.approach },
    { label: "Outcome", body: project.outcome },
  ];
  const meta = [
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    { label: "Services", value: project.services.join(", ") },
    { label: "Stack", value: project.stack.join(", ") },
  ];

  return (
    <article>
      <section className="pt-[calc(var(--header-h)+2.5rem)] pb-12 sm:pt-[calc(var(--header-h)+4rem)]">
        <Container>
          <div className="flex items-baseline justify-between gap-6 border-t border-border pt-4 label text-muted">
            <Link
              href="/work"
              className="transition-colors hover:text-foreground"
            >
              ← All work
            </Link>
            <span>{project.category}</span>
          </div>
          <SplitText
            as="h1"
            immediate
            delay={100}
            stop
            text={project.title}
            className="mt-12 display-xl sm:mt-16"
          />
          <p
            className="mt-8 max-w-[34ch] text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.2] font-medium tracking-[-0.03em] text-pretty text-muted"
            style={{ animation: "fade-in 1s ease-out 0.5s both" }}
          >
            {project.summary}
          </p>
        </Container>
      </section>

      <Container>
        <div
          className="overflow-hidden rounded-md"
          style={{ animation: "fade-in 1.2s ease-out 0.6s both" }}
        >
          <ProjectCover project={project} />
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border pb-10 lg:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label} className="grid content-start gap-2">
              <dt className="label text-muted">{item.label}</dt>
              <dd className="text-pretty">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <section className="py-20 sm:py-32">
        <Container className="grid gap-16 sm:gap-24">
          {story.map((block, i) => (
            <Reveal key={block.label} className="grid gap-6 lg:grid-cols-12">
              <p className="label text-accent lg:col-span-3">
                {pad(i + 1)} <span className="text-muted">{block.label}</span>
              </p>
              <p className="text-[clamp(1.375rem,2.6vw,2.375rem)] leading-[1.2] font-medium tracking-[-0.035em] text-pretty lg:col-span-8">
                {block.body}
              </p>
            </Reveal>
          ))}
        </Container>
      </section>

      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-md">
            <ProjectCover project={project} variant={1} showTitle={false} />
          </div>
          <div className="overflow-hidden rounded-md">
            <ProjectCover project={project} variant={2} showTitle={false} />
          </div>
        </div>
      </Container>

      <section className="py-20 sm:py-32">
        <Container>
          <SectionLabel>Results</SectionLabel>
          <dl className="mt-10 grid gap-y-10 sm:grid-cols-3">
            {project.results.map((result, i) => (
              <Reveal
                key={result.label}
                delay={i * 80}
                className="flex flex-col gap-4 border-border sm:border-r sm:pr-6 sm:not-first:pl-6 sm:last:border-r-0"
              >
                <dt className="order-2 label text-muted">{result.label}</dt>
                <dd className="order-1 text-[clamp(3rem,6vw,6rem)] leading-[0.9] font-medium tracking-[-0.06em]">
                  {result.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Next project */}
      <section className="border-t border-border">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            data-cursor="Next"
            className="group grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="label text-muted">Next project</p>
              <p className="mt-6 display-lg transition-transform duration-700 ease-out-expo group-hover:translate-x-3">
                {next.title}
                <span aria-hidden className="stop" />
              </p>
              <p className="mt-6 label text-muted">
                {next.category} · {next.year}
              </p>
            </div>
            <div className="overflow-hidden rounded-md lg:col-span-5">
              <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
                <ProjectCover project={next} showTitle={false} />
              </div>
            </div>
          </Link>
        </Container>
      </section>

      <Cta
        title={[{ text: "Want results" }, { text: "like these", tone: "dim" }]}
      />
    </article>
  );
}
