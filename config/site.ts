/**
 * Global site metadata and brand constants.
 * Single source of truth for name, taglines, location and contact details.
 */
export const siteConfig = {
  name: "Loop",
  wordmark: "loop",
  domain: "theloopmedia.com",
  url: "https://theloopmedia.com",
  positioning: "An AI studio that designs, builds & brands.",
  description:
    "Loop is an AI studio that designs, builds and brands. We ship agentic systems, AI products, MCP servers and the brands around them for founders and teams who want AI that runs in production.",
  email: "team.theloop@gmail.com",
  /** For metadata and structured data; the About page bio is in Contentful. */
  founder: {
    name: "Nithin Pradeep",
    url: "https://portfolio-nithin.vercel.app/",
  },
  keywords: [
    "AI studio",
    "AI product development",
    "agentic systems",
    "MCP servers",
    "RAG",
    "branding agency",
    "product design",
    "Bangalore",
  ],
  /** Share card text (app/opengraph-image.tsx). */
  og: {
    kicker: "AI · Product · Brand",
    lead: "An AI studio that designs,",
    rest: "builds & brands",
  },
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
  /** GA4 measurement ID. Unset means no analytics and no cookie banner. */
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  cookies: {
    label: "Cookies",
    region: "Cookie consent",
    policy: "Privacy policy",
    message:
      "We use Google Analytics to see which pages work. It only loads if you say yes.",
    accept: "Accept",
    decline: "Decline",
    settings: "Cookie settings",
  },
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@theloopdotmedia",
      href: "https://www.instagram.com/theloopdotmedia/",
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
      href: "https://www.threads.com/@theloopdotmedia",
    },
  },
} as const;

export const socials = Object.values(siteConfig.socials);
