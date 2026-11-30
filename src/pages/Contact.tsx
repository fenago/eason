import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/contact',
  title: 'Contact | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function ContactPage() {
  return <Hero eyebrow="Liberté Globale" title="Contact" lede="Placeholder — to be built from the design." />;
}
