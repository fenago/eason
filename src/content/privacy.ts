/**
 * Privacy Policy — plain-English draft. TODO(verify): counsel review before adoption (research.md §11.5).
 * Must match what the site actually does: Netlify hosting + Netlify Forms, Google Fonts (Inter) loaded from
 * Google's servers (index.html), no analytics, no cookies, no advertising trackers (Phase 1).
 * TODO(verify): legal entity name, state of formation and mailing address of the operator (research §13 Q1, Q7).
 * TODO(verify): email provider used to answer submissions, retention periods, and whether any affiliate is a
 *   "financial institution" for GLBA purposes once programs launch.
 * COMPLIANCE: CalOPPA requires a posted policy; CCPA/CPRA thresholds may or may not apply — rights are offered regardless.
 */

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: { term?: string; text: string }[];
  after?: string[];
  link?: { label: string; to: string };
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  lede: string;
  lastUpdated: string;
  lastUpdatedIso: string;
  reviewNote: string;
  sections: LegalSection[];
}

export const privacy: LegalDoc = {
  eyebrow: 'Privacy Policy',
  title: 'Your information, handled with care.',
  lede: 'What we collect through this website, why we collect it, who can see it and the choices you have — in plain English.',
  lastUpdated: 'November 30, 2026',
  lastUpdatedIso: '2026-11-30',
  reviewNote:
    'This policy is a plain-language draft pending legal review. It describes how this website works today and may be revised before it is finalized.',
  sections: [
    {
      id: 'summary',
      heading: 'The short version',
      list: [
        { text: 'We collect only what you choose to send us through our forms.' },
        { text: 'We use it to respond to you, review applications of interest, manage waitlists and RSVPs, and send updates you asked for.' },
        { text: 'We do not sell your personal information or share it for targeted advertising.' },
        { text: 'This site does not use analytics, advertising trackers or cookies.' },
        { text: 'You can ask us to see, correct or delete your information at any time.' },
      ],
    },
    {
      id: 'who-we-are',
      heading: 'Who we are',
      paragraphs: [
        'This policy applies to the website operated by Liberté Globale Holdings and its affiliates (“Liberté Globale,” “we,” “us”). It covers information collected through this website only — not information collected offline or through other services, which may have their own notices.',
      ],
    },
    {
      id: 'what-we-collect',
      heading: 'Information you give us',
      paragraphs: ['We collect information when you fill out a form on this site. Depending on the form, that may include:'],
      list: [
        { term: 'Join the Village:', text: 'your name, contact details such as email and phone, location details you provide and the professional background you choose to share.' },
        { term: 'Contact and service inquiries:', text: 'your name, email, phone number if provided, the service you are interested in and your message.' },
        { term: 'Donation pledges:', text: 'your name, email, the amount and frequency you indicate and any message. We do not collect payment card or bank details through this website.' },
        { term: 'Gemach applications of interest:', text: 'your name, contact details, city and state, the type of loan and amount range you are considering, business details, how you would use and repay the funds, and any references or community ties you choose to share.' },
        { term: 'Bank & Payments waitlist:', text: 'your name, email, ZIP code, whether you are a consumer or business owner, an optional business name and your interests.' },
        { term: 'Newsletter:', text: 'your email address.' },
        { term: 'Event RSVPs:', text: 'your name, email, the event you are interested in and any questions you send.' },
      ],
      after: [
        'Please do not send sensitive information — such as Social Security numbers, bank or card account numbers, health information or passwords — through any form on this site. We will never ask for them here.',
      ],
    },
    {
      id: 'automatic',
      heading: 'Information collected automatically',
      list: [
        { term: 'Hosting logs.', text: 'Our website host, Netlify, automatically processes technical information when you visit — such as your IP address, browser type, the pages requested and the date and time — to deliver the site, keep it secure and prevent abuse.' },
        { term: 'Web fonts.', text: 'This site loads the Inter typeface from Google Fonts. When your browser requests the font files, Google receives your IP address and basic browser information. Google’s use of that information is governed by Google’s own privacy policy.' },
        { term: 'Spam protection.', text: 'Our forms include a hidden field that helps filter automated spam. It does not identify you.' },
      ],
      after: [
        'We do not currently use cookies, analytics tools, advertising pixels or other tracking technologies. If that changes, we will update this policy first and ask for your consent where the law requires it.',
      ],
    },
    {
      id: 'how-we-use',
      heading: 'How we use information',
      list: [
        { text: 'To respond to your questions and requests.' },
        { text: 'To review Gemach applications of interest and plan programs — including understanding where needs are greatest.' },
        { text: 'To manage the Bank & Payments waitlist, event RSVPs and memberships in the village.' },
        { text: 'To send newsletters and updates you asked for. Every email includes a way to unsubscribe.' },
        { text: 'To operate, secure and improve the website.' },
        { text: 'To comply with legal obligations and protect our rights and the rights of others.' },
      ],
      after: ['We do not use your information to make automated decisions about you.'],
    },
    {
      id: 'sharing',
      heading: 'How we share information',
      paragraphs: ['We do not sell your personal information, and we do not share it for cross-context behavioral advertising. We share it only:'],
      list: [
        { term: 'With service providers', text: 'who help us run the site and respond to you — for example, Netlify, which hosts the site and stores form submissions, and the email services we use to correspond with you. They may use the information only to provide services to us.' },
        { term: 'Within Liberté Globale,', text: 'with the affiliate responsible for the program you asked about.' },
        { term: 'For legal reasons,', text: 'when required by law, regulation or legal process, or to protect the safety, rights or property of our community or others.' },
        { term: 'In a business change,', text: 'such as a reorganization or transfer of a program, in which case this policy will continue to apply to your information.' },
        { term: 'With your permission,', text: 'in any other case.' },
      ],
    },
    {
      id: 'retention',
      heading: 'How long we keep information',
      paragraphs: [
        // TODO(verify): confirm retention periods with the owner and counsel.
        'We keep personal information only as long as we need it for the purpose you shared it for. Newsletter addresses are kept until you unsubscribe. Other form submissions are generally kept for no longer than 24 months after our last contact with you, unless you ask us to delete them sooner or the law requires us to keep them longer.',
      ],
    },
    {
      id: 'security',
      heading: 'How we protect information',
      paragraphs: [
        'The site is served over an encrypted (HTTPS) connection, and access to form submissions is limited to the people who need it to respond to you. No method of transmission or storage is completely secure, so we cannot promise absolute security — which is another reason we ask you not to send sensitive information through our forms.',
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your choices and rights',
      paragraphs: ['Wherever you live, you can ask us to:'],
      list: [
        { term: 'Access', text: 'the personal information we hold about you.' },
        { term: 'Correct', text: 'information that is inaccurate.' },
        { term: 'Delete', text: 'your information, subject to limited legal exceptions.' },
        { term: 'Stop emails', text: 'at any time using the unsubscribe link or by contacting us.' },
      ],
      after: [
        'California residents and residents of other states with consumer privacy laws may also have the right to know what categories of personal information we collect, use and disclose; to opt out of the sale or sharing of personal information (we do neither); to limit the use of sensitive personal information (we do not use it for purposes that require this right); and to not be discriminated against for exercising these rights. You may use an authorized agent to make a request on your behalf.',
        'Because we do not track you across websites, we do not change our practices in response to Do Not Track signals. Where the law requires it, we treat a Global Privacy Control signal as a request to opt out of sale or sharing.',
        'To make a request, send us a message through our contact form and mention “Privacy request.” We may need to confirm your identity before acting on it, and we will respond within the time required by applicable law — generally within 45 days.',
      ],
      link: { label: 'Send a privacy request', to: '/contact' },
    },
    {
      id: 'children',
      heading: 'Children',
      paragraphs: [
        'This site is meant for adults. It is not directed to children under 13, and we do not knowingly collect personal information from them. Gemach applications of interest and waitlists are for people 18 and older. If you believe a child has sent us information, please contact us and we will delete it.',
      ],
    },
    {
      id: 'links',
      heading: 'Links to other websites',
      paragraphs: [
        'Our site may link to websites we do not control. Their privacy practices are their own, and we encourage you to read their policies.',
      ],
    },
    {
      id: 'location',
      heading: 'Where information is processed',
      paragraphs: [
        'We are based in the United States, and our service providers may process information in the United States and other countries. By using this site, you understand that your information may be processed outside the place where you live.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      paragraphs: [
        'We will update this policy as our programs and practices change. The “Last updated” date at the top shows when it was last revised. If we make a material change, we will note it prominently on this page.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      paragraphs: [
        // TODO(verify): add a monitored privacy email and mailing address once the owner confirms them (research §8).
        'Questions about this policy or your information are welcome. Please reach us through our contact form.',
      ],
      link: { label: 'Contact us', to: '/contact' },
    },
  ],
};
