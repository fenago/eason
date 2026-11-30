/**
 * Companies page copy — from design/pages/Companies.dc.html (verbatim).
 * TODO(verify): entity names, entity types ("Bank", "Investment bank", "Global fund", "Cooperative")
 * and their legal/regulatory status must be confirmed by the owner before launch. In particular
 * "The Bank of the United States" is presented as proposed (not chartered). "Guaranteed" was removed from the
 * Gemach copy (reads as guaranteed approval) — see docs/research.md §11.
 */

export interface Company {
  id: string;
  /** Display number, e.g. "01" */
  num: string;
  kind: string;
  name: string;
  body: string;
  /** Optional status label shown with the entity, e.g. for planned/unchartered institutions */
  status?: string;
}

export interface Partner {
  id: string;
  name: string;
  body: string;
}

export const companiesHero = {
  eyebrow: 'Corporations and Affiliates',
  title: 'Working together to serve you.',
} as const;

const companyList: Omit<Company, 'num'>[] = [
  {
    id: 'holdings',
    kind: 'Holding company',
    name: 'Liberté Globale Holdings',
    body: 'Unlock new opportunities with Liberté Globale Holdings. As a trusted adviser, we transform local businesses into global corporations, enabling the extraordinary ordinary to reach their full potential today.',
  },
  {
    id: 'partners',
    kind: 'Investment bank',
    name: 'Liberté Globale Partners',
    body: 'Corporate advisory, management consulting, research, capital markets advisory, sales and trading execution, project finance, public finance and other services to mid-sized companies and large corporations.',
  },
  {
    id: 'bank',
    kind: 'Bank',
    name: 'The Bank of the United States',
    // TODO(verify): no charter found (docs/research.md §4, §11). Shown as proposed until counsel confirms status and name.
    status: 'Proposed — not yet chartered; name subject to regulatory review',
    body: 'Dedicated to providing traditional banking, treasury services and credit access to people, small businesses, commercial companies and large corporations — many of whom are underserved by bank depository institutions today.',
  },
  {
    id: 'gemach',
    kind: 'Cooperative',
    name: 'The Gemach Cooperative',
    body: 'Adopted from Jewish tradition, this charitable institution performs “acts of lovingkindness” with community-focused, interest-free small business and individual loans, subject to availability and eligibility, based on trust and accountability — promoting dignity, self-sufficiency and reciprocity.',
  },
  {
    id: 'merchant-banking',
    kind: 'Global fund',
    name: 'Liberté Globale Merchant Banking',
    body: 'Our global fund makes direct and indirect investments in businesses in mature and emerging markets, using advanced analytics to identify high-potential growth opportunities for domestic and international investors.',
  },
  {
    id: 'jenlexus-business',
    kind: 'Business services',
    name: 'Jenlexus Business Services',
    body: 'Legal, operational, financial, logistics, human resource, social and other services for our clients and communities at large.',
  },
];

export const companies: Company[] = companyList.map((c, i) => ({ ...c, num: String(i + 1).padStart(2, '0') }));

export const partnersHeading = {
  eyebrow: 'Strategic Partnerships',
  title: 'Stronger together.',
} as const;

export const partners: Partner[] = [
  {
    id: 'jenlexus-professional',
    name: 'Jenlexus Professional Services',
    body: 'Partnering with corporations, nonprofit organizations, educators and social services providers to address social needs in extraordinary ordinary communities.',
  },
  {
    id: 'merchant-banking',
    name: 'Liberté Globale Merchant Banking',
    body: 'Direct and indirect private equity and mezzanine investor, also providing fund investment opportunities and wealth management services to its client base.',
  },
  {
    id: 'gemach',
    name: 'The Gemach Cooperative',
    body: 'Partnering with other nonprofit institutions to provide personal and business interest-free lending to those in need.',
  },
  {
    id: 'sales-trading',
    name: 'Sales & Trading',
    body: 'Partnering with existing platforms to make markets in public debt securities for corporate and public finance clients, and public equity securities for corporations.',
  },
];
