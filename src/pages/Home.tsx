import { Link } from 'react-router';
import { ButtonLink, ButtonRow, CtaBand, Glass, Hero, MoreLink, Section, SectionHeading, Stats } from '../components/ui';
import { HeroVideo } from '../components/Media';
import { homeVideo, homeVideoCopy } from '../content/media';
import { homeCta, homeGemach, homeHero, homeStats, homeVisionQuote, homeWhatWeDo } from '../content/home';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/home.css';

export const meta: PageMeta = {
  ogImage: '/og/home.png',
  path: '/',
  title: 'Liberté Globale — Compassionate Capitalism',
  description:
    'Liberté Globale practices compassionate capitalism: minority business capital, small business M&A advisory and a planned interest-free Gemach loan model.',
};

export default function HomePage() {
  return (
    <div className="page-home">
      <Hero eyebrow={homeHero.eyebrow} title={homeHero.title} lede={homeHero.lede} revealTitle>
        <ButtonRow center>
          <ButtonLink to={homeHero.primary.to}>{homeHero.primary.label}</ButtonLink>
          <ButtonLink to={homeHero.secondary.to} variant="secondary">
            {homeHero.secondary.label}
          </ButtonLink>
        </ButtonRow>
        <HeroVideo video={homeVideo} caption={homeVideoCopy.caption} label={homeVideoCopy.pauseLabel} />
        <Stats items={homeStats} />
      </Hero>

      <Section className="home-vision">
        <Glass className="glass--xl" reveal>
          <p className="eyebrow">{homeVisionQuote.eyebrow}</p>
          <figure>
            <blockquote className="quote home-vision__quote">
              <p>{homeVisionQuote.quote}</p>
            </blockquote>
            <figcaption className="quote-cite">{homeVisionQuote.cite}</figcaption>
          </figure>
          <MoreLink to={homeVisionQuote.link.to}>{homeVisionQuote.link.label}</MoreLink>
        </Glass>
      </Section>

      <Section className="home-what">
        <SectionHeading center eyebrow={homeWhatWeDo.eyebrow} title={homeWhatWeDo.title} />
        <ul className="grid" role="list">
          {homeWhatWeDo.tiles.map((t) => (
            <li key={t.id} data-reveal="">
              <Link to={t.to} className="glass card spotlight home-tile">
                <span className="kicker">{t.kicker}</span>
                <h3 className="h3">{t.title}</h3>
                <span className="card__body">{t.body}</span>
                <span className="home-tile__more">
                  {homeWhatWeDo.linkLabel}{' '}
                  <span className="chevron" aria-hidden="true">
                    ›
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="gradient-panel split" data-reveal="">
          <div>
            <p className="eyebrow">{homeGemach.eyebrow}</p>
            <h2 className="h2 home-gemach__title">{homeGemach.title}</h2>
          </div>
          <div>
            <p className="body">{homeGemach.body}</p>
            <div className="home-gemach__cta">
              <ButtonLink to={homeGemach.cta.to} variant="light">
                {homeGemach.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand title={homeCta.title} body={homeCta.body}>
        <ButtonLink to={homeCta.primary.to}>{homeCta.primary.label}</ButtonLink>
        {homeCta.secondary.map((l) => (
          <ButtonLink key={l.to} to={l.to} variant="secondary">
            {l.label}
          </ButtonLink>
        ))}
      </CtaBand>
    </div>
  );
}
