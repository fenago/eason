import { Link } from 'react-router';
import { ButtonLink, CtaBand, Glass, Hero, Section, SectionHeading } from '../components/ui';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Checkbox, Select, TextArea, TextField } from '../components/forms/Field';
import { events, eventsCta, eventsExpect, eventsForm, eventsHero, eventsIntro } from '../content/events';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/events.css';

export const meta: PageMeta = {
  path: '/events',
  title: 'Events & Town Halls | Liberté Globale',
  description:
    'The first Liberté Globale Advisory Board convening is planned for January 2027 (virtual), with village town halls to follow. Save your seat for the details.',
};

export default function EventsPage() {
  return (
    <>
      <Hero eyebrow={eventsHero.eyebrow} title={eventsHero.title} lede={eventsHero.lede}>
        <div className="btn-row btn-row--center">
          <a className="btn btn--primary" href={`#${eventsForm.id}`}>
            Save my seat
          </a>
        </div>
      </Hero>

      <Section>
        <SectionHeading eyebrow={eventsIntro.eyebrow} title={eventsIntro.title} lede={eventsIntro.lede} />
        <ul role="list" className="grid grid--2 events__list">
          {events.map((e) => (
            <Glass as="li" key={e.id} className="card events__card">
              <p>
                <span className="pill">{e.kind}</span>
              </p>
              <h3 className="card__title" id={e.id}>
                {e.title}
              </h3>
              <dl className="events__meta">
                <div>
                  <dt>When</dt>
                  <dd>{e.when}</dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>{e.where}</dd>
                </div>
              </dl>
              <p className="card__body">{e.body}</p>
            </Glass>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow={eventsExpect.eyebrow} title={eventsExpect.title} />
        <ul role="list" className="grid events__expect">
          {eventsExpect.items.map((i) => (
            <Glass as="li" key={i.title} className="card">
              <h3 className="card__title">{i.title}</h3>
              <p className="card__body">{i.body}</p>
            </Glass>
          ))}
        </ul>
      </Section>

      <Section narrow id={eventsForm.id} className="events__rsvp">
        <SectionHeading eyebrow={eventsForm.eyebrow} title={eventsForm.title} lede={eventsForm.lede} />
        <NetlifyForm
          name="event-rsvp"
          label="Event RSVP and notification"
          submitLabel={eventsForm.submitLabel}
          successTitle={eventsForm.successTitle}
          successMessage={eventsForm.successMessage}
        >
          <TextField label="Full name" name="name" autoComplete="name" required />
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <Select label="Event" name="event" options={eventsForm.options} required wide />
          <TextArea label="Questions you would like answered (optional)" name="questions" rows={4} maxLength={2000} />
          <Checkbox name="updates" label={eventsForm.updatesLabel} />
          <p className="field--wide small muted">
            {eventsForm.privacyNote} See our <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </NetlifyForm>
      </Section>

      <CtaBand title={eventsCta.title} body={eventsCta.body}>
        <ButtonLink to={eventsCta.primary.to}>{eventsCta.primary.label}</ButtonLink>
        <ButtonLink to={eventsCta.secondary.to} variant="secondary">
          {eventsCta.secondary.label}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
