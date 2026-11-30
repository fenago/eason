/** Services page copy — from design/pages/Services.dc.html (verbatim). Numbered 01–07 by list order. */

export interface Service {
  id: string;
  /** Display number "01"–"07", derived from order */
  num: string;
  title: string;
  body: string;
}

export const servicesHero = {
  eyebrow: 'Our Services',
  title: 'Services to suit your needs.',
} as const;

const serviceList: Omit<Service, 'num'>[] = [
  {
    id: 'advisory',
    title: 'Advisory Services',
    body: 'Trusted adviser to clients of all sizes in mergers and acquisitions, divestitures, joint ventures, affiliate transactions, valuations and opinions, and bankruptcies.',
  },
  {
    id: 'debt-capital-markets',
    title: 'Debt Capital Markets',
    body: 'Public fixed income and private placement strategies, research and execution for corporate unsecured and secured debt — including acquisition finance, asset securitization, project finance and public finance.',
  },
  {
    id: 'equity-capital-markets',
    title: 'Equity Capital Markets',
    body: 'Public and private equity and mezzanine capital raising strategies, research and execution for clients of all sizes, including those seeking venture capital.',
  },
  {
    id: 'management-consulting',
    title: 'Management Consulting Services',
    body: 'Organizational structure recommendations, market assessments, marketing and pricing analytics, operational excellence and other services.',
  },
  {
    id: 'investing',
    title: 'Direct and Indirect Investing',
    body: 'Using the merchant bank’s capital for direct investment and fund-of-funds investing in private equity and mezzanine raises by companies and funds.',
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    body: 'Furnishing businesses with the support needed to successfully scale their operations.',
  },
  {
    id: 'charitable-lending',
    title: 'Charitable Lending',
    // TODO(verify): no evidence the lending program is operating yet (docs/research.md §7.1).
    body: 'Interest-free small business and personal lending solutions for borrowers in need, subject to availability and eligibility.',
  },
];

export const services: Service[] = serviceList.map((s, i) => ({ ...s, num: String(i + 1).padStart(2, '0') }));

/** Service titles, reused by the inquiry form on /contact. */
export const serviceTitles: readonly string[] = services.map((s) => s.title);

export const servicesCta = {
  title: 'Tell us which service you need. We’ll get back to you as soon as possible.',
  label: 'Start an inquiry',
  to: '/contact',
} as const;
