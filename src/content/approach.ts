/** Approach page copy — source: design/pages/Approach.dc.html */

export interface Pillar {
  num: string;
  title: string;
}

export const approachHero = {
  eyebrow: 'Our Approach',
  title: 'Bridging global capital with local growth.',
  lede: 'We empower visionary entrepreneurs and CEOs by bridging global capital with domestic and international growth — with financial excellence, strategic guidance and sustainable values driving our mission.',
};

export const approachPillars = {
  kicker: 'Pillar',
  items: [
    { num: 'I', title: 'Economic Unity and Trust' },
    { num: 'II', title: 'Institutional Ownership and Capital Recycling' },
    { num: 'III', title: 'Entrepreneurial Expansion and Skills Development' },
    { num: 'IV', title: 'Global Connectivity and Market Participation' },
  ] satisfies Pillar[],
};

export const approachExpertise = {
  eyebrow: 'Areas of Expertise',
  title: 'Full-spectrum financial services.',
  items: [
    'Corporate, Commercial, Small Business and Consumer Banking',
    'Investment Banking',
    'Merchant Banking',
    'Interest-Free Lending',
    'Management Consulting',
    'Professional Services',
  ],
};

export const approachSectors = {
  eyebrow: 'Strategic Sectors',
  title: 'Where we focus.',
  items: [
    'Industrial & Services',
    'Financial Institutions',
    'Financial Sponsors',
    'Technology',
    'Energy & Sustainability',
    'Commercial & Infrastructure',
    'Commercial Real Estate',
    'Agriculture',
    'Healthcare',
    'Public Private Partnerships',
    'Emerging Industries',
  ],
};
