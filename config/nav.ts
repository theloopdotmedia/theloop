/** Primary navigation. Order here drives header, menu and footer link order. */
export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Legal pages, linked from the footer, the cookie banner and the sitemap. */
export const legalNav = {
  privacy: { label: "Privacy", href: "/privacy" },
  terms: { label: "Terms", href: "/terms" },
} satisfies Record<string, NavItem>;
