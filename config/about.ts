import type { Segment } from "@/components/motion/split-text";

/** About page copy. Stats and principles live in config/studio.ts. */

export const aboutPage = {
  metaDescription:
    "Loop is a small AI studio in Bangalore that designs, builds and brands AI products for founders and teams who want them to run in production.",
  label: "About",
  title: [
    { text: "Small on" },
    { text: "purpose", tone: "dim" },
  ] satisfies Segment[],
  description:
    "Loop is an AI studio that designs, builds and brands. Senior people on your problem, a short path from idea to shipped, and a team that stays close to the work.",
};

export const story = {
  label: "Story",
  title: "Our story",
  /** The first paragraph renders full strength, the rest muted. */
  paragraphs: [
    "Loop started as an AI media brand under one line: minimal by design, smart by content, always in the loop. Building it taught us how far most AI work falls short after the demo.",
    "So we turned the studio toward the part that comes after. We design agentic systems, build MCP servers, architect retrieval that stays grounded, and evaluate models so they hold up in production. Then we wrap the work in product design and a brand that make it feel considered.",
    "We're small on purpose. That means senior hands on your problem and a studio that hands everything back to you at the end: code, evals, design files and docs.",
  ],
};

export const values = {
  label: "Values",
  meta: "From the 2025 brand",
  items: [
    {
      title: "Minimal by design",
      body: "Fewer moving parts and clearer systems. We cut what doesn't earn its place.",
    },
    {
      title: "Smart by content",
      body: "The intelligence lives in the work: the retrieval, the evals, the interface.",
    },
    {
      title: "Always in the loop",
      body: "Short cycles, visible progress and full ownership handed back to you.",
    },
  ],
};

export const howWeWork = {
  label: "How we work",
  meta: (count: number) => `${count} principles`,
  title: [
    { text: "Rules we" },
    { text: "keep", tone: "dim" },
  ] satisfies Segment[],
};

export const founder = {
  label: "Founder",
  name: "Nithin Pradeep",
  role: "Founder · Engineer & designer",
  bio: "An engineer-designer who has shipped AI products and full-stack platforms across startups and enterprises. Loop pairs deep technical work with a designer's eye, so what we build is both capable and a pleasure to use.",
  link: { label: "Portfolio ↗", href: "https://portfolio-nithin.vercel.app/" },
};
