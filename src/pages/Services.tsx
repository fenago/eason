import { Link } from 'react-router';
import { ButtonLink, Glass, Hero, Section } from '../components/ui';
import { Picture } from '../components/Media';
import { mediaCaptions, servicesTrio } from '../content/media';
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
            <Glass key={s.id} as="li" className="card pg-services__card" reveal spotlight>
              <span className="pg-services__num" aria-hidden="true">
                {s.num}
              </span>
              <h2 className="card__title">{s.title}</h2>
              <p className="card__body">{s.body}</p>
            </Glass>
          ))}
        </ol>
      </Section>

      <Section className="pg-services__band">
        <ul className="media-trio" role="list" data-reveal="">
          {servicesTrio.map((img, i) =>
            i === 0 ? (
              <li key={img.id} className="media-trio__item--large">
                <figure className="media-frame">
                  <Picture image={img} sizes="(min-width: 1180px) 744px, (min-width: 721px) 64vw, calc(100vw - 48px)" />
                  <span className="media-scrim" aria-hidden="true" />
                  <figcaption className="media-chip glass--dark media-band__caption">{mediaCaptions.services}</figcaption>
                </figure>
              </li>
            ) : (
              <li key={img.id}>
                <Picture image={img} sizes="(min-width: 1180px) 372px, (min-width: 721px) 32vw, 50vw" className="media-frame" />
              </li>
            ),
          )}
        </ul>
      </Section>

      <Section className="pg-services__cta">
        <div className="gradient-panel pg-services__panel" data-reveal="">
          <h2 className="pg-services__cta-title">{servicesCta.title}</h2>
          <ButtonLink to={servicesCta.to} variant="light">
            {servicesCta.label}
          </ButtonLink>
        </div>
      </Section>
    </div>
  );
}
