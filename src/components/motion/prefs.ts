/**
 * Client-only motion preference checks. Never call these during render (prerender has no window); call
 * them in effects or event handlers. A missing matchMedia (old browsers, jsdom) counts as "reduce" so
 * nothing moves unexpectedly.
 */
export function motionAllowed(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
}

/** True for a mouse / trackpad that can hover (not touch). Hover-only effects use this. */
export function finePointer(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/** Apple-style ease used by the JS-driven counter (mirrors --ease-out in motion.css). */
export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}
