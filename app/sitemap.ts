import type { MetadataRoute } from "next";

import { legalNav, mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { getProjectSlugs } from "@/lib/content";
import { projectImagePath } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getProjectSlugs();
  const now = new Date();
  // Each route's share card, listed so image search can find it.
  const entry = (
    path: string,
    priority: number,
    image = `${path}/opengraph-image`,
  ) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    priority,
    images: [`${siteConfig.url}${image}`],
  });

  return [
    entry("", 1),
    ...mainNav.map((item) => entry(item.href, 0.8)),
    ...slugs.map((slug) => entry(`/work/${slug}`, 0.6, projectImagePath(slug))),
    ...Object.values(legalNav).map((item) => entry(item.href, 0.2)),
  ];
}
