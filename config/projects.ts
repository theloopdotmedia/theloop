import type { Segment } from "@/components/motion/split-text";
import type { ProjectSummary } from "@/lib/content";

/**
 * Interface copy for /work and case studies. Projects themselves live in
 * Contentful and become /work/[slug] pages.
 */
export const workPage = {
  label: "Work",
  meta: (count: string) => `${count} projects`,
  filterLabel: "Filter by discipline",
  allFilter: "All",
  layoutLabel: "Layout",
  showing: (count: number) => `Showing ${count} projects`,
};

/** Case study page copy. */
export const projectPage = {
  back: "← All work",
  notFoundTitle: "Not found",
  /** Share-image alt text. */
  imageAlt: (project: ProjectSummary) =>
    `${project.title}: ${project.category} for ${project.client}`,
  story: { challenge: "Challenge", approach: "Approach", outcome: "Outcome" },
  meta: {
    client: "Client",
    year: "Year",
    services: "Services",
    stack: "Stack",
  },
  results: "Results",
  gallery: "Gallery",
  /** Label for the project's link: source code or the live site. */
  link: (url: string) =>
    new URL(url).hostname === "github.com" ? "View source" : "Visit site",
  next: "Next project",
  ctaTitle: [
    { text: "Want results" },
    { text: "like these", tone: "dim" },
  ] satisfies Segment[],
};
