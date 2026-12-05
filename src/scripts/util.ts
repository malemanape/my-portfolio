/** Small helpers shared by the page scripts. */

export const REDUCE_MOTION = '(prefers-reduced-motion: reduce)';

/** Whether the visitor asked for less motion. Read fresh on each call: it can change while the page is open. */
export const reducedMotion = (): boolean => window.matchMedia(REDUCE_MOTION).matches;

export const clamp = (x: number, lo = 0, hi = 1): number => Math.max(lo, Math.min(hi, x));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
