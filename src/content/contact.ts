/** Contact (service inquiry) page copy — from design/pages/Contact.dc.html. */
import type { ComponentProps } from 'react';
import type { Select, TextArea, TextField } from '../components/forms/Field';
import { serviceTitles } from './services';

export type TextFieldDef = ComponentProps<typeof TextField>;
export type TextAreaDef = ComponentProps<typeof TextArea>;
export type SelectDef = ComponentProps<typeof Select>;

/** Short privacy note rendered under every form: `{before}<Link to="/privacy">{linkLabel}</Link>{after}` */
export interface PrivacyNote {
  before: string;
  linkLabel: string;
  after: string;
}

export const contactHero = {
  eyebrow: 'Service Inquiry',
  title: 'Explore our services and get in touch.',
  lede: 'Let us know which service you’re interested in and how we can help — we’ll get back to you as soon as possible.',
} as const;

export const contactFields = {
  firstName: { name: 'first_name', label: 'First name', required: true, autoComplete: 'given-name' },
  lastName: { name: 'last_name', label: 'Last name', required: true, autoComplete: 'family-name' },
  email: { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  phone: { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
} satisfies Record<string, TextFieldDef>;

export const contactService: SelectDef = {
  name: 'service',
  label: 'Service of interest',
  required: true,
  wide: true,
  placeholder: 'Choose a service',
  options: [...serviceTitles, 'Something else'],
};

export const contactMessage: TextAreaDef = {
  name: 'message',
  label: 'Tell us more about what you need',
  rows: 5,
};

export const contactForm = {
  label: 'Service inquiry',
  submitLabel: 'Send request',
  successTitle: 'Thank you — your request is in.',
  successMessage: 'We’ll get back to you as soon as possible.',
} as const;

export const contactPrivacy: PrivacyNote = {
  before: 'We use the details you share only to respond to your inquiry. See our ',
  linkLabel: 'Privacy Policy',
  after: '.',
};
