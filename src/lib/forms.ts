/**
 * Form submission seam.
 * Phase 1: Netlify Forms (static HTML detection + urlencoded POST to "/").
 * Phase 2: swap in a database-backed submitter implementing the same interface (see docs/supabase-plan.md).
 */
export type FormName =
  | 'join-village'
  | 'service-inquiry'
  | 'donation-pledge'
  | 'gemach-application'
  | 'bank-waitlist'
  | 'newsletter'
  | 'event-rsvp';

export type FormPayload = Record<string, string>;

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

export interface FormSubmitter {
  submit(form: FormName, data: FormPayload): Promise<SubmitResult>;
}

export const HONEYPOT_FIELD = 'bot-field';

export function encodeForm(form: FormName, data: FormPayload): string {
  const params = new URLSearchParams();
  params.set('form-name', form);
  for (const [k, v] of Object.entries(data)) params.set(k, v);
  return params.toString();
}

export const netlifySubmitter: FormSubmitter = {
  async submit(form, data) {
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm(form, data),
      });
      return res.ok ? { ok: true } : { ok: false, error: `Request failed (${res.status})` };
    } catch {
      return { ok: false, error: 'Network error — please try again.' };
    }
  },
};

/** The active submitter. Change this single line in Phase 2. */
export const submitter: FormSubmitter = netlifySubmitter;

/** Reads a <form> into a plain object, dropping the honeypot and form-name fields. */
export function readForm(el: HTMLFormElement): { data: FormPayload; isBot: boolean } {
  const fd = new FormData(el);
  const data: FormPayload = {};
  let isBot = false;
  fd.forEach((value, key) => {
    if (typeof value !== 'string') return;
    if (key === HONEYPOT_FIELD) {
      if (value.trim() !== '') isBot = true;
      return;
    }
    if (key === 'form-name') return;
    data[key] = data[key] ? `${data[key]}, ${value}` : value;
  });
  return { data, isBot };
}
