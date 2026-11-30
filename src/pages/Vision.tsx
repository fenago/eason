import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/vision',
  title: 'Our Vision | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function VisionPage() {
  return <Hero eyebrow="Liberté Globale" title="Our Vision" lede="Placeholder — to be built from the design." />;
}
