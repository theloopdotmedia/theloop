type ClassValue = string | number | null | false | undefined;

/**
 * Minimal className combiner. Filters out falsy values and joins with a space.
 * Keeps components dependency-free while still allowing conditional classes.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
