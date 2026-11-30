import { Link } from 'react-router';
import { ButtonLink, CtaBand, Glass, Hero, Section, SectionHeading } from '../components/ui';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Checkbox, Select, TextArea, TextField } from '../components/forms/Field';
import { gemachCta, gemachForm, gemachHero, gemachNotice, gemachSteps, gemachStepsIntro, gemachTradition, gemachValues } from '../content/gemach';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/gemach.css';

export const meta: PageMeta = {
  path: '/gemach',
  title: 'Gemach Interest-Free Loans | Liberté Globale',
  description:
    'The Gemach Cooperative: planned interest-free community lending rooted in acts of lovingkindness. Learn how it will work and submit an application of interest.',
};

export default function GemachPage() {
  return (
    <>
      <Hero eyebrow={gemachHero.eyebrow} title={gemachHero.title} lede={gemachHero.lede}>
        <div className="btn-row btn-row--center">
          <ButtonLink to={`#${gemachForm.id}`}>Submit an application of interest</ButtonLink>
        </div>
      </Hero>

      <Section narrow className="gemach__notice-wrap">
        <aside className="notice gemach__notice" aria-labelledby="gemach-notice-title">
          <p id="gemach-notice-title" className="gemach__notice-title">
            {gemachNotice.title}
          </p>
          {gemachNotice.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </aside>
      </Section>

      <Section>
        <div className="split gemach__tradition">
          <div>
            <p className="eyebrow">{gemachTradition.eyebrow}</p>
            <h2 className="h2">{gemachTradition.title}</h2>
          </div>
          <div>
            {gemachTradition.paragraphs.map((p) => (
              <p key={p.slice(0, 32)} className="body">
                {p}
              </p>
            ))}
          </div>
        </div>
        <ul role="list" className="grid gemach__values">
          {gemachValues.map((v) => (
            <Glass as="li" key={v.title} className="card">
              <h3 className="card__title">{v.title}</h3>
              <p className="card__body">{v.body}</p>
            </Glass>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow={gemachStepsIntro.eyebrow} title={gemachStepsIntro.title} lede={gemachStepsIntro.lede} />
        <ol role="list" className="grid grid--4 gemach__steps">
          {gemachSteps.map((s, i) => (
            <Glass as="li" key={s.title} className="card">
              <p className="card__num">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="card__title">{s.title}</h3>
              <p className="card__body">{s.body}</p>
            </Glass>
          ))}
        </ol>
      </Section>

      <Section narrow id={gemachForm.id} className="gemach__apply">
        <SectionHeading eyebrow={gemachForm.eyebrow} title={gemachForm.title} lede={gemachForm.lede} />
        <p className="notice gemach__form-notice">{gemachNotice.body[0]}</p>
        <NetlifyForm
          name="gemach-application"
          label="Gemach application of interest"
          submitLabel={gemachForm.submitLabel}
          successTitle={gemachForm.successTitle}
          successMessage={gemachForm.successMessage}
        >
          <h3 className="form__legend">About you</h3>
          <TextField label="First name" name="firstName" autoComplete="given-name" required />
          <TextField label="Last name" name="lastName" autoComplete="family-name" required />
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <TextField label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
          <TextField label="City" name="city" autoComplete="address-level2" required />
          <TextField label="State" name="state" autoComplete="address-level1" required hint="Helps us understand where the program is needed." />

          <h3 className="form__legend">Your request</h3>
          <Select label="Type of loan" name="loanType" options={gemachForm.loanTypes} required />
          <Select label="Amount you would request" name="amountRange" options={gemachForm.amounts} required hint="Loan sizes have not been set. This helps us plan and is not a promise of any amount." />
          <TextField label="Business name (if any)" name="businessName" autoComplete="organization" />
          <Select label="Business stage" name="businessStage" options={gemachForm.businessStages} required />
          <TextArea label="What would the loan be used for?" name="purpose" required rows={4} maxLength={2000} hint="For example: equipment, inventory, a certification, an emergency repair or a rent gap." />

          <h3 className="form__legend">Repayment &amp; community</h3>
          <Select label="Repayment timeline you have in mind" name="repaymentTimeline" options={gemachForm.timelines} required />
          <TextArea label="How would you repay?" name="repaymentPlan" required rows={4} maxLength={2000} hint="Tell us where repayment would come from — business revenue, wages or another source — and roughly how much per month feels manageable." />
          <TextArea label="References & community ties (optional)" name="references" rows={4} maxLength={2000} hint="People or groups who know you — a mentor, congregation, civic group, customer or fellow business owner. Names and how they know you are enough." />

          <h3 className="form__legend">Consent</h3>
          <p className="field--wide small gemach__sensitive">{gemachForm.sensitiveNote}</p>
          <Checkbox
            name="consent"
            required
            label={
              <>
                {gemachForm.consentLabel} <Link to="/privacy">Privacy Policy</Link>.
              </>
            }
          />
          <Checkbox name="updates" label={gemachForm.updatesLabel} />
          <p className="field--wide small muted">
            {gemachForm.privacyNote} See our <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms of Use</Link>.
          </p>
        </NetlifyForm>
      </Section>

      <CtaBand title={gemachCta.title} body={gemachCta.body}>
        <ButtonLink to={gemachCta.primary.to}>{gemachCta.primary.label}</ButtonLink>
        <ButtonLink to={gemachCta.secondary.to} variant="secondary">
          {gemachCta.secondary.label}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
