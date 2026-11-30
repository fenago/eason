# Annotated netlify.toml (starting point — verify each value)

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"   # TODO(verify) match package.json engines

# ---------- Security headers (security-engineer reviews) ----------
[[headers]]
  for = "/*"
  [headers.values]
    Strict-Transport-Security = "max-age=31536000; includeSubDomains"   # add preload only after owner confirms domain setup
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    Cross-Origin-Opener-Policy = "same-origin"
    Content-Security-Policy = """
      default-src 'self';
      script-src 'self';
      style-src 'self' https://fonts.googleapis.com;
      font-src 'self' https://fonts.gstatic.com;
      img-src 'self' data:;
      connect-src 'self';
      form-action 'self';
      frame-ancestors 'none';
      base-uri 'self';
      object-src 'none';
      upgrade-insecure-requests"""
    # Requires: no inline <script> (except JSON-LD data blocks, which CSP does not execute) and
    # no inline style="" attributes. If the build emits any, fix the build rather than loosening CSP.
    # A donation provider (Phase 1 link-out only) needs no CSP change; an embedded widget would — ADR first.

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"

# ---------- 301s from the old Wix site (see redirects.md) ----------
[[redirects]]
  from = "/home-1"
  to = "/vision"
  status = 301
  force = true
# … one block per row in redirects.md

# NO catch-all SPA rewrite. dist/404.html is served automatically for unknown paths.
```
Notes
- Multi-line `"""` strings: Netlify joins them; keep directives separated by `;`.
- Check that Vite doesn't inject an inline module-preload polyfill script; if it does, set
  `build.modulePreload.polyfill = false` in vite config (react-expert) or allow its hash.
- Test headers on a deploy preview with `curl -sI` and the browser console (no CSP violations).
