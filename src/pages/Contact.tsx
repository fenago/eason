import { Link } from 'react-router';
import { Hero } from '../components/ui';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Select, TextArea, TextField } from '../components/forms/Field';
import { contactFields, contactForm, contactHero, contactMessage, contactPrivacy, contactService } from '../content/contact';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/contact.css';

export const meta: PageMeta = {
  path: '/contact',
  title: 'Contact Us: Service Inquiry | Liberté Globale',
  description:
    'Ask Liberté Globale about small business M&A advisory, capital raising, management consulting or interest-free small business loans. We reply promptly.',
};

export default function ContactPage() {
  return (
    <div className="pg-contact hero-split">
      <Hero eyebrow={contactHero.eyebrow} title={contactHero.title} lede={contactHero.lede} center={false} />
      <div className="pg-contact__form hero-split__form">
        <NetlifyForm
          name="service-inquiry"
          label={contactForm.label}
          submitLabel={contactForm.submitLabel}
          successTitle={contactForm.successTitle}
          successMessage={contactForm.successMessage}
          className="pg-contact__panel hero-split__panel"
        >
          <TextField {...contactFields.firstName} />
          <TextField {...contactFields.lastName} />
          <TextField {...contactFields.email} />
          <TextField {...contactFields.phone} />
          <Select {...contactService} />
          <TextArea {...contactMessage} />
        </NetlifyForm>
        <p className="small pg-contact__privacy hero-split__privacy">
          {contactPrivacy.before}
          <Link to="/privacy">{contactPrivacy.linkLabel}</Link>
          {contactPrivacy.after}
        </p>
      </div>
    </div>
  );
}
