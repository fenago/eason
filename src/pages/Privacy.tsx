import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/privacy',
  title: 'Privacy Policy | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function PrivacyPage() {
  return <Hero eyebrow="Liberté Globale" title="Privacy Policy" lede="Placeholder — to be built from the design." />;
}
