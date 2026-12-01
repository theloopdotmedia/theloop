/**
 * Interface copy for the Contentful-driven sections: counts, links and
 * labels computed from the content rather than written in it. The content
 * itself lives in Contentful.
 */
export const sectionCopy = {
  pillars: {
    meta: (count: number) => `${count} disciplines · 1 team`,
    link: "All services →",
    services: (count: number) => `${count} services`,
    deliverables: "You get",
    nav: "Disciplines",
  },
  work: {
    meta: (count: string, range: string) => `${count} projects · ${range}`,
  },
  process: {
    timeline: (steps: number) => `${steps} steps · Discovery to handover`,
    grid: (steps: number) => `${steps} steps`,
  },
  stats: { marquee: "What we do" },
  principles: { meta: (count: number) => `${count} principles` },
  faq: { meta: (count: number) => `${count} questions` },
};
