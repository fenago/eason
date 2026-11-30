/**
 * Bank & Payments "coming soon" copy. Source: docs/research.md §4 (entity 3), §7.3, §10, §11.1.
 * COMPLIANCE: CF-1 publishing the proposed name "The Bank of the United States" follows the owner brief for this page;
 *   counsel must clear it before launch, or replace it with "a proposed community bank" in bankNotice and the FAQ.
 * COMPLIANCE: CF-2 no FDIC/insured/"safe" language; CF-6 payments app is a future vision only; CF-9 waitlist creates no account.
 * Compliance notes:
 * - Liberté Globale is NOT a bank, takes NO deposits, nothing is FDIC-insured (12 CFR Part 328).
 * - "The Bank of the United States" is a PROPOSED name, subject to regulatory approval and legal
 *   review of the name (18 U.S.C. § 709). TODO(verify): counsel sign-off before launch (research §13 Q3).
 * - Any card or payments product would need licensed partners (money transmission, partner-bank disclosures).
 * - No "dollar circulation" statistics: the popular figures have no verifiable source (research §10).
 *   Impact reporting must use our own measured data.
 * - TODO(verify): BuyBlack.org — research found NO confirmed relationship. At most an intended /
 *   prospective partnership; do not use its name or logo without written permission (research §7.3, §11.6).
 *   Copy therefore says "community business directories" only.
 */

export const bankHero = {
  eyebrow: 'Bank & Payments · Coming soon',
  title: 'Keep our dollars working in the village.',
  lede: 'We are designing a community payments app and rewards card so everyday spending can strengthen the businesses we own and the neighborhoods we love.',
};

export const bankNotice = {
  title: 'Coming soon — not a bank',
  body: [
    'Liberté Globale is not a bank and does not accept deposits. No accounts, cards or payment services are available today, and joining the waitlist creates no account or obligation.',
    '“The Bank of the United States” is a proposed name for a future institution. It is subject to regulatory approval and legal review of the name, and it may change. Any future card or payment product would be offered through properly licensed partners, with full disclosures before you sign up.',
  ],
};

export const bankVision = {
  eyebrow: 'The vision',
  title: 'Circulation, not extraction.',
  lede: 'When a dollar is spent with a neighbor-owned business, it can be earned, saved and spent again close to home. We want to make that the easy choice — every day, for every purchase.',
};

export interface BankFeature {
  title: string;
  body: string;
  status: string;
}

export const bankFeatures: BankFeature[] = [
  {
    title: 'Community payments app',
    body: 'Pay, get paid and discover member-owned businesses in one place — designed so supporting the village takes no extra effort.',
    status: 'In design',
  },
  {
    title: 'Rewards that circulate',
    body: 'A planned card rewards program that gives back when you shop with participating community businesses, so loyalty builds ownership.',
    status: 'Planned',
  },
  {
    title: 'Directory partnerships',
    body: 'We intend to partner with community business directories so members can find, review and choose local, member-owned businesses.',
    status: 'Exploring',
  },
  {
    title: 'Tools for business owners',
    body: 'Ways for member-owned businesses to accept payments, reach new customers and, in time, access the credit and treasury services they need to grow.',
    status: 'Planned',
  },
  {
    title: 'Measured impact',
    body: 'Once the app is live, we plan to report how money moves through participating businesses — using our own measured data, not borrowed statistics.',
    status: 'Planned',
  },
];

export const bankWhy = {
  eyebrow: 'Why it matters',
  title: 'Group economics, made simple.',
  paragraphs: [
    'Communities have long pooled their resources to build what no one could build alone — through mutual aid societies, cooperatives, credit unions and the quiet decision to buy from one another. That is how ownership grows, and how a legacy is passed from one generation to the next.',
    'A payments app is a modern tool for the same purpose. It makes it easier to find the businesses we own, reward the choice to support them and see, over time, what that choice adds up to.',
  ],
};

export interface BankStep {
  title: string;
  body: string;
}

export const bankPath: BankStep[] = [
  { title: 'Listen', body: 'Grow the waitlist and learn what members and business owners actually need from a payments tool.' },
  { title: 'Partner', body: 'Work with licensed financial partners and community business directories that share our values.' },
  { title: 'Launch with care', body: 'Launch only with the required approvals in place and clear, complete disclosures for every product.' },
];

export const bankForm = {
  id: 'waitlist',
  eyebrow: 'Join the waitlist',
  title: 'Be first to know.',
  lede: 'Add your name and tell us what you would use. Your answers help shape what we build first.',
  submitLabel: 'Join the waitlist',
  successTitle: 'You’re on the waitlist.',
  successMessage: 'Thank you for building with us. We will share progress and let you know when there is something to try. Joining does not open an account.',
  roles: ['A consumer', 'A business owner', 'Both'],
  interests: [
    'Community payments app',
    'Card rewards',
    'Listing my business in a community directory',
    'Accepting payments as a business',
    'Future banking and credit services',
    'Partnering on the platform',
  ],
  consentLabel:
    'I understand that joining the waitlist does not open an account, that Liberté Globale is not a bank and does not accept deposits, and that I may be contacted about this project as described in the',
  privacyNote: 'We use your answers only to plan the platform and to send you waitlist updates. Unsubscribe anytime.',
} as const;

export const bankCta = {
  title: 'Own a business in the village?',
  body: 'Tell us about it. Early conversations with business owners will shape how the app and directory partnerships work.',
  primary: { label: 'Contact us', to: '/contact' },
  secondary: { label: 'Bank & Payments FAQ', to: '/faq' },
};
