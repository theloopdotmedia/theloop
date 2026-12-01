import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/home/hero";
import { PageSections } from "@/components/sections/page-sections";
import { getPage } from "@/lib/content";
import { openGraphBase } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  // Title and canonical come from the root layout.
  return page
    ? {
        description: page.seoDescription,
        openGraph: {
          ...openGraphBase,
          description: page.seoDescription,
          url: "/",
        },
      }
    : {};
}

export default async function HomePage() {
  const page = await getPage("home");
  if (!page) notFound();

  // The closing CTA is numbered too, as the last section.
  const total = page.sections.length + 1;

  return (
    <>
      <Hero page={page} />
      <PageSections sections={page.sections} total={total} />
      <Cta index={total} total={total} />
    </>
  );
}
