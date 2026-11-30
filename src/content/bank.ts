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
  title: 'Bank, shop and pay — all in the village.',
  lede: 'We are designing one app where you can send money, shop community-owned businesses and earn rewards — so the capital we spend comes back around to build what we own.',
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
  title: 'Where you bank is where you shop.',
  lede: 'Retail banking that stands apart on payments: person-to-person payments as easy as the apps you already know, inside a single app that also connects you to a directory of diverse, community-owned businesses. Every purchase becomes a chance to recycle capital back into the village.',
};

export interface BankLoopStep {
  title: string;
  body: string;
}

/** Owner-directed framing: Pay → Shop the village → Earn rewards → Capital recirculates. */
export const bankLoopIntro = {
  eyebrow: 'How it is designed to work',
  title: 'Pay. Shop. Earn. Recirculate.',
};

export const bankLoop: BankLoopStep[] = [
  { title: 'Pay', body: 'Send and receive money person to person — splitting a bill, paying a neighbor, getting paid for your work — in an app designed to be simple and dependable.' },
  { title: 'Shop the village', body: 'Find and buy from community-owned businesses through a built-in directory, right where you already manage your money.' },
  { title: 'Earn rewards', body: 'The same merchant network powers a planned rewards credit card, so shopping with community businesses gives something back to you.' },
  { title: 'Capital recirculates', body: 'Spending, rewards and growth stay connected to the businesses we own — recycling capital through the village instead of letting it leave.' },
];

export interface BankFeature {
  title: string;
  body: string;
  status: string;
}

// COMPLIANCE: CF-6 every feature is a future plan; no "send money now" or availability claims.
export const bankFeatures: BankFeature[] = [
  {
    title: 'Person-to-person payments',
    body: 'The heart of the app: fast, familiar peer-to-peer payments, built with the needs of community members and small business owners in mind.',
    status: 'In design',
  },
  {
    title: 'Shop-where-you-bank marketplace',
    body: 'A single app where you manage money and shop a directory of diverse, community-owned businesses — no extra searching required.',
    status: 'In design',
  },
  {
    title: 'Rewards credit card',
    body: 'A planned card whose rewards are powered by the same community merchant network, so loyalty builds ownership.',
    status: 'Planned',
  },
  {
    // TODO(verify): BuyBlack.org — no confirmed relationship; do not name until the owner confirms a written agreement.
    title: 'Community business directory partners',
    body: 'We intend to work with community business directory partners so members can find, review and choose local, community-owned businesses.',
    status: 'Exploring',
  },
  {
    title: 'Tools for business owners',
    body: 'Ways for community-owned businesses to get listed, accept payments, reach new customers and, in time, access the credit and treasury services they need to grow.',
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
    'A single app for paying, shopping and rewards is a modern tool for the same purpose. It makes it easier to find the businesses we own, rewards the choice to support them and lets us see, over time, what that choice adds up to.',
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
    'Person-to-person (P2P) payments',
    'A shop-where-you-bank marketplace',
    'A rewards credit card',
    'Listing my business in the directory',
    'Accepting payments as a business',
    'Future banking and credit services',
  ],
  consentLabel:
    'I understand that joining the waitlist does not open an account, that Liberté Globale is not a bank and does not accept deposits, and that I may be contacted about this project as described in the',
  privacyNote: 'We use your answers only to plan the platform and to send you waitlist updates. Unsubscribe anytime.',
} as const;

export const bankCta = {
  title: 'Own a business in the village?',
  body: 'Tell us about it. Early conversations with business owners will shape how the marketplace, rewards and directory partnerships work.',
  primary: { label: 'Contact us', to: '/contact' },
  secondary: { label: 'Bank & Payments FAQ', to: '/faq' },
};
