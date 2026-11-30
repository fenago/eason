/** Leadership page copy — source: design/pages/Leadership.dc.html */

export interface BioSection {
  id: string;
  title: string;
  body: string;
}

export interface AdvisorySeat {
  id: string;
  /** Always true until a real appointment is confirmed — never invent names. */
  placeholder: true;
  role: string;
  status: string;
}

export const founder = {
  eyebrow: 'By Way of Introduction',
  name: 'Lloyd Dwayne Eason',
  initials: 'LE',
  title: 'Founder & Chief Executive Officer, Liberté Globale Holdings',
  jobTitle: 'Founder & Chief Executive Officer',
  photoPlaceholderLabel: 'Photo of Lloyd Dwayne Eason (to be added)',
};

// TODO(verify): employer names, titles, tenure and dates below are from the design export
// and must be confirmed by Lloyd Dwayne Eason before launch.
export const founderBio: BioSection[] = [
  {
    id: 'background',
    title: 'Professional Background',
    body: 'Lloyd Dwayne Eason is a seasoned financial services executive with more than four decades of corporate and investment banking experience at major bulge bracket investment banks and super regional banks, where he developed deep expertise in mergers and acquisitions, acquisition finance, corporate finance, debt capital markets and private finance. His most senior position was Managing Director and Head of Investment Grade Debt Private Placements. Over time he moved into senior leadership roles blending strategic implementation, operational oversight, risk management and governance.',
  },
  {
    id: 'career',
    title: 'Career Progression',
    body: 'Lloyd spent over eleven years at Credit Suisse First Boston, most recently as a Managing Director of Private Placements, following earlier positions in Mergers and Acquisitions with Lazard and Morgan Stanley & Co. He later founded Bluecoat Continental Holdings, a residential real estate investment and development company, before moving into C-suite roles including Chief Financial Officer at Md7 and Chief Investment and Operating Officer at Kelly Capital. As Executive Vice President at PNC Financial Services, he served as Chief Operating Officer for Commercial Real Estate and Human Resources.',
  },
  {
    id: 'recent',
    title: 'Most Recent Roles',
    body: 'In 2020, Lloyd joined Truist Securities, where he has held senior roles including Director of Business Enablement and Risk & Regulatory Execution and Director & Senior Risk Adviser. As a first-line-of-defense risk expert, he has guided enterprise risk programs, regulatory execution and risk mitigation across Corporate & Leveraged Finance, Asset Securitization, Equipment Finance and Working Capital Solutions, advising senior leadership on operational excellence, policy and regulator interface.',
  },
];

export const founderFamily = {
  photoPlaceholderLabel: 'Family photo (to be added)',
  photoPlaceholderText: ['Family', 'photo'],
  caption:
    // TODO(verify): owner approval needed before publishing family members' names (original caption kept in design/).
    'Pictured with his family.',
};

/** Areas of expertise named in the bio — used for schema.org `knowsAbout`. */
export const founderExpertise: string[] = [
  'Mergers and acquisitions',
  'Acquisition finance',
  'Corporate finance',
  'Debt capital markets',
  'Private placements',
  'Risk management',
];

export const advisoryBoard = {
  eyebrow: 'Advisory Board',
  title: 'Meet your advisory board.',
  lede: 'Members are being appointed now and will be announced soon.',
  seats: [1, 2, 3, 4].map(
    (n): AdvisorySeat => ({
      id: `seat-${n}`,
      placeholder: true,
      role: 'Advisory Board Member',
      status: 'Seat to be announced',
    }),
  ),
};
