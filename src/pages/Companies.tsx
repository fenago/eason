import { Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/companies',
  title: 'Companies | Liberté Globale',
  description: 'TODO: write a 120–160 character description for this page.',
};

export default function CompaniesPage() {
  return <Hero eyebrow="Liberté Globale" title="Companies" lede="Placeholder — to be built from the design." />;
}
