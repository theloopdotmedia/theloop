import "server-only";

import { cache } from "react";

import { contentful } from "@/lib/contentful";

/**
 * Typed reads of the Contentful content model
 * (contentful/migrations). Types mirror the GraphQL selections below, with
 * reference collections already flattened to arrays by `contentful()`.
 */

interface Entry {
  sys: { id: string };
}

interface Headline {
  headline: string;
  headlineDim: string | null;
}

export interface Service extends Entry {
  title: string;
  summary: string;
  capabilities: string[];
}

export interface Pillar extends Entry, Headline {
  key: string;
  title: string;
  shortName: string;
  summary: string;
  services: Service[];
  deliverables: string[];
}

export type Discipline = Pick<Pillar, "key" | "shortName">;

/** A Contentful image; `description` is its alt text and caption. */
export interface ContentImage {
  url: string;
  width: number;
  height: number;
  description: string | null;
}

export interface ProjectSummary extends Entry {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  summary: string;
  coverPattern: "orbit" | "grid" | "stack" | "wave";
  coverHue: number;
  coverInk: ContentImage | null;
  coverPaper: ContentImage | null;
  disciplines: Discipline[];
}

export interface Project extends ProjectSummary {
  challenge: string;
  approach: string;
  outcome: string;
  services: string[];
  stack: string[];
  url: string | null;
  results: (Entry & { value: string; label: string })[];
  gallery: ContentImage[];
}

export interface Step extends Entry {
  title: string;
  duration: string;
  body: string;
  outputs: string[];
}

export interface Stat extends Entry {
  value: number;
  suffix: string | null;
  label: string;
}

export interface Principle extends Entry {
  title: string;
  body: string;
}

export interface Engagement extends Entry {
  title: string;
  duration: string;
  body: string;
  includes: string[];
}

export interface Faq extends Entry {
  question: string;
  answer: string;
}

interface SectionBase extends Entry {
  label: string;
}

export type Section =
  | (SectionBase & {
      __typename: "SectionManifesto";
      statement: string;
      keywords: string[];
    })
  | (SectionBase & {
      __typename: "SectionPillars";
      headline: string | null;
      headlineDim: string | null;
      layout: "stack" | "detail";
      pillars: Pillar[];
    })
  | (SectionBase &
      Headline & { __typename: "SectionWork"; projects: ProjectSummary[] })
  | (SectionBase &
      Headline & {
        __typename: "SectionProcess";
        layout: "timeline" | "grid";
        steps: Step[];
      })
  | (SectionBase & {
      __typename: "SectionStats";
      headline: string;
      stats: Stat[];
      marqueeItems: string[];
    })
  | (SectionBase & {
      __typename: "SectionStory";
      headline: string;
      body: string;
    })
  | (SectionBase &
      Headline & {
        __typename: "SectionPrinciples";
        meta: string | null;
        layout: "cards" | "list";
        items: Principle[];
      })
  | (SectionBase & {
      __typename: "SectionFounder";
      name: string;
      role: string;
      bio: string;
      linkLabel: string;
      linkUrl: string;
      stats: Stat[];
    })
  | (SectionBase &
      Headline & {
        __typename: "SectionEngagements";
        meta: string | null;
        engagements: Engagement[];
      })
  | (SectionBase & Headline & { __typename: "SectionFaq"; faqs: Faq[] });

/** One section type, by its GraphQL name, e.g. `SectionOf<"SectionFaq">`. */
export type SectionOf<T extends Section["__typename"]> = Extract<
  Section,
  { __typename: T }
>;

export interface Page extends Headline {
  title: string;
  slug: string;
  seoDescription: string;
  intro: string | null;
  sections: Section[];
}

const IMAGE = /* GraphQL */ `
  fragment ImageFields on Asset {
    url
    width
    height
    description
  }
`;

const PROJECT_SUMMARY = /* GraphQL */ `
  fragment ProjectSummary on Project {
    sys {
      id
    }
    slug
    title
    client
    year
    category
    summary
    coverPattern
    coverHue
    coverInk {
      ...ImageFields
    }
    coverPaper {
      ...ImageFields
    }
    disciplines: disciplinesCollection(limit: 3) {
      items {
        key
        shortName
      }
    }
  }
  ${IMAGE}
`;

const STAT = /* GraphQL */ `
  fragment StatFields on Stat {
    sys {
      id
    }
    value
    suffix
    label
  }
`;

const PAGE = /* GraphQL */ `
  query Page($slug: String!, $preview: Boolean) {
    pageCollection(where: { slug: $slug }, limit: 1, preview: $preview) {
      items {
        title
        slug
        seoDescription
        headline
        headlineDim
        intro
        sections: sectionsCollection(limit: 20) {
          items {
            __typename
            ... on Entry {
              sys {
                id
              }
            }
            ... on SectionManifesto {
              label
              statement
              keywords
            }
            ... on SectionPillars {
              label
              headline
              headlineDim
              layout
              pillars: pillarsCollection(limit: 6) {
                items {
                  sys {
                    id
                  }
                  key
                  title
                  shortName
                  headline
                  headlineDim
                  summary
                  deliverables
                  services: servicesCollection(limit: 10) {
                    items {
                      sys {
                        id
                      }
                      title
                      summary
                      capabilities
                    }
                  }
                }
              }
            }
            ... on SectionWork {
              label
              headline
              headlineDim
              projects: projectsCollection(limit: 12) {
                items {
                  ...ProjectSummary
                }
              }
            }
            ... on SectionProcess {
              label
              headline
              headlineDim
              layout
              steps: stepsCollection(limit: 8) {
                items {
                  sys {
                    id
                  }
                  title
                  duration
                  body
                  outputs
                }
              }
            }
            ... on SectionStats {
              label
              headline
              marqueeItems
              stats: statsCollection(limit: 8) {
                items {
                  ...StatFields
                }
              }
            }
            ... on SectionStory {
              label
              headline
              body
            }
            ... on SectionPrinciples {
              label
              meta
              headline
              headlineDim
              layout
              items: itemsCollection(limit: 12) {
                items {
                  sys {
                    id
                  }
                  title
                  body
                }
              }
            }
            ... on SectionFounder {
              label
              name
              role
              bio
              linkLabel
              linkUrl
              stats: statsCollection(limit: 8) {
                items {
                  ...StatFields
                }
              }
            }
            ... on SectionEngagements {
              label
              meta
              headline
              headlineDim
              engagements: engagementsCollection(limit: 6) {
                items {
                  sys {
                    id
                  }
                  title
                  duration
                  body
                  includes
                }
              }
            }
            ... on SectionFaq {
              label
              headline
              headlineDim
              faqs: faqsCollection(limit: 30) {
                items {
                  sys {
                    id
                  }
                  question
                  answer
                }
              }
            }
          }
        }
      }
    }
  }
  ${PROJECT_SUMMARY}
  ${STAT}
`;

/** A page by slug, or undefined if it isn't published. */
export const getPage = cache(async (slug: string) => {
  const data = await contentful<{ pageCollection: Page[] }>(PAGE, { slug });
  return data.pageCollection[0];
});

// Newest year first; within a year, the most recently published first.
const PROJECTS = /* GraphQL */ `
  query Projects($preview: Boolean) {
    projectCollection(
      order: [year_DESC, sys_firstPublishedAt_DESC]
      limit: 100
      preview: $preview
    ) {
      items {
        ...ProjectSummary
      }
    }
  }
  ${PROJECT_SUMMARY}
`;

/** Every published project, in /work order. */
export const getProjects = cache(async () => {
  const data = await contentful<{ projectCollection: ProjectSummary[] }>(
    PROJECTS,
  );
  return data.projectCollection;
});

const PROJECT = /* GraphQL */ `
  query Project($slug: String!, $preview: Boolean) {
    projectCollection(where: { slug: $slug }, limit: 1, preview: $preview) {
      items {
        ...ProjectSummary
        challenge
        approach
        outcome
        services
        stack
        url
        gallery: galleryCollection(limit: 12) {
          items {
            ...ImageFields
          }
        }
        results: resultsCollection(limit: 6) {
          items {
            sys {
              id
            }
            value
            label
          }
        }
      }
    }
  }
  ${PROJECT_SUMMARY}
`;

/**
 * One case study by slug, or undefined if it isn't published. Pass
 * `preview: false` where there is no request (share images at build time).
 */
export const getProject = cache(async (slug: string, preview?: boolean) => {
  // Next calls share-image metadata once at build without a slug.
  if (!slug) return undefined;
  const data = await contentful<{ projectCollection: Project[] }>(
    PROJECT,
    { slug },
    { preview },
  );
  return data.projectCollection[0];
});

/** Published project slugs, for build-time params (no request, no preview). */
export async function getProjectSlugs() {
  const data = await contentful<{ projectCollection: { slug: string }[] }>(
    /* GraphQL */ `
      query ProjectSlugs($preview: Boolean) {
        projectCollection(limit: 100, preview: $preview) {
          items {
            slug
          }
        }
      }
    `,
    {},
    { preview: false },
  );
  return data.projectCollection.map((project) => project.slug);
}
