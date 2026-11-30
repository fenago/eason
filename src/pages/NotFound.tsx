import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/404',
  title: 'Page not found | Liberté Globale',
  description: 'The page you are looking for has moved or no longer exists.',
  noindex: true,
};

export default function NotFoundPage() {
  return <Hero eyebrow="Liberté Globale" title="Page not found" lede="Placeholder — to be built from the design." />;
}
