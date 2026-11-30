import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { CountUp } from './motion/CountUp';
import { SplitWords } from './motion/SplitWords';

export function Section({ children, className, id, narrow }: { children: ReactNode; className?: string; id?: string; narrow?: boolean }) {
  return (
    <section id={id} className={`section ${narrow ? 'section--narrow' : ''} ${className ?? ''}`.trim()}>
      {children}
    </section>
  );
}

/**
 * Page hero: eyebrow + single H1 + lede. Every page uses exactly one.
 * `revealTitle` (string titles only; max one per site section — it is the page's one "showy" effect) renders
 * the word-by-word reveal: the H1 keeps the full text as its accessible name and its text content.
 */
export function Hero({
  eyebrow,
  title,
  lede,
  children,
  center = true,
  revealTitle = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  center?: boolean;
  revealTitle?: boolean;
}) {
  const split = revealTitle && typeof title === 'string';
  return (
    <section className={`hero ${center ? 'hero--center' : ''} ${split ? 'hero--reveal' : ''}`.trim()}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      {split ? (
        <h1 className="hero__title" aria-label={title}>
          <SplitWords text={title} />
        </h1>
      ) : (
        <h1 className="hero__title">{title}</h1>
      )}
      {lede ? <p className="hero__lede">{lede}</p> : null}
      {children}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lede, center }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; center?: boolean }) {
  return (
    <div className={`section-heading ${center ? 'section-heading--center' : ''}`} data-reveal="">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="h2">{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}

/**
 * Frosted-glass surface. No `style` prop: the CSP forbids inline styles — use classes.
 * `reveal`: fades up once when scrolled into view (after hydration only). `spotlight`: soft cursor-follow
 * highlight on mouse hover. Both are no-ops for reduced motion, touch and no-JS.
 */
export function Glass({
  children,
  className,
  as: Tag = 'div',
  reveal = false,
  spotlight = false,
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'aside' | 'li';
  reveal?: boolean;
  spotlight?: boolean;
}) {
  return (
    <Tag className={`glass ${spotlight ? 'spotlight' : ''} ${className ?? ''}`.replace(/\s+/g, ' ').trim()} data-reveal={reveal ? '' : undefined}>
      {children}
    </Tag>
  );
}

type BtnVariant = 'primary' | 'secondary' | 'light';

/** A trailing "›" in a label becomes a decorative chevron that nudges on hover (and is not read aloud). */
function withChevron(children: ReactNode): ReactNode {
  if (typeof children !== 'string' || !/\s›$/.test(children)) return children;
  return (
    <>
      {children.replace(/\s›$/, '')}{' '}
      <span className="chevron" aria-hidden="true">
        ›
      </span>
    </>
  );
}

export function ButtonLink({ to, children, variant = 'primary' }: { to: string; children: ReactNode; variant?: BtnVariant }) {
  const cls = `btn btn--${variant}`;
  const label = withChevron(children);
  if (/^https?:\/\//.test(to)) {
    return (
      <a className={cls} href={to} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link className={cls} to={to}>
      {label}
    </Link>
  );
}

export function ButtonRow({ children, center }: { children: ReactNode; center?: boolean }) {
  return <div className={`btn-row ${center ? 'btn-row--center' : ''}`}>{children}</div>;
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="more-link" to={to}>
      {children}{' '}
      <span className="chevron" aria-hidden="true">
        ›
      </span>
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
        <li key={s.text} className="glass stat" data-reveal="">
          <p className="stat__big">
            <CountUp value={s.big} />
          </p>
          <p className="stat__text">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, body, children }: { title: ReactNode; body?: ReactNode; children: ReactNode }) {
  return (
    <Section className="cta-band">
      <div data-reveal="">
        <h2 className="h2">{title}</h2>
        {body ? <p className="lede">{body}</p> : null}
        <ButtonRow center>{children}</ButtonRow>
      </div>
    </Section>
  );
}
