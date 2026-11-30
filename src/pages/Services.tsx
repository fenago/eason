import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/services',
  title: 'Services | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function ServicesPage() {
  return <Hero eyebrow="Liberté Globale" title="Services" lede="Placeholder — to be built from the design." />;
}
