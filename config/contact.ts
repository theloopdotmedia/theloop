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

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  brief: string;
  projectTypes: string[];
  budget: string;
  timeline: string;
}
