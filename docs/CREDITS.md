# Credits — adapted UI patterns

Third-party UI components whose ideas were adapted for the site's microinteractions. **No third-party
code is bundled and no dependency was added**: each item below is an original re-implementation in
`src/components/motion/*` and `src/styles/motion.css` (CSS + IntersectionObserver + requestAnimationFrame),
written for this site's constraints (prerendered HTML, strict CSP, reduced motion). Sources were read on
2026-11-30.

| # | Our implementation | Source (concept) | Author / license | What we changed |
|---|---|---|---|---|
| 1 | `CountUp` (`src/components/motion/CountUp.tsx`), used by `Stats` | React Bits **CountUp** — https://reactbits.dev/text-animations/count-up · https://github.com/DavidHDev/react-bits/blob/main/src/ts-default/TextAnimations/CountUp/CountUp.tsx | David Haz — MIT + Commons Clause | Original uses `motion` (`animate`, `useInView`). Ours: no dependency; prerenders the **final** value (the original renders the start value); arms only if the number starts off-screen; aria-hidden digits + visually-hidden final value only while counting; width-reserving ghost (no layout shift); static under reduced motion; zero values never animate. |
| 1b | (same) | Magic UI **Number Ticker** — https://magicui.design/docs/components/number-ticker (also listed on 21st.dev) · https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx | Magic UI — MIT | Same as above; ease-out cubic over 600 ms instead of a spring. |
| 2 | `SplitWords` + `Hero revealTitle` (Home hero) | React Bits **BlurText** — https://reactbits.dev/text-animations/blur-text · https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/BlurText/BlurText.jsx | David Haz — MIT + Commons Clause | Original is a `motion` component started by IntersectionObserver. Ours is CSS-only, gated on `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)` so no-JS/reduced-motion visitors see static text at first paint and JS visitors get no visible→hidden flash at hydration; H1 keeps the full string as text and `aria-label`; blur 8px / 12px rise / 70 ms stagger via `:nth-child` (no inline styles). |
| 3 | `useScrollReveal` + `[data-reveal]` | React Bits **FadeContent** / **AnimatedContent** — https://reactbits.dev/animations/fade-content · https://reactbits.dev/animations/animated-content · https://github.com/DavidHDev/react-bits/tree/main/src/content/Animations | David Haz — MIT + Commons Clause | Originals use GSAP ScrollTrigger per element. Ours: one IntersectionObserver per route, opacity + `translate` 16 px, 600 ms, once; hidden state only after hydration and never for content already on screen; batch stagger via a CSS custom property set from JS (CSP-safe). |
| 4 | `useSpotlight` + `.spotlight` | React Bits **SpotlightCard** — https://reactbits.dev/components/spotlight-card · https://github.com/DavidHDev/react-bits/blob/main/src/content/Components/SpotlightCard/SpotlightCard.jsx | David Haz — MIT + Commons Clause | Original: per-card rAF loop writing gradients, grain, flare, proximity. Ours: one delegated passive `pointermove` listener writing two CSS variables; glow and edge rim are static CSS gradients on `::before`/`::after`; light-theme colours from tokens; mouse + motion-allowed only. Grain, flare, ambient drift and proximity dropped. |
| 5 | `.btn--sheen` (nav Donate only) | Magic UI **Shimmer Button** — https://magicui.design/docs/components/shimmer-button (also listed on 21st.dev); React Bits **ShinyText** idea | Magic UI — MIT; David Haz — MIT + Commons Clause | Original is a continuously looping conic shimmer. Ours: a single light pass on hover, no loop, transform-only. |
| 6 | Nav underline, chevron nudge, FAQ +→× and answer settle, success tick | Common 21st.dev patterns (animated underline, arrow-slide button, accordion, success check) | — | Written from scratch in CSS; no specific component's code was used, so no attribution is legally required. Listed for transparency. |

## Notes
- **React Bits licence (MIT + Commons Clause):** use inside an application or website, including commercial,
  is allowed; selling or redistributing the components themselves is not. We only use adapted ideas
  inside this website. Copyright (c) 2026 David Haz.
- **Magic UI licence (MIT):** Copyright (c) Magic UI.
- **21st.dev:** the site could not be fetched from the build environment (network proxy 403, and no Firecrawl
  tool in that session), so no code was taken from 21st.dev pages. The 21st.dev entries named above are Magic
  UI components; their canonical MIT source on GitHub was read instead. Re-check here before adapting any other
  21st.dev component. Each one carries its own author's licence.
- Rejected after review (not adapted): Magnet, ClickSpark, Splash/particles, cursor trails, 3D tilt cards,
  looping shimmer, GradualBlur. Reasons are in the apple-glass-ui skill (§8 Microinteractions).
