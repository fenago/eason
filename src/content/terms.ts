/**
 * Terms of Use — plain-English draft. TODO(verify): counsel review before adoption.
 * COMPLIANCE: securities (research §11.3) — no offer or solicitation; lending (§11.2) — no commitment;
 *   banking (§11.1) — not a bank, no deposits, proposed name; donations (§11.4) — no deductibility claim.
 * TODO(verify): operating legal entity, governing law and venue, donation refund policy, payment processor.
 */
import type { LegalDoc } from './privacy';

export const terms: LegalDoc = {
  eyebrow: 'Terms of Use',
  title: 'The ground rules for this site.',
  lede: 'Please read these terms before using the website. They explain what the site is — and what it is not.',
  lastUpdated: 'November 30, 2026',
  lastUpdatedIso: '2026-11-30',
  reviewNote:
    'These terms are a plain-language draft pending legal review and may be revised before they are finalized.',
  sections: [
    {
      id: 'acceptance',
      heading: 'Agreement to these terms',
      paragraphs: [
        'This website is operated by Liberté Globale Holdings and its affiliates (“Liberté Globale,” “we,” “us”). By using it, you agree to these Terms of Use and to our Privacy Policy. If you do not agree, please do not use the site.',
      ],
      link: { label: 'Read the Privacy Policy', to: '/privacy' },
    },
    {
      id: 'informational',
      heading: 'Information only',
      paragraphs: [
        'The content on this site is provided for general information about Liberté Globale, our vision and our planned programs. Many of the companies, programs and services described here are still being formed or developed, and descriptions of them are statements of intent, not promises that they will launch or take a particular form.',
      ],
    },
    {
      id: 'no-securities',
      heading: 'No offer of securities',
      paragraphs: [
        'Nothing on this site is an offer to sell, or a solicitation of an offer to buy, any security, fund interest or other investment. Any such offer, if ever made, would be made only through formal offering documents, to eligible persons and in compliance with applicable securities laws. Liberté Globale and its affiliates are not registered broker-dealers or investment advisers unless and until so registered.',
      ],
    },
    {
      id: 'no-lending',
      heading: 'No lending commitment',
      paragraphs: [
        'The Gemach Cooperative is a planned program. Submitting a Gemach application of interest, or any other form, is not a loan application approval, a loan offer or a commitment to lend. Any future loan would be subject to available funds, eligibility, review, written terms and applicable law.',
      ],
    },
    {
      id: 'not-a-bank',
      heading: 'Not a bank',
      paragraphs: [
        'Liberté Globale is not a bank and does not accept deposits, open accounts, issue cards or provide payment services. “The Bank of the United States” is a proposed name for a future institution, subject to regulatory approval and legal review of the name, and it may change. Joining the Bank & Payments waitlist creates no account, relationship or obligation.',
      ],
    },
    {
      id: 'no-advice',
      heading: 'No financial, legal or tax advice',
      paragraphs: [
        'Articles, FAQs and other content on this site are educational and general. They are not financial, investment, legal, tax or accounting advice, and using the site does not create an advisory or client relationship. Please consult a qualified professional about your own situation.',
      ],
    },
    {
      id: 'donations',
      heading: 'Donations',
      paragraphs: [
        'Gifts are voluntary and support the mission and activities described on our Donate page. Unless we state otherwise in writing — naming the organization that receives your gift and its tax-exempt status — please assume your gift is not tax-deductible. A pledge submitted through this site is a statement of intent; payment arrangements are confirmed separately.',
        // TODO(verify): refund policy and processor terms with the owner and counsel.
        'If you believe a gift was made in error, please contact us promptly and we will work with you in good faith.',
      ],
      link: { label: 'Visit the Donate page', to: '/donate' },
    },
    {
      id: 'submissions',
      heading: 'What you send us',
      paragraphs: [
        'Please give accurate information in our forms and send only information you have the right to share. We handle personal information as described in our Privacy Policy. If you send ideas, feedback or suggestions, you agree we may use them without obligation to you.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      paragraphs: ['When using the site, please do not:'],
      list: [
        { text: 'break the law or infringe anyone’s rights;' },
        { text: 'submit false, misleading or someone else’s information;' },
        { text: 'send spam, malware or automated submissions;' },
        { text: 'attempt to disrupt, probe or gain unauthorized access to the site or its systems; or' },
        { text: 'use the site to harass, defraud or harm others.' },
      ],
    },
    {
      id: 'ip',
      heading: 'Intellectual property',
      paragraphs: [
        'The text, design, graphics and other content on this site belong to Liberté Globale or its licensors and are protected by law. You may view and share pages for personal, non-commercial purposes with attribution. Names and logos of other organizations belong to their owners, and their appearance here does not imply endorsement or partnership unless we say so expressly.',
      ],
    },
    {
      id: 'links',
      heading: 'Links to other websites',
      paragraphs: [
        'We may link to websites we do not control. We are not responsible for their content, products or practices, and a link is not an endorsement.',
      ],
    },
    {
      id: 'disclaimer',
      heading: 'Disclaimer',
      paragraphs: [
        'The site and its content are provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of accuracy, merchantability, fitness for a particular purpose and non-infringement. We work to keep information current, but we do not promise that it is complete, accurate or up to date.',
      ],
    },
    {
      id: 'liability',
      heading: 'Limitation of liability',
      paragraphs: [
        'To the fullest extent permitted by law, Liberté Globale and its affiliates, officers, advisers and team members will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, data or opportunity, arising from your use of — or inability to use — this site or its content. Some places do not allow certain limitations, so some of these may not apply to you.',
        'You agree to indemnify Liberté Globale against claims arising from your misuse of the site or your violation of these terms, to the extent permitted by law.',
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing law',
      paragraphs: [
        // TODO(verify): governing law state and venue — counsel to specify.
        'The law that governs these terms, and where any dispute will be resolved, will be specified here following legal review. Nothing in these terms limits rights you have under laws that cannot be waived.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      paragraphs: [
        'We may update these terms from time to time. The “Last updated” date shows when they were last revised. Continuing to use the site after an update means you accept the revised terms.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      paragraphs: ['Questions about these terms are welcome. Please reach us through our contact form.'],
      link: { label: 'Contact us', to: '/contact' },
    },
  ],
};
