import type { Segment } from "@/components/motion/split-text";

type ClassValue = string | number | null | false | undefined;

/**
 * Minimal className combiner. Filters out falsy values and joins with a space.
 * Keeps components dependency-free while still allowing conditional classes.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Two-digit index, e.g. 3 → "03", used for every numbered list. */
export const pad = (n: number) => n.toString().padStart(2, "0");

/** A two-tone headline for SplitText: full color, then the dimmed half. */
export function headlineSegments({
  headline,
  headlineDim,
}: {
  headline: string;
  headlineDim: string | null;
}): Segment[] {
  return headlineDim
    ? [{ text: headline }, { text: headlineDim, tone: "dim" }]
    : [{ text: headline }];
}

/** Contentful serves asset URLs without a scheme; next/image needs one. */
export const assetUrl = (url: string) =>
  url.startsWith("//") ? `https:${url}` : url;
