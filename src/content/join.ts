/** Join the Village page copy — from design/pages/Join.dc.html. */
import type { PrivacyNote, TextAreaDef, TextFieldDef } from './contact';

export const joinHero = {
  eyebrow: 'Join the Village',
  title: 'We share in your vision.',
  lede: 'Connecting extraordinary ordinary people and their companies around the globe. Tell us about yourself and we’ll keep you close to the journey.',
} as const;

/**
 * The design marks Country, Address, City, State and ZIP as required. Per the privacy review
 * (docs/research.md §11.5) only name, email and country are required; the street address is optional.
 * TODO(verify): owner to confirm which address fields are actually needed.
 */
export const joinFields: TextFieldDef[] = [
  { name: 'first_name', label: 'First name', required: true, autoComplete: 'given-name' },
  { name: 'last_name', label: 'Last name', required: true, autoComplete: 'family-name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Telephone', type: 'tel', autoComplete: 'tel' },
  { name: 'country', label: 'Country / Region', required: true, autoComplete: 'country-name', wide: true },
  { name: 'address', label: 'Address', autoComplete: 'street-address', wide: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State', autoComplete: 'address-level1' },
  { name: 'postal_code', label: 'ZIP / Postal code', autoComplete: 'postal-code' },
];

export const joinBackground: TextAreaDef = {
  name: 'background',
  label: 'Share your professional background',
  rows: 4,
};

export const joinConsent = {
  name: 'consent',
  label: 'I agree that Liberté Globale may email me updates about the Virtual Village. I can unsubscribe at any time.',
  required: true,
} as const;

export const joinForm = {
  label: 'Join the Village',
  submitLabel: 'Join the Village',
  successTitle: 'Welcome to the Village.',
  successMessage: 'Thank you for sharing your vision with us. We’ll keep you close to the journey.',
} as const;

export const joinPrivacy: PrivacyNote = {
  before: 'We use your details to keep you informed about the Village and never sell them. See our ',
  linkLabel: 'Privacy Policy',
  after: '.',
};
