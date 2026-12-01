import type { Segment } from "@/components/motion/split-text";
import { siteConfig } from "@/config/site";

/*
 * Drafts written to match how the site behaves today. Have them reviewed
 * before launch. Points to confirm are marked REVIEW.
 */

export interface LegalDocument {
  label: string;
  title: Segment[];
  description: string;
  metaDescription: string;
  /** Shown as "Updated …" in the hero. Change it with every edit. */
  updated: string;
  sections: { title: string; body: string[] }[];
}

const { email, name, domain, location } = siteConfig;

export const privacyPolicy: LegalDocument = {
  label: "Privacy",
  title: [{ text: "Your data," }, { text: "kept small", tone: "dim" }],
  description: `What ${name} collects when you use ${domain}, why, and how to change your mind.`,
  metaDescription: `How ${name} handles contact form enquiries, analytics and cookies.`,
  updated: "1 December 2026",
  sections: [
    {
      title: "Who we are",
      body: [
        `${name} is an AI studio based in ${location.city}, India. We decide how the data on this site is used. Write to ${email} about anything in this policy.`,
      ],
    },
    {
      title: "What the contact form collects",
      body: [
        "When you send the form we receive your name, email, company and brief, plus the project type, budget and timeline you picked.",
        "We use it to reply and to scope work with you. We don't sell it, share it for marketing or add you to a mailing list.",
        // REVIEW: retention period, and whether briefs are excluded from model training.
        "We keep enquiries for up to 24 months, then delete them unless we're working together. We don't use your brief to train AI models.",
      ],
    },
    {
      title: "Analytics and cookies",
      body: [
        "We use Google Analytics to see which pages work. It only loads if you accept in the cookie banner. Until then, no analytics script runs and no analytics cookies are set.",
        "If you accept, Google sets cookies named _ga and _ga_ followed by an ID, which last up to two years. Google processes this data under its own privacy policy.",
        "To change your answer, choose Cookie settings in the footer. If you decline, we switch Analytics off and delete its cookies.",
      ],
    },
    {
      title: "Stored in your browser",
      body: [
        "Your light or dark theme and your cookie choice are saved in your browser's local storage so the site remembers them. They never leave your device.",
      ],
    },
    {
      title: "Service providers",
      body: [
        // REVIEW: name the host and the email or CRM provider once chosen.
        "Our hosting provider processes standard server logs, such as IP address and browser type, to deliver and secure the site. Fonts are served from our own domain, so loading a page makes no requests to font services.",
      ],
    },
    {
      title: "Your rights",
      body: [
        // REVIEW: confirm the laws that apply to you.
        "You can ask to see, correct or delete the data we hold about you, and withdraw consent at any time. These rights come from India's Digital Personal Data Protection Act, and from the GDPR if you're in the EU or UK.",
        `Email ${email} and we'll respond within 30 days. You can also complain to your local data protection authority.`,
      ],
    },
    {
      title: "Children",
      body: [
        "This site is for businesses. We don't knowingly collect data from anyone under 18.",
      ],
    },
    {
      title: "Changes",
      body: [
        "When this policy changes, we update the date at the top of this page.",
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  label: "Terms",
  title: [{ text: "Plain" }, { text: "terms", tone: "dim" }],
  description: `The rules for using ${domain}. Project work runs under a separate agreement.`,
  metaDescription: `Terms for using the ${name} website.`,
  updated: "1 December 2026",
  sections: [
    {
      title: "Using this site",
      body: [
        `By using ${domain} you accept these terms. If you don't, please don't use the site.`,
      ],
    },
    {
      title: "Our content",
      body: [
        `The text, design, code and the ${name} name and logo belong to ${name}. You're welcome to link to and share our pages. Don't copy the site or present our work as yours.`,
      ],
    },
    {
      title: "Case studies",
      body: [
        "Project names and details on this site are illustrative. Results depend on each project and aren't a promise of what we'll deliver for you.",
      ],
    },
    {
      title: "Project work",
      body: [
        "Nothing on this site is an offer to provide services. Every engagement runs under a written agreement that sets out scope, fees and ownership.",
      ],
    },
    {
      title: "What you send us",
      body: [
        "Only send us material you're allowed to share. We treat briefs as confidential and use them only to reply to you and scope the work.",
      ],
    },
    {
      title: "Other sites",
      body: [
        "We link to other sites, such as our social channels. We don't control them and aren't responsible for their content.",
      ],
    },
    {
      title: "No guarantees",
      body: [
        // REVIEW: liability wording.
        "We keep the site accurate and running, but provide it as is. As far as the law allows, we aren't liable for losses that come from using it.",
      ],
    },
    {
      title: "Governing law",
      body: [
        // REVIEW: jurisdiction.
        `These terms are governed by the laws of India. The courts of ${location.city} have jurisdiction.`,
      ],
    },
    {
      title: "Changes and contact",
      body: [
        `We may update these terms and will change the date at the top when we do. Questions go to ${email}.`,
      ],
    },
  ],
};

/** Labels around both documents. */
export const legalPage = {
  updated: (date: string) => `Updated ${date}`,
  contents: "Contents",
  sections: (count: number) => `${count} sections`,
};
