// Static checks over the prerendered dist/. Usage: node scripts/check-dist.mjs [distDir]
// No dependencies; regex-based by design (dist HTML is machine-generated and predictable).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p); } })(dist);

let toml = existsSync('netlify.toml') ? readFileSync('netlify.toml', 'utf8') : '';
const redirectFroms = new Set([...toml.matchAll(/from\s*=\s*"([^"]+)"/g)].map(m => m[1]));
const errors = []; const warn = []; const titles = new Map(); const descs = new Map();
const err = (f, m) => errors.push(`${relative(dist, f)}: ${m}`);
// Decode the few entities React emits so length checks count visible characters, not markup.
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const len = (s) => [...decode(s)].length;

const resolves = (href) => {
  const path = href.split(/[?#]/)[0];
  if (!path || path === '/') return existsSync(join(dist, 'index.html'));
  const clean = path.replace(/\/$/, '');
  return [join(dist, clean, 'index.html'), join(dist, clean + '.html'), join(dist, clean)].some(existsSync) || redirectFroms.has(clean) || redirectFroms.has(path);
};

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const is404 = /404\.html$/.test(f);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) err(f, 'missing <title>'); else { titles.set(title, [...(titles.get(title) ?? []), f]); if (len(title) > 60) err(f, `title > 60 chars (${len(title)})`); }
  const desc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1];
  if (!desc && !is404) err(f, 'missing meta description'); else if (desc) { descs.set(desc, [...(descs.get(desc) ?? []), f]); if (!is404 && (len(desc) < 50 || len(desc) > 160)) err(f, `meta description length ${len(desc)} outside 50–160`); }
  if (!is404 && !/<meta[^>]+property="og:title"/.test(html)) warn.push(`${f}: no og:title`);
  if (!is404 && !/<meta[^>]+property="og:description"/.test(html)) warn.push(`${f}: no og:description`);
  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { err(f, 'JSON-LD does not parse'); } }
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length; if (h1 !== 1) err(f, `expected 1 <h1>, found ${h1}`);
  if (!/<html[^>]+lang="/.test(html)) err(f, 'missing <html lang>');
  if (!is404 && !/<link[^>]+rel="canonical"/.test(html)) warn.push(`${f}: no canonical`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) err(f, `img without alt: ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/\shref="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !/\.(css|js|png|jpe?g|svg|webp|ico|xml|txt|woff2?)$/.test(m[1]) && !resolves(m[1])) err(f, `broken internal link ${m[1]}`);
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) warn.push(`${f}: target=_blank without rel=noopener`);
  for (const m of html.matchAll(/<form\b[^>]*>/g)) {
    const name = m[0].match(/name="([^"]+)"/)?.[1];
    if (!/data-netlify="true"|\snetlify[\s>]/.test(m[0])) err(f, `form ${name ?? '?'} missing data-netlify`);
    if (!name) err(f, 'form without name');
    else if (!html.includes(`name="form-name" value="${name}"`)) err(f, `form ${name} missing hidden form-name`);
    if (!/netlify-honeypot="/.test(m[0])) warn.push(`${f}: form ${name} without honeypot`);
  }
  if (/\sstyle="/.test(html)) warn.push(`${f}: inline style attribute(s)`);
  for (const m of html.matchAll(/>([^<]*\b(?:TODO|FIXME|lorem ipsum|placeholder|to be built)\b[^<]*)</gi)) err(f, `visible unfinished/placeholder text: "${m[1].trim().slice(0, 80)}"`);
  if (/supabase/i.test(html)) err(f, 'mentions supabase (Phase 1 must not)');
}
for (const [t, fs] of titles) if (fs.length > 1) errors.push(`duplicate title "${t}": ${fs.join(', ')}`);
for (const [, fs] of descs) if (fs.length > 1) errors.push(`duplicate description: ${fs.join(', ')}`);
if (!existsSync(join(dist, '404.html'))) errors.push('dist/404.html missing');
if (!existsSync(join(dist, 'sitemap.xml'))) errors.push('dist/sitemap.xml missing');
else {
  const locs = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  const routes = files.filter((f) => !/404\.html$/.test(f)).map((f) => '/' + relative(dist, f).replace(/(^|\/)index\.html$/, ''));
  for (const r of routes) if (!locs.includes(r)) warn.push(`sitemap.xml missing ${r}`);
  if (locs.some((l) => /404/.test(l))) warn.push('sitemap.xml lists 404');
}
// Media: every /media/ URL referenced by the HTML (src, srcset, poster) must exist in dist/.
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const urls = new Set();
  for (const m of html.matchAll(/\s(?:src|poster)="(\/media\/[^"]+)"/g)) urls.add(m[1]);
  for (const m of html.matchAll(/\ssrcSet="([^"]+)"|\ssrcset="([^"]+)"/g)) for (const part of (m[1] ?? m[2]).split(',')) { const u = part.trim().split(/\s+/)[0]; if (u?.startsWith('/media/')) urls.add(u); }
  for (const u of urls) if (!existsSync(join(dist, u))) err(f, `missing media file ${u}`);
}
// Licensing: list media still pending a licence (Wix library assets). A WARNING, not a failure, until launch.
const mediaManifest = existsSync('src/content/media.ts') ? readFileSync('src/content/media.ts', 'utf8') : '';
const pending = [...mediaManifest.matchAll(/\bid: '([^']+)'[\s\S]*?\blicense: '([^']+)'/g)].filter((m) => m[2] === 'wix-library-pending').map((m) => m[1]);
if (pending.length) warn.push(`LICENSE PENDING — ${pending.length} Wix-library media asset(s) on the site must be licensed from the source agency (or replaced) before the production domain launch; see docs/legacy-assets.md: ${pending.join(', ')}`);

const home = existsSync(join(dist, 'index.html')) ? readFileSync(join(dist, 'index.html'), 'utf8') : '';
if (!/"@type":\s*"Organization"/.test(home)) warn.push('home: no JSON-LD Organization');
if (!existsSync(join(dist, 'robots.txt'))) errors.push('dist/robots.txt missing');

console.log(`Checked ${files.length} HTML files`);
warn.forEach(w => console.log('WARN', w));
errors.forEach(e => console.log('FAIL', e));
process.exit(errors.length ? 1 : 0);
