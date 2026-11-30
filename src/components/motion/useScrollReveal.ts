import { useEffect } from 'react';
import { motionAllowed } from './prefs';

/** Max stagger steps inside one batch of elements that enter the viewport together (6 x 70ms). */
const MAX_STAGGER = 5;
const STAGGER_MS = 70;

/**
 * Scroll reveal for every `[data-reveal]` element (concept: React Bits FadeContent / AnimatedContent,
 * re-implemented with one IntersectionObserver and CSS — no GSAP).
 *
 * Prerendered HTML has no hidden state: elements are only hidden once this runs after hydration, and
 * only if they are still below/above the viewport — anything already on screen is marked revealed first,
 * so nothing that has been painted ever disappears. Reduced motion, no IntersectionObserver or no JS →
 * `html.js-motion` is never added and every element stays visible. Once revealed, an element is never
 * hidden again. Re-runs on every route change (`key`) for client-side navigation.
 */
export function useScrollReveal(key: string): void {
  useEffect(() => {
    if (!motionAllowed() || typeof IntersectionObserver !== 'function') return;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const pending: HTMLElement[] = [];
    for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)')) {
      const r = el.getBoundingClientRect();
      // On screen now, or on the first screen of the page (Layout scrolls to the top on every route change,
      // possibly smoothly, so "now" may still be the previous scroll position).
      const onScreen = r.top < vh && r.bottom > 0;
      const onFirstScreen = r.top + sy < vh;
      if (onScreen || onFirstScreen) el.classList.add('is-revealed');
      else pending.push(el);
    }
    document.documentElement.classList.add('js-motion');
    if (pending.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        let step = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          // CSSOM writes are CSP-safe (only style="" attributes in HTML are blocked).
          el.style.setProperty('--reveal-delay', `${Math.min(step, MAX_STAGGER) * STAGGER_MS}ms`);
          step += 1;
          el.classList.add('is-revealed');
          io.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
