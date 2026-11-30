import { Link } from 'react-router';
import { Hero, Section } from '../components/ui';
import { privacy as doc } from '../content/privacy';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/legal.css';

export const meta: PageMeta = {
  path: '/privacy',
  title: 'Privacy Policy | Liberté Globale',
  description:
    'How Liberté Globale handles information sent through our forms: what we collect, why, who sees it, how long we keep it and your privacy rights.',
};

export default function PrivacyPage() {
  return (
    <>
      <Hero eyebrow={doc.eyebrow} title={doc.title} lede={doc.lede}>
        <p className="legal__updated">
          Last updated: <time dateTime={doc.lastUpdatedIso}>{doc.lastUpdated}</time>
        </p>
      </Hero>

      <Section narrow className="legal">
        <p className="notice legal__review">{doc.reviewNote}</p>

        <nav className="glass legal__toc" aria-labelledby="privacy-toc-title">
          <p id="privacy-toc-title" className="legal__toc-title">
            On this page
          </p>
          <ol role="list" className="legal__toc-list">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose legal__body">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="legal__section">
              <h2 id={`${s.id}-h`}>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              {s.list ? (
                <ul>
                  {s.list.map((item) => (
                    <li key={item.text.slice(0, 40)}>
                      {item.term ? <strong>{item.term}</strong> : null} {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.after?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              {s.link ? (
                <p>
                  <Link to={s.link.to}>
                    {s.link.label} <span aria-hidden="true">›</span>
                  </Link>
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
