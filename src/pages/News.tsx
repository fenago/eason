import { Link } from 'react-router';
import { Glass, Hero, Section } from '../components/ui';
import { NewsletterForm } from '../components/forms/NewsletterForm';
import { articles, newsHero, newsNewsletter, type Article, type ArticleSection } from '../content/news';
import { SITE_NAME, absoluteUrl, type PageMeta } from '../lib/seo';
import '../styles/pages/news.css';

function wordCount(a: Article): number {
  const text = a.sections
    .flatMap((s) => [...(s.paragraphs ?? []), ...(s.list ?? []).map((l) => `${l.term ?? ''} ${l.text}`), ...(s.after ?? [])])
    .join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}

function readingTime(a: Article): string {
  return `${Math.max(1, Math.round(wordCount(a) / 220))} min read`;
}

const blogJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `News & Insights — ${SITE_NAME}`,
  url: absoluteUrl('/news'),
  blogPost: articles.map((a) => ({
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.dek,
    datePublished: a.published,
    url: absoluteUrl(`/news#${a.id}`),
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: SITE_NAME },
  })),
};

export const meta: PageMeta = {
  path: '/news',
  title: 'News & Insights | Liberté Globale',
  description:
    'Plain-spoken guides for entrepreneurs and families: interest-free Gemach lending, compassionate capitalism and six steps to get your business capital-ready.',
  jsonLd: [blogJsonLd],
};

function SectionBody({ section }: { section: ArticleSection }) {
  const ListTag = section.ordered ? 'ol' : 'ul';
  return (
    <>
      {section.heading ? <h3>{section.heading}</h3> : null}
      {section.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
      {section.list ? (
        <ListTag className={section.ordered ? 'news__steps' : undefined}>
          {section.list.map((item) => (
            <li key={item.text.slice(0, 32)}>
              {item.term ? <strong>{item.term}</strong> : null} {item.text}
            </li>
          ))}
        </ListTag>
      ) : null}
      {section.after?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
    </>
  );
}

export default function NewsPage() {
  return (
    <>
      <Hero eyebrow={newsHero.eyebrow} title={newsHero.title} lede={newsHero.lede} />

      <Section className="news__index">
        <h2 className="visually-hidden">Latest articles</h2>
        <ul role="list" className="grid news__cards">
          {articles.map((a) => (
            <li key={a.id}>
              <a className="glass card news__card" href={`#${a.id}`}>
                <p className="kicker">{a.topic}</p>
                <p className="card__title">{a.title}</p>
                <p className="card__body">{a.dek}</p>
                <p className="news__byline">
                  {a.author} · {readingTime(a)}
                </p>
                <span className="more-link">
                  Read the article <span aria-hidden="true">›</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {articles.map((a) => (
        <Section narrow key={a.id} className="news__article-wrap">
          <Glass as="article" className="glass--xl news__article">
            <header className="news__header">
              <p className="kicker">{a.topic}</p>
              <h2 id={a.id} className="news__title">
                {a.title}
              </h2>
              <p className="lede">{a.dek}</p>
              <p className="news__byline">
                By {a.author} · <time dateTime={a.published}>{a.publishedLabel}</time> · {readingTime(a)}
              </p>
            </header>
            <div className="prose news__prose">
              {a.sections.map((s, i) => (
                <SectionBody key={s.heading ?? `section-${i}`} section={s} />
              ))}
            </div>
            <footer className="news__footer">
              {a.related ? (
                <Link className="more-link" to={a.related.to}>
                  {a.related.label} <span aria-hidden="true">›</span>
                </Link>
              ) : null}
              <a className="news__top" href="#main">
                Back to top
              </a>
            </footer>
          </Glass>
        </Section>
      ))}

      <Section narrow className="news__newsletter">
        <Glass className="glass--xl">
          <p className="eyebrow">{newsNewsletter.eyebrow}</p>
          <h2 className="h2">{newsNewsletter.title}</h2>
          <p className="lede">{newsNewsletter.body}</p>
          <NewsletterForm />
          <p className="small muted news__privacy">
            We use your email only to send these updates. See our <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </Glass>
      </Section>
    </>
  );
}
