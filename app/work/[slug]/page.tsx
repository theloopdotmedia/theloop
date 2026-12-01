import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Cta } from "@/components/sections/cta";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { ProjectCover } from "@/components/ui/project-cover";
import { SectionLabel } from "@/components/ui/section-label";
import { Stat } from "@/components/ui/stat";
import { projectPage, workPage } from "@/config/projects";
import { ui } from "@/config/ui";
import { getProject, getProjects, getProjectSlugs } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata, projectJsonLd } from "@/lib/seo";
import { pad } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return { title: projectPage.notFoundTitle };
  }

  return pageMetadata({
    title: `${project.title} — ${project.client}`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProject(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  // The project after this one in /work order, wrapping around.
  const position = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(position + 1) % projects.length] ?? project;
  const story = [
    { label: projectPage.story.challenge, body: project.challenge },
    { label: projectPage.story.approach, body: project.approach },
    { label: projectPage.story.outcome, body: project.outcome },
  ];
  const meta = [
    { label: projectPage.meta.client, value: project.client },
    { label: projectPage.meta.year, value: String(project.year) },
    { label: projectPage.meta.services, value: project.services.join(", ") },
    { label: projectPage.meta.stack, value: project.stack.join(", ") },
  ];

  return (
    <article>
      <JsonLd data={projectJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: workPage.label, path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      <section className="hero-offset pb-12">
        <Container>
          <SectionLabel meta={project.category}>
            <Link
              href="/work"
              className="transition-colors hover:text-foreground"
            >
              {projectPage.back}
            </Link>
          </SectionLabel>
          <SplitText
            as="h1"
            immediate
            delay={100}
            stop
            text={project.title}
            className="mt-12 display-xl sm:mt-16"
          />
          <p
            className="fade-in mt-8 max-w-[34ch] text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.2] font-medium tracking-[-0.03em] text-pretty text-muted"
            style={{ "--delay": "0.5s" } as React.CSSProperties}
          >
            {project.summary}
          </p>
          {project.url ? (
            <div
              className="fade-in mt-10"
              style={{ "--delay": "0.6s" } as React.CSSProperties}
            >
              <Button
                href={project.url}
                variant="secondary"
                arrow="up-right"
                target="_blank"
                rel="noreferrer"
              >
                {projectPage.link(project.url)}
              </Button>
            </div>
          ) : null}
        </Container>
      </section>

      <Container>
        <div
          className="fade-in"
          style={
            { "--duration": "1.2s", "--delay": "0.6s" } as React.CSSProperties
          }
        >
          <ProjectCover project={project} preload />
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

      {project.gallery.length > 0 ? (
        <ProjectGallery images={project.gallery} />
      ) : null}

      <section className="py-20 sm:py-32">
        <Container>
          <SectionLabel>{projectPage.results}</SectionLabel>
          <dl className="mt-10 grid gap-y-10 sm:grid-cols-3">
            {project.results.map((result, i) => (
              <Reveal
                key={result.sys.id}
                delay={i * 80}
                className="flex flex-col gap-4 border-border sm:border-r sm:pr-6 sm:not-first:pl-6 sm:last:border-r-0"
              >
                <Stat label={result.label}>{result.value}</Stat>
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
            data-cursor={ui.cursor.next}
            className="group grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="label text-muted">{projectPage.next}</p>
              <p className="mt-6 display-lg transition-transform duration-700 ease-out-expo group-hover:translate-x-3">
                {next.title}
                <span aria-hidden className="stop" />
              </p>
              <p className="mt-6 label text-muted">
                {next.category} · {next.year}
              </p>
            </div>
            <ProjectCover
              project={next}
              showTitle={false}
              zoom
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="lg:col-span-5"
            />
          </Link>
        </Container>
      </section>

      <Cta title={projectPage.ctaTitle} />
    </article>
  );
}
