import type { Metadata } from "next";

import { founder } from "@/config/about";
import type { Project } from "@/config/projects";
import { siteConfig, socials } from "@/config/site";
import type { Faq } from "@/config/studio";

/** Open Graph fields every page shares. Pages replace openGraph wholesale. */
export const openGraphBase = {
  siteName: siteConfig.name,
  type: "website",
  locale: "en_US",
} as const;

/** Title, description, canonical and Open Graph for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphBase, title, description, url: path },
  };
}

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

/** Share-card URL for a case study (id from its generateImageMetadata). */
export const projectImagePath = (slug: string) =>
  `/work/${slug}/opengraph-image/cover`;
const organizationId = absolute("/#organization");

/** Site-wide graph: the studio, its founder and the website. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: absolute("/apple-icon"),
      image: absolute("/opengraph-image"),
      email: siteConfig.email,
      description: siteConfig.description,
      slogan: siteConfig.positioning,
      knowsAbout: [...siteConfig.keywords],
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.city,
        addressCountry: siteConfig.location.country,
      },
      founder: {
        "@type": "Person",
        name: founder.name,
        url: founder.link.href,
      },
      sameAs: socials.map((social) => social.href),
    },
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

/** Breadcrumb trail; the home crumb is added for you. */
export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: siteConfig.name, path: "/" }, ...crumbs].map(
      (crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: absolute(crumb.path),
      }),
    ),
  };
}

/** A case study as a CreativeWork made by the studio. */
export function projectJsonLd(project: Project) {
  const url = absolute(`/work/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": url,
    url,
    name: project.title,
    headline: `${project.title} — ${project.client}`,
    description: project.summary,
    abstract: project.challenge,
    genre: project.category,
    dateCreated: project.year,
    keywords: [...project.services, ...project.stack].join(", "),
    image: absolute(projectImagePath(project.slug)),
    creator: { "@id": organizationId },
    sourceOrganization: { "@id": organizationId },
  };
}

/** FAQ answers as structured data, mirroring what the page shows. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
