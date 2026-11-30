/** About page copy — source: design/pages/About.dc.html */

export interface EoGroup {
  id: string;
  title: string;
  body: string;
}

export const aboutHero = {
  eyebrow: 'Our Commitment',
  title: 'Our commitment is to you.',
};

export const aboutCommitment = {
  paragraphs: [
    'To you, the extraordinary ordinary people — among whom were the original inhabitants of the land, builders of the country’s landmarks and infrastructure, suppliers of energy to power the factories, growers of our food, soldiers for the common defense and ensurers of public well-being. Global freedom of this diverse citizenry is realized by connecting the various forms of capital with extraordinary ordinary business owners, providing their corporations with the essential resources needed to achieve global success.',
    'By merging classic and innovative investment strategies with futuristic insights, Liberté Globale Holdings empowers business owners to scale operations to meet global demand through value-creating joint ventures, partnerships, affiliations, mergers and acquisitions. Liberté Globale Holdings represents a beacon for extraordinary ordinary people and their businesses, all seeking to realize a sustainable prosperity.',
  ],
  offersTitle: 'At every stage of the business life cycle, we offer',
  offers: [
    'Strategic transaction advisory',
    'Advanced capital solutions',
    'Capital structure advisory',
    'Management consulting',
    'Agented and underwritten capital raising',
    'Interest-free, need-based community lending',
    'Other professional services that facilitate growth',
  ],
};

export const aboutYou = {
  eyebrow: 'About You',
  title: 'Extraordinary ordinary people.',
  body: 'Extraordinary ordinary (EO) people represent diverse cultures that, despite their many public and private sector contributions, are often subjected to explicit or unconscious bias based on race, age, gender, income disparity, disability, religion or belief, sexual orientation, pregnancy and maternity, or marriage and civil partnership. Global freedom calls to action all people who seek a livable wage, social equity and environmental stewardship through compassionate capitalism.',
  groups: [
    {
      id: 'autoworkers',
      title: 'Autoworkers',
      body: 'Who learned their jobs were in jeopardy from robotics, competition from non-U.S. manufacturers and the advent of the electric car — and were left to walk home.',
    },
    {
      id: 'farmers',
      title: 'Farmers',
      body: 'Who for generations fed the world, only to find themselves without the means to feed their families because of the influx of corporate farming.',
    },
    {
      id: 'indigenous-people',
      title: 'Indigenous people',
      body: 'The only natives, no longer the stewards of this vast land, left to witness from afar the extraction of natural resources by corporate interests.',
    },
    {
      id: 'coal-miners',
      title: 'Coal miners',
      body: 'Who once extracted the minerals that powered America’s factories, left jobless in small towns as alternative energy sources emerged.',
    },
  ] satisfies EoGroup[],
};
