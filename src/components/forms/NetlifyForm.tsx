import { useState, type FormEvent, type ReactNode } from 'react';
import { HONEYPOT_FIELD, readForm, submitter, type FormName } from '../../lib/forms';
import { SuccessCheck } from '../motion/SuccessCheck';

type Status = 'idle' | 'sending' | 'sent' | 'error';

interface Props {
  name: FormName;
  /** Accessible label for the form */
  label: string;
  submitLabel: string;
  successTitle?: string;
  successMessage: string;
  children: ReactNode;
  className?: string;
  /** Compact inline layout (newsletter) */
  inline?: boolean;
}

/**
 * Netlify-detectable form. Rendered into static HTML at build time so Netlify registers it;
 * submits via fetch so the user stays on the page.
 */
export function NetlifyForm({
  name,
  label,
  submitLabel,
  successTitle = 'Thank you.',
  successMessage,
  children,
  className,
  inline,
}: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const { data, isBot } = readForm(form);
    setStatus('sending');
    if (isBot) {
      setStatus('sent');
      return;
    }
    // A submitter should resolve with { ok: false } rather than reject, but never leave the form stuck on "Sending…".
    const res = await submitter.submit(name, data).catch(() => ({ ok: false, error: 'Something went wrong.' }));
    if (res.ok) {
      setStatus('sent');
      form.reset();
    } else {
      setError(res.error ?? 'Something went wrong.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className={`form-success ${inline ? 'form-success--inline' : 'glass'}`} role="status" aria-live="polite">
        <p className="form-success__title">
          <SuccessCheck />
          {successTitle}
        </p>
        <p>{successMessage}</p>
      </div>
    );
  }

  return (
    <form
      name={name}
      method="POST"
      data-netlify="true"
      netlify-honeypot={HONEYPOT_FIELD}
      aria-label={label}
      onSubmit={(e) => void handleSubmit(e)}
      className={`${inline ? 'form form--inline' : 'form glass'} ${className ?? ''}`.trim()}
    >
      <input type="hidden" name="form-name" value={name} />
      <p className="visually-hidden" aria-hidden="true">
        <label>
          Don’t fill this out: <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      {children}
      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : submitLabel}
        </button>
        <p className="form__error" role="alert" aria-live="assertive">
          {status === 'error' ? error : ''}
        </p>
      </div>
    </form>
  );
}
