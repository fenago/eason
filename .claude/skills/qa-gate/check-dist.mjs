// Static checks over the prerendered dist/. Usage: node scripts/check-dist.mjs [distDir]
// No dependencies; regex-based by design (dist HTML is machine-generated and predictable).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);

let toml = existsSync('netlify.toml') ? readFileSync('netlify.toml', 'utf8') : '';
const redirectFroms = new Set([...toml.matchAll(/from\s*=\s*"([^"]+)"/g)].map(m => m[1]));
const errors = []; const warn = []; const titles = new Map(); const descs = new Map();
const err = (f, m) => errors.push(`${relative(dist, f)}: ${m}`);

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
  if (!title) err(f, 'missing <title>'); else { titles.set(title, [...(titles.get(title) ?? []), f]); if (title.length > 60) warn.push(`${f}: title > 60 chars`); }
  const desc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1];
  if (!desc && !is404) err(f, 'missing meta description'); else if (desc) descs.set(desc, [...(descs.get(desc) ?? []), f]);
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
  if (/>[^<]*TODO[^<]*</.test(html)) err(f, 'visible TODO text');
  if (/supabase/i.test(html)) err(f, 'mentions supabase (Phase 1 must not)');
}
for (const [t, fs] of titles) if (fs.length > 1) errors.push(`duplicate title "${t}": ${fs.join(', ')}`);
for (const [d, fs] of descs) if (fs.length > 1) errors.push(`duplicate description: ${fs.join(', ')}`);
if (!existsSync(join(dist, '404.html'))) errors.push('dist/404.html missing');
if (!existsSync(join(dist, 'sitemap.xml'))) errors.push('dist/sitemap.xml missing');

console.log(`Checked ${files.length} HTML files`);
warn.forEach(w => console.log('WARN', w));
errors.forEach(e => console.log('FAIL', e));
process.exit(errors.length ? 1 : 0);
