import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/events',
  title: 'Events | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function EventsPage() {
  return <Hero eyebrow="Liberté Globale" title="Events" lede="Placeholder — to be built from the design." />;
}
