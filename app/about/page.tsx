import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { siteConfig } from "@/config/site";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { headlineSegments } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about");
  return page
    ? pageMetadata({
        title: page.title,
        description: page.seoDescription,
        path: "/about",
      })
    : {};
}

export default async function AboutPage() {
  const page = await getPage("about");
  if (!page) notFound();

  return (
    <>
      <PageHero
        label={page.title}
        meta={`${siteConfig.location.city}, ${siteConfig.location.country}`}
        title={headlineSegments(page)}
        description={page.intro}
      />
      <PageSections sections={page.sections} />
      <Cta />
    </>
  );
}
