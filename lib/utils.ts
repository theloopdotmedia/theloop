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
