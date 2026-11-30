import type { ReactNode } from 'react';
import { Link } from 'react-router';

export function Section({ children, className, id, narrow }: { children: ReactNode; className?: string; id?: string; narrow?: boolean }) {
  return (
    <section id={id} className={`section ${narrow ? 'section--narrow' : ''} ${className ?? ''}`.trim()}>
      {children}
    </section>
  );
}

/** Page hero: eyebrow + single H1 + lede. Every page uses exactly one. */
export function Hero({ eyebrow, title, lede, children, center = true }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <section className={`hero ${center ? 'hero--center' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="hero__title">{title}</h1>
      {lede ? <p className="hero__lede">{lede}</p> : null}
      {children}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lede, center }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; center?: boolean }) {
  return (
    <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="h2">{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}

/** Frosted-glass surface. No `style` prop: the CSP forbids inline styles — use classes. */
export function Glass({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'aside' | 'li' }) {
  return (
    <Tag className={`glass ${className ?? ''}`.trim()}>
      {children}
    </Tag>
  );
}

type BtnVariant = 'primary' | 'secondary' | 'light';

export function ButtonLink({ to, children, variant = 'primary' }: { to: string; children: ReactNode; variant?: BtnVariant }) {
  const cls = `btn btn--${variant}`;
  if (/^https?:\/\//.test(to)) {
    return (
      <a className={cls} href={to} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} to={to}>
      {children}
    </Link>
  );
}

export function ButtonRow({ children, center }: { children: ReactNode; center?: boolean }) {
  return <div className={`btn-row ${center ? 'btn-row--center' : ''}`}>{children}</div>;
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="more-link" to={to}>
      {children} <span aria-hidden="true">›</span>
    </Link>
  );
}

/** Decorative blurred color blobs from the design. */
export function Blobs({ variant = 'default' }: { variant?: 'default' | 'warm' | 'cool' }) {
  return (
    <div className={`blobs blobs--${variant}`} aria-hidden="true">
      <span className="blob blob--1" />
      <span className="blob blob--2" />
      <span className="blob blob--3" />
      <span className="blob blob--4" />
    </div>
  );
}

export function Stats({ items }: { items: { big: string; text: string }[] }) {
  return (
    <ul className="stats" role="list">
      {items.map((s) => (
        <li key={s.text} className="glass stat">
          <p className="stat__big">{s.big}</p>
          <p className="stat__text">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, body, children }: { title: ReactNode; body?: ReactNode; children: ReactNode }) {
  return (
    <Section className="cta-band">
      <h2 className="h2">{title}</h2>
      {body ? <p className="lede">{body}</p> : null}
      <ButtonRow center>{children}</ButtonRow>
    </Section>
  );
}
