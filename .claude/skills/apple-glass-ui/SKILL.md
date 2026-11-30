---
name: apple-glass-ui
description: Apple-style visual design and glassmorphism for the Liberté Globale site — frosted/Liquid Glass material recipes in CSS (blur, saturation, tint, specular edge, layering), vibrancy and contrast over glass, SF-style type scale and spacing rhythm, motion, and how to place photography and a background video behind glass accessibly and fast. Use when polishing visuals, designing a new section or hero, integrating images/video, or reviewing whether a page feels like Apple.
---

# Apple-style glass UI

## 1. Principles (in priority order)
1. **Content first, chrome recedes.** Glass exists to let context show through while keeping content legible. If a panel doesn't need to float over something, make it a plain surface.
2. **Hierarchy through depth, not decoration.** Up to three planes: background (color field / photo / video) → material (glass) → content. Never glass-on-glass-on-glass.
3. **Restraint.** One accent (`--c-accent`), neutrals `#1d1d1f / #424245 / #6e6e73 / #f5f5f7`, one gradient (blue→violet) used for one hero panel per page at most.
4. **Space is the luxury.** Section padding 96–160px desktop / 56–80px mobile; max text measure 680–760px; one headline + one supporting line per section.
5. **Precision.** 8px spacing grid, consistent radii (14 / 24 / 28 / 32 / pill), hairline borders `rgba(255,255,255,.7)` on glass and `rgba(0,0,0,.08)` on solid.

## 2. Material recipes (CSS)
Use classes, never inline styles (CSP).
```css
/* Regular glass — cards, panels */
.glass {
  background: rgba(255,255,255,.58);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  backdrop-filter: saturate(180%) blur(24px);
  border: 1px solid rgba(255,255,255,.75);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.9),      /* specular top edge */
    0 1px 2px rgba(0,0,0,.04),
    0 12px 40px rgba(0,0,0,.06);              /* soft ambient lift */
}
/* Thin glass — nav, toolbars (less blur, more see-through) */
.glass--thin { background: rgba(251,251,253,.72); backdrop-filter: saturate(180%) blur(20px); }
/* Thick glass — text-heavy panels over busy imagery */
.glass--thick { background: rgba(255,255,255,.78); backdrop-filter: saturate(160%) blur(40px); }
/* Dark glass — captions/quotes over photos and video */
.glass--dark { background: rgba(20,20,24,.48); color:#fff; border-color: rgba(255,255,255,.18);
  backdrop-filter: saturate(160%) blur(28px); }
/* Liquid-Glass flavour: subtle refraction sheen for hero CTAs / pills */
.glass--liquid { position: relative; overflow: hidden; }
.glass--liquid::before { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
  background: linear-gradient(135deg, rgba(255,255,255,.55), rgba(255,255,255,0) 40%, rgba(255,255,255,.18) 75%, rgba(255,255,255,0)); mix-blend-mode: soft-light; }
```
**Fallbacks (required):**
```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass { background: rgba(255,255,255,.94); } .glass--dark { background: rgba(20,20,24,.86); } }
@media (prefers-reduced-transparency: reduce) {
  .glass, .glass--thin, .glass--thick { background:#fff; backdrop-filter:none; }
  .glass--dark { background:#1d1d1f; backdrop-filter:none; } }
@media (prefers-contrast: more) { .glass { border-color: rgba(0,0,0,.25); } }
```

## 3. Legibility over glass
- Text on light glass: `#1d1d1f` body, `#424245` secondary — never `#6e6e73` for text < 17px over imagery.
- Accent text uses `--c-accent-text` (#0066cc). `#0071e3` only as a fill (buttons) with white text.
- Over photos/video: always place a **scrim** under glass: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.55))` or use `.glass--thick`. Verify contrast against the *brightest* area behind the text (sample with Playwright screenshot + pixel check).

## 4. Typography (SF-style on the web)
Stack: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif`.
| Role | Size (clamp) | Weight | Tracking | Line height |
|---|---|---|---|---|
| Hero | clamp(40px, 6.5vw, 80px) | 700 | -0.035em | 1.04 |
| Section H2 | clamp(32px, 4.5vw, 52px) | 700 | -0.03em | 1.08 |
| Card title | 22–24px | 700 | -0.02em | 1.2 |
| Lede | clamp(19px, 2.2vw, 25px) | 500 | 0 | 1.38 |
| Body | 17px | 400 | 0 | 1.5–1.6 |
| Eyebrow | 17px | 600 | 0 | — (accent text color) |
| Caption/legal | 12–13px | 400 | 0 | 1.5 |
Headlines short (≤ 8 words). Use `text-wrap: balance` on headings, `pretty` on paragraphs.

## 5. Motion
- Ease `cubic-bezier(.25,.1,.25,1)` 200–300ms for hover/press; press scale `.98`; hover lift `translateY(-2px)` + shadow.
- Scroll reveals: opacity 0→1 + translateY(16px→0), 500ms, once, via IntersectionObserver — content must be visible without JS (prerendered HTML) → add the "hidden" state only after hydration.
- Everything inside `@media (prefers-reduced-motion: no-preference)`.

## 6. Imagery & video (people-first, dignified)
- **Real people > stock.** Show founders, members and entrepreneurs at work; faces lit well, eye level, natural expressions; never tokenizing or "poverty" framing. Alt text describes the scene and action, not race ("Two business owners reviewing plans in a bakery").
- **Treatments:**
  - *Hero media band*: full-bleed photo/video, 60–72vh desktop / 48vh mobile, `object-fit: cover`, scrim, dark-glass headline card anchored bottom-left.
  - *Split section*: image (4:5 or 1:1, radius 28px) beside text; on mobile image first, 16:10.
  - *Glass-over-photo card*: rounded photo with a `.glass--dark` caption pill overlapping the bottom edge.
  - *Portrait*: leader photo 4:5, radius 32px, soft shadow, name/title in glass chip.
  - *Mosaic*: 3–5 community photos in a bento grid (1 large + small), radii consistent.
- **Background video (use sparingly — one place):** muted, autoplay, loop, playsinline, `preload="metadata"`, poster image shown first; ≤ 3 MB, 720p H.264 MP4 (+ optional WebM); pause and show the poster when `prefers-reduced-motion: reduce`; add a visible pause button (WCAG 2.2.2 for > 5 s motion); never place long body text over it.
- **Files:** `public/media/<page>/<name>-<width>.{avif,webp,jpg}`, widths 640/1280/1920, always set width/height (no CLS), `loading="lazy"` except the hero (`fetchpriority="high"`).
- **License record:** every asset listed in `docs/legacy-assets.md` with source, rights and consent before it ships.

## 7. Review checklist
- [ ] Max two glass layers stacked; every glass surface has something behind it worth seeing.
- [ ] Contrast checked over the busiest background; fallbacks render readable panels.
- [ ] Spacing on the 8px grid; radii from the set; no raw hex outside tokens.
- [ ] One gradient panel max per page; one accent color.
- [ ] Imagery has alt text, dimensions, lazy loading, and a rights record.
- [ ] Video: poster, muted, pause control, reduced-motion fallback, ≤ 3 MB.
- [ ] Screens at 1440/1024/768/375 reviewed.
