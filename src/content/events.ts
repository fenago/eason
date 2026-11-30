/**
 * Events copy. Source: docs/research.md §3 (Advisory Board "Soon To Be Announced"; "in the process of
 * appointing its Advisory Board"), design/notes/Feedback + Roadmap ("advisory board meeting and future town halls").
 * Compliance notes: no venues, speakers or attendees are confirmed; only the Advisory Board month (January 2027) and virtual format are known.
 * Owner brief (2026-11-30): the first Advisory Board convening is planned for January 2027, virtual; exact date to be confirmed.
 *   Do NOT name attendees or board members until announced.
 * TODO(verify): exact date/time (with timezone), how members can attend, and town-hall dates/formats.
 * No Event JSON-LD yet: add schema.org Event once an exact startDate is confirmed.
 */

export interface EventItem {
  id: string;
  kind: string;
  title: string;
  when: string;
  where: string;
  body: string;
}

export const eventsHero = {
  eyebrow: 'Events',
  title: 'Gather with the village.',
  lede: 'Meetings and town halls where members, neighbors and partners come together to shape what we build — and hold us to it.',
};

export const eventsIntro = {
  eyebrow: 'Upcoming',
  title: 'Save the date.',
  lede: 'Our first Advisory Board convening is planned for January 2027, with town halls to follow. Ask to be notified and we will email you as details are confirmed.',
};

export const events: EventItem[] = [
  {
    id: 'advisory-board-meeting',
    kind: 'Leadership',
    title: 'Advisory Board convening',
    when: 'January 2027 — exact date to be confirmed',
    where: 'Virtual',
    body: 'The first convening of the Liberté Globale Advisory Board is planned for January 2027. The board will help set priorities for the work ahead. Save your seat and we will share the confirmed date, time and how members of the village can follow along.',
  },
  {
    id: 'village-town-halls',
    kind: 'Community',
    title: 'Village town halls',
    when: 'Dates to be announced',
    where: 'Format and locations to be announced',
    body: 'Open conversations about the Gemach Cooperative, the Bank & Payments vision and the needs of business owners and families in your community. Bring your questions and your ideas — what we hear will help set our priorities.',
  },
];

export const eventsExpect = {
  eyebrow: 'What to expect',
  title: 'Built around your voice.',
  items: [
    { title: 'Honest updates', body: 'Where each program stands, what is next and what we still need to learn — no hype.' },
    { title: 'Room for questions', body: 'Time set aside for your questions. Send them ahead with your RSVP and we will do our best to answer.' },
    { title: 'Ways to take part', body: 'How to join the village, apply, volunteer your expertise or bring a conversation to your own community.' },
  ],
};

export const eventsForm = {
  id: 'rsvp',
  eyebrow: 'Save my seat',
  title: 'Save my seat — notify me.',
  lede: 'Choose an event and we will email you the details as soon as they are announced. Saving a seat is free and does not commit you to attend.',
  submitLabel: 'Save my seat',
  successTitle: 'You’re on the list.',
  successMessage: 'We will email you as soon as dates and details are announced.',
  options: ['Advisory Board convening (January 2027, virtual)', 'Village town halls', 'Any upcoming event'],
  privacyNote: 'We use your details only to send event information and answer your questions.',
  updatesLabel: 'Also send me occasional village updates. (Optional — unsubscribe anytime.)',
} as const;

export const eventsCta = {
  title: 'Bring a town hall to your community.',
  body: 'Lead a congregation, chamber, association or campus group? Tell us — we would welcome the conversation.',
  primary: { label: 'Contact us', to: '/contact' },
  secondary: { label: 'Join the Village', to: '/join' },
};
