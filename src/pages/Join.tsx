import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/join',
  title: 'Join the Village | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function JoinPage() {
  return <Hero eyebrow="Liberté Globale" title="Join the Village" lede="Placeholder — to be built from the design." />;
}
