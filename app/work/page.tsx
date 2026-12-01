import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { WorkIndex } from "@/components/sections/work-index";
import { Container } from "@/components/ui/container";
import { workPage } from "@/config/projects";
import { ui } from "@/config/ui";
import { getPage, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { headlineSegments, pad } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("work");
  return page
    ? pageMetadata({
        title: page.title,
        description: page.seoDescription,
        path: "/work",
      })
    : {};
}

export default async function WorkPage() {
  const [page, projects] = await Promise.all([getPage("work"), getProjects()]);
  if (!page) notFound();

  return (
    <>
      <PageHero
        label={page.title}
        meta={workPage.meta(pad(projects.length))}
        title={headlineSegments(page)}
        description={page.intro}
      />
      <section className="pb-24 sm:pb-36">
        <Container>
          <WorkIndex projects={projects} />
          <p className="mt-8 label text-dim">{ui.illustrative}</p>
        </Container>
      </section>
      <PageSections sections={page.sections} />
      <Cta />
    </>
  );
}
