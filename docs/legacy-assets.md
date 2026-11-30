# Legacy Wix media inventory (liberteglobaleonline.com)

Inventory of every image and video used on the 18 pages of the original Wix site, taken on 2026-11-30 from the live pages' server-rendered HTML and Wix data (`data-image-info`, `data-video-info`, `qualities`, `poster`).

**Status (2026-11-30): integrated per the owner-approved plan — see "Now on the site" below.** Wix-library assets are on the site with licence **pending**; they must be licensed from their source agency (or replaced) before the production domain launches. Original downloads stay outside the repo (session scratchpad `legacy-assets/`).

## Summary

- **Distinct media: 33.** That is 10 videos (9 Wix background loops and 1 owner-uploaded video player), 19 still images (including 2 logos) and 4 Wix share-button SVG icons. Each video also has a poster frame, so 43 files were downloaded.
- **Owner-uploaded (Wix account prefix `98cfa5_`): 4 assets.** These are the Statue of Liberty logo mark, the founder headshot, a group selfie and the founder's 7.8-minute video address.
- **Wix media library (prefix `11062b_`): every other asset (29).** That covers all 9 background videos and all the other stock photos.
- **The animated/video background the owner liked:** the home page (`/`) uses a full-bleed looping background video called "Father and Son Learning". It shows a Black father and his young son at a laptop, in a blue-lit room with model wind turbines. It is 1920×1080, 22.4 s, has no audio, autoplays, and its focal point is x 43 %, y 61.6 %. This is the only background video on the landing page, so it is almost certainly the one the owner means. It is Wix stock (see licensing). Other pages also have background videos, and the CGI "3D Satellite" (`/home-1`) and "Earth from Space" (`/about-us-3`) loops are the most literally "animated". Confirm with the owner which one he meant.

## Licensing assessment

| Prefix | Meaning | Assets | Risk |
|---|---|---|---|
| `98cfa5_` | Media uploaded to this site owner's own Wix account (originals keep camera/edit names such as `…heic`, `…_edited.jpg`, `My Movie 1-1080p30.mov`) | 4 | Low for the photos and video, provided the owner confirms he holds the rights (see per-row notes). The Statue of Liberty mark looks AI-generated or sourced from elsewhere, so its provenance is unknown. |
| `11062b_` | Wix's own media library ("Free from Wix" photos and videos and Wix stock footage). The `f000.jpg` suffix is Wix's auto-generated video poster. | 29 | **High.** Wix's library media is licensed for use on Wix sites only. These files may **not** be reused on the new Netlify site. No `nsplsh_` (Unsplash) or Shutterstock-purchase IDs were found. |

**Bottom line:** only the 3 owner-uploaded photo and video assets are realistic candidates for the new site, and the owner must confirm them. All stock imagery and every background video, including the home-page "Father and Son Learning" loop, must be replaced with properly licensed equivalents. For example, buy the same or a similar clip from a stock agency with a standard web licence, or shoot original footage.

## Asset table

Column key:

- **Dims / duration** is the largest original available. Video renditions on Wix are 480p, 720p and 1080p, and the 1080p file was downloaded.
- **License + confidence** is the likely source of the asset and how confident the classification is.
- **Reuse?** says whether the asset is suitable for the new site.
- Original URLs are `https://static.wixstatic.com/media/<id>` for images and `https://video.wixstatic.com/video/<id>/1080p/mp4/file.mp4` for videos. Each poster is `<id>f000.jpg`.

### Videos

| File | Page(s) | Media ID | Type | Dims / duration | What it shows | People shown | License + confidence | Quality notes | Reuse? |
|---|---|---|---|---|---|---|---|---|---|
| `index_bg-video_father-son-learning.mp4` (+ `_poster.jpg`) **★ ANIMATED HOME BACKGROUND** | `/` | `11062b_53a199d7840b4947904db7d83d61e710` | Background video loop, muted, autoplay | 1920×1080, 22.4 s, 23.98 fps, 17.1 MB | Father and son learning together at a laptop in a dim blue room with model wind turbines | Black father (glasses) and young Black son, warm and family-focused | Wix stock video, high confidence | Clean 1080p, no watermark | **No (licence).** Replace with a licensed look-alike, since this mood is exactly what the owner likes. |
| `home-1_bg-video_3d-satellite.mp4` | `/home-1` | `11062b_845093d765a14c4991b159c78e75b37a` | Background video | 1538×1080, 20.0 s, 5.3 MB | CGI wireframe satellite rotating on a dark blue background (animated) | None | Wix stock, high | Non-16:9 crop | No (licence) |
| `home-1-1-1_bg-video_humanoid-robot.mp4` | `/home-1-1-1` | `11062b_9213fa50ab954c5689613f6582800150` | Background video | 1920×1080, 6.0 s, 2.0 MB | CGI white humanoid robot in profile | None | Wix stock, high | Very short loop | No (licence, and off-brand) |
| `about-us-3_bg-video_earth-from-space.mp4` | `/about-us-3` | `11062b_238bebb8e57c4414ba2743d96a371b70` | Background video | 1920×1080, 30.5 s, 5.7 MB | Rotating Earth at night with city lights (animated) | None | Wix stock, high | Good | No (licence) |
| `about-us_bg-video_downtown-skyline-vertical.mp4` | `/about-us` | `11062b_464c1aa7d02a4eeaa8f35c5758dd6568` | Background video (portrait) | 1080×1920, 24.0 s, 17.6 MB | Aerial view of a downtown skyline (Lower Manhattan) | None | Wix stock, high | Vertical, so it suits mobile only | No (licence) |
| `blank_bg-video_business-presentation-meeting.mp4` | `/blank` | `11062b_49243d58ecd5477484a5077e39d3d2a6` | Background video | 1920×1080, 8.7 s, 2.9 MB | Boardroom presentation | Black woman presenting to a diverse team of professionals | Wix stock, high | Good | No (licence) |
| `services-1-1-1-2_bg-video_delivery-robot.mp4` | `/services-1-1-1-2` | `11062b_a5066500bd874162a9b9596588a8a2f5` | Background video | 1920×1080, 2.0 s, 0.2 MB | Autonomous delivery robot on a city street at night | None | Wix stock, high | 2 s loop | No (licence) |
| `services-1-1-1-2_bg-video_greenhouse-worker.mp4` | `/services-1-1-1-2` | `11062b_c20d5f9d292c4007b52f4b71a44d3c6d` | Background video | 1920×1080, 19.3 s, 14.4 MB | Worker pushing a cart through greenhouse tomato rows | One worker, seen at a distance | Wix stock, high | Good | No (licence) |
| `services-1-1_bg-video_team-collaboration.mp4` | `/services-1-1` | `11062b_843555c5252143efb297cf066550ec71` | Background video | 1920×1080, 11.4 s, 6.9 MB | Team reviewing documents together | Group of mostly Black professionals collaborating, community feel | Wix stock, high | Good | No (licence). Good reference for replacement footage. |
| `portfolio_video_my-movie-owner.mp4` (+ `_poster.jpg`) | `/portfolio` | `98cfa5_fa96e6631c6c48d88c51a4c7ef23e575` (original name `My Movie 1-1080p30.mov`) | Video player with audio | 1920×1080, 469.1 s (7 min 49 s), 333.6 MB | Founder's video address, filmed webcam-style in front of a framed landscape painting, with chapter captions ("Introduction", "Pillar IV: Global Connectivity & Market Participation", "Join Our Virtual Village", "Closing Remarks") | One Black man in a suit and round glasses, very likely the founder and CEO Lloyd Dwayne Eason (to be confirmed by the owner) | Owner upload, high | Portrait footage pillarboxed with black bars inside a 16:9 frame. Webcam-grade sharpness and lighting. Captions are burned in. | **Yes, with owner confirmation.** Re-encode, trim and host it externally (for example YouTube/Vimeo) rather than in the repo because of its size. |

### Images

| File | Page(s) | Media ID | Type | Dims | What it shows | People shown | License + confidence | Quality notes | Reuse? |
|---|---|---|---|---|---|---|---|---|---|
| `home-1-1_img_owner-photo-b-edited.png` | `/home-1-1` (Founder & CEO page) | `98cfa5_b9afbf59ab084416aa34fe076647289c` (original `0854371A-…_edited.jpg`) | Portrait photo | 1167×1394 | Black-and-white headshot in a circular crop on a dark grey background | Black man in a pinstripe suit and tie, smiling. Almost certainly Lloyd Dwayne Eason, since it sits on his bio page. | Owner upload, high. Confirm who the photographer is. | Moderate resolution, fine for ≤600 px display. The circle crop is baked in. | **Yes (best founder image)**, subject to photographer rights. Ask for the uncropped colour original. |
| `home-1-1_img_owner-photo-a.png` | `/home-1-1` | `98cfa5_b63d3667b72641eb8cacc7cc26690720` (original `00C40CC5-….heic`) | Phone selfie | 2316×3088 | Group selfie at night in front of holiday-lit trees | Five smiling adults: a Black man in the foreground (likely the founder), a Black woman, a Black man in glasses, a young white man and a white woman. Family or friends. | Owner upload, high | Phone photo converted from HEIC to a 15.5 MB PNG. Soft and noisy in low light. | **Maybe.** Warm, authentic "family/community" image, but every person shown must consent. Re-export as JPEG/WebP. |
| `sitewide_logo_lg-mark-owner.jpg` | All pages (header logo) and the social share (OG) image | `98cfa5_90bff79428684960907a0706c4b5959a` | Logo / illustration | 2014×2020 | Statue of Liberty holding her torch and a broken chain | None | Owner upload, medium. The rendered look suggests AI generation or another outside source, so provenance is unknown. | Large and clean | **Maybe.** Confirm where it came from and its licence. If it is AI-generated, check the tool's terms. |
| `sitewide_logo_header-logo-image.jpg` | All pages (second header "logo", named `logo`) | `11062b_03ad2bb2f5ae4a43a581798782d9f3d6` | Photo used as logo | 5000×3333 | Many raised hands holding up a globe made of recycled blue and green materials | Diverse group, hands and partial faces | Wix library, high | High-res photo shrunk to 151×100 | No (licence) |
| `about-us-1_img_farmer-greens.jpg` | `/about-us-1` | `11062b_724be282cbf74904b513a8d8e09b6a74` | Photo | 5000×3388 | Farmer carrying a crate of fresh greens in a field at golden hour | Young Black farmer | Wix library, high | Excellent | No (licence). Strong reference for a replacement. |
| `about-us-1_img_mechanic-tablet.jpg` | `/about-us-1` | `11062b_288c994c9bfb4b0c95a1747645e972ba` | Photo | 5000×3333 | Mechanic using a tablet under a car's hood | Young woman of colour, a small-business owner or tradesperson | Wix library, high | Excellent | No (licence) |
| `about-us-1_img_basket-weaving.jpg` | `/about-us-1` | `11062b_e9f4f15da89a49d19bdb73e284070ee8` | Photo | 2000×1327 | Artisans weaving baskets | Artisans, hands and bodies only | Wix library, high | Heavily saturated or HDR look | No (licence) |
| `home-1-1_img_city-skyline-night.jpeg` | `/home-1-1` | `11062b_d3d36b5def9847f88b61aab6b0e895c5` | Photo | 5081×2503 | City skyline at night | None | Wix library, high | Good | No (licence) |
| `portfolio_img_speaker-on-stage.jpg` | `/portfolio` | `11062b_3f687cfeb2034dbfb38f37c08df07c80` | Photo | 5120×2880 | Woman speaking on a dark stage, seen from behind | One woman | Wix library, high | Good | No (licence) |
| `services-1-1-1-1_img_diverse-hands-unity.jpeg` | `/services-1-1-1-1` | `11062b_91523c1f1c1e4f8ca3a40e66dd82ee65` | Photo | 5760×3840 | Hands stacked in a circle, several wearing African-print fabrics | Diverse, predominantly Black community group (hands only) | Wix library, high | Excellent | No (licence) |
| `services-1-1-1-3_img_business-handshake.jpg` | `/services-1-1-1-3` | `11062b_0031705ef65940a4b0a2eb10832435d5` | Photo | 4961×3307 | Handshake between two people in suits | Black and white businessmen (hands and torsos) | Wix library, high | Good | No (licence) |
| `services-1-1-1-3_img_professional-woman.jpg` | `/services-1-1-1-3` | `11062b_76a6ea7e459641848e90f2245f96c2a8` | Photo | 5000×3333 | Professional working at a desktop computer | Woman of colour in glasses | Wix library, high | Good | No (licence) |
| `services-1-1-1-3_img_corporate-office-portrait.jpg` | `/services-1-1-1-3` | `11062b_966183f04c444c328bd7f43baa108f12` | Photo | 5000×2759 | Two executives in a wood-panelled office | Black man and Black woman in business attire | Wix library, high | Good | No (licence) |
| `services-1-1-1-3_img_financial-data-chart.jpg` | `/services-1-1-1-3` | `11062b_9b8a1888d9ab40e3aad9390af2ea539e` | Photo | 3207×1794 | Candlestick chart on a screen, shallow depth of field | None | Wix library, high | Good | No (licence) |
| `services-1-1-1-3_img_office-collaboration.jpg` | `/services-1-1-1-3` | `11062b_ca2a94e6c4e9401faf66c5645cf292db` | Photo | 6602×4401 | Three colleagues at a computer in a bright office | Diverse team, including a Black woman and a man using a wheelchair | Wix library, high | Excellent (18.5 MB) | No (licence) |
| `services_img_colleagues-working.jpeg` | `/services` | `11062b_0fec5882a7a34b26b489badf2f8a159f` | Photo | 7360×4912 | Two colleagues smiling at laptops | Black man and a woman in a hijab | Wix library, high | Excellent | No (licence) |
| `services_img_chocolate-shopkeeper.jpg` | `/services` | `11062b_b08a7d33999d4162a501e8e971170972` | Photo | 5079×3394 | Small-business owner behind a chocolate and sweets counter | Smiling woman shopkeeper | Wix library, high | Excellent | No (licence) |
| `services_img_classical-columns.jpg` | `/services` | `11062b_e7292fc1dff540878648aeeacbf8e98d` | Photo | 5000×3334 | Classical columns against a blue sky, looking up (a "bank" motif) | None | Wix library, high | Good | No (licence) |
| `services_img_financial-graph.jpg` | `/services` | `11062b_a650586eab9546d98b59d298713d00ea` | Photo | 4372×3044 | Blue financial graph and numbers | None | Wix library, high | Good | No (licence) |
| `*_poster.jpg` (10 files) | as per videos | `<video id>f000.jpg` | Video poster frames | 1920×1080 to 3000×2108 | First frame of each video above | as per video | Same as the parent video | Good | Same as the parent video |

### Icons

| File | Page | Media ID | Type | What it shows | License | Reuse? |
|---|---|---|---|---|---|---|
| `donate-page_share-icon_facebook.svg`, `_twitter-x.svg`, `_whatsapp.svg`, `_copy-link.svg` | `/donate-page` (Wix Share Buttons widget) | `/shapes/11062b_f8a153d7…`, `11062b_2a5163bb…`, `11062b_af810461…`, `11062b_57387606…` | SVG icons | Facebook, X, WhatsApp and copy-link glyphs | Wix built-in shapes, high | No. Use an open-licence icon set instead. |

### Pages with no unique media

`/about-us-2` (advisory board placeholder), `/inquiry-services-page`, `/local-dreams-global-realities` and `/services-1-1-1-1` (form only, apart from the hands image) carry only the two sitewide logos.

## Recommendations

1. **Founder imagery:** use the B&W headshot and the founder video address, once the owner confirms rights and identity. Ask for the full-resolution colour original of the headshot and the raw video file.
2. **Home hero background:** recreate the "Father and Son Learning" mood with a licensed stock clip of a Black parent and child or a family learning together, or with original footage. Keep it 1080p, about 20 s, muted, looped, with a poster frame, and honour `prefers-reduced-motion`.
3. **Community photos:** the stock photos of Black entrepreneurs (farmer, mechanic, shopkeeper, office teams, African-print hands) are good *art direction references* for sourcing licensed replacements. They must not be copied.
4. **Group selfie:** only use it with consent from everyone pictured.
5. **Statue of Liberty mark:** confirm its source and licence before it is reused as the brand mark or OG image.

---

## Integration proposal (implemented 2026-11-30 — see "Now on the site")

**Status:** artifacts confirmed retrievable; all 43 files downloaded to a local scratch folder (not in the repo). Nothing on the site has changed.

### The licensing reality
- **29 of 33 assets are Wix library media** (ID prefix `11062b_`), including the home-page "Father and Son Learning" background video. Wix licenses these for display on Wix sites only, so they **cannot** be copied to the Netlify site as-is.
- **Path to keep them:** most Wix library clips are sourced from commercial stock agencies. We can reverse-search each favourite (e.g. the father-and-son clip, the farmer, the mechanic, the shopkeeper, the hands-in-circle) and **license the identical asset directly** from the originating agency (typically ~$15–$80 per photo, ~$80–$200 per HD clip). Record each license here before it ships.
- **Better long-term:** a half-day photo/video shoot of Lloyd, advisory members who consent, and real village entrepreneurs. Real faces of the actual community beat any stock.
- **Owner uploads (4):** usable with confirmation — Lloyd's headshot (ask for the colour, uncropped original and photographer credit), the group selfie (needs consent from everyone pictured; phone-quality), the founder talk video (7m49s, 334 MB — host on YouTube/Vimeo, consider a 90-second edit), and the Statue-of-Liberty mark (appears AI-generated; confirm rights before any brand use).

### Where imagery goes (Apple-style, restrained — one moving image on the whole site)
| # | Page / section | Asset | Treatment |
|---|---|---|---|
| 1 | **Home — directly under the hero headline** | Father-and-son clip (licensed) | The *only* video on the site. Contained "media band", 16:9, 32px radius, not full-bleed, so the glass hero stays clean. Poster loads first; muted, looping, `playsinline`; visible pause button; static poster for reduced-motion users. ≤3 MB 720p MP4 self-hosted (CSP unchanged). Dark-glass caption chip: "Building legacy, one generation at a time." |
| 2 | **Leadership — CEO intro** | Lloyd's headshot (owner) | Replaces the "LE" placeholder. 4:5 portrait, 32px radius, soft shadow, name/title in a glass chip. Family photo only after names/consent approved. |
| 3 | **About — "About You"** | Farmer, mechanic, shopkeeper, basket weaver (licensed) or shoot photos | Bento mosaic (1 large + 3 small) showing the entrepreneurs the village serves. Alt text describes the work, not the person's race. |
| 4 | **Gemach** | Hands-in-circle unity photo (licensed) | Split section beside "Rooted in tradition" copy — trust, reciprocity. |
| 5 | **Join the Village** | Team-collaboration still (licensed) | Soft image behind the hero-split, under thick glass so the form stays legible. |
| 6 | **Services / Companies** | Office collaboration + executives photos (licensed) | One split section each, between the list and the CTA — breaks up long card grids. |
| 7 | **Vision** | Founder talk (owner) | Click-to-play facade (poster + play button) that loads a YouTube no-cookie embed only on click; needs a one-line CSP `frame-src` addition. Ideally a 60–90 s highlight cut. |
| 8 | **Social share images** | Best licensed hero stills | Per-page OG images generated from the chosen photos. |

Not proposed: the satellite/robot/earth/skyline/robot-delivery loops (generic tech stock that dilutes the people-first story) and the share-button icons.

### Technical plan (when approved)
- Files in `public/media/<page>/` as AVIF + WebP + JPG at 640/1280/1920 widths; width/height set (no layout shift); lazy except the hero.
- A small `<Media>` / `<HeroVideo>` component pair (react-expert) styled by the apple-glass-ui-designer; ux-accessibility-designer verifies contrast over imagery, pause control and reduced-motion.
- Security: self-hosted media needs no CSP change; the YouTube facade adds `frame-src https://www.youtube-nocookie.com` only.
- Every asset gets a row here with license/consent before it is committed.

---

## Now on the site

Processed by `python3 -I scripts/process-media.py <legacy-assets dir>` into `public/media/<page>/` (WebP + JPEG at 640/1280/1920, never upscaled, metadata stripped, sRGB). Manifest with alt text and source: `src/content/media.ts`. `node scripts/check-dist.mjs` prints a **LICENSE PENDING** warning listing every `wix-library-pending` asset. Total committed media ≈ 23.4 MB (13.8 MB first pass + ≈ 10 MB "graphics" pass of 2026-11-30: 7.0 MB of loops, 2.9 MB of stills/posters/brand mark; the Companies colleagues photo was removed).

| Asset (legacy file) | Wix media id | Page / placement | Files | License status |
|---|---|---|---|---|
| `index_bg-video_father-son-learning.mp4` (+ poster from frame 0) | `11062b_53a199d7840b4947904db7d83d61e710` | `/` — 16:9 framed loop under the hero CTAs (the site's only moving image) | `home/father-son-learning-720.mp4` (1280×720, no audio, 2.5 MB), `home/father-son-learning-poster-*` | **Pending** — Wix library; license from source agency |
| `home-1-1_img_owner-photo-b-edited.png` | `98cfa5_b9afbf59ab084416aa34fe076647289c` | `/leadership` — founder portrait (4:5) | `leadership/lloyd-eason-{640,933}` | Owner upload — confirm photographer rights; colour original wanted |
| `about-us-1_img_farmer-greens.jpg` | `11062b_724be282cbf74904b513a8d8e09b6a74` | `/about` — bento (large) | `about/farmer-greens-*` | **Pending** |
| `about-us-1_img_mechanic-tablet.jpg` | `11062b_288c994c9bfb4b0c95a1747645e972ba` | `/about` — bento | `about/mechanic-tablet-*` | **Pending** |
| `services_img_chocolate-shopkeeper.jpg` | `11062b_b08a7d33999d4162a501e8e971170972` | `/about` — bento | `about/chocolate-shopkeeper-*` | **Pending** |
| `about-us-1_img_basket-weaving.jpg` | `11062b_e9f4f15da89a49d19bdb73e284070ee8` | `/about` — bento | `about/basket-weaving-*` | **Pending** |
| `services-1-1-1-1_img_diverse-hands-unity.jpeg` | `11062b_91523c1f1c1e4f8ca3a40e66dd82ee65` | `/gemach` — split beside "A tradition of lovingkindness" | `gemach/hands-unity-*` | **Pending** |
| `services-1-1_bg-video_team-collaboration_poster.jpg` (still only) | `11062b_843555c5252143efb297cf066550ec71` | `/join` — photo under the hero copy, beside the form | `join/team-collaboration-*` | **Pending** |
| `services-1-1-1-3_img_office-collaboration.jpg` | `11062b_ca2a94e6c4e9401faf66c5645cf292db` | `/services` — large tile of the photo trio before the CTA (with caption chip) | `services/office-collaboration-*` | **Pending** |
| `portfolio_video_my-movie-owner.mp4` (0:00.0–1:04.9 of "Introduction") | `98cfa5_fa96e6631c6c48d88c51a4c7ef23e575` | `/vision` — click-to-play facade in the letter | `vision/founder-message-720.mp4` (864×720 H.264 + AAC 96k, 6.6 MB), `vision/founder-message-poster-*` | Owner upload — confirm speaker/approval; **captions + transcript required (WCAG 1.2.2)** |

### Graphics pass (2026-11-30) — the old site's loops and stills, after Lloyd: "we lost the graphics"

Loops: `python3 -I scripts/process-media.py <dir> --only loops` — contained rounded frames (never full-bleed), seamless crossfade cut (tail blended into the head), 30 fps H.264, **no audio track**, faststart, CRF tuned to ≤ 2.45 MB; poster = frame 0 of the loop (WebP + JPEG). Component: `MediaVideo` in `src/components/Media.tsx` — prerendered without autoplay, plays after hydration only while ≥ 50 % in view and motion is allowed, pauses out of view, only one loop plays at a time, 44 px pause/play toggle.

| Asset (legacy file) | Wix media id | Page / placement | Files | License status |
|---|---|---|---|---|
| `about-us-3_bg-video_earth-from-space.mp4` (0–13 s) | `11062b_238bebb8e57c4414ba2743d96a371b70` | `/vision` — 16:9 loop (max 960 px) above "The 2040 Proclamation" | `vision/earth-from-space-720.mp4` (1280×720, 12 s, 0.69 MB) + poster | **Pending** |
| `about-us_bg-video_downtown-skyline-vertical.mp4` (0–13 s, 9:16 → 4:5 crop) | `11062b_464c1aa7d02a4eeaa8f35c5758dd6568` | `/about` — tall 4:5 loop beside the hero headline (16:10 crop under the headline below 860 px) | `about/downtown-skyline-864.mp4` (864×1080, 12 s, 2.43 MB) + poster 432/864 | **Pending** |
| `blank_bg-video_business-presentation-meeting.mp4` (0–8.4 s; hard cut at 8.63 s dropped) | `11062b_49243d58ecd5477484a5077e39d3d2a6` | `/approach` — loop beside the "Areas of Expertise" list | `approach/business-presentation-720.mp4` (7.6 s, 0.53 MB) + poster | **Pending** |
| `services-1-1-1-2_bg-video_greenhouse-worker.mp4` (first shot, 0–8.0 s) | `11062b_c20d5f9d292c4007b52f4b71a44d3c6d` | `/approach` — 21:9 band between "Where we focus." and the sector chips | `approach/greenhouse-worker-720.mp4` (7.2 s, 2.11 MB) + poster | **Pending** |
| `services-1-1_bg-video_team-collaboration.mp4` | `11062b_843555c5252143efb297cf066550ec71` | `/companies` — loop beside the "Stronger together." heading | `companies/team-collaboration-720.mp4` (10.4 s, 1.26 MB) + poster | **Pending** (same footage as the `/join` still) |
| `services_img_classical-columns.jpg` | `11062b_e7292fc1dff540878648aeeacbf8e98d` | `/companies` — 21:9 band after the companies list (replaces the colleagues photo), chip "A family of companies built to work together." | `companies/classical-columns-*` | **Pending** |
| `home-1-1_img_city-skyline-night.jpeg` | `11062b_d3d36b5def9847f88b61aab6b0e895c5` | `/leadership` — 3:1 band leading into the advisory board | `leadership/city-skyline-night-*` | **Pending** |
| `services-1-1-1-3_img_financial-data-chart.jpg` | `11062b_9b8a1888d9ab40e3aad9390af2ea539e` | `/services` — small tile of the photo trio | `services/financial-data-chart-{640,1280}` | **Pending** |
| `services-1-1-1-3_img_business-handshake.jpg` | `11062b_0031705ef65940a4b0a2eb10832435d5` | `/services` — small tile of the photo trio | `services/business-handshake-{640,1280}` | **Pending** |
| `sitewide_logo_header-logo-image.jpg` (hands holding up a globe) | `11062b_03ad2bb2f5ae4a43a581798782d9f3d6` | `/donate` — 3:2 visual under the hero copy, chip "Local dreams, global realities." | `donate/globe-hands-*` | **Pending** |
| `sitewide_logo_lg-mark-owner.jpg` (square crop: torch, crown, face) | `98cfa5_90bff79428684960907a0706c4b5959a` | Every page — 32 px mark beside "Liberté Globale" in the nav, 48 px in the footer (decorative, `alt=""`; the wordmark stays) | `brand/lg-mark-{64,96,144}` | Owner upload — **confirm rights / AI origin** (generator terms) before launch |

Considered and left out to keep pages calm: `home-1_bg-video_3d-satellite.mp4` and `home-1-1-1_bg-video_humanoid-robot.mp4` (Vision already has the founder message and the Earth loop; the robot is off-brand and only 6 s), `services-1-1-1-2_bg-video_delivery-robot.mp4` (2 s), `portfolio_img_speaker-on-stage.jpg` (tried under the Approach pillars — three media moments in a row read as busy, removed), `services-1-1-1-3_img_professional-woman.jpg` and `_corporate-office-portrait.jpg` (Services trio kept to three), `services_img_colleagues-working.jpeg` (replaced by the columns on Companies; files deleted).

Not used: the family/group selfie (no consent), the share icons.
