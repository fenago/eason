// NOT DEPLOYED — Phase 2 draft. See docs/supabase-plan.md §5.
//
// submit-form: the ONLY write path from the public website into Supabase.
//
//   POST /functions/v1/submit-form
//   Content-Type: application/json
//   apikey: <publishable key>          (sent for gateway consistency; not trusted)
//   body: { "form": FormName, "data": Record<string,string>, "page"?: string }
//
// Responses: 200 {ok:true} · 400 {ok:false,error,fields?} · 403 · 405 · 413 · 415 · 429 · 500
//
// Defence in depth, in order: method/content-type -> origin allow-list (CORS)
// -> body size cap -> JSON shape -> honeypot -> Turnstile (if configured)
// -> per-IP and per-email rate limits (Postgres) -> per-form validation
// -> atomic insert via public.submit_form() with the SECRET key
// -> best-effort email notification (after the response, via waitUntil).
//
// Deploy with verify_jwt = false (see supabase/config.toml snippet in the
// plan): new sb_publishable_/sb_secret_ keys are not JWTs, so the platform's
// JWT check must be off and this function does its own gatekeeping.

import { createClient } from 'npm:@supabase/supabase-js@2';

// ---------------------------------------------------------------------------
// Config (Edge Function secrets — set with `supabase secrets set`)
// ---------------------------------------------------------------------------
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
// New key model: JSON dictionary of named secret keys. Fall back to the
// legacy service_role key only while a project still has it.
const SECRET_KEY: string =
  (() => {
    const raw = Deno.env.get('SUPABASE_SECRET_KEYS');
    if (raw) {
      try {
        const keys = JSON.parse(raw) as Record<string, string>;
        return keys[Deno.env.get('SUBMIT_FORM_SECRET_KEY_NAME') ?? 'default'] ?? '';
      } catch {
        return '';
      }
    }
    return '';
  })() || (Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');

/** Comma-separated exact origins, e.g. "https://liberteglobale.com,https://www.liberteglobale.com" */
const ALLOWED_ORIGINS = new Set(
  (Deno.env.get('ALLOWED_ORIGINS') ?? '').split(',').map((s) => s.trim()).filter(Boolean),
);
/** Optional: allow Netlify deploy previews, e.g. "^https://deploy-preview-\\d+--lgh-site\\.netlify\\.app$" */
const ALLOWED_ORIGIN_PATTERN = Deno.env.get('ALLOWED_ORIGIN_PATTERN');
const originPattern = ALLOWED_ORIGIN_PATTERN ? new RegExp(ALLOWED_ORIGIN_PATTERN) : null;

const IP_HASH_SALT = Deno.env.get('IP_HASH_SALT') ?? '';
const TURNSTILE_SECRET_KEY = Deno.env.get('TURNSTILE_SECRET_KEY'); // unset = captcha disabled
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY'); // unset = no email
const NOTIFY_TO = Deno.env.get('NOTIFY_TO'); // staff inbox for new-submission alerts
const MAIL_FROM = Deno.env.get('MAIL_FROM') ?? 'Liberté Globale <no-reply@example.org>'; // TODO(verify) sender domain
const SITE_URL = Deno.env.get('SITE_URL') ?? 'https://example.org'; // TODO(verify) production URL

const MAX_BODY_BYTES = 16 * 1024;
const MAX_FIELDS = 40;
const HONEYPOT_KEYS = ['botfield']; // normalised form of "bot-field"
const TURNSTILE_KEY = 'cfturnstileresponse'; // normalised "cf-turnstile-response"

const NEWSLETTER_CONSENT_TEXT =
  'I agree to receive occasional email updates from Liberté Globale and can unsubscribe at any time.';

if (!SUPABASE_URL || !SECRET_KEY) console.error('submit-form: missing SUPABASE_URL or secret key');
if (!IP_HASH_SALT) console.warn('submit-form: IP_HASH_SALT not set; IP hashes are unsalted');

const admin = createClient(SUPABASE_URL, SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
const FORM_NAMES = [
  'join-village',
  'service-inquiry',
  'donation-pledge',
  'gemach-application',
  'bank-waitlist',
  'newsletter',
  'event-rsvp',
] as const;
type FormName = (typeof FORM_NAMES)[number];

type Fields = Record<string, string>; // keys normalised (lowercase alphanumerics)
type FieldErrors = Record<string, string>;

interface Validated {
  contact: Record<string, string | null>;
  detail: Record<string, string | number | boolean | null>;
  consent: boolean;
}

// Supabase Edge Runtime global (background work after the response).
declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void } | undefined;

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------
function isAllowedOrigin(origin: string | null): origin is string {
  if (!origin) return false;
  return ALLOWED_ORIGINS.has(origin) || (originPattern?.test(origin) ?? false);
}

function corsHeaders(origin: string): HeadersInit {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

function json(status: number, body: unknown, origin?: string, extra: HeadersInit = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(origin ? corsHeaders(origin) : {}),
      ...extra,
    },
  });
}

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function randomToken(bytes = 32): string {
  const a = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function clientIp(req: Request): string {
  return (
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

function runInBackground(p: Promise<unknown>): void {
  const guarded = p.catch((e) => console.error('background task failed', e instanceof Error ? e.message : e));
  if (typeof EdgeRuntime !== 'undefined') EdgeRuntime.waitUntil(guarded);
}

// ---------------------------------------------------------------------------
// Normalisation & field validators
// ---------------------------------------------------------------------------
/** "firstName", "first_name", "first-name" -> "firstname" */
const normKey = (k: string) => k.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Strip control chars (keep \n and \t), normalise Unicode, trim. */
function clean(v: string): string {
  // deno-lint-ignore no-control-regex
  return v.normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.\-x]{7,40}$/i;
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const POSTAL_RE = /^[A-Za-z0-9 \-]{2,20}$/;
const YES = new Set(['yes', 'on', 'true', '1']);
const NO = new Set(['no', 'off', 'false', '0']);

class V {
  errors: FieldErrors = {};
  constructor(private f: Fields) {}

  /** First non-empty value among the aliases. */
  private raw(keys: string[]): string {
    for (const k of keys) {
      const v = this.f[normKey(k)];
      if (v !== undefined && v !== '') return v;
    }
    return '';
  }

  text(name: string, opts: { required?: boolean; max: number; aliases?: string[] }): string | null {
    const v = this.raw([name, ...(opts.aliases ?? [])]);
    if (!v) {
      if (opts.required) this.errors[name] = 'Required.';
      return null;
    }
    if (v.length > opts.max) {
      this.errors[name] = `Must be ${opts.max} characters or fewer.`;
      return null;
    }
    return v;
  }

  email(name = 'email', required = true): string | null {
    const v = this.text(name, { required, max: 254 })?.toLowerCase() ?? null;
    if (v && !EMAIL_RE.test(v)) {
      this.errors[name] = 'Enter a valid email address.';
      return null;
    }
    return v;
  }

  phone(name = 'phone', required = false): string | null {
    const v = this.text(name, { required, max: 40, aliases: ['tel', 'telephone', 'phoneNumber'] });
    if (v && !PHONE_RE.test(v)) {
      this.errors[name] = 'Enter a valid phone number.';
      return null;
    }
    return v;
  }

  postal(name = 'postalCode'): string | null {
    const v = this.text(name, { max: 20, aliases: ['zip', 'zipCode', 'postcode'] });
    if (v && !POSTAL_RE.test(v)) {
      this.errors[name] = 'Enter a valid postal code.';
      return null;
    }
    return v;
  }

  bool(name: string, opts: { required?: boolean; aliases?: string[] } = {}): boolean | null {
    const v = this.raw([name, ...(opts.aliases ?? [])]).toLowerCase();
    if (!v) {
      if (opts.required) this.errors[name] = 'Required.';
      return opts.required ? null : false;
    }
    if (YES.has(v)) return true;
    if (NO.has(v)) return false;
    this.errors[name] = 'Invalid value.';
    return null;
  }

  oneOf<T extends string>(name: string, allowed: readonly T[], opts: { required?: boolean; map?: Record<string, T> } = {}): T | null {
    const v = this.raw([name]);
    if (!v) {
      if (opts.required) this.errors[name] = 'Required.';
      return null;
    }
    const key = v.toLowerCase().replace(/[\s-]+/g, '_');
    const mapped = opts.map?.[key] ?? (allowed as readonly string[]).find((a) => a === key);
    if (!mapped) {
      this.errors[name] = 'Choose one of the listed options.';
      return null;
    }
    return mapped as T;
  }

  int(name: string, opts: { required?: boolean; min: number; max: number; aliases?: string[] }): number | null {
    const v = this.raw([name, ...(opts.aliases ?? [])]);
    if (!v) {
      if (opts.required) this.errors[name] = 'Required.';
      return null;
    }
    if (!/^\d{1,9}$/.test(v)) {
      this.errors[name] = 'Enter a whole number.';
      return null;
    }
    const n = Number(v);
    if (n < opts.min || n > opts.max) {
      this.errors[name] = `Must be between ${opts.min} and ${opts.max}.`;
      return null;
    }
    return n;
  }

  /** Dollar amount ("1,250" / "$1250.50") -> integer cents. */
  cents(name: string, opts: { required?: boolean; minCents: number; maxCents: number; aliases?: string[] }): number | null {
    const v = this.raw([name, ...(opts.aliases ?? [])]).replace(/[$,\s]/g, '');
    if (!v) {
      if (opts.required) this.errors[name] = 'Required.';
      return null;
    }
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(v)) {
      this.errors[name] = 'Enter an amount like 250 or 250.00.';
      return null;
    }
    const c = Math.round(Number(v) * 100);
    if (c < opts.minCents || c > opts.maxCents) {
      this.errors[name] = `Must be between $${opts.minCents / 100} and $${(opts.maxCents / 100).toLocaleString('en-US')}.`;
      return null;
    }
    return c;
  }
}

function contactOf(v: V, required: { names?: boolean; phone?: boolean } = {}) {
  return {
    email: v.email(),
    first_name: v.text('firstName', { required: required.names, max: 100, aliases: ['fname', 'givenName'] }),
    last_name: v.text('lastName', { required: required.names, max: 100, aliases: ['lname', 'surname', 'familyName'] }),
    phone: v.phone('phone', required.phone),
    country: v.text('country', { max: 80, aliases: ['countryRegion'] }),
  };
}

// ---------------------------------------------------------------------------
// Per-form schemas. Field names = the HTML `name` attributes in the site
// (see docs/supabase-plan.md §3 "Field contract"). Unknown fields are dropped.
// ---------------------------------------------------------------------------
const validators: Record<Exclude<FormName, 'newsletter'>, (v: V) => Validated> = {
  'join-village': (v) => ({
    contact: contactOf(v, { names: true }),
    detail: {
      city: v.text('city', { max: 100 }),
      region: v.text('region', { max: 100, aliases: ['state', 'province'] }),
      postal_code: v.postal(),
      country: v.text('country', { max: 80, aliases: ['countryRegion'] }),
      professional_background: v.text('background', { max: 4000, aliases: ['professionalBackground'] }),
      interests: v.text('interests', { max: 500 }),
    },
    consent: v.bool('consent', { required: true }) === true,
  }),

  'service-inquiry': (v) => ({
    contact: contactOf(v, { names: true }),
    detail: {
      service: v.text('service', { max: 120, aliases: ['serviceOfInterest'] }),
      organization: v.text('organization', { max: 160, aliases: ['company', 'businessName'] }),
      message: v.text('message', { required: true, max: 4000, aliases: ['details'] }),
    },
    consent: v.bool('consent') === true,
  }),

  'donation-pledge': (v) => ({
    contact: contactOf(v, { names: true }),
    detail: {
      amount_cents: v.cents('amount', { required: true, minCents: 100, maxCents: 1_000_000_000, aliases: ['pledgeAmount'] }),
      currency: 'USD',
      frequency: v.oneOf('frequency', ['one_time', 'monthly', 'quarterly', 'annual'] as const, {
        map: { once: 'one_time', one_time: 'one_time', onetime: 'one_time', yearly: 'annual', annually: 'annual' },
      }) ?? 'one_time',
      designation: v.text('designation', { max: 160, aliases: ['fund'] }),
      is_anonymous: v.bool('anonymous', { aliases: ['isAnonymous'] }) ?? false,
      message: v.text('message', { max: 2000 }),
    },
    consent: v.bool('consent') === true,
  }),

  'gemach-application': (v) => {
    const purpose = v.oneOf('purpose', ['personal', 'business'] as const, { required: true });
    const businessName = v.text('businessName', { max: 160, aliases: ['business'] });
    if (purpose === 'business' && !businessName) v.errors['businessName'] = 'Required for a business loan.';
    return {
      contact: contactOf(v, { names: true, phone: true }),
      detail: {
        purpose,
        // TODO(verify) loan limits with the Gemach Cooperative before launch.
        amount_requested_cents: v.cents('amount', { required: true, minCents: 10_000, maxCents: 10_000_000, aliases: ['amountRequested'] }),
        business_name: businessName,
        use_of_funds: v.text('useOfFunds', { required: true, max: 4000, aliases: ['loanPurpose', 'message'] }),
        repayment_months: v.int('repaymentMonths', { min: 1, max: 120 }),
        has_guarantor: v.bool('guarantor', { aliases: ['hasGuarantor'] }),
        city: v.text('city', { max: 100 }),
        region: v.text('region', { max: 100, aliases: ['state', 'province'] }),
        postal_code: v.postal(),
        country: v.text('country', { max: 80, aliases: ['countryRegion'] }),
      },
      consent: v.bool('consent', { required: true }) === true,
    };
  },

  'bank-waitlist': (v) => ({
    contact: contactOf(v),
    detail: {
      interest: v.oneOf('interest', ['personal', 'business', 'both'] as const),
      business_name: v.text('businessName', { max: 160, aliases: ['business'] }),
      postal_code: v.postal(),
      notes: v.text('notes', { max: 1000, aliases: ['message'] }),
    },
    consent: v.bool('consent') === true,
  }),

  'event-rsvp': (v) => {
    const slug = v.text('eventSlug', { required: true, max: 80, aliases: ['event'] });
    if (slug && !SLUG_RE.test(slug)) v.errors['eventSlug'] = 'Unknown event.';
    return {
      contact: contactOf(v, { names: true }),
      detail: {
        event_slug: slug,
        guests: v.int('guests', { min: 0, max: 10 }) ?? 0,
        accessibility: v.text('accessibility', { max: 500, aliases: ['accessibilityNeeds'] }),
        notes: v.text('notes', { max: 1000, aliases: ['message'] }),
      },
      consent: v.bool('consent') === true,
    };
  },
};

// ---------------------------------------------------------------------------
// Captcha, rate limiting, email
// ---------------------------------------------------------------------------
async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) return true; // disabled
  if (!token || token.length > 2048) return false;
  const body = new FormData();
  body.append('secret', TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip !== 'unknown') body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const out = (await res.json()) as { success?: boolean; hostname?: string };
    if (!out.success) return false;
    // Token must have been minted on one of our own origins.
    const okHosts = new Set([...ALLOWED_ORIGINS].map((o) => new URL(o).hostname));
    return !out.hostname || okHosts.size === 0 || okHosts.has(out.hostname) || (originPattern?.test(`https://${out.hostname}`) ?? false);
  } catch {
    return false; // fail closed
  }
}

async function withinLimit(bucket: string, windowSeconds: number, max: number): Promise<boolean> {
  const { data, error } = await admin.rpc('rate_limit_hit', {
    p_bucket: bucket,
    p_window_seconds: windowSeconds,
    p_max: max,
  });
  if (error) {
    console.error('rate_limit_hit failed', error.code);
    return true; // fail open on limiter outage; captcha + honeypot still apply
  }
  return data === true;
}

async function sendEmail(to: string, subject: string, text: string): Promise<void> {
  if (!RESEND_API_KEY) return;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: MAIL_FROM, to: [to], subject, text }),
  });
  if (!res.ok) console.error('email send failed', res.status);
}

const FORM_LABEL: Record<FormName, string> = {
  'join-village': 'Join the Village',
  'service-inquiry': 'Service inquiry',
  'donation-pledge': 'Donation pledge',
  'gemach-application': 'Gemach loan application',
  'bank-waitlist': 'Bank & Payments waitlist',
  newsletter: 'Newsletter',
  'event-rsvp': 'Event RSVP',
};

/** Staff alert: deliberately NO submitted PII in the email body. */
function notifyStaff(form: FormName, id: string): Promise<void> {
  if (!NOTIFY_TO) return Promise.resolve();
  return sendEmail(
    NOTIFY_TO,
    `New ${FORM_LABEL[form]} submission`,
    `A new ${FORM_LABEL[form]} submission was received.\n\nReference: ${id}\n` +
      `Open the admin area (MFA required) to review it. Do not forward submission details by email.`,
  );
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------
Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  const allowed = isAllowedOrigin(origin);

  if (req.method === 'OPTIONS') {
    return allowed ? new Response(null, { status: 204, headers: corsHeaders(origin) }) : new Response(null, { status: 403 });
  }
  if (!allowed) return json(403, { ok: false, error: 'Forbidden.' });
  if (req.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed.' }, origin, { Allow: 'POST, OPTIONS' });
  if (!(req.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) {
    return json(415, { ok: false, error: 'Unsupported content type.' }, origin);
  }
  const declared = Number(req.headers.get('content-length') ?? '0');
  if (declared > MAX_BODY_BYTES) return json(413, { ok: false, error: 'Submission too large.' }, origin);

  // Read with a hard cap even if content-length lied / was absent.
  let raw: string;
  try {
    const buf = new Uint8Array(await req.arrayBuffer());
    if (buf.byteLength > MAX_BODY_BYTES) return json(413, { ok: false, error: 'Submission too large.' }, origin);
    raw = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' }, origin);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' }, origin);
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return json(400, { ok: false, error: 'Invalid request.' }, origin);
  const { form, data, page } = parsed as { form?: unknown; data?: unknown; page?: unknown };
  if (typeof form !== 'string' || !(FORM_NAMES as readonly string[]).includes(form)) {
    return json(400, { ok: false, error: 'Unknown form.' }, origin);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return json(400, { ok: false, error: 'Invalid request.' }, origin);
  const entries = Object.entries(data as Record<string, unknown>);
  if (entries.length > MAX_FIELDS) return json(400, { ok: false, error: 'Too many fields.' }, origin);

  const fields: Fields = {};
  for (const [k, val] of entries) {
    if (typeof val !== 'string' || k.length > 64) return json(400, { ok: false, error: 'Invalid field.' }, origin);
    fields[normKey(k)] = clean(val);
  }
  const formName = form as FormName;
  const pagePath = typeof page === 'string' && /^\/[\w\-/]{0,199}$/.test(page) ? page : null;

  // Honeypot: pretend success, store nothing.
  if (HONEYPOT_KEYS.some((k) => (fields[k] ?? '') !== '')) return json(200, { ok: true }, origin);

  const ip = clientIp(req);
  const ipHash = await sha256Hex(`${IP_HASH_SALT}:${ip}`);

  // Captcha
  if (!(await verifyTurnstile(fields[TURNSTILE_KEY] ?? '', ip))) {
    return json(403, { ok: false, error: 'Please complete the verification and try again.' }, origin);
  }

  // Rate limits (per IP: burst + daily). Per-email limit is applied after validation.
  const ipOk =
    (await withinLimit(`ip:${formName}:${ipHash}`, 600, 5)) && (await withinLimit(`ip:all:${ipHash}`, 86_400, 30));
  if (!ipOk) {
    return json(429, { ok: false, error: 'Too many submissions. Please try again later.' }, origin, { 'Retry-After': '600' });
  }

  const v = new V(fields);

  // ---- Newsletter: double opt-in ------------------------------------------
  if (formName === 'newsletter') {
    const email = v.email();
    if (Object.keys(v.errors).length) return json(400, { ok: false, error: 'Please check the highlighted fields.', fields: v.errors }, origin);
    const emailHash = await sha256Hex(`${IP_HASH_SALT}:${email}`);
    if (!(await withinLimit(`email:newsletter:${emailHash}`, 3600, 3))) {
      return json(200, { ok: true }, origin); // silent: avoid confirm-mail bombing + enumeration
    }
    const confirmToken = randomToken();
    const unsubToken = randomToken();
    const { data: shouldSend, error } = await admin.rpc('newsletter_subscribe', {
      p_email: email,
      p_confirm_token_hash: await sha256Hex(confirmToken),
      p_unsubscribe_token_hash: await sha256Hex(unsubToken),
      p_consent_text: NEWSLETTER_CONSENT_TEXT,
      p_ip_hash: ipHash,
      p_source: 'web',
    });
    if (error) {
      console.error('newsletter_subscribe failed', error.code);
      return json(500, { ok: false, error: 'Something went wrong. Please try again.' }, origin);
    }
    if (shouldSend === true && email) {
      const confirmUrl = `${SUPABASE_URL}/functions/v1/newsletter-confirm?token=${encodeURIComponent(confirmToken)}`;
      runInBackground(
        sendEmail(
          email,
          'Please confirm your subscription',
          `Thanks for your interest in Liberté Globale.\n\nConfirm your subscription (link valid for 48 hours):\n${confirmUrl}\n\n` +
            `If you did not request this, ignore this email and you will not be subscribed.\n\n${SITE_URL}`,
        ),
      );
    }
    // Identical response whether new, pending or already confirmed.
    return json(200, { ok: true }, origin);
  }

  // ---- All other forms ----------------------------------------------------
  const result = validators[formName](v);
  if (Object.keys(v.errors).length) {
    return json(400, { ok: false, error: 'Please check the highlighted fields.', fields: v.errors }, origin);
  }

  const emailHash = await sha256Hex(`${IP_HASH_SALT}:${result.contact.email}`);
  if (!(await withinLimit(`email:${formName}:${emailHash}`, 3600, 3))) {
    return json(429, { ok: false, error: 'Too many submissions. Please try again later.' }, origin, { 'Retry-After': '3600' });
  }

  const { data: submissionId, error } = await admin.rpc('submit_form', {
    p_form: formName,
    p_contact: result.contact,
    p_detail: result.detail,
    p_meta: { consent: result.consent, page_path: pagePath, ip_hash: ipHash, source: 'web' },
  });
  if (error) {
    // 23514 = check_violation: treat as a validation failure, not a server error.
    if (error.code === '23514' || error.code === '22P02') {
      return json(400, { ok: false, error: 'Please check your entries and try again.' }, origin);
    }
    console.error('submit_form failed', formName, error.code);
    return json(500, { ok: false, error: 'Something went wrong. Please try again.' }, origin);
  }

  console.log(JSON.stringify({ evt: 'submission', form: formName, id: submissionId })); // never log PII
  runInBackground(notifyStaff(formName, String(submissionId)));
  return json(200, { ok: true }, origin);
});
