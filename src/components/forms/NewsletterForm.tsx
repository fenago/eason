import { Link } from 'react-router';
import { NetlifyForm } from './NetlifyForm';

export function NewsletterForm() {
  return (
    <NetlifyForm
      name="newsletter"
      label="Newsletter sign-up"
      submitLabel="Subscribe"
      successTitle="You’re on the list."
      successMessage="We’ll share launches, events and village news. Unsubscribe anytime."
      inline
    >
      <label className="field field--inline">
        <span className="field__label">Get village updates</span>
        <input className="field__control" type="email" name="email" required autoComplete="email" maxLength={254} placeholder="you@example.com" />
      </label>
      <p className="field__hint form__fineprint">
        Unsubscribe anytime · <Link to="/privacy">Privacy Policy</Link>
      </p>
    </NetlifyForm>
  );
}
