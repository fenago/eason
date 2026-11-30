import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/news',
  title: 'News & Insights | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function NewsPage() {
  return <Hero eyebrow="Liberté Globale" title="News & Insights" lede="Placeholder — to be built from the design." />;
}
