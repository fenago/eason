import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/about',
  title: 'About | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function AboutPage() {
  return <Hero eyebrow="Liberté Globale" title="About" lede="Placeholder — to be built from the design." />;
}
