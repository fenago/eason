import { Glass, Hero, Section, SectionHeading } from '../components/ui';
import { MediaVideo, Picture } from '../components/Media';
import { companiesImage, companiesPartnersVideo, mediaCaptions } from '../content/media';
import { companies, companiesHero, partners, partnersHeading } from '../content/companies';
import { absoluteUrl, type PageMeta } from '../lib/seo';
import '../styles/pages/companies.css';

/** JSON-LD limited to facts stated in the page copy (names + descriptions). */
const companiesJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: companiesHero.eyebrow,
  url: absoluteUrl('/companies'),
  itemListElement: companies.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'Organization', name: c.name, description: c.status ? `${c.status}. ${c.body}` : c.body },
  })),
};

export const meta: PageMeta = {
  ogImage: '/og/companies.png',
  path: '/companies',
  title: 'Companies & Affiliates | Liberté Globale',
  description:
    'Meet the Liberté Globale companies: an investment bank, a merchant banking fund, a proposed community investment bank and a cooperative for interest-free loans.',
  jsonLd: [companiesJsonLd],
};

export default function CompaniesPage() {
  return (
    <div className="pg-companies">
      <Hero eyebrow={companiesHero.eyebrow} title={companiesHero.title} center={false} />

      <Section className="pg-companies__list section--flush-top">
        <ol role="list" className="grid pg-companies__grid">
          {companies.map((c) => (
            <Glass key={c.id} as="li" className="card pg-companies__card" reveal spotlight>
              <div className="pg-companies__meta">
                <span className="kicker">{c.kind}</span>
                <span className="pg-companies__num" aria-hidden="true">
                  {c.num}
                </span>
              </div>
              <h2 className="h3">{c.name}</h2>
              {c.status ? <p className="pill pill--muted pg-companies__status">{c.status}</p> : null}
              <p className="card__body">{c.body}</p>
            </Glass>
          ))}
        </ol>
      </Section>

      <Section className="pg-companies__band">
        <figure className="media-frame media-band" data-reveal="">
          <Picture image={companiesImage} sizes="(min-width: 1180px) 1132px, calc(100vw - 48px)" />
          <span className="media-scrim" aria-hidden="true" />
          <figcaption className="media-chip glass--dark media-band__caption">{mediaCaptions.companies}</figcaption>
        </figure>
      </Section>

      <Section className="pg-companies__partners section--loose-top section--end">
        <div className="pg-companies__partners-intro">
          <SectionHeading eyebrow={partnersHeading.eyebrow} title={partnersHeading.title} />
          <MediaVideo
            video={companiesPartnersVideo}
            label={companiesPartnersVideo.pauseLabel}
            posterSizes="(min-width: 1180px) 700px, (min-width: 861px) 60vw, calc(100vw - 48px)"
          />
        </div>
        <ul role="list" className="grid grid--4">
          {partners.map((p) => (
            <Glass key={p.id} as="li" className="pg-companies__partner" reveal spotlight>
              <h3 className="pg-companies__partner-title">{p.name}</h3>
              <p className="card__body">{p.body}</p>
            </Glass>
          ))}
        </ul>
      </Section>
    </div>
  );
}
