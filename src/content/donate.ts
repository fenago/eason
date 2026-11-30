/**
 * Donate page copy — from design/pages/Donate.dc.html and docs/research.md §7.4.
 * No payment processor exists yet, so the design's checkout widget is replaced by a pledge form.
 * TODO(verify): the recipient entity, its tax status and charitable-solicitation registrations must be
 * confirmed before accepting gifts (docs/research.md §11.4).
 */
import type { PrivacyNote, SelectDef, TextAreaDef, TextFieldDef } from './contact';

export const donateHero = {
  eyebrow: 'Local Dreams, Global Realities',
  title: 'Contribute to your Virtual Village.',
  paragraphs: [
    'Your contributions directly support our mission to perform the investigative research and build the organizational infrastructure needed to ignite the growth of extraordinary ordinary businesses and improve conditions within diverse communities — the “Virtual Village” — using the owned companies, affiliates, joint ventures and partnerships of Liberté Globale Holdings (LGH). We seek to “construct the superhighway” connecting financial institutions and corporate partners in a way that “turns local dreams into global realities.”',
    'We will use your contributions to evaluate and resolve the critical social and economic challenges within the Virtual Village by identifying the essential resources required to realize this strategic vision. We seek to engage existing organizations and build new institutions that join together to form the connected highways the village needs.',
  ],
  uses: [
    'Research and organizational infrastructure for the Virtual Village',
    'Access to housing, nutrition, vocational training, technology and careers',
    'Rigorous program, project and performance management',
    'Strict oversight of the ecological results of business activity',
  ],
} as const;

export const donatePanel = {
  title: 'Make a donation',
  intro: 'Change starts with people like you. Together, we can do more.',
  goalLabel: 'Fundraising goal',
  /** TODO(verify): confirm what the $10M goal funds (docs/research.md §13 q12). */
  goalValue: '$10,000,000',
  comingSoon:
    'Online card giving is coming soon. Tell us what you’d like to give below and our team will follow up by email with giving instructions. A pledge is not a payment — nothing is charged today.',
  /** TODO(verify): replace with the confirmed recipient entity and deductibility statement. */
  taxNote: 'Tax-deductibility depends on the receiving entity’s status; we will confirm before you give.',
} as const;

export const pledgeFields = {
  name: { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  email: { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
} satisfies Record<string, TextFieldDef>;

/** Preset amounts and frequencies offered on the original site (docs/research.md §7.4). */
export const pledgeAmount: SelectDef = {
  name: 'amount',
  label: 'Intended amount',
  required: true,
  placeholder: 'Choose an amount',
  options: ['$25', '$50', '$100', '$250', '$500', '$1,000', 'Other (tell us below)'],
};

export const pledgeFrequency: SelectDef = {
  name: 'frequency',
  label: 'Frequency',
  required: true,
  placeholder: 'Choose one',
  options: ['One time', 'Monthly'],
};

export const pledgeMessage: TextAreaDef = {
  name: 'message',
  label: 'Message (optional)',
  rows: 3,
  maxLength: 1000,
};

export const pledgeConsent = {
  name: 'consent',
  label: 'I understand this is a pledge, not a payment, and agree to be contacted by email with giving instructions.',
  required: true,
} as const;

export const pledgeForm = {
  label: 'Donation pledge',
  submitLabel: 'Send my pledge',
  successTitle: 'Thank you for your pledge.',
  successMessage: 'Our team will follow up by email with giving instructions. Nothing has been charged.',
} as const;

export const donatePrivacy: PrivacyNote = {
  before: 'We use your details only to follow up on your pledge. See our ',
  linkLabel: 'Privacy Policy',
  after: '.',
};

export const advisoryNote = {
  lead: 'Advisory Board.',
  body: 'Liberté Globale Holdings is in the process of appointing its Advisory Board.',
  linkLabel: 'See leadership',
  to: '/leadership',
} as const;
