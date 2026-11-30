import { Glass, Hero, Section, SectionHeading } from '../components/ui';
import { Picture } from '../components/Media';
import { founderPortrait, leadershipSkyline } from '../content/media';
import { advisoryBoard, founder, founderBio, founderExpertise, founderFamily } from '../content/leadership';
import { SITE_NAME, SITE_URL, absoluteUrl, type PageMeta } from '../lib/seo';
import '../styles/pages/leadership.css';

const personJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${absoluteUrl('/leadership')}#lloyd-dwayne-eason`,
  name: founder.name,
  jobTitle: founder.jobTitle,
  url: absoluteUrl('/leadership'),
  worksFor: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  knowsAbout: founderExpertise,
  description: founderBio[0]?.body,
};

export const meta: PageMeta = {
  path: '/leadership',
  title: 'Leadership — Lloyd Dwayne Eason | Liberté Globale',
  description:
    'Meet Lloyd Dwayne Eason, founder and CEO, a veteran investment banker in M&A and debt capital markets bringing small business M&A advisory to growing firms.',
  jsonLd: [personJsonLd],
};

export default function LeadershipPage() {
  return (
    <div className="page-leadership">
      <div className="leader-intro">
        <Picture image={founderPortrait} sizes="(min-width: 641px) 280px, 240px" className="media-frame leader-intro__photo" priority />
        <Hero center={false} eyebrow={founder.eyebrow} title={founder.name} lede={founder.title} />
      </div>

      <Section className="section--flush-top">
        <div className="grid">
          {founderBio.map((b) => (
            <Glass key={b.id} as="article" className="card">
              <h2 className="card__title leader-bio__title">{b.title}</h2>
              <p className="card__body leader-bio__body">{b.body}</p>
            </Glass>
          ))}
        </div>
        <Glass className="leader-family">
          <div className="leader-family__photo" role="img" aria-label={founderFamily.photoPlaceholderLabel}>
            <span aria-hidden="true">
              {founderFamily.photoPlaceholderText[0]}
              <br />
              {founderFamily.photoPlaceholderText[1]}
            </span>
          </div>
          <p className="small leader-family__caption">{founderFamily.caption}</p>
        </Glass>
      </Section>

      <Section className="section--loose-top section--end">
        <Picture image={leadershipSkyline} sizes="(min-width: 1180px) 1132px, calc(100vw - 48px)" className="media-frame media-band media-lead leader-skyline" />
        <SectionHeading center eyebrow={advisoryBoard.eyebrow} title={advisoryBoard.title} lede={advisoryBoard.lede} />
        <ul className="grid grid--4" role="list">
          {advisoryBoard.seats.map((s) => (
            <li key={s.id} className="glass leader-seat" data-placeholder={s.placeholder}>
              <span className="leader-seat__avatar" aria-hidden="true" />
              <p className="leader-seat__role">{s.role}</p>
              <p className="leader-seat__status">{s.status}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
