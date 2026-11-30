import { useEffect } from 'react';
import { finePointer, motionAllowed } from './prefs';

/**
 * Cursor-follow highlight for glass cards marked `.spotlight` (concept: React Bits SpotlightCard).
 * One delegated, passive pointermove listener for the whole document instead of one per card; it only
 * writes two CSS custom properties per frame (rAF-throttled). The glow itself is a CSS radial gradient on
 * `.spotlight::before` (motion.css), painted under the card's content so text contrast only improves.
 * Mouse/trackpad only, and only when motion is allowed. Keyboard focus keeps the normal focus ring.
 */
export function useSpotlight(): void {
  useEffect(() => {
    if (!motionAllowed() || !finePointer()) return;
    let raf = 0;
    let target: HTMLElement | null = null;
    let x = 0;
    let y = 0;

    const paint = () => {
      raf = 0;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--spot-x', `${Math.round(x - r.left)}px`);
      target.style.setProperty('--spot-y', `${Math.round(y - r.top)}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('.spotlight') : null;
      if (!el) return;
      target = el;
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
}
