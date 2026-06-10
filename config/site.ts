/**
 * Global site metadata and brand constants.
 * Single source of truth for name, taglines, and contact details.
 */
export const siteConfig = {
  name: "Loop",
  wordmark: "LOOP",
  domain: "theloopmedia.com",
  url: "https://theloopmedia.com",
  tagline: "Minimal by design. Smart by content. Always in the loop.",
  description:
    "Loop is an AI studio. We build AI-powered apps, agentic systems, MCP servers, and RAG architectures for founders and product teams who want serious capability — not a chatbot bolted onto a page.",
  email: "hi@theloopmedia.com",
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@theloop.media",
      href: "https://instagram.com/theloop.media",
    },
    youtube: {
      label: "YouTube",
      handle: "@theloop.channel",
      href: "https://www.youtube.com/@theloop.channel",
    },
    x: {
      label: "X",
      handle: "@theloopdotmedia",
      href: "https://x.com/theloopdotmedia",
    },
    threads: {
      label: "Threads",
      handle: "@theloopdotmedia",
      href: "https://www.threads.net/@theloopdotmedia",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
