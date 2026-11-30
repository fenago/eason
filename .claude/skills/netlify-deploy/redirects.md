# 301 redirects from the old Wix site

Source: `design/notes/Feedback.dc.html` → `pagemap` (old page → old address → new page).
Re-check against the live old site / Wix sitemap before launch — TODO(verify) the list is complete
(e.g. blog/post URLs, `/copy-of-*`, `/blank-*` pages, uppercase variants).

| Old page title | Old path | New path |
|---|---|---|
| Home | `/` | `/` (no redirect) |
| Our Shared Vision | `/home-1` | `/vision` |
| Universal Quality | `/home-1-1-1` | `/vision` |
| Our Proclamation | `/about-us-3` | `/vision` |
| Our Commitment | `/about-us` | `/about` |
| About You | `/about-us-1` | `/about` |
| By Way of Introduction (CEO) | `/home-1-1` | `/leadership` |
| Meet You Advisory Board | `/about-us-2` | `/leadership` |
| Our Approach | `/portfolio` | `/approach` |
| Areas of Expertise | `/blank` | `/approach` |
| Strategic Sectors | `/services-1-1-1-2` | `/approach` |
| Corporations and Affiliates | `/services` | `/companies` ⚠ |
| Strategic Partnerships | `/services-1-1` | `/companies` |
| Our Services | `/services-1-1-1-3` | `/services` |
| Join The Village | `/services-1-1-1-1` | `/join` |
| Inquiry Services Page | `/inquiry-services-page` | `/contact` |
| Donations | `/local-dreams-global-realities` | `/donate` |
| Donations (duplicate) | `/donate-page` | `/donate` |

⚠ **Conflict:** the old `/services` (Corporations and Affiliates) collides with the new `/services`
route. A redirect `/services → /companies` would break the new Services page. Recommended: do **not**
redirect `/services`; let it serve the new Services page and add a prominent link to Companies there.
Needs architect + owner decision (ADR).

Rules: `status = 301`; no chains (old → final in one hop); keep the old paths case-exact; test each with `curl -sI`.
