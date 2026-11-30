import { useEffect, useRef, useState } from 'react';
import { easeOutCubic, motionAllowed } from './prefs';

interface ParsedStat {
  prefix: string;
  to: number;
  decimals: number;
  suffix: string;
}

/** "6" → {to: 6}, "0%" → {to: 0, suffix: "%"}, "$1.5M" → {prefix: "$", to: 1.5, decimals: 1, suffix: "M"}. */
export function parseStat(value: string): ParsedStat | null {
  const m = /^(\D*?)(\d+(?:\.(\d+))?)(\D*)$/.exec(value.trim());
  if (!m) return null;
  return { prefix: m[1] ?? '', to: Number(m[2]), decimals: m[3]?.length ?? 0, suffix: m[4] ?? '' };
}

type Phase = 'static' | 'armed' | 'running' | 'done';

/**
 * A stat number that counts up once when it scrolls into view (concept: React Bits CountUp / Magic UI
 * NumberTicker, re-implemented without `motion`).
 *
 * - Prerendered HTML and the first client render contain only the FINAL value (crawlers, no-JS, hydration).
 * - It arms only if the number starts off-screen, so a value someone has already seen never jumps back to 0.
 * - While armed/running, the animated digits are aria-hidden and a visually-hidden copy of the final value
 *   is what assistive tech reads; an invisible "ghost" of the final value reserves the width (no layout shift).
 * - Reduced motion, no IntersectionObserver, or a value of 0 → stays static.
 */
export function CountUp({ value, durationMs = 600, className }: { value: string; durationMs?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>('static');
  const [shown, setShown] = useState(0);
  const parsed = parseStat(value);
  const to = parsed?.to ?? 0;
  const decimals = parsed?.decimals ?? 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || to <= 0 || !motionAllowed() || typeof IntersectionObserver !== 'function') return;
    let raf = 0;
    let first = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (first) {
          first = false;
          // Already visible on arrival: never re-hide a number the visitor can see.
          if (entry.isIntersecting) {
            io.disconnect();
            return;
          }
          setShown(0);
          setPhase('armed');
          return;
        }
        if (!entry.isIntersecting) return;
        io.disconnect();
        setPhase('running');
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          // Rounded per frame so React skips identical renders (0→6 is ~7 renders, not 36).
          setShown(Number((to * easeOutCubic(t)).toFixed(decimals)));
          if (t < 1) raf = requestAnimationFrame(tick);
          else setPhase('done');
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, decimals, durationMs]);

  const cls = `count-up ${className ?? ''}`.trim();
  if (!parsed || phase === 'static' || phase === 'done') {
    return (
      <span ref={ref} className={cls}>
        {value}
      </span>
    );
  }
  const live = `${parsed.prefix}${shown.toFixed(parsed.decimals)}${parsed.suffix}`;
  return (
    <span ref={ref} className={`${cls} count-up--live`}>
      <span className="visually-hidden">{value}</span>
      <span className="count-up__ghost" aria-hidden="true">
        {value}
      </span>
      <span className="count-up__digits" aria-hidden="true">
        {live}
      </span>
    </span>
  );
}
