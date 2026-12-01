import type { Segment } from "@/components/motion/split-text";

/** Option sets for the contact form. Keep labels human and concise. */
export const projectTypeOptions = [
  "AI system",
  "Product build",
  "Brand & identity",
  "Website",
  "Not sure yet",
] as const;

export const budgetOptions = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "ASAP",
  "1–3 months",
  "3–6 months",
  "Exploring",
] as const;

/** Loose shape check shared by the form and /api/contact. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Max field lengths, set on the inputs and enforced by /api/contact. */
export const contactLimits = {
  name: 100,
  email: 254,
  company: 120,
  brief: 5000,
  choice: 40,
} as const;

/** Anything sent faster than this is a bot: four steps take people longer. */
export const MIN_FILL_MS = 3000;

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  brief: string;
  projectTypes: string[];
  budget: string;
  timeline: string;
}

/** The four form steps, in order. */
export const contactSteps = [
  { id: "type", title: "What are we building?", hint: "Pick all that apply." },
  { id: "budget", title: "What's the budget?", hint: "A rough range is fine." },
  {
    id: "timeline",
    title: "When do you need it?",
    hint: "We'll be honest about what fits.",
  },
  {
    id: "details",
    title: "Tell us about it.",
    hint: "A few sentences is plenty.",
  },
] as const;

/** Contact form labels, hints and messages. */
export const contactForm = {
  fields: {
    name: { label: "Name" },
    email: { label: "Email" },
    company: {
      label: "Company or project",
      hint: "Where you work, or the working name of what you're building.",
    },
    brief: {
      label: "What do you want to build?",
      hint: "The problem, the users, and where AI fits in.",
    },
    honeypot: { label: "Leave this field empty" },
  },
  errors: {
    projectTypes: "Pick at least one option.",
    budget: "Pick a range, or “Not sure yet”.",
    timeline: "Pick a timeline.",
    name: "Add your name.",
    email: "Add an email we can reply to, like you@company.com.",
    brief: "Tell us a little about the project.",
    fields: "Check the highlighted fields.",
    generic: "Something went wrong. Try again.",
    fallback: (email: string) => `Something went wrong. Email us at ${email}.`,
  },
  progress: { step: "Step", of: "of" },
  back: "← Back",
  next: "Continue",
  submit: "Send brief",
  submitting: "Sending…",
  success: {
    title: (firstName: string) => `Thanks, ${firstName}.`,
    titleRest: "We're on it",
    body: (email: string, replyTime: string) =>
      `Your brief landed with us. Expect a reply at ${email} within ${replyTime}.`,
    again: "Send another",
  },
};

/** /api/contact responses. */
export const contactApi = {
  invalidJson: "Invalid JSON.",
  invalid: "Please provide your name, a valid email, and a brief.",
};

/** Contact page copy around the form. */
export const contactPage = {
  metaDescription: (replyTime: string) =>
    `Tell Loop what you want to build. Four quick questions, and we reply within ${replyTime}.`,
  label: "Contact",
  title: [
    { text: "Let's close" },
    { text: "the loop", tone: "dim" },
  ] satisfies Segment[],
  email: "Prefer email?",
  replyTime: "Reply time",
  within: "Within",
  studio: "Studio",
  elsewhere: "Elsewhere",
};
