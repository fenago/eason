import { useId } from 'react';
import { Link } from 'react-router';
import { Hero } from '../components/ui';
import { Picture } from '../components/Media';
import { donateImage, mediaCaptions } from '../content/media';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Checkbox, Select, TextArea, TextField } from '../components/forms/Field';
import {
  advisoryNote,
  donateHero,
  donatePanel,
  donatePrivacy,
  pledgeAmount,
  pledgeConsent,
  pledgeFields,
  pledgeForm,
  pledgeFrequency,
  pledgeMessage,
} from '../content/donate';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/donate.css';

export const meta: PageMeta = {
  ogImage: '/og/donate.png',
  path: '/donate',
  title: 'Donate to the Virtual Village | Liberté Globale',
  description:
    'Pledge support for community development finance: research and infrastructure for minority business capital, housing, training and careers. Goal: $10 million.',
};

function CheckIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" className="pg-donate__check">
      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DonatePage() {
  const panelTitleId = useId();
  return (
    <div className="pg-donate">
      <div className="pg-donate__layout">
        <Hero eyebrow={donateHero.eyebrow} title={donateHero.title} center={false}>
          <div className="pg-donate__copy">
            {donateHero.paragraphs.map((p) => (
              <p key={p} className="body">
                {p}
              </p>
            ))}
          </div>
          <ul role="list" className="pg-donate__uses">
            {donateHero.uses.map((u) => (
              <li key={u}>
                <CheckIcon />
                <span>{u}</span>
              </li>
            ))}
          </ul>
          <figure className="media-frame pg-donate__visual">
            <Picture image={donateImage} sizes="(min-width: 1180px) 620px, (min-width: 961px) 52vw, calc(100vw - 48px)" />
            <span className="media-scrim" aria-hidden="true" />
            <figcaption className="media-chip glass--dark media-band__caption">{mediaCaptions.donate}</figcaption>
          </figure>
        </Hero>

        <section aria-labelledby={panelTitleId} className="glass pg-donate__panel">
          <h2 id={panelTitleId} className="pg-donate__panel-title">
            {donatePanel.title}
          </h2>
          <p className="small muted pg-donate__intro">{donatePanel.intro}</p>
          <p className="pg-donate__goal">
            <span>{donatePanel.goalLabel}</span>
            <strong>{donatePanel.goalValue}</strong>
          </p>
          <p className="notice pg-donate__notice">{donatePanel.comingSoon}</p>
          <NetlifyForm
            name="donation-pledge"
            label={pledgeForm.label}
            submitLabel={pledgeForm.submitLabel}
            successTitle={pledgeForm.successTitle}
            successMessage={pledgeForm.successMessage}
            className="pg-donate__form"
          >
            <TextField {...pledgeFields.name} />
            <TextField {...pledgeFields.email} />
            <Select {...pledgeAmount} />
            <Select {...pledgeFrequency} />
            <TextArea {...pledgeMessage} />
            <Checkbox {...pledgeConsent} />
          </NetlifyForm>
          <p className="small muted pg-donate__fine">{donatePanel.taxNote}</p>
          <p className="small muted pg-donate__fine">
            {donatePrivacy.before}
            <Link to="/privacy">{donatePrivacy.linkLabel}</Link>
            {donatePrivacy.after}
          </p>
        </section>
      </div>

      <p className="glass pg-donate__advisory">
        <strong>{advisoryNote.lead}</strong> {advisoryNote.body}{' '}
        <Link to={advisoryNote.to}>
          {advisoryNote.linkLabel} <span aria-hidden="true">›</span>
        </Link>
      </p>
    </div>
  );
}
