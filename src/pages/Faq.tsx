import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/faq',
  title: 'FAQ | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function FaqPage() {
  return <Hero eyebrow="Liberté Globale" title="FAQ" lede="Placeholder — to be built from the design." />;
}
