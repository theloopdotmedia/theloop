import type { MetadataRoute } from "next";

import { legalNav, mainNav } from "@/config/nav";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: siteConfig.url, lastModified: now, priority: 1 },
    ...mainNav.map((item) => ({
      url: `${siteConfig.url}${item.href}`,
      lastModified: now,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.url}/work/${project.slug}`,
      lastModified: now,
      priority: 0.6,
    })),
    ...Object.values(legalNav).map((item) => ({
      url: `${siteConfig.url}${item.href}`,
      lastModified: now,
      priority: 0.2,
    })),
  ];
}
