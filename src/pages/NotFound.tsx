import { ButtonLink, ButtonRow, Hero } from '../components/ui';
import type { PageMeta } from '../lib/seo';

export const meta: PageMeta = {
  path: '/404',
  title: 'Page not found | Liberté Globale',
  description: 'The page you are looking for has moved or no longer exists.',
  noindex: true,
};

export default function NotFoundPage() {
  return (
    <Hero
      eyebrow="404"
      title="This page has moved on."
      lede="Our website has a new home for everything. Try one of these, or use the menu above."
    >
      <ButtonRow center>
        <ButtonLink to="/">Go to the home page</ButtonLink>
        <ButtonLink to="/companies" variant="secondary">
          Our companies
        </ButtonLink>
        <ButtonLink to="/contact" variant="secondary">
          Contact us
        </ButtonLink>
      </ButtonRow>
    </Hero>
  );
}
