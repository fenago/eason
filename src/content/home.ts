/** Home page copy — source: design/pages/Main.dc.html */

export interface CtaLink {
  label: string;
  to: string;
}

export interface HomeStat {
  big: string;
  text: string;
}

export interface HomeTile {
  id: string;
  to: string;
  kicker: string;
  title: string;
  body: string;
}

export const homeHero = {
  eyebrow: 'Liberté Globale Holdings',
  title: 'Empowering today’s visionaries.',
  lede: 'Delivering capital pathways that turn local dreams into global realities.',
  primary: { label: 'Join the Village', to: '/join' } satisfies CtaLink,
  secondary: { label: 'Read our vision ›', to: '/vision' } satisfies CtaLink,
};

// TODO(verify): counts come from the design. The Gemach is not confirmed as lending yet (docs/research.md §11.2),
// so the 0% stat describes the model, not live loans.
export const homeStats: HomeStat[] = [
  { big: '6', text: 'Companies and affiliates in the family' },
  { big: '4', text: 'Pillars guiding every decision' },
  { big: '0%', text: 'Interest charged by the Gemach model' },
];

export const homeVisionQuote = {
  eyebrow: 'Our Shared Vision',
  quote:
    '“Through compassionate capitalism, we can build and grow global corporations that enhance shareholder value while consciously providing for the welfare of its workers and the protection of the environment.”',
  cite: 'Lloyd Dwayne Eason, Founder & CEO',
  link: { label: 'Read the full vision', to: '/vision' } satisfies CtaLink,
};

export const homeWhatWeDo = {
  eyebrow: 'What we do',
  title: 'Six companies. One connected highway.',
  linkLabel: 'Learn more',
  tiles: [
    {
      id: 'services',
      to: '/services',
      kicker: 'Services',
      title: 'Advisory to capital markets',
      body: 'M&A, debt and equity capital markets, management consulting, direct investing and charitable lending.',
    },
    {
      id: 'companies',
      to: '/companies',
      kicker: 'Companies',
      title: 'Working together to serve you',
      body: 'A holding company, investment bank, bank, cooperative, merchant bank and business services firm.',
    },
    {
      id: 'approach',
      to: '/approach',
      kicker: 'Our Approach',
      title: 'Four pillars, eleven sectors',
      body: 'Economic unity, institutional ownership, entrepreneurial expansion and global connectivity.',
    },
  ] satisfies HomeTile[],
};

export const homeGemach = {
  eyebrow: 'The Gemach Cooperative',
  title: 'Interest-free lending, built on trust.',
  body: 'Adopted from Jewish tradition, the Gemach performs acts of lovingkindness: interest-free small business and personal loans based on trust and accountability, subject to availability and eligibility — promoting dignity, self-sufficiency and reciprocity.',
  cta: { label: 'Learn about the Gemach', to: '/gemach' } satisfies CtaLink,
};

export const homeCta = {
  title: 'Turn local dreams into global realities.',
  body: 'Join the Virtual Village, support the mission, or talk to us about your next stage of growth.',
  primary: { label: 'Join the Village', to: '/join' } satisfies CtaLink,
  secondary: [
    { label: 'Donate', to: '/donate' },
    { label: 'Contact us', to: '/contact' },
  ] satisfies CtaLink[],
};
