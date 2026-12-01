import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { WorkIndex } from "@/components/sections/work-index";
import { Container } from "@/components/ui/container";
import { projects, workPage } from "@/config/projects";
import { ui } from "@/config/ui";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: workPage.label,
  description: workPage.metaDescription,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        label={workPage.label}
        meta={workPage.meta(pad(projects.length))}
        title={workPage.title}
        description={workPage.description}
      />
      <section className="pb-24 sm:pb-36">
        <Container>
          <WorkIndex projects={projects} />
          <p className="mt-8 label text-dim">{ui.illustrative}</p>
        </Container>
      </section>
      <Cta />
    </>
  );
}
