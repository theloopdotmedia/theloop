import type { Segment } from "@/components/motion/split-text";

/** Home page copy, section by section in page order. */

export const hero = {
  meta: {
    studio: { label: "Studio", value: "AI, product & brand" },
    location: "Based in",
    status: "Status",
    index: { label: "Index", value: "Est. 2025 · v2.1" },
  },
  title: [
    { text: "AI studio that designs," },
    { text: "builds & brands", tone: "dim" },
  ] satisfies Segment[],
  lead: "We design, build and ship AI that runs in production, plus the products and brands around it. One team, from first prototype to launch.",
};

export const manifesto = {
  label: "Manifesto",
  statement:
    "Most AI work stops at the demo. We build what comes after: agents that run in production, products people trust, and brands that make them feel considered",
  keywords: [
    "Agentic systems",
    "MCP servers",
    "RAG pipelines",
    "Full-stack products",
    "Brand systems",
  ],
};

export const capabilities = {
  label: "Capabilities",
  meta: (disciplines: number) => `${disciplines} disciplines · 1 team`,
  title: [{ text: "What we" }, { text: "do", tone: "dim" }] satisfies Segment[],
  link: "All services →",
};

export const selectedWork = {
  label: "Selected work",
  meta: (count: string, range: string) => `${count} projects · ${range}`,
  title: [
    { text: "Work that" },
    { text: "ships", tone: "dim" },
  ] satisfies Segment[],
};

export const processSection = {
  label: "Process",
  meta: (steps: number) => `${steps} steps · Discovery to handover`,
  title: [
    { text: "How we" },
    { text: "work", tone: "dim" },
  ] satisfies Segment[],
};

export const numbers = {
  label: "In numbers",
  title: "Loop in numbers",
  marqueeLabel: "What we do",
  /** Shown in the marquee after every service title. */
  marqueeExtras: ["Evals & guardrails", "Websites"],
};
