import { Glass, Hero, Section, SectionHeading } from '../components/ui';
import { MediaVideo } from '../components/Media';
import { approachExpertiseVideo, approachSectorsVideo } from '../content/media';
import { approachExpertise, approachHero, approachPillars, approachSectors } from '../content/approach';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/approach.css';

export const meta: PageMeta = {
  path: '/approach',
  title: 'Our Approach — Four Pillars, 11 Sectors | Liberté Globale',
  description:
    'Our approach bridges global capital with local growth through investment banking, merchant banking and capital raising for small businesses across 11 sectors.',
};

export default function ApproachPage() {
  return (
    <div className="page-approach">
      <Hero eyebrow={approachHero.eyebrow} title={approachHero.title} lede={approachHero.lede} />

      <Section className="section--flush-top">
        <ul className="grid grid--4" role="list">
          {approachPillars.items.map((p) => (
            <li key={p.num} className="glass approach-pillar">
              <span className="approach-pillar__badge" aria-hidden="true">
                {p.num}
              </span>
              <div>
                <p className="kicker approach-pillar__kicker">
                  {approachPillars.kicker} {p.num}
                </p>
                <h2 className="card__title approach-pillar__title">{p.title}</h2>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="section--loose-top approach-expertise">
        <MediaVideo
          video={approachExpertiseVideo}
          label={approachExpertiseVideo.pauseLabel}
          className="approach-expertise__video"
          posterSizes="(min-width: 1180px) 460px, (min-width: 861px) 40vw, calc(100vw - 48px)"
        />
        <Glass className="glass--xl approach-expertise__panel">
          <p className="eyebrow">{approachExpertise.eyebrow}</p>
          <h2 className="h2 approach-expertise__title">{approachExpertise.title}</h2>
          <ul className="approach-expertise__list" role="list">
            {approachExpertise.items.map((e) => (
              <li key={e} className="approach-expertise__item">
                <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </Glass>
      </Section>

      <Section className="section--loose-top section--end">
        <SectionHeading center eyebrow={approachSectors.eyebrow} title={approachSectors.title} />
        <MediaVideo video={approachSectorsVideo} label={approachSectorsVideo.pauseLabel} className="media-band media-lead approach-sectors__video" />
        <ul className="approach-sectors" role="list">
          {approachSectors.items.map((s) => (
            <li key={s} className="approach-sector">
              {s}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
