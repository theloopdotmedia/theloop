import type { Segment } from "@/components/motion/split-text";
import type { Pillar } from "@/config/services";

/**
 * Project / case-study data. These are illustrative placeholders — swap the
 * copy for real case studies without touching the components that render
 * them. Each project is addressable at /work/[slug].
 */
export interface ProjectResult {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  /** Pillars this project belongs to — drives the /work filter. */
  disciplines: Pillar["id"][];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  services: string[];
  stack: string[];
  results: ProjectResult[];
  /** Cover art pattern and hue (degrees) for the generated cover. */
  cover: { pattern: "orbit" | "grid" | "stack" | "wave"; hue: number };
}

export const projects: Project[] = [
  {
    slug: "atlas-research-agent",
    title: "Atlas",
    client: "Atlas Capital",
    year: "2025",
    category: "Agentic system",
    disciplines: ["ai", "product"],
    summary:
      "A research agent that reads filings, drafts memos and cites every claim back to source.",
    challenge:
      "Atlas Capital's analysts spent days assembling diligence memos by hand, copying figures out of filings and call transcripts. Speed mattered, but a single wrong number in a memo was worse than a slow one.",
    approach:
      "We designed an agentic workflow that ingests filings and transcripts, plans its own research steps and drafts memos section by section. Every claim carries a citation to the exact passage, and an eval suite gates every prompt change before it ships.",
    outcome:
      "Analysts now start from a sourced draft instead of a blank page. They review and verify line by line, and the memo is done the same afternoon.",
    services: ["Agentic systems", "RAG architecture", "Evals"],
    stack: ["Python", "LangGraph", "Postgres", "pgvector", "Next.js"],
    results: [
      { value: "<1h", label: "Memo drafting, down from days" },
      { value: "100%", label: "Claims traceable to source" },
      { value: "0", label: "Prompt changes shipped without evals" },
    ],
    cover: { pattern: "orbit", hue: 14 },
  },
  {
    slug: "ledger-support-copilot",
    title: "Ledger Copilot",
    client: "Ledger",
    year: "2025",
    category: "AI integration",
    disciplines: ["ai", "product"],
    summary:
      "A support copilot inside an existing dashboard, grounded in the customer's own docs.",
    challenge:
      "Ledger had a mature product, a growing support queue and no appetite for a rebuild. Any AI had to live inside the dashboard agents already used.",
    approach:
      "We integrated a retrieval-grounded copilot directly into the existing dashboard, wired to documentation and ticket history. It drafts replies, links its sources and hands off to a human the moment confidence drops.",
    outcome:
      "Agents answer faster with citations they can check, and the product team shipped it without a platform migration.",
    services: ["AI integration", "RAG architecture", "Product design"],
    stack: ["TypeScript", "React", "OpenSearch", "Node.js"],
    results: [
      { value: "−60%", label: "First-response time" },
      { value: "Inline", label: "Citations on every answer" },
      { value: "0", label: "Platform migrations needed" },
    ],
    cover: { pattern: "grid", hue: 210 },
  },
  {
    slug: "northwind-mcp",
    title: "Northwind MCP",
    client: "Northwind",
    year: "2024",
    category: "MCP server",
    disciplines: ["ai"],
    summary:
      "A Model Context Protocol server that exposes internal tools to any compatible AI client, securely.",
    challenge:
      "Northwind wanted their internal systems usable by AI assistants without handing over raw database access or rebuilding their APIs.",
    approach:
      "We designed and built an MCP server with carefully scoped tools and resources, role-aware access and full audit logging, turning a sprawling internal API into one governed surface for agents.",
    outcome:
      "Teams now connect the AI client of their choice to the same audited tools, and security reviews one surface instead of many.",
    services: ["MCP servers", "AI integration", "Security review"],
    stack: ["TypeScript", "MCP SDK", "OAuth", "Postgres"],
    results: [
      { value: "1", label: "Governed surface for every agent" },
      { value: "Per-role", label: "Scoped, audited access" },
      { value: "4+", label: "AI clients supported" },
    ],
    cover: { pattern: "stack", hue: 150 },
  },
  {
    slug: "harbor-onboarding",
    title: "Harbor",
    client: "Harbor Health",
    year: "2024",
    category: "AI product & brand",
    disciplines: ["product", "brand"],
    summary:
      "A patient onboarding product that turns messy intake into structured, reviewable records.",
    challenge:
      "Harbor Health needed onboarding that felt human to patients but produced clean, structured data for staff.",
    approach:
      "We named, branded and built an AI product that guides patients through intake in plain language, extracts structured records under the hood and routes anything uncertain to staff for review.",
    outcome:
      "Patients finish intake in one sitting, and staff review exceptions instead of re-typing forms.",
    services: ["AI product", "Brand & identity", "Fine-tuning"],
    stack: ["React Native", "Python", "Fine-tuned LLM", "Figma"],
    results: [
      { value: "+35%", label: "Intake completion" },
      { value: "Structured", label: "Records from free-form input" },
      { value: "Built in", label: "Human review in the flow" },
    ],
    cover: { pattern: "wave", hue: 32 },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project after `slug`, wrapping around — for the "next project" teaser. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  const next = projects[(index + 1) % projects.length];
  if (!next) throw new Error("No projects configured.");
  return next;
}

/** Work index copy. */
export const workPage = {
  metaDescription:
    "Selected projects from Loop: agentic systems, AI integrations, MCP servers, products and brands designed and shipped for founders and teams.",
  label: "Work",
  meta: (count: string) => `${count} projects`,
  title: [
    { text: "Things we've" },
    { text: "built", tone: "dim" },
  ] satisfies Segment[],
  description:
    "AI systems, products and brands we've designed and shipped. Filter by discipline, or switch to the grid to see the work.",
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
  imageAlt: (project: Project) =>
    `${project.title}: ${project.category} for ${project.client}`,
  story: { challenge: "Challenge", approach: "Approach", outcome: "Outcome" },
  meta: {
    client: "Client",
    year: "Year",
    services: "Services",
    stack: "Stack",
  },
  results: "Results",
  next: "Next project",
  ctaTitle: [
    { text: "Want results" },
    { text: "like these", tone: "dim" },
  ] satisfies Segment[],
};
