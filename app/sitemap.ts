import type { MetadataRoute } from "next";

import { legalNav, mainNav } from "@/config/nav";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { projectImagePath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...projects.map((project) =>
      entry(`/work/${project.slug}`, 0.6, projectImagePath(project.slug)),
    ),
    ...Object.values(legalNav).map((item) => entry(item.href, 0.2)),
  ];
}
