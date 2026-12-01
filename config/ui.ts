import type { Segment } from "@/components/motion/split-text";

/**
 * Interface copy shared across pages: header, menu, footer, buttons, the
 * closing call to action and the 404 page.
 */
export const ui = {
  skipLink: "Skip to content",
  homeLabel: "Loop home",
  markTitle: "Loop mark",
  landmarks: { main: "Main", footer: "Footer" },
  startProject: "Start a project",
  seeWork: "See work",
  allWork: "All work",
  illustrative: "Names and details are illustrative.",
  backToTop: "Back to top",
  themeToggle: "Toggle light and dark theme",
  cursor: { view: "View", next: "Next" },
  copyEmail: { copy: "Copy", copied: "Copied" },
  marquee: { label: "Scrolling list", play: "Play", pause: "Pause" },
  menu: { label: "Menu", open: "Menu", close: "Close" },
  footer: {
    contactLabel: "Get in touch",
    contactBody: "Tell us what you're building. We reply within",
    sitemap: "Sitemap",
    home: "Home",
    follow: "Follow",
    studio: "Studio",
    // The brand line, split so the second half can drop on small screens.
    signoff: ["Minimal by design.", "Smart by content. Always in the loop."],
  },
} as const;

/** The closing call to action at the foot of every page. */
export const cta = {
  label: "Next step",
  title: [
    { text: "Got an idea?" },
    { text: "Let's close the loop", tone: "dim" },
  ] satisfies Segment[],
  emailLabel: "Or write to us",
};

export const notFound = {
  label: "Error 404",
  title: { lead: "Lost the", rest: "loop" },
  body: "This page doesn't exist, or it moved. The dot fell off too.",
  home: "Back home",
};
