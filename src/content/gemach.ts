/**
 * Gemach page copy. Source: docs/research.md §4 (entity 4), §7.1, §10, §11.2.
 * Compliance notes:
 * - The program is NOT lending today (no evidence it operates) → "application of interest", never "apply for a loan offer".
 * - Never say "guaranteed" (reads as guaranteed approval; regulatory risk per research §11.2).
 * - Do not collect SSNs, bank/card numbers or protected-class data (ECOA/Reg B) in this form.
 * COMPLIANCE: CF-3 "interest-free" is used on the assumption of no interest AND no fees — confirm with the owner.
 * COMPLIANCE: CF-3 state lender licensing may apply even to 0% loans (e.g. Cal. Fin. Code § 22066) — counsel to review before lending.
 * COMPLIANCE: CF-4 eligibility and form fields stay neutral (no religion, race, marital status, age beyond 18+ etc.).
 * COMPLIANCE: CF-5 no "guaranteed", "no credit check" or "instant" language.
 * TODO(verify): lending entity, licensing, states served, loan sizes and eligibility (research §13 Q4).
 * TODO(verify): confirm with the owner how to describe the relationship to the Jewish tradition
 *   (e.g. whether to state that the program is open to people of every faith and is not run by a Jewish communal body).
 */

export const gemachHero = {
  eyebrow: 'The Gemach Cooperative',
  title: 'Interest-free lending, built on trust.',
  lede: 'A community fund in the tradition of acts of lovingkindness — help that is lent, repaid and lent again, so every neighbor who is lifted can lift the next.',
};

export const gemachNotice = {
  title: 'Please read before you apply',
  body: [
    'The Gemach Cooperative is a planned program and is not making loans yet. Submitting the form below is an application of interest — it is not a loan offer, an approval or a commitment to lend.',
    'Any future loan is subject to available funds, eligibility, review and applicable law. Terms, if offered, will be provided in writing before anything is signed.',
  ],
};

export const gemachTradition = {
  eyebrow: 'The tradition',
  title: 'A tradition of lovingkindness.',
  paragraphs: [
    'Gemach is short for the Hebrew gemilut chasadim — “acts of lovingkindness.” For generations, Jewish communities have kept free-loan funds so that a neighbor in need could borrow without paying interest. The oldest such society in the United States, the Hebrew Free Loan Society of New York, was founded in 1892.',
    'The idea is simple and enduring: lend with care, repay with honor and keep the money working for the whole community. We have adopted this model with deep respect for its origins, and we offer it in that same spirit to entrepreneurs and families who have too often been left outside the doors of fair credit.',
  ],
};

export interface GemachValue {
  title: string;
  body: string;
}

export const gemachValues: GemachValue[] = [
  { title: 'Interest-free', body: 'No interest is charged. The purpose is not to profit from a neighbor’s need, but to open a path through it.' },
  { title: 'Lovingkindness', body: 'Help offered as an act of care — the heart of the tradition and the reason the fund exists.' },
  { title: 'Trust & accountability', body: 'Loans rest on relationships. Community ties and references matter, and so does keeping your word.' },
  { title: 'Dignity', body: 'Borrowing from a gemach is not a handout. It is an agreement between equals, reviewed respectfully and kept private.' },
  { title: 'Reciprocity', body: 'Every repayment refills the fund for the next borrower. What the village gives, the village receives again.' },
];

export interface GemachStep {
  title: string;
  body: string;
}

export const gemachStepsIntro = {
  eyebrow: 'How it is expected to work',
  title: 'From application to repayment.',
  lede: 'The program is still being designed. This is the path we are building toward; the details will be published before lending begins.',
};

export const gemachSteps: GemachStep[] = [
  { title: 'Share your need', body: 'Submit an application of interest. Tell us what the money is for and how you plan to repay it.' },
  { title: 'Have a conversation', body: 'When the program opens, a member of our team will review your application and talk it through with you.' },
  { title: 'Agree on a fair plan', body: 'If a loan is offered, you will receive clear written terms and a repayment schedule you can realistically keep.' },
  { title: 'Repay and pass it on', body: 'As you repay, the same dollars become the next neighbor’s opportunity. That is how the fund grows.' },
];

export const gemachForm = {
  id: 'apply',
  eyebrow: 'Application of interest',
  title: 'Tell us about your need.',
  lede: 'It takes about ten minutes. Answer in your own words — there are no wrong answers, and we will follow up as the program takes shape.',
  submitLabel: 'Submit application of interest',
  successTitle: 'Thank you — we received your application.',
  successMessage:
    'We review every request personally and will reach out as the Gemach Cooperative takes shape. Please remember this is an application of interest, not a loan approval or commitment.',
  sensitiveNote:
    'Please do not include Social Security numbers, bank or card account numbers, or other sensitive financial details. We will never ask for them through this website.',
  privacyNote: 'We use your answers only to review your application of interest and to contact you about the program.',
  loanTypes: ['Business loan', 'Personal loan'],
  businessStages: [
    'Just an idea',
    'Started within the last year',
    '1–3 years in business',
    'More than 3 years in business',
    'Not applicable (personal loan)',
  ],
  // Ranges help planning only; loan sizes have not been set. TODO(verify): align with final program limits.
  amounts: ['Under $1,000', '$1,000 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', '$10,000 – $25,000', 'More than $25,000', 'Not sure yet'],
  timelines: ['Within 6 months', '6 – 12 months', '12 – 24 months', 'More than 24 months', 'Not sure yet'],
  consentLabel:
    'I understand that this is an application of interest, not a loan offer or commitment to lend, and that any future loan depends on available funds, eligibility and review. I agree that Liberté Globale may store this information and contact me about the program as described in the',
  updatesLabel: 'Also send me occasional village updates by email. (Optional — unsubscribe anytime.)',
  hints: {
    state: 'Helps us understand where the program is needed.',
    amount: 'Loan sizes have not been set. This helps us plan and is not a promise of any amount.',
    purpose: 'For example: equipment, inventory, a certification, an emergency repair or a rent gap.',
    repayment: 'Where would repayment come from — business revenue, wages or another source — and roughly how much per month feels manageable?',
    // COMPLIANCE: CF-4 keep this prompt neutral; do not invite religious, family or other protected-characteristic details.
    references: 'People or groups who know you — a mentor, civic or community organization, customer or fellow business owner. Names and how they know you are enough.',
  },
  heardOptions: ['A friend or family member', 'A community organization', 'An event', 'Social media', 'Search engine', 'Other'],
} as const;

export const gemachCta = {
  title: 'Want to help the fund grow?',
  body: 'Every repaid dollar can be lent again. Support the village, or ask us how your organization can partner with the Gemach.',
  primary: { label: 'Support the village', to: '/donate' },
  secondary: { label: 'Read the FAQ', to: '/faq' },
};
