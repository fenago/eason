// Renders every route to static HTML in dist/, writes 404.html and sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');

function page(meta, url) {
  return template.replace('<!--app-head-->', ssr.renderHead(meta)).replace('<!--app-html-->', ssr.render(url));
}

for (const meta of ssr.routes) {
  const out = meta.path === '/' ? join(dist, 'index.html') : join(dist, meta.path.slice(1), 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(meta, meta.path));
  console.log('prerendered', meta.path);
}
writeFileSync(join(dist, '404.html'), page(ssr.notFoundMeta, '/__not-found__'));
console.log('prerendered 404');

const SITE = 'https://www.liberteglobaleonline.com';
const today = new Date().toISOString().slice(0, 10);
const urls = ssr.routes
  .filter((m) => !m.noindex)
  .map((m) => `  <url><loc>${SITE}${m.path === '/' ? '/' : m.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log('wrote sitemap.xml');
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
