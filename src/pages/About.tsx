import { Glass, Hero, Section } from '../components/ui';
import { MediaVideo, Picture } from '../components/Media';
import { aboutMosaic, aboutSkylineVideo } from '../content/media';
import { aboutCommitment, aboutHero, aboutYou } from '../content/about';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/about.css';

export const meta: PageMeta = {
  path: '/about',
  title: 'About Us — Our Commitment to You | Liberté Globale',
  description:
    'Liberté Globale serves extraordinary ordinary people with capital raising for small businesses, M&A advisory and minority business capital rooted in compassion.',
};

export default function AboutPage() {
  return (
    <div className="page-about">
      <div className="about-intro">
        <Hero center={false} eyebrow={aboutHero.eyebrow} title={aboutHero.title} />
        <MediaVideo
          video={aboutSkylineVideo}
          label={aboutSkylineVideo.pauseLabel}
          className="media-video--portrait about-intro__video"
          posterSizes="(min-width: 861px) 400px, calc(100vw - 48px)"
        />
      </div>

      <Section className="section--flush-top">
        <Glass className="glass--xl">
          <div className="about-commit__cols">
            {aboutCommitment.paragraphs.map((p) => (
              <p key={p.slice(0, 32)} className="body">
                {p}
              </p>
            ))}
          </div>
          <h2 className="about-commit__offers-title">{aboutCommitment.offersTitle}</h2>
          <ul className="pill-list" role="list">
            {aboutCommitment.offers.map((o) => (
              <li key={o} className="about-offer">
                {o}
              </li>
            ))}
          </ul>
        </Glass>
      </Section>

      <Section className="section--loose-top section--end about-you">
        <div className="about-you__intro">
          <p className="eyebrow">{aboutYou.eyebrow}</p>
          <h2 className="h2">{aboutYou.title}</h2>
          <p className="lede">{aboutYou.body}</p>
        </div>
        <ul className="media-bento" role="list">
          {aboutMosaic.map((img, i) => (
            <li key={img.id} className={i === 0 ? 'media-bento__item--large' : i === 1 ? 'media-bento__item--wide' : undefined}>
              <Picture
                image={img}
                sizes={i === 0 ? '(min-width: 1180px) 566px, (min-width: 721px) 50vw, 100vw' : i === 1 ? '(min-width: 1180px) 566px, (min-width: 721px) 50vw, 100vw' : '(min-width: 1180px) 275px, (min-width: 721px) 25vw, 50vw'}
                className={`media-frame about-bento__img about-bento__img--${img.id}`}
              />
            </li>
          ))}
        </ul>
        <ul className="grid grid--4" role="list">
          {aboutYou.groups.map((g) => (
            <li key={g.id}>
              <Glass as="article" className="card">
                <h3 className="card__title">{g.title}</h3>
                <p className="card__body">{g.body}</p>
              </Glass>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
