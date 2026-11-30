# Security checklist

| ID | Check | Severity if failing |
|---|---|---|
| SEC-01 | No secrets/tokens in tree or history; `.env*` gitignored | critical |
| SEC-02 | `npm audit --omit=dev`: no high/critical | high |
| SEC-03 | Runtime deps limited to expected set; lockfile committed | medium |
| SEC-04 | CSP present: `default-src 'self'`; `script-src 'self'` (no unsafe-inline/eval); `style-src 'self' https://fonts.googleapis.com`; `font-src https://fonts.gstatic.com`; `connect-src 'self'`; `form-action 'self'`; `frame-ancestors 'none'`; `base-uri 'self'`; `object-src 'none'` | high |
| SEC-05 | HSTS, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY, Permissions-Policy restrictive | medium |
| SEC-06 | Built HTML has no inline executable scripts or `style=` attributes that the CSP would need to allow | medium |
| SEC-07 | No third-party scripts/trackers (only Google Fonts CSS + fonts) | high |
| SEC-08 | Every form: honeypot, POST, server-side spam (Netlify/Akismet) on, `maxlength` on free text | medium |
| SEC-09 | No sensitive PII fields collected; minimum necessary fields; required fields justified | high |
| SEC-10 | Privacy notice linked from each form; newsletter consent explicit (unchecked by default) | medium |
| SEC-11 | No PII in URLs, console, logs, or rendered error messages | high |
| SEC-12 | No `dangerouslySetInnerHTML` except escaped JSON-LD; no eval | high |
| SEC-13 | External `target=_blank` links have `rel="noopener noreferrer"`; external domains expected | low |
| SEC-14 | No Supabase/DB client, keys or endpoints in Phase 1 | high |
| SEC-15 | 404 page leaks nothing (no stack traces, paths) | low |
| SEC-16 | Redirects: no open redirects (only fixed `to` paths) | medium |
| SEC-17 | Donation flow: no card data touches the site; payment via processor link-out only (Phase 1) | critical |
| SEC-18 | robots.txt does not expose private paths; design/notes not deployed | low |

## Report format (docs/SECURITY-REPORT.md)
```
# Security Report — Liberté Globale site
Date · Commit · Reviewer: security-engineer · Verdict: PASS | FAIL | PASS WITH ACCEPTED RISKS
## Summary
## Results table (ID · result · evidence)
## Findings (SEC-NN · severity · where · evidence · fix · owner)
## Accepted risks (owner sign-off required)
## Out of scope / needs deploy preview
```
Verdict FAIL if any open critical/high finding.
