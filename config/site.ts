/**
 * Global site metadata and brand constants.
 * Single source of truth for name, taglines, location and contact details.
 */
export const siteConfig = {
  name: "Loop",
  wordmark: "loop",
  domain: "theloopmedia.com",
  url: "https://theloopmedia.com",
  tagline: "Minimal by design. Smart by content. Always in the loop.",
  positioning: "An AI studio that designs, builds & brands.",
  description:
    "Loop is an AI studio that designs, builds and brands. We ship agentic systems, AI products, MCP servers and the brands around them for founders and teams who want AI that runs in production.",
  email: "hi@theloopmedia.com",
  location: {
    city: "Bangalore",
    country: "IN",
    timeZone: "Asia/Kolkata",
    zoneLabel: "IST",
  },
  /** Live status shown in the hero, footer and contact page. */
  status: "Booking Q1 2027",
  /** Typical reply time promised on the contact page. */
  replyTime: "two business days",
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
