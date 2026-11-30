# Tokens (extracted from the design export)

```css
:root {
  /* colour */
  --c-bg: #f5f5f7;            --c-surface: #ffffff;
  --c-text: #1d1d1f;          --c-text-2: #424245;       --c-text-3: #6e6e73;
  --c-accent: #0071e3;        --c-link: #0066cc;         --c-link-hover: #004c99;   --c-accent-strong: #0058b0;
  --c-violet: #7d5cff;
  --c-border: rgba(0,0,0,0.08);  --c-input-border: rgba(0,0,0,0.12);
  --c-accent-tint: rgba(0,113,227,0.08);
  /* orbs (decorative only) */
  --orb-blue: #8ab4ff; --orb-violet: #c7a6ff; --orb-teal: #7fe0d4; --orb-peach: #ffc9a3;
  /* glass */
  --glass-bg: rgba(255,255,255,0.6);  --glass-bg-strong: rgba(255,255,255,0.7); --glass-bg-input: rgba(255,255,255,0.85);
  --glass-border: 1px solid rgba(255,255,255,0.8);
  --glass-blur-nav: saturate(180%) blur(20px); --glass-blur: blur(24px); --glass-blur-lg: blur(30px);
  --nav-bg: rgba(251,251,253,0.72);
  /* shadow */
  --shadow-1: 0 8px 32px rgba(0,0,0,0.05); --shadow-2: 0 20px 60px rgba(0,0,0,0.06); --shadow-3: 0 24px 64px rgba(0,0,0,0.08);
  /* radius */
  --r-input: 12px; --r-card: 24px; --r-card-lg: 28px; --r-panel: 32px; --r-pill: 980px;
  /* type */
  --font: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif;
  --fs-hero: clamp(44px, 7vw, 84px);  --fs-display: clamp(40px, 6vw, 72px);
  --fs-h1: clamp(40px, 5.5vw, 64px);  --fs-h2: clamp(32px, 4.5vw, 52px); --fs-h3: clamp(30px, 4vw, 46px);
  --fs-lead: clamp(19px, 2.2vw, 26px); --fs-body-lg: 19px; --fs-body: 17px; --fs-small: 15px; --fs-caption: 13px; --fs-micro: 12px;
  --ls-display: -0.035em; --ls-tight: -0.02em;
  /* layout */
  --w-content: 1180px; --w-prose: 760px; --w-narrow: 900px; --gutter: 24px;
  --focus-ring: 2px solid var(--c-accent);
}
```
Most frequent in the export: 17px body, `#0071e3`, `#424245`, blur 24px, 1180px width, radius 980px pills.
Verify any value against the source file before changing it.
