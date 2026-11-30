// Browser smoke test over the built dist/ (run `npm run build` first). Usage: node scripts/smoke.mjs [distDir]
// Owned by qa-engineer. Uses the globally installed `playwright` package (no devDependency needed).
//
// A tiny static server mimics Netlify: /route and /route/ -> dist/route/index.html (200),
// real files as-is, anything else -> dist/404.html with status 404. It sends the production
// Content-Security-Policy from netlify.toml (minus `upgrade-insecure-requests`, which would
// break plain-http localhost) so CSP violations surface as console errors.
//
// Checks per route at desktop 1280px and mobile 375px: status 200, exactly one <h1> (visible),
// header nav + footer present, zero console errors / page errors / hydration warnings,
// no horizontal overflow at 375px. Plus: desktop nav links navigate, mobile menu opens with the
// keyboard and its links work, every Netlify form is present with the right name, every form
// shows the success state on a mocked 200 POST to "/" and an error (input retained) on a mocked 500,
// unknown URL serves 404.html with status 404 and a link home.
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIST = resolve(process.argv[2] ?? 'dist');
if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(2);
}

const ROUTES = [
  '/', '/vision', '/about', '/leadership', '/approach', '/companies', '/services', '/join', '/contact',
  '/donate', '/faq', '/gemach', '/bank', '/events', '/news', '/privacy', '/terms',
];
// Page-specific Netlify forms (the footer newsletter form is on every page).
const FORMS = {
  '/join': ['join-village'],
  '/contact': ['service-inquiry'],
  '/donate': ['donation-pledge'],
  '/gemach': ['gemach-application'],
  '/bank': ['bank-waitlist'],
  '/events': ['event-rsvp'],
  '/news': ['newsletter'],
};

// ---------- static server ----------
const toml = readFileSync('netlify.toml', 'utf8');
const csp = (toml.match(/Content-Security-Policy\s*=\s*"([^"]+)"/)?.[1] ?? '')
  .split(';').map((s) => s.trim()).filter((s) => s && s !== 'upgrade-insecure-requests').join('; ');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.xml': 'application/xml',
  '.txt': 'text/plain', '.woff2': 'font/woff2', '.json': 'application/json', '.mp4': 'video/mp4' };

function resolveFile(urlPath) {
  const p = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  const abs = join(DIST, p);
  if (!abs.startsWith(DIST)) return null;
  const candidates = [abs, join(abs, 'index.html')];
  for (const c of candidates) if (existsSync(c) && statSync(c).isFile()) return c;
  return null;
}
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  const headers = { 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff' };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, headers).end(); // POSTs must be intercepted by the test
    return;
  }
  const file = resolveFile(path);
  const status = file ? 200 : 404;
  const f = file ?? join(DIST, '404.html');
  res.writeHead(status, { ...headers, 'Content-Type': TYPES[extname(f)] ?? 'application/octet-stream' });
  try {
    res.end(req.method === 'HEAD' ? undefined : readFileSync(f));
  } catch {
    res.end(); // file vanished mid-run (dist rebuilt concurrently); the page checks will report it
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

// ---------- harness ----------
const results = [];
let failures = 0;
function record(id, name, ok, detail = '') {
  results.push({ id, name, ok, detail });
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'} [${id}] ${name}${detail ? ` — ${detail}` : ''}`);
}

const browser = await chromium.launch();

async function newPage(width, height) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => {
    const t = m.text();
    if (m.type() === 'error') problems.push(`console.error: ${t}`);
    else if (/hydrat/i.test(t)) problems.push(`${m.type()}: ${t}`);
  });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  // Keep the run hermetic: Google Fonts is allowed by CSP but external network may be unavailable.
  await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (r) =>
    r.fulfill({ status: 200, contentType: r.request().url().includes('googleapis') ? 'text/css' : 'font/woff2', body: '' }));
  return { context, page, problems };
}

/** Waits until React has hydrated: the nav toggle responds to a click (and restores it). */
async function waitForHydration(page) {
  await page.waitForLoadState('networkidle');
  // React attaches its root marker to the container on hydrateRoot.
  await page.waitForFunction(() => {
    const root = document.getElementById('root');
    return !!root && Object.keys(root).some((k) => k.startsWith('__reactContainer'));
  }, null, { timeout: 10000 });
}

async function checkRoute(page, problems, route, mobile) {
  const tag = `${mobile ? 'mobile 375' : 'desktop 1280'} ${route}`;
  problems.length = 0;
  const resp = await page.goto(BASE + route, { waitUntil: 'load' });
  await waitForHydration(page);
  await page.waitForTimeout(150);
  const status = resp?.status();
  const h1 = await page.locator('h1').count();
  const h1Visible = h1 === 1 ? await page.locator('h1').isVisible() : false;
  const nav = await page.locator('header nav[aria-label="Main"]').count();
  const footer = await page.locator('footer').count();
  const issues = [];
  if (status !== 200) issues.push(`status ${status}`);
  if (h1 !== 1) issues.push(`${h1} <h1>`);
  else if (!h1Visible) issues.push('h1 not visible');
  if (!nav) issues.push('no main nav');
  if (!footer) issues.push('no footer');
  record('QA-17', `${tag}: 200, one visible h1, nav+footer`, issues.length === 0, issues.join('; '));
  record('QA-17', `${tag}: no console errors / hydration warnings`, problems.length === 0, problems.slice(0, 5).join(' | '));
  if (mobile) {
    const o = await page.evaluate(() => {
      const iw = window.innerWidth;
      const sw = document.documentElement.scrollWidth;
      const offenders = [];
      if (sw > iw) {
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect();
          if (r.width && r.right > iw + 1) {
            const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '';
            offenders.push(`${el.tagName.toLowerCase()}${cls} (right=${Math.round(r.right)})`);
          }
        }
      }
      return { iw, sw, offenders: offenders.slice(0, 6) };
    });
    record('QA-18', `${tag}: no horizontal overflow`, o.sw <= o.iw, `scrollWidth ${o.sw} vs innerWidth ${o.iw}${o.offenders.length ? '; ' + o.offenders.join(', ') : ''}`);
  }
  // Forms present with correct Netlify markup (in the live DOM after hydration).
  for (const name of FORMS[route] ?? []) {
    const ok = await page.evaluate((n) => {
      const f = document.querySelector(`form[name="${n}"]`);
      return !!f && f.getAttribute('data-netlify') === 'true' && !!f.querySelector(`input[type="hidden"][name="form-name"][value="${n}"]`) && !!f.getAttribute('netlify-honeypot');
    }, name);
    record('QA-13', `${tag}: form "${name}" present (data-netlify, form-name, honeypot)`, ok);
  }
  if (route === '/') {
    const ok = await page.locator('footer form[name="newsletter"][data-netlify="true"]').count();
    record('QA-13', `${tag}: footer form "newsletter" present`, ok === 1);
  }
}

/** Fill every required control (and plain text inputs) in a form with valid dummy data. */
async function fillForm(form) {
  const controls = form.locator('input:not([type=hidden]):not([name="bot-field"]), select, textarea');
  const n = await controls.count();
  for (let i = 0; i < n; i++) {
    const c = controls.nth(i);
    const tag = await c.evaluate((el) => el.tagName.toLowerCase());
    const type = (await c.getAttribute('type')) ?? '';
    const required = (await c.getAttribute('required')) !== null;
    if (tag === 'select') {
      if (!required) continue;
      const value = await c.evaluate((el) => [...el.options].find((o) => o.value && !o.disabled)?.value ?? '');
      await c.selectOption(value);
    } else if (type === 'checkbox' || type === 'radio') {
      if (required) await c.check();
    } else if (type === 'email') await c.fill('qa@example.com');
    else if (type === 'tel') await c.fill('5555550100');
    else if (type === 'number') {
      const min = Number((await c.getAttribute('min')) ?? 1);
      await c.fill(String(Math.max(min, 25)));
    } else if (type === 'date') await c.fill('2030-01-15');
    else if (type === 'url') await c.fill('https://example.com');
    else if (required || tag === 'textarea' || type === 'text' || type === '') await c.fill('QA smoke test');
  }
}

async function checkFormSubmit(route, name, status) {
  const { context, page, problems } = await newPage(1280, 900);
  let body = null;
  let contentType = '';
  await page.route(`${BASE}/`, async (r) => {
    if (r.request().method() !== 'POST') return r.continue();
    body = r.request().postData();
    contentType = r.request().headers()['content-type'] ?? '';
    await r.fulfill({ status, contentType: 'text/html', body: status === 200 ? 'ok' : 'error' });
  });
  await page.goto(BASE + route);
  await waitForHydration(page);
  const form = page.locator(route === '/' ? 'footer form[name="newsletter"]' : `main form[name="${name}"]`).first();
  await fillForm(form);
  const emailBefore = await form.locator('input[type="email"]').first().inputValue().catch(() => '');
  await form.locator('button[type="submit"]').click();
  const tag = `${route} form "${name}" mocked ${status}`;
  try {
    if (status === 200) {
      const success = page.locator('[role="status"][aria-live]').filter({ hasText: /\S/ });
      await success.first().waitFor({ state: 'visible', timeout: 5000 });
      const params = new URLSearchParams(body ?? '');
      const okBody = params.get('form-name') === name && /application\/x-www-form-urlencoded/.test(contentType) && !params.has('bot-field');
      record('QA-19', `${tag}: success announced (role=status aria-live), urlencoded POST with form-name`, okBody, okBody ? '' : `body=${body} ct=${contentType}`);
    } else {
      const alert = form.locator('[role="alert"]');
      await page.waitForFunction((el) => el && el.textContent.trim().length > 0, await alert.elementHandle(), { timeout: 5000 });
      const emailAfter = await form.locator('input[type="email"]').first().inputValue().catch(() => '');
      record('QA-19', `${tag}: error announced (role=alert), input retained`, emailAfter === emailBefore && emailAfter !== '', `alert="${(await alert.textContent())?.trim()}"`);
    }
  } catch (e) {
    record('QA-19', tag, false, `${e.message.split('\n')[0]}; POST seen=${body !== null}`);
  }
  // A mocked 500 legitimately logs "Failed to load resource"; anything else is a problem.
  const real = problems.filter((p) => !(status !== 200 && /Failed to load resource.*500/.test(p)));
  record('QA-17', `${tag}: no console errors during submit`, real.length === 0, real.slice(0, 3).join(' | '));
  await context.close();
}

try {
  // 1. Every route, desktop + mobile.
  for (const [w, h, mobile] of [[1280, 900, false], [375, 812, true]]) {
    const { context, page, problems } = await newPage(w, h);
    for (const route of ROUTES) await checkRoute(page, problems, route, mobile);
    await context.close();
  }

  // 1b. Trailing-slash variant serves the same page.
  {
    const { context, page } = await newPage(1280, 900);
    const r = await page.goto(`${BASE}/vision/`);
    record('QA-17', '/vision/ (trailing slash) serves 200', r?.status() === 200);
    await context.close();
  }

  // 2. Desktop nav: every primary link navigates client-side to a page with one h1.
  {
    const { context, page, problems } = await newPage(1280, 900);
    await page.goto(BASE + '/');
    await waitForHydration(page);
    const links = await page.locator('nav[aria-label="Main"] #nav-menu a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    const bad = [];
    for (const href of links) {
      await page.goto(BASE + '/');
      await waitForHydration(page);
      await page.locator(`nav[aria-label="Main"] #nav-menu a[href="${href}"]`).first().click();
      await page.waitForURL(BASE + href);
      if ((await page.locator('h1').count()) !== 1) bad.push(`${href}: h1 count`);
    }
    record('QA-17', `desktop nav: ${links.length} links navigate (${links.join(' ')})`, bad.length === 0 && links.length > 0 && problems.length === 0, [...bad, ...problems].slice(0, 3).join(' | '));
    // Footer links all resolve to a 200 page.
    const footerLinks = [...new Set(await page.locator('footer a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href'))))];
    const broken = [];
    for (const href of footerLinks) {
      const r = await page.request.get(BASE + href);
      if (r.status() !== 200) broken.push(`${href} -> ${r.status()}`);
    }
    record('QA-17', `footer: ${footerLinks.length} internal links return 200`, broken.length === 0, broken.join(', '));
    await context.close();
  }

  // 3. Mobile menu: keyboard operable, links work.
  {
    const { context, page, problems } = await newPage(375, 812);
    await page.goto(BASE + '/');
    await waitForHydration(page);
    const toggle = page.locator('.nav__toggle');
    const toggleVisible = await toggle.isVisible();
    const linkVisibleClosed = await page.locator('#nav-menu a[href="/about"]').isVisible();
    let focused = false;
    for (let i = 0; i < 6 && !focused; i++) {
      await page.keyboard.press('Tab');
      focused = await toggle.evaluate((el) => el === document.activeElement);
    }
    await page.keyboard.press('Enter');
    const expanded = await toggle.getAttribute('aria-expanded');
    const linkVisibleOpen = await page.locator('#nav-menu a[href="/about"]').isVisible();
    record('QA-18', 'mobile menu: toggle visible, menu hidden when closed', toggleVisible && !linkVisibleClosed);
    record('QA-18', 'mobile menu: toggle reachable by Tab and opens with Enter (aria-expanded=true, links visible)', focused && expanded === 'true' && linkVisibleOpen, `focused=${focused} aria-expanded=${expanded} linksVisible=${linkVisibleOpen}`);
    // Tab into the first menu link and activate it with Enter.
    await page.keyboard.press('Tab');
    const firstHref = await page.evaluate(() => document.activeElement?.getAttribute('href'));
    await page.keyboard.press('Enter');
    await page.waitForURL(BASE + (firstHref ?? '/__none'), { timeout: 5000 }).catch(() => {});
    const afterNav = page.url();
    await page.waitForFunction(() => document.querySelector('.nav__toggle')?.getAttribute('aria-expanded') === 'false', null, { timeout: 3000 }).catch(() => {});
    const closed = await toggle.getAttribute('aria-expanded');
    record('QA-18', `mobile menu: keyboard-activated link navigates (${firstHref}) and menu closes`, afterNav === BASE + firstHref && closed === 'false' && (await page.locator('h1').count()) === 1, `url=${afterNav} aria-expanded=${closed}`);
    // Every mobile menu link works by tap.
    const hrefs = await page.locator('#nav-menu a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    const bad = [];
    for (const href of hrefs) {
      await page.goto(BASE + '/');
      await waitForHydration(page);
      await toggle.click();
      await page.locator(`#nav-menu a[href="${href}"]`).first().click();
      try { await page.waitForURL(BASE + href, { timeout: 5000 }); } catch { bad.push(href); }
    }
    record('QA-18', `mobile menu: all ${hrefs.length} links navigate by tap`, bad.length === 0, bad.join(', '));
    // Escape closes the open menu (non-blocking usability expectation, recorded separately).
    await page.goto(BASE + '/');
    await waitForHydration(page);
    await toggle.click();
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.querySelector('.nav__toggle')?.getAttribute('aria-expanded') === 'false', null, { timeout: 1500 }).catch(() => {});
    const escClosed = (await toggle.getAttribute('aria-expanded')) === 'false';
    console.log(`INFO mobile menu: Escape closes menu = ${escClosed}`);
    results.push({ id: 'INFO', name: 'mobile menu Escape closes', ok: escClosed });
    record('QA-17', 'mobile menu interactions: no console errors', problems.length === 0, problems.slice(0, 3).join(' | '));
    await context.close();
  }

  // 4. Forms: mocked success and error for every form.
  const formRoutes = [['/', 'newsletter'], ...Object.entries(FORMS).filter(([r]) => r !== '/news').map(([r, [n]]) => [r, n])];
  for (const [route, name] of formRoutes) {
    await checkFormSubmit(route, name, 200);
    await checkFormSubmit(route, name, 500);
  }

  // 5. Unknown URL -> 404.html with 404 status (true Netlify status checked on deploy preview).
  {
    const { context, page, problems } = await newPage(1280, 900);
    const r = await page.goto(BASE + '/does-not-exist');
    await waitForHydration(page).catch(() => {});
    await page.waitForTimeout(150);
    const h1 = await page.locator('h1').count();
    const homeLink = await page.locator('main a[href="/"]').count();
    record('QA-21', '/does-not-exist: 404 status, one h1, link home in main', r?.status() === 404 && h1 === 1 && homeLink > 0, `status=${r?.status()} h1=${h1} homeLinks=${homeLink}`);
    record('QA-17', '/does-not-exist: no console errors / hydration warnings', problems.filter((p) => !/404/.test(p)).length === 0, problems.slice(0, 3).join(' | '));
    await context.close();
  }
  // 6. Microinteractions never hide content (src/components/motion, src/styles/motion.css).
  {
    // 6a. Prerendered HTML: full hero headline + final stat numbers (what crawlers and no-JS visitors get).
    const homeSrc = readFileSync('src/content/home.ts', 'utf8');
    const heroTitle = homeSrc.match(/homeHero = \{[\s\S]*?title: '([^']+)'/)?.[1] ?? '';
    const statBigs = [...(homeSrc.match(/homeStats[\s\S]*?\];/)?.[0] ?? '').matchAll(/big: '([^']+)'/g)].map((m) => m[1]);
    const html = readFileSync(join(DIST, 'index.html'), 'utf8');
    const h1Text = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'");
    record('QA-22', `dist/index.html: h1 text is the full hero headline ("${heroTitle}")`, heroTitle !== '' && h1Text === heroTitle, `h1="${h1Text}"`);
    const prerenderedStats = [...html.matchAll(/<p class="stat__big">([\s\S]*?)<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
    record('QA-22', `dist/index.html: stats prerendered with final values (${statBigs.join(', ')})`, statBigs.length > 0 && JSON.stringify(prerenderedStats) === JSON.stringify(statBigs), `found ${JSON.stringify(prerenderedStats)}`);

    /** Everything that motion could hide, measured right after load — no scrolling, no waiting for animations. */
    // `animating: true` also flags any CSS animation attached (reduced motion / no-JS must have none);
    // with motion on, finished animations (fill-mode backwards) stay attached, so only the resting values are judged.
    const hiddenNow = (page, animating = true) =>
      page.evaluate((strict) => {
        const bad = [];
        for (const el of document.querySelectorAll('[data-reveal], .split-word, .hero__lede, .hero .btn-row')) {
          const cs = getComputedStyle(el);
          const moved = cs.transform !== 'none' && cs.transform !== 'matrix(1, 0, 0, 1, 0, 0)';
          if (cs.opacity !== '1' || (cs.translate !== 'none' && cs.translate !== '0px') || cs.filter !== 'none' || moved || (strict && cs.animationName !== 'none'))
            bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (opacity ${cs.opacity}, anim ${cs.animationName})`);
        }
        return { bad: bad.slice(0, 4), count: bad.length, jsMotion: document.documentElement.classList.contains('js-motion') };
      }, animating);
    const motionRoutes = ['/', '/vision', '/services', '/companies', '/faq'];

    // 6b. Reduced motion: every element final and visible immediately; no js-motion; stats show final numbers.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (r) => r.abort());
      for (const route of motionRoutes) {
        await page.goto(BASE + route);
        await waitForHydration(page);
        const r = await hiddenNow(page);
        record('QA-22', `reduced motion ${route}: all content visible at once, no animation, no js-motion`, r.count === 0 && !r.jsMotion, `${r.count} hidden/animating: ${r.bad.join(', ')} jsMotion=${r.jsMotion}`);
      }
      await page.goto(BASE + '/');
      await waitForHydration(page);
      const stats = await page.locator('.stat__big').evaluateAll((els) => els.map((e) => e.textContent));
      record('QA-22', 'reduced motion /: stat numbers are final immediately', JSON.stringify(stats) === JSON.stringify(statBigs), JSON.stringify(stats));
      await context.close();
    }

    // 6c. JavaScript disabled: the CSS-only hero reveal is gated on `scripting: enabled`, so nothing animates.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
      const page = await context.newPage();
      await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (r) => r.abort());
      for (const route of ['/', '/services']) {
        await page.goto(BASE + route, { waitUntil: 'load' });
        const r = await hiddenNow(page);
        record('QA-22', `no-JS ${route}: all content visible at first paint`, r.count === 0, `${r.count} hidden/animating: ${r.bad.join(', ')}`);
      }
      await context.close();
    }

    // 6d. Motion allowed: after scrolling through, nothing is left hidden, and the counters land on the final value.
    {
      const { context, page, problems } = await newPage(1280, 900);
      for (const route of motionRoutes) {
        await page.goto(BASE + route);
        await waitForHydration(page);
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y <= height; y += 400) {
          await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
          await page.waitForTimeout(40);
        }
        await page.waitForTimeout(1200);
        const r = await hiddenNow(page, false);
        const extra = route === '/' ? await page.locator('.stat__big').evaluateAll((els) => els.map((e) => e.textContent)) : null;
        const statsOk = extra === null || JSON.stringify(extra) === JSON.stringify(statBigs);
        record('QA-22', `motion ${route}: after scrolling, every reveal finished${extra ? ' and stats read ' + extra.join('/') : ''}`, r.count === 0 && statsOk && problems.length === 0, `${r.count} hidden: ${r.bad.join(', ')} ${problems.slice(0, 2).join(' | ')}`);
      }
      // The hero reveal is actually wired when motion is allowed (and JS is on).
      await page.goto(BASE + '/');
      const anim = await page.locator('.split-word').first().evaluate((el) => getComputedStyle(el).animationName);
      record('QA-22', 'motion /: hero headline uses the word reveal (lg-word-in)', anim === 'lg-word-in', `animation-name=${anim}`);
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

const passed = results.filter((r) => r.id !== 'INFO' && r.ok).length;
console.log(`\n${passed} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
