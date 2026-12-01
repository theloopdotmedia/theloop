/** Matches `--ease-out-expo` in globals.css, for JS-driven animations. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** True when the visitor asked for reduced motion. Call from effects only. */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
