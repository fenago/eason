export const SITE_URL = 'https://www.liberteglobaleonline.com';
export const SITE_NAME = 'Liberté Globale Holdings';
export const DEFAULT_OG_IMAGE = '/og/default.png';

export interface PageMeta {
  /** Route path, e.g. "/vision" */
  path: string;
  /** Full <title>; keep under ~60 characters */
  title: string;
  /** Meta description; 120–160 characters */
  description: string;
  /** Absolute or root-relative share image */
  ogImage?: string;
  /** Exclude from sitemap (e.g. 404) */
  noindex?: boolean;
  /** Extra JSON-LD objects for this page */
  jsonLd?: Record<string, unknown>[];
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export const organizationJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: 'Liberté Globale',
  url: SITE_URL,
  logo: absoluteUrl('/apple-touch-icon.png'),
  slogan: 'Turning local dreams into global realities.',
  founder: { '@type': 'Person', name: 'Lloyd Dwayne Eason', jobTitle: 'Founder & CEO' },
};

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Builds the <head> tags for a page. Used by the prerender step. */
export function renderHead(meta: PageMeta): string {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.ogImage ?? DEFAULT_OG_IMAGE);
  const ld = [organizationJsonLd, ...(meta.jsonLd ?? [])];
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}
