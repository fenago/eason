import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/bank',
  title: 'Bank & Payments | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function BankPage() {
  return <Hero eyebrow="Liberté Globale" title="Bank & Payments" lede="Placeholder — to be built from the design." />;
}
