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

export type ProjectType = (typeof projectTypeOptions)[number];
export type Budget = (typeof budgetOptions)[number];
export type Timeline = (typeof timelineOptions)[number];

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  brief: string;
  projectTypes: string[];
  budget: string;
  timeline: string;
}
