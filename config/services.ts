import type { Segment } from "@/components/motion/split-text";
/**
 * What Loop sells, grouped into three pillars. Components render whatever is
 * in these arrays, so add, remove or reorder services here.
 */
export interface Service {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface Pillar {
  id: "ai" | "product" | "brand";
  /** Short name used in filters and tags. */
  short: string;
  title: string;
  /** Two-tone headline: `lead` in full color, `rest` dimmed. */
  lead: string;
  rest: string;
  summary: string;
  services: Service[];
  deliverables: string[];
}

export const pillars: Pillar[] = [
  {
    id: "ai",
    short: "AI",
    title: "AI systems",
    lead: "AI systems",
    rest: "that hold up in production",
    summary:
      "Agents, retrieval and the infrastructure behind them, built with evals and guardrails from day one so they keep working after the demo.",
    services: [
      {
        id: "agents",
        title: "Agentic systems",
        summary:
          "Agents and workflows that plan, act and use tools to get real work done reliably.",
        capabilities: [
          "Multi-step workflows",
          "Tool use and orchestration",
          "Guardrails",
        ],
      },
      {
        id: "mcp",
        title: "MCP servers",
        summary:
          "Model Context Protocol servers that connect models to your systems with scoped, audited access.",
        capabilities: [
          "Custom MCP servers",
          "Tool and resource design",
          "Secure data access",
        ],
      },
      {
        id: "rag",
        title: "RAG architecture",
        summary:
          "Retrieval that grounds every answer in your data, built to scale from startup to enterprise.",
        capabilities: [
          "Retrieval pipelines",
          "Vector and hybrid search",
          "Citations",
        ],
      },
      {
        id: "fine-tuning",
        title: "Fine-tuning & evals",
        summary:
          "Tune models to your domain and measure them with evaluation harnesses you can trust.",
        capabilities: ["Datasets", "Eval pipelines", "Benchmarks"],
      },
    ],
    deliverables: [
      "Agent architecture",
      "Eval suite",
      "MCP server",
      "RAG pipeline",
      "Observability",
    ],
  },
  {
    id: "product",
    short: "Product",
    title: "Product engineering",
    lead: "Product engineering",
    rest: "from prototype to shipped",
    summary:
      "Full-stack web and mobile products where AI is the product, or a feature dropped into the app you already run.",
    services: [
      {
        id: "ai-products",
        title: "AI-powered products",
        summary:
          "End-to-end apps where AI is the product, not a feature. Prototype to production.",
        capabilities: ["Web and mobile", "Product strategy", "MVPs"],
      },
      {
        id: "integrations",
        title: "AI integrations",
        summary:
          "Real intelligence inside the apps you already run, without a rebuild.",
        capabilities: ["Model and API wiring", "Incremental rollout"],
      },
    ],
    deliverables: [
      "Clickable prototype",
      "Production app",
      "API & data layer",
      "CI/CD",
      "Handover docs",
    ],
  },
  {
    id: "brand",
    short: "Brand",
    title: "Brand & experience",
    lead: "Brand & experience",
    rest: "that makes AI feel human",
    summary:
      "Identity, product design and websites that make technical products feel considered, clear and trustworthy.",
    services: [
      {
        id: "branding",
        title: "Brand systems",
        summary:
          "Naming, identity, logo and a design system your team can build with.",
        capabilities: ["Identity", "Design systems", "Guidelines"],
      },
      {
        id: "experience",
        title: "Product & web design",
        summary:
          "Interfaces and marketing sites designed and built by the same team.",
        capabilities: ["UI/UX", "Websites", "Motion"],
      },
    ],
    deliverables: [
      "Logo & identity",
      "Brand guidelines",
      "Design system",
      "Website",
      "Launch assets",
    ],
  },
];

/** Every service, flattened — used for marquees and tag lists. */
export const services: Service[] = pillars.flatMap((pillar) => pillar.services);

/** Services page copy. Pillars above, engagements and FAQ in config/studio.ts. */
export const servicesPage = {
  metaDescription:
    "AI systems, product engineering and brand & experience from one team. Agentic systems, MCP servers, RAG, full-stack products, identity and websites.",
  label: "Services",
  meta: (disciplines: number) => `${disciplines} disciplines · 1 team`,
  title: [
    { text: "Design, build" },
    { text: "& brand", tone: "dim" },
  ] satisfies Segment[],
  description:
    "Most AI projects need more than a model. They need a product people can use and a brand they trust. We do all three, so nothing gets lost between agencies.",
  navLabel: "Disciplines",
  pillarMeta: (services: number) => `${services} services`,
  deliverablesLabel: "You get",
  engagements: {
    label: "Ways to work together",
    meta: "Fixed scope or ongoing",
    title: [
      { text: "Start small," },
      { text: "then grow", tone: "dim" },
    ] satisfies Segment[],
  },
  process: {
    label: "Process",
    title: "Process",
    meta: (steps: number) => `${steps} steps`,
  },
  faq: {
    label: "FAQ",
    meta: (count: number) => `${count} questions`,
    title: [
      { text: "Good" },
      { text: "questions", tone: "dim" },
    ] satisfies Segment[],
  },
};
