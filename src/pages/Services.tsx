import { Link } from 'react-router';
import { ButtonLink, Glass, Hero, Section } from '../components/ui';
import { services, servicesCta, servicesHero } from '../content/services';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/services.css';

export const meta: PageMeta = {
  ogImage: '/og/services.png',
  path: '/services',
  title: 'Services: M&A Advisory & Capital Raising | Liberté Globale',
  description:
    'Small business M&A advisory, capital raising for small businesses, debt and equity capital markets, management consulting and interest-free charitable lending.',
};

export default function ServicesPage() {
  return (
    <div className="pg-services">
      <Hero
        eyebrow={servicesHero.eyebrow}
        title={servicesHero.title}
        center={false}
        lede={
          <>
            Seven ways we help businesses grow. Looking for our family of companies? <Link to="/companies">See Companies ›</Link>
          </>
        }
      />

      <Section className="pg-services__list section--flush-top">
        <ol role="list" className="grid pg-services__grid">
          {services.map((s) => (
            <Glass key={s.id} as="li" className="card pg-services__card">
              <span className="pg-services__num" aria-hidden="true">
                {s.num}
              </span>
              <h2 className="card__title">{s.title}</h2>
              <p className="card__body">{s.body}</p>
            </Glass>
          ))}
        </ol>
      </Section>

      <Section className="pg-services__cta">
        <div className="gradient-panel pg-services__panel">
          <h2 className="pg-services__cta-title">{servicesCta.title}</h2>
          <ButtonLink to={servicesCta.to} variant="light">
            {servicesCta.label}
          </ButtonLink>
        </div>
      </Section>
    </div>
  );
}
