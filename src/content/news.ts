/**
 * News & Insights — evergreen, educational articles by "Liberté Globale Team".
 * Rules: no fabricated statistics, events, quotes or testimonials. Facts used:
 * - Gemach background and Hebrew Free Loan Society of New York (1892): docs/research.md §7.1.
 * - "Compassionate capitalism" site definition, stakeholder capitalism, public benefit corporations: research §2, §10.
 * - CDFIs: research §10. EINs are free from the IRS; AnnualCreditReport.com is the federally authorized
 *   free credit report source — general public knowledge.
 * NOTE: the brand line "extraordinary ordinary" is used exactly once on the new pages — in the compassionate-capitalism article.
 */

export interface ArticleSection {
  heading?: string;
  paragraphs?: string[];
  list?: { term?: string; text: string }[];
  ordered?: boolean;
  after?: string[];
}

export interface Article {
  id: string;
  title: string;
  dek: string;
  topic: string;
  author: string;
  /** ISO date the article was first published on this site. */
  published: string;
  publishedLabel: string;
  sections: ArticleSection[];
  related?: { label: string; to: string };
}

export const newsHero = {
  eyebrow: 'News & Insights',
  title: 'Ideas for building wealth that lasts.',
  lede: 'Plain-spoken guides on community finance, ownership and growing a business — written for the village, by the Liberté Globale team.',
};

const AUTHOR = 'Liberté Globale Team';

export const articles: Article[] = [
  {
    id: 'what-is-a-gemach',
    title: 'What is a Gemach? Interest-free lending, explained',
    dek: 'An old idea with a simple promise: lend with care, repay with honor and keep the money working for the next neighbor.',
    topic: 'Community finance',
    author: AUTHOR,
    published: '2026-11-30',
    publishedLabel: 'November 30, 2026',
    sections: [
      {
        paragraphs: [
          'Long before credit scores, communities found ways to lend to one another. One of the most enduring is the gemach — a free-loan fund that helps a neighbor through a hard season or a new venture without charging a cent of interest.',
        ],
      },
      {
        heading: 'Where the word comes from',
        paragraphs: [
          'Gemach is short for the Hebrew gemilut chasadim, “acts of lovingkindness.” Jewish communities have kept gemachs for generations. Some lend money; others lend everyday necessities to whoever needs them. In the United States, the oldest money-lending society of this kind, the Hebrew Free Loan Society of New York, was founded in 1892.',
        ],
      },
      {
        heading: 'How a free-loan fund works',
        list: [
          { term: 'No interest.', text: 'The borrower repays exactly what was borrowed.' },
          { term: 'Repaid over time.', text: 'Loans are usually repaid in installments on a schedule the borrower can keep.' },
          { term: 'Backed by trust.', text: 'Instead of collateral, many funds rely on relationships — often a co-signer or guarantor who vouches for the borrower.' },
          { term: 'Recycled.', text: 'Every repayment is lent again. The fund only grows when loans come back.' },
        ],
      },
      {
        heading: 'Why repaying is an act of kindness, too',
        paragraphs: [
          'In a gemach, the lender is the community itself. When a borrower repays, they are not settling a debt with a stranger — they are refilling the well for the next family or business owner in line. That is why the tradition pairs generosity with accountability. Both are required for the circle to keep turning.',
        ],
      },
      {
        heading: 'How it differs from a grant or a bank loan',
        list: [
          { term: 'A grant', text: 'does not need to be repaid, but is usually limited, competitive and tied to a specific purpose.' },
          { term: 'A bank loan', text: 'charges interest and leans heavily on credit history and collateral.' },
          { term: 'A gemach loan', text: 'charges no interest and rests on character and community ties — but it must be repaid, because the next borrower is counting on it.' },
        ],
      },
      {
        heading: 'Where we are',
        paragraphs: [
          'The Gemach Cooperative is being built on this model for small business owners and families. It is not making loans yet. If you have a need, you can submit an application of interest — it is not a loan offer, but it helps us understand where the fund can do the most good.',
        ],
      },
    ],
    related: { label: 'Learn about the Gemach Cooperative', to: '/gemach' },
  },
  {
    id: 'compassionate-capitalism',
    title: 'Compassionate capitalism: our operating idea',
    dek: 'Profit and purpose are not opposites. Here is what we mean by building businesses that count people, not just dollars.',
    topic: 'Our approach',
    author: AUTHOR,
    published: '2026-11-30',
    publishedLabel: 'November 30, 2026',
    sections: [
      {
        paragraphs: [
          'Our founding vision describes building and growing companies “that enhance shareholder value while consciously providing for the welfare of its workers and the protection of the environment.” We call that compassionate capitalism. It is not charity in place of business. It is business done in a way that remembers who it is for.',
        ],
      },
      {
        heading: 'A family of related ideas',
        paragraphs: [
          'You may have heard similar ideas called stakeholder capitalism — the view that a company owes something to its workers, customers and community, not only its shareholders. Many states also allow a company to organize as a public benefit corporation, writing a public purpose into its charter alongside profit. The common thread is accountability to more than one bottom line.',
        ],
      },
      {
        heading: 'What it looks like in practice',
        list: [
          { term: 'Ownership.', text: 'Helping founders raise capital without giving away the future — so equity, and the wealth it builds, stays with the people who created it.' },
          { term: 'Fair access to capital.', text: 'Judging a business on its promise and its people, not on who its founder happens to know.' },
          { term: 'Shared growth.', text: 'Treating workers as partners in success, with fair pay and room to build skills.' },
          { term: 'Circulation.', text: 'Encouraging dollars to be earned and spent again within the community that produced them.' },
          { term: 'Stewardship.', text: 'Leaving land, neighborhoods and institutions stronger for the next generation.' },
        ],
      },
      {
        heading: 'Why it matters for overlooked entrepreneurs',
        paragraphs: [
          'Talent is everywhere; access is not. Many capable founders are held back not by the quality of their ideas but by distance from capital, networks and seasoned advice. We call them extraordinary ordinary people — the builders, growers and makers whose work has always held the economy up. Compassionate capitalism means building the bridges they have been denied, and expecting excellence once they cross.',
        ],
      },
      {
        heading: 'Questions we ask ourselves',
        list: [
          { text: 'Does this deal leave the owner with more ownership, or less?' },
          { text: 'Who in the community benefits if this business grows?' },
          { text: 'Would we be proud to explain this decision to the people it affects?' },
          { text: 'Will this still look wise a generation from now?' },
        ],
      },
    ],
    related: { label: 'Read our vision', to: '/vision' },
  },
  {
    id: 'getting-capital-ready',
    title: 'Getting capital-ready: 6 steps for small business owners',
    dek: 'Whether you plan to borrow, raise investment or apply for a grant, the same groundwork makes every conversation easier.',
    topic: 'Growing your business',
    author: AUTHOR,
    published: '2026-11-30',
    publishedLabel: 'November 30, 2026',
    sections: [
      {
        paragraphs: [
          'Capital tends to find businesses that are ready for it. “Ready” does not mean perfect — it means organized, honest about the numbers and clear about what the money will do. These six steps are worth starting long before you need the funds.',
        ],
      },
      {
        ordered: true,
        list: [
          {
            term: 'Separate business and personal money.',
            text: 'Open a dedicated business bank account and run every business dollar through it. If you have formed a company, get an Employer Identification Number (EIN) from the IRS — applying is free.',
          },
          {
            term: 'Keep clean, current books.',
            text: 'Record income and expenses every month, not every April. Be able to produce a profit-and-loss statement, a balance sheet and a cash-flow summary on request.',
          },
          {
            term: 'Know your numbers.',
            text: 'Understand your revenue trend, your margins and your monthly cash flow. Be ready to say exactly how much you need, and why that amount.',
          },
          {
            term: 'Understand and strengthen your credit.',
            text: 'Review your personal credit reports for free at AnnualCreditReport.com and dispute any errors. Pay obligations on time, and keep balances low relative to your limits.',
          },
          {
            term: 'Write a clear plan for the money.',
            text: 'Describe what the funds will buy, how that will increase revenue or lower costs, and how — and when — the money will be repaid or returned.',
          },
          {
            term: 'Organize your documents and relationships.',
            text: 'Keep formation documents, licenses, recent tax returns and bank statements in one place. Build relationships with lenders, mission-driven lenders such as CDFIs, advisers and mentors before you need them.',
          },
        ],
        after: [
          'Capital readiness is not a test you pass once. It is a habit — and every month of clean records and clear thinking makes the next opportunity easier to seize.',
          'This article is general information, not financial, legal or tax advice. For guidance on your situation, speak with a qualified professional.',
        ],
      },
    ],
    related: { label: 'Explore our services', to: '/services' },
  },
];

export const newsNewsletter = {
  eyebrow: 'Stay in the loop',
  title: 'New insights, straight to your inbox.',
  body: 'Occasional updates on new articles, events and programs as they launch. No spam, and you can unsubscribe anytime.',
};
