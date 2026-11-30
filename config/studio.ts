/**
 * Studio content that isn't a service or a project: process, numbers,
 * principles, engagement models and FAQ.
 */

export interface Step {
  title: string;
  duration: string;
  body: string;
  outputs: string[];
}

/** How a project runs. Order matters — rendered as a numbered sequence. */
export const process: Step[] = [
  {
    title: "Discover",
    duration: "Week 1",
    body: "We map the problem, the users and the data. You leave with a scoped plan and a clear go / no-go.",
    outputs: ["Problem brief", "Data audit", "Scope & estimate"],
  },
  {
    title: "Prototype",
    duration: "Weeks 2–3",
    body: "A working thin slice on real data, with evals from the first commit. We decide together what to build next.",
    outputs: ["Clickable prototype", "Eval baseline", "Architecture"],
  },
  {
    title: "Ship",
    duration: "Weeks 4–10",
    body: "Production build, brand and interface. Guardrails ship with the feature, not after it.",
    outputs: ["Production release", "Design system", "Monitoring"],
  },
  {
    title: "Loop",
    duration: "Ongoing",
    body: "We measure, tune and hand over. Your team owns the code, the evals and the docs.",
    outputs: ["Handover docs", "Eval dashboard", "Iteration plan"],
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

/** Headline numbers. Update as the studio grows. */
export const stats: Stat[] = [
  { value: 4, suffix: "+", label: "Years shipping AI & product" },
  { value: 25, suffix: "+", label: "Projects shipped" },
  { value: 1, suffix: "M+", label: "Concurrent users served" },
  { value: 3, suffix: "", label: "Disciplines, one team" },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: "Thin slice first",
    body: "A working path through real data beats a polished mock. We prove it, then grow it.",
  },
  {
    title: "Guardrails ship with the feature",
    body: "Evals, fallbacks and human hand-off are part of the build, not a follow-up ticket.",
  },
  {
    title: "Measure, then optimise",
    body: "Every prompt change and model swap runs against the eval suite before it ships.",
  },
  {
    title: "Write it down",
    body: "Architecture notes, runbooks and decisions handed over, so your team owns what we built.",
  },
];

export interface Engagement {
  title: string;
  duration: string;
  body: string;
  includes: string[];
}

export const engagements: Engagement[] = [
  {
    title: "Sprint",
    duration: "2 weeks",
    body: "A focused sprint to test an idea: a prototype on your data, an eval baseline and a clear recommendation.",
    includes: ["Working prototype", "Eval baseline", "Go / no-go plan"],
  },
  {
    title: "Project",
    duration: "6–12 weeks",
    body: "A defined build from scope to launch: product, AI system, brand or all three.",
    includes: ["Production release", "Brand & design system", "Handover"],
  },
  {
    title: "Partnership",
    duration: "Monthly",
    body: "An embedded team on retainer for roadmaps that keep moving after launch.",
    includes: ["Dedicated team", "Monthly roadmap", "Priority support"],
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What kind of teams do you work with?",
    answer:
      "Founders, product teams and early-stage startups who want AI that runs in production, plus larger companies adding AI to products they already have.",
  },
  {
    question: "Do you only build AI products?",
    answer:
      "No. AI is our core, but we also design brands, build websites and ship full-stack products. Most projects combine at least two of the three.",
  },
  {
    question: "How do you price projects?",
    answer:
      "Sprints are a fixed price. Projects are quoted after a short discovery call, and partnerships are a monthly retainer. You get a written scope before any work starts.",
  },
  {
    question: "Which models and stacks do you use?",
    answer:
      "Whatever fits the problem. We work across the major model providers and open models, with TypeScript and Python stacks. We'll recommend, and you decide.",
  },
  {
    question: "Who owns the work?",
    answer:
      "You do. Code, evals, design files and documentation are handed over at the end of every engagement.",
  },
  {
    question: "How quickly can we start?",
    answer:
      "Usually within two weeks of a signed scope. Our current availability is shown at the top of the site.",
  },
];
