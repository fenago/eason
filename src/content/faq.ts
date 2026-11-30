/**
 * FAQ copy. Source of truth: docs/research.md (§4, §7, §11, §13).
 * Compliance notes:
 * - Tax status of every entity is unconfirmed → never say or imply gifts are deductible.
 * - The Gemach Cooperative is not lending yet → applications are "applications of interest".
 * - "The Bank of the United States" is a proposed name only (18 U.S.C. § 709 concern) → not a bank, no deposits.
 * - No securities offer anywhere on the site.
 */

export interface FaqLink {
  label: string;
  to: string;
}

export interface FaqItem {
  id: string;
  question: string;
  /** Plain-text paragraphs (also used verbatim for FAQPage JSON-LD). */
  answer: string[];
  link?: FaqLink;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqHero = {
  eyebrow: 'Frequently asked questions',
  title: 'Straight answers for the village.',
  lede: 'Who we are, how the Gemach and the payments vision will work, what happens to your gift and your data — in plain English.',
};

export const faqGroups: FaqGroup[] = [
  {
    id: 'about',
    title: 'About Liberté Globale',
    items: [
      {
        id: 'nonprofit-or-company',
        question: 'Is Liberté Globale a nonprofit or a company?',
        answer: [
          'Liberté Globale Holdings is a financial services holding company. It is designed to sit at the center of a family of companies and affiliates — an advisory and investment banking arm, a merchant banking fund, a professional services firm, a proposed bank and The Gemach Cooperative, a planned charitable lending program — each built for a different stage of the journey from local dream to lasting enterprise.',
          // TODO(verify): legal names, states of formation, EINs and tax status of each entity (research.md §13 Q1–Q2).
          'Most of these affiliates are still being formed. We will publish each entity’s exact legal name and status — including tax-exempt status, where it applies — as each is confirmed. Until then, please do not assume that any part of Liberté Globale is a registered charity.',
        ],
        link: { label: 'Meet the companies', to: '/companies' },
      },
      {
        id: 'virtual-village',
        question: 'What is the Virtual Village?',
        answer: [
          'The Virtual Village is our name for the community we are building together: entrepreneurs, families, capital providers, advisers and workers connected so that value keeps circulating within a cohesive, flourishing local economy.',
          // TODO(verify): confirm with the owner exactly what joining includes.
          'It is group economics in practice — choosing one another’s businesses, sharing knowledge and building ownership that outlasts a single generation. Joining is free and puts you on the list for updates, events and new programs as they launch.',
        ],
        link: { label: 'Join the Village', to: '/join' },
      },
    ],
  },
  {
    id: 'giving',
    title: 'Giving',
    items: [
      {
        id: 'tax-deductible',
        question: 'Is my gift tax-deductible?',
        answer: [
          // TODO(verify): update only if and when an affiliate receives IRS tax-exempt recognition (research.md §11.4).
          // COMPLIANCE: NP-1 no deductibility claim until 501(c)(3) status, legal name and EIN are verified.
          'Please do not plan on a tax deduction for your gift. We have not confirmed tax-exempt status for Liberté Globale Holdings or any of its affiliates, and gifts to an organization that is not a qualified charity are generally not deductible.',
          'If that changes, we will say so plainly on the Donate page, name the organization that receives your gift and provide written acknowledgments. For advice about your own taxes, please speak with a qualified tax professional.',
        ],
        link: { label: 'How gifts are used', to: '/donate' },
      },
    ],
  },
  {
    id: 'gemach',
    title: 'Gemach loans',
    items: [
      {
        id: 'how-gemach-works',
        question: 'How do Gemach loans work?',
        answer: [
          'A gemach — short for gemilut chasadim, “acts of lovingkindness” — is a community fund rooted in Jewish tradition that lends money without interest. Borrowers repay over time, and each repayment is lent again to the next neighbor in need. Trust and accountability keep the circle turning.',
          // TODO(verify): program status, lending entity and licensing (research.md §11.2, §13 Q4).
          // COMPLIANCE: CF-3 "interest-free" assumes no interest AND no fees — confirm with the owner. CF-5 never "guaranteed".
          'The Gemach Cooperative is being built on that model for small business owners and individuals. It is not making loans yet. Today you can submit an application of interest, which helps us understand needs and shape the program. Submitting is not a loan offer, and any future loan will depend on available funds, eligibility and review.',
        ],
        link: { label: 'Learn about the Gemach', to: '/gemach' },
      },
      {
        id: 'who-can-apply',
        question: 'Who can apply?',
        answer: [
          'The program is meant for small business owners at any stage — from first idea to established company — and for individuals facing a genuine need, especially people who have been overlooked by traditional lenders.',
          // TODO(verify): eligibility rules, loan sizes, repayment terms and states served.
          // COMPLIANCE: CF-4 eligibility must stay neutral (stage, purpose, location) — no protected-characteristic criteria.
          'Eligibility rules, loan sizes, repayment terms and the states we can serve will be published before any lending begins. Anyone 18 or older may submit an application of interest in the meantime.',
        ],
        link: { label: 'Submit an application of interest', to: '/gemach' },
      },
    ],
  },
  {
    id: 'bank',
    title: 'Bank & Payments',
    items: [
      {
        id: 'bank-open',
        question: 'Is The Bank of the United States open?',
        answer: [
          // COMPLIANCE: CF-1 the proposed name is published here only because the owner brief asks for this question;
          // counsel must clear the name (18 U.S.C. § 709, state "bank" restrictions) before launch — otherwise replace with "a proposed community bank".
          // COMPLIANCE: CF-2 no deposit/insurance language beyond the negative statement below.
          'No. “The Bank of the United States” is a proposed name for a future institution. It is not a bank today, it does not open accounts and it does not accept deposits. Any bank would require regulatory approval, and the name itself is under legal review and may change.',
          'Our first step is a community payments app and rewards program, and that is still in development. You can join the waitlist to follow its progress.',
        ],
        link: { label: 'Join the waitlist', to: '/bank' },
      },
    ],
  },
  {
    id: 'partner',
    title: 'Partnering & investing',
    items: [
      {
        id: 'partner-invest',
        question: 'How can I partner with or invest in Liberté Globale?',
        answer: [
          'We welcome conversations with community organizations, nonprofits, lenders, business owners and prospective advisory board members who share our vision. Tell us about yourself through the contact form and the right person will follow up.',
          // COMPLIANCE: securities — no offer or solicitation (research.md §11.3).
          'Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security or fund interest. If an investment opportunity is ever offered, it will be made only through proper offering documents and in compliance with applicable securities laws.',
        ],
        link: { label: 'Start a conversation', to: '/contact' },
      },
    ],
  },
  {
    id: 'data',
    title: 'Your information',
    items: [
      {
        id: 'data-use',
        question: 'How is my data used?',
        answer: [
          'We collect only what you choose to send us through our forms — such as your name, email address and the details you share — and use it to respond to you, review applications of interest and send updates you asked for. We do not sell your personal information, and this site does not use analytics or advertising cookies.',
          'Form submissions are processed by our website host, Netlify. You can ask us to see, correct or delete your information at any time through the contact form. Our Privacy Policy explains the details.',
        ],
        link: { label: 'Read the Privacy Policy', to: '/privacy' },
      },
    ],
  },
];

export const faqCta = {
  title: 'Still have a question?',
  body: 'Ask us directly — we would be glad to hear from you.',
  primary: { label: 'Contact us', to: '/contact' },
  secondary: { label: 'Join the Village', to: '/join' },
};
