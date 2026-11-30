import { Fragment } from 'react';

/**
 * Word-by-word headline reveal (concept: React Bits BlurText). Renders each word in a `.split-word` span
 * with real spaces between them, so the text content (what crawlers index and what is copied) is exactly the
 * original string. The parent heading carries `aria-label` with the full text so screen readers announce
 * one phrase, not word fragments.
 *
 * Zero JS: the reveal is a CSS animation gated on `@media (scripting: enabled) and
 * (prefers-reduced-motion: no-preference)` (motion.css). With JS disabled — or reduced motion — the
 * headline is static and readable from the first paint; with JS it starts at first paint (no flash of
 * visible → hidden at hydration). Stagger comes from :nth-child rules, not inline styles (CSP).
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${i}-${w}`}>
          {i > 0 ? ' ' : null}
          <span className="split-word">{w}</span>
        </Fragment>
      ))}
    </>
  );
}
