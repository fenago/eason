import { ButtonLink, Glass, Hero, Section, SectionHeading } from '../components/ui';
import { MediaVideo, VideoFacade } from '../components/Media';
import { founderVideo, founderVideoCopy, visionEarthVideo } from '../content/media';
import { visionHero, visionLetter, visionProclamation, visionQualities } from '../content/vision';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/vision.css';

export const meta: PageMeta = {
  ogImage: '/og/vision.png',
  path: '/vision',
  title: 'Our Vision — Compassionate Capitalism | Liberté Globale',
  description:
    'Our vision: compassionate capitalism and community development finance that give extraordinary ordinary businesses the growth capital and advice to thrive.',
};

export default function VisionPage() {
  return (
    <div className="page-vision">
      <Hero center={false} eyebrow={visionHero.eyebrow} title={visionHero.title} />

      <Section className="section--flush-top">
        <Glass className="glass--xl vision-letter">
          <p>{visionLetter.paragraphs[0]}</p>
          <div className="vision-letter__col">
            <VideoFacade video={founderVideo} label={founderVideoCopy.label} duration={founderVideoCopy.duration} className="vision-letter__video" />
            {visionLetter.paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <p className="vision-letter__sig">{visionLetter.signature}</p>
            <div>
              <ButtonLink to={visionLetter.cta.to}>{visionLetter.cta.label}</ButtonLink>
            </div>
          </div>
        </Glass>
      </Section>

      <Section className="section--loose-top">
        <SectionHeading center eyebrow={visionQualities.eyebrow} title={visionQualities.title} />
        <ul className="grid grid--4" role="list">
          {visionQualities.items.map((q) => (
            <li key={q.id} className="glass card spotlight" data-reveal="">
              <h3 className="card__title">{q.title}</h3>
              <p className="card__body">{q.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="section--loose-top section--end">
        <MediaVideo video={visionEarthVideo} label={visionEarthVideo.pauseLabel} className="media-lead vision-earth" />
        <Glass className="glass--xl" reveal>
          <p className="eyebrow">{visionProclamation.eyebrow}</p>
          <h2 className="h2 vision-proc__title">{visionProclamation.title}</h2>
          <p className="lede vision-proc__lede">{visionProclamation.lede}</p>
          <ol className="vision-proc__list" role="list">
            {visionProclamation.items.map((item) => (
              <li key={item.n} className="vision-proc__item">
                <span className="vision-proc__num" aria-hidden="true">
                  {item.n}
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </Glass>
      </Section>
    </div>
  );
}
