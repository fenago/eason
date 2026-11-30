/** Vision page copy — source: design/pages/Vision.dc.html */

export interface Quality {
  id: string;
  title: string;
  body: string;
}

export interface ProclamationItem {
  n: number;
  text: string;
}

export const visionHero = {
  eyebrow: 'Our Shared Vision',
  title: 'Creating capital pathways that turn local dreams into global realities.',
};

export const visionLetter = {
  paragraphs: [
    'This website represents my last calling, the opportunity to work alongside you to build a socioeconomic system that supports extraordinary ordinary people. At this transformational time in the world, when public policy has failed so many, extraordinary ordinary people are left with one alternative, to determine their destiny. Through compassionate capitalism, we can build and grow global corporations that enhance shareholder value while consciously providing for the welfare of its workers and the protection of the environment.',
    'Liberté Globale Holdings represents a global grassroots organization seeking to both form and connect financial institutions in a way that will provide extraordinary ordinary businesses with growth capital and professional advice needed not to survive but rather to thrive.',
  ],
  signature: '— Lloyd Dwayne Eason, Founder & CEO',
  cta: { label: 'Sign up to join the journey', to: '/join' },
};

export const visionQualities = {
  eyebrow: 'Universal Quality',
  title: 'What sets the village apart.',
  items: [
    {
      id: 'purposeful-scaling',
      title: 'Purposeful Scaling',
      body: 'Liberté Globale Holdings assists your business in harvesting its resources and talent to establish enduring and inclusive economic sovereignty.',
    },
    {
      id: 'premium-group',
      title: 'Premium Group',
      body: 'Enter an exclusive league of extraordinary ordinary thinkers committed to your flight into the global marketplace.',
    },
    {
      id: 'next-gen-frameworks',
      title: 'Next-Gen Frameworks',
      body: 'Constantly in search of emerging technologies and new industries that provide opportunities to extraordinary ordinary businesses.',
    },
    {
      id: 'humanitarian',
      title: 'Humanitarian',
      body: 'Through its charitable cooperative, Liberté Globale Holdings provides resources that support small businesses and people in need.',
    },
  ] satisfies Quality[],
};

const proclamationText: string[] = [
  'Triggering systemic economic reforms that guarantee substantial participation for extraordinary ordinary people.',
  'Nurturing tangible growth in diverse leadership and equity ownership throughout pioneering sectors and specialized professions.',
  'Broadening the reach of female influence and ownership within both traditional corporate and emerging sectors.',
  'Driving sophisticated capital and investment strategies designed to scale small businesses and medium-sized companies while supporting large, multinational corporations.',
  'Empowering local and rural communities by creating accessible routes to commerce, real estate, public infrastructure, and technical vocations.',
  'Establishing essential connections between capital providers, industry leaders, and workers so all participants can circulate value within a cohesive, flourishing local economy — the “virtual village.”',
];

export const visionProclamation = {
  eyebrow: 'Our Proclamation',
  title: 'The 2040 Proclamation.',
  lede: 'A blueprint for broad economic empowerment, strengthening the autonomy and fortitude of exceptional local entrepreneurs through these core pillars.',
  items: proclamationText.map((text, i): ProclamationItem => ({ n: i + 1, text })),
};
