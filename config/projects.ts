/**
 * Project / case-study data. Realistic placeholders — swap copy and add a
 * `cover` image path later without touching the components that render these.
 *
 * Each project is addressable at /work/[slug].
 */
export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  summary: string;
  description: string;
  services: string[];
  outcomes: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "atlas-research-agent",
    title: "Atlas",
    client: "Atlas Capital",
    year: "2025",
    category: "Agentic system",
    summary:
      "A research agent that reads filings, drafts memos, and cites every claim back to source.",
    description:
      "Atlas Capital's analysts spent days assembling diligence memos by hand. We designed an agentic workflow that ingests filings and transcripts, plans its own research steps, and produces sourced memos an analyst can verify line by line. Every output traces back to a citation, so trust is built in rather than assumed.",
    services: ["Agentic systems", "RAG architecture", "Evaluation"],
    outcomes: [
      "Memo drafting cut from days to under an hour",
      "100% of claims traceable to source",
      "Eval suite gating every prompt change",
    ],
    featured: true,
  },
  {
    slug: "ledger-support-copilot",
    title: "Ledger Copilot",
    client: "Ledger",
    year: "2025",
    category: "AI integration",
    summary:
      "A support copilot embedded into an existing dashboard, grounded in the customer's own docs.",
    description:
      "Ledger had a mature product and no appetite for a rebuild. We integrated a retrieval-grounded copilot directly into their existing dashboard, wired to their documentation and ticket history. It drafts replies, links sources, and hands off to a human the moment confidence drops.",
    services: ["AI integration", "RAG architecture", "Product design"],
    outcomes: [
      "First-response time down 60%",
      "Grounded answers with inline citations",
      "Shipped without a platform migration",
    ],
    featured: true,
  },
  {
    slug: "northwind-mcp",
    title: "Northwind MCP",
    client: "Northwind",
    year: "2024",
    category: "MCP server",
    summary:
      "A Model Context Protocol server exposing internal tools to any compatible AI client, securely.",
    description:
      "Northwind wanted their internal systems usable by AI assistants without handing over raw database access. We designed and built an MCP server with carefully scoped tools and resources, role-aware access, and full audit logging — turning a sprawling internal API into a clean, governed surface for agents.",
    services: ["MCP servers", "AI integration", "Security review"],
    outcomes: [
      "Internal tools exposed through one governed surface",
      "Scoped, audited access per role",
      "Reusable across multiple AI clients",
    ],
    featured: true,
  },
  {
    slug: "harbor-onboarding",
    title: "Harbor",
    client: "Harbor Health",
    year: "2024",
    category: "AI product",
    summary:
      "A patient onboarding product that turns messy intake into structured, reviewable records.",
    description:
      "Harbor Health needed onboarding that felt human but produced clean data. We built an AI product that guides patients through intake in plain language, extracts structured records under the hood, and routes anything uncertain to staff for review — designed and branded end to end.",
    services: ["AI product", "Brand & experience", "Fine-tuning"],
    outcomes: [
      "Intake completion up 35%",
      "Structured records from free-form input",
      "Human review built into the flow",
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
