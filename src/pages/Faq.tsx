import { Link } from 'react-router';
import { ButtonLink, CtaBand, Hero, Section } from '../components/ui';
import { faqCta, faqGroups, faqHero } from '../content/faq';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/faq.css';

const faqJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer.join(' ') },
    })),
  ),
};

export const meta: PageMeta = {
  path: '/faq',
  title: 'FAQ — Gemach, Giving & Payments | Liberté Globale',
  description:
    'Answers about Liberté Globale: our holding-company structure, gifts and taxes, interest-free Gemach loans, the payments waitlist and how we use your data.',
  jsonLd: [faqJsonLd],
};

export default function FaqPage() {
  return (
    <>
      <Hero eyebrow={faqHero.eyebrow} title={faqHero.title} lede={faqHero.lede} />

      <Section narrow className="faq-page">
        <nav className="faq-page__jump" aria-label="FAQ topics">
          <ul role="list" className="pill-list">
            {faqGroups.map((g) => (
              <li key={g.id}>
                <a className="pill" href={`#${g.id}`}>
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {faqGroups.map((group) => (
          <section key={group.id} id={group.id} className="faq-page__group" aria-labelledby={`${group.id}-title`}>
            <h2 id={`${group.id}-title`} className="faq-page__group-title">
              {group.title}
            </h2>
            <div className="faq">
              {group.items.map((item) => (
                <details key={item.id} id={item.id} className="glass">
                  <summary>{item.question}</summary>
                  <div className="faq__answer">
                    {item.answer.map((p) => (
                      <p key={p.slice(0, 32)} className="body">
                        {p}
                      </p>
                    ))}
                    {item.link ? (
                      <p className="faq-page__link">
                        <Link to={item.link.to}>
                          {item.link.label}{' '}
                          <span className="chevron" aria-hidden="true">
                            ›
                          </span>
                        </Link>
                      </p>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </Section>

      <CtaBand title={faqCta.title} body={faqCta.body}>
        <ButtonLink to={faqCta.primary.to}>{faqCta.primary.label}</ButtonLink>
        <ButtonLink to={faqCta.secondary.to} variant="secondary">
          {faqCta.secondary.label}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
