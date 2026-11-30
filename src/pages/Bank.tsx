import { Link } from 'react-router';
import { ButtonLink, CtaBand, Glass, Hero, Section, SectionHeading } from '../components/ui';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Checkbox, Select, TextField } from '../components/forms/Field';
import { bankCta, bankFeatures, bankForm, bankHero, bankLoop, bankLoopIntro, bankNotice, bankPath, bankVision, bankWhy } from '../content/bank';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/bank.css';

export const meta: PageMeta = {
  ogImage: '/og/bank.png',
  path: '/bank',
  title: 'Bank & Payments — Coming Soon | Liberté Globale',
  description:
    'A planned app to pay, shop community-owned businesses and earn card rewards so capital recirculates in the village. Not a bank; no deposits. Join the waitlist.',
};

export default function BankPage() {
  return (
    <>
      <Hero eyebrow={bankHero.eyebrow} title={bankHero.title} lede={bankHero.lede}>
        <div className="btn-row btn-row--center">
          <a className="btn btn--primary" href={`#${bankForm.id}`}>
            Join the waitlist
          </a>
        </div>
      </Hero>

      <Section narrow className="bank__notice-wrap">
        <aside className="notice bank__notice" aria-labelledby="bank-notice-title">
          <p id="bank-notice-title" className="bank__notice-title">
            {bankNotice.title}
          </p>
          {bankNotice.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </aside>
      </Section>

      <Section>
        <SectionHeading eyebrow={bankVision.eyebrow} title={bankVision.title} lede={bankVision.lede} />
        <div className="bank__loop-wrap">
          <p className="eyebrow">{bankLoopIntro.eyebrow}</p>
          <h3 className="h3">{bankLoopIntro.title}</h3>
          <ol role="list" className="bank__loop">
            {bankLoop.map((s, i) => (
              <Glass as="li" key={s.title} className="card bank__loop-step">
                <p className="card__num">{String(i + 1).padStart(2, '0')}</p>
                <h4 className="card__title">{s.title}</h4>
                <p className="card__body">{s.body}</p>
              </Glass>
            ))}
          </ol>
        </div>
        <ul role="list" className="grid bank__features">
          {bankFeatures.map((f) => (
            <Glass as="li" key={f.title} className="card">
              <p>
                <span className="pill pill--muted">{f.status}</span>
              </p>
              <h3 className="card__title">{f.title}</h3>
              <p className="card__body">{f.body}</p>
            </Glass>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="gradient-panel bank__why">
          <p className="eyebrow">{bankWhy.eyebrow}</p>
          <h2 className="h2">{bankWhy.title}</h2>
          {bankWhy.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="lede">
              {p}
            </p>
          ))}
          <ol role="list" className="bank__path">
            {bankPath.map((s, i) => (
              <li key={s.title}>
                <p className="bank__path-num" aria-hidden="true">
                  {i + 1}
                </p>
                <h3 className="bank__path-title">{s.title}</h3>
                <p className="bank__path-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section narrow id={bankForm.id} className="bank__waitlist">
        <SectionHeading eyebrow={bankForm.eyebrow} title={bankForm.title} lede={bankForm.lede} />
        <NetlifyForm
          name="bank-waitlist"
          label="Bank and Payments waitlist"
          submitLabel={bankForm.submitLabel}
          successTitle={bankForm.successTitle}
          successMessage={bankForm.successMessage}
        >
          <TextField label="Full name" name="name" autoComplete="name" required />
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <TextField label="ZIP code" name="zip" autoComplete="postal-code" required hint="Helps us see where the village is growing." />
          <Select label="I am…" name="role" options={bankForm.roles} required />
          <TextField label="Business name (optional)" name="businessName" autoComplete="organization" wide />
          <fieldset className="field--wide bank__interests">
            <legend className="form__legend">I’m interested in</legend>
            {bankForm.interests.map((i) => (
              <Checkbox key={i} name="interests" value={i} label={i} />
            ))}
          </fieldset>
          <Checkbox
            name="consent"
            required
            label={
              <>
                {bankForm.consentLabel} <Link to="/privacy">Privacy Policy</Link>.
              </>
            }
          />
          <p className="field--wide small muted">
            {bankForm.privacyNote} See our <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </NetlifyForm>
      </Section>

      <CtaBand title={bankCta.title} body={bankCta.body}>
        <ButtonLink to={bankCta.primary.to}>{bankCta.primary.label}</ButtonLink>
        <ButtonLink to={bankCta.secondary.to} variant="secondary">
          {bankCta.secondary.label}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
