import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { sectionCopy } from "@/config/sections";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { headlineSegments, pad } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("services");
  return page
    ? pageMetadata({
        title: page.title,
        description: page.seoDescription,
        path: "/services",
      })
    : {};
}

export default async function ServicesPage() {
  const page = await getPage("services");
  if (!page) notFound();

  // The hero links to each pillar the page details below.
  const pillars = page.sections.flatMap((section) =>
    section.__typename === "SectionPillars" && section.layout === "detail"
      ? section.pillars
      : [],
  );

  return (
    <>
      <PageHero
        label={page.title}
        meta={sectionCopy.pillars.meta(pillars.length)}
        title={headlineSegments(page)}
        description={page.intro}
      >
        <nav aria-label={sectionCopy.pillars.nav} className="mt-14">
          <ul className="flex flex-wrap gap-2 label text-muted">
            {pillars.map((pillar, i) => (
              <li key={pillar.sys.id}>
                <a
                  href={`#${pillar.key}`}
                  className="flex items-center gap-2 rounded-full border border-border-strong px-4 py-2.5 transition-colors hover:border-foreground hover:text-foreground"
                >
                  <span className="text-accent">{pad(i + 1)}</span>
                  {pillar.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <PageSections sections={page.sections} />
      <Cta />
    </>
  );
}
