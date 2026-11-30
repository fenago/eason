import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/donate',
  title: 'Donate | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function DonatePage() {
  return <Hero eyebrow="Liberté Globale" title="Donate" lede="Placeholder — to be built from the design." />;
}
