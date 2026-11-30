---
name: security-review-web
description: Security and privacy review for the Liberté Globale static site on Netlify — HTTP security headers and CSP, Netlify Forms abuse resistance (honeypot, minimal PII, no leakage), dependency audit, secret scanning, privacy of collected data, external link hygiene, and Phase 1 "no backend" invariants. Produces docs/SECURITY-REPORT.md with a PASS/FAIL verdict. Use before release or when headers, forms, dependencies or third-party resources change.
---

# Web security review

Scope: a static, prerendered site on Netlify whose only data intake is Netlify Forms. Threats that
matter: XSS/injection via content or third parties, clickjacking, form spam/abuse, PII over-collection
or leakage, supply-chain (npm), committed secrets, misleading financial/donation claims that create
legal exposure (flag to SMEs, not your call to resolve).

Full checklist: [checklist.md](checklist.md). Write `docs/SECURITY-REPORT.md` (format at the end of the checklist).

## Procedure
1. **Inventory**: `git ls-files`, `cat package.json`, `cat netlify.toml`, list forms
   (`grep -rl 'data-netlify' dist/`), list external origins
   (`grep -rhoE '(src|href|action)="https?://[^"/]+' dist/ | sort -u`).
2. **Secrets**: `git grep -nIE '(api[_-]?key|secret|token|password|service_role|sk_live|eyJhbGci)' -- . ':!package-lock.json'`;
   check `.env*` is gitignored and absent; `git log -p --all -S 'service_role' | head` for history.
   If `gitleaks` is available, run `gitleaks detect --no-banner`.
3. **Dependencies**: `npm audit --omit=dev` (runtime) and `npm audit` (all). High/critical in runtime
   deps = FAIL. Check for unexpected deps (anything beyond react, react-dom, react-router at runtime).
4. **Headers/CSP**: review `netlify.toml` against the checklist. On a built site, confirm no inline
   scripts other than `application/ld+json`: `grep -rhoP '<script(?![^>]*\bsrc=)[^>]*>' dist/ | sort | uniq -c`;
   no inline `style=` attributes. On a deploy preview (if a URL is provided): `curl -sI <url>`.
5. **Forms**: honeypot present; minimal fields; no sensitive fields (SSN, DOB, account/card/routing
   numbers, government ID, income docs); privacy link next to submit; consent wording for newsletter;
   no PII in URLs (GET forms), console logs, analytics, or error messages; success page doesn't echo input.
6. **Rendering**: no `dangerouslySetInnerHTML` except JSON-LD built from typed constants with `<`
   escaped (`JSON.stringify(x).replace(/</g, '\\u003c')`); no `eval`/`new Function`.
7. **External links**: `rel="noopener noreferrer"` on `target="_blank"`; external domains in content are
   the expected ones (e.g. BuyBlack.org, donation processor) — TODO(verify) each with the owner.
8. **Phase 1 invariant**: `grep -rni supabase src/ dist/ package.json` → nothing.
9. **Privacy**: privacy page states what forms collect, why, where stored (Netlify, US), retention,
   contact for deletion — content owned by nonprofit-philanthropy-expert; you verify it matches reality.

## Constraints
Read-only on app code. You may write only `docs/SECURITY-REPORT.md`. File findings as `SEC-NN` with
severity (critical/high/medium/low/info), evidence, and owner agent. Never print secret values in
the report — show file:line and the first 4 chars only.
