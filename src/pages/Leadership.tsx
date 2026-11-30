import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/leadership',
  title: 'Leadership | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function LeadershipPage() {
  return <Hero eyebrow="Liberté Globale" title="Leadership" lede="Placeholder — to be built from the design." />;
}
