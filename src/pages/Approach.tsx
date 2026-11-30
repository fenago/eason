import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/approach',
  title: 'Our Approach | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function ApproachPage() {
  return <Hero eyebrow="Liberté Globale" title="Our Approach" lede="Placeholder — to be built from the design." />;
}
