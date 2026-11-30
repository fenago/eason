export interface NavLink {
  label: string;
  to: string;
}

export const primaryNav: NavLink[] = [
  { label: 'Vision', to: '/vision' },
  { label: 'About', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Approach', to: '/approach' },
  { label: 'Companies', to: '/companies' },
  { label: 'Services', to: '/services' },
  { label: 'Join the Village', to: '/join' },
  { label: 'Contact', to: '/contact' },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Who we are',
    links: [
      { label: 'Our Vision', to: '/vision' },
      { label: 'About', to: '/about' },
      { label: 'Leadership', to: '/leadership' },
      { label: 'Our Approach', to: '/approach' },
    ],
  },
  {
    heading: 'What we do',
    links: [
      { label: 'Companies', to: '/companies' },
      { label: 'Services', to: '/services' },
      { label: 'Gemach Loans', to: '/gemach' },
      { label: 'Bank & Payments', to: '/bank' },
    ],
  },
  {
    heading: 'Get involved',
    links: [
      { label: 'Join the Village', to: '/join' },
      { label: 'Donate', to: '/donate' },
      { label: 'Events', to: '/events' },
      { label: 'News & Insights', to: '/news' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
];

export const site = {
  name: 'Liberté Globale Holdings',
  shortName: 'Liberté Globale',
  tagline: 'Capital pathways that turn local dreams into global realities.',
  founder: 'Lloyd Dwayne Eason',
  /** TODO(verify): confirm public contact details with the owner before launch. */
  contactEmail: '',
  year: new Date().getFullYear(),
};
