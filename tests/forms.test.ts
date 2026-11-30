import { encodeForm, readForm, HONEYPOT_FIELD, netlifySubmitter } from '../src/lib/forms';

function makeForm(fields: Record<string, string>): HTMLFormElement {
  const form = document.createElement('form');
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  return form;
}

describe('forms lib', () => {
  it('encodes form-name first and urlencodes values', () => {
    const body = encodeForm('service-inquiry', { email: 'a@b.co', message: 'Hi & bye' });
    expect(body.startsWith('form-name=service-inquiry')).toBe(true);
    expect(body).toContain('message=Hi+%26+bye');
  });

  it('drops honeypot and form-name, flags bots', () => {
    const human = readForm(makeForm({ 'form-name': 'newsletter', email: 'x@y.z', [HONEYPOT_FIELD]: '' }));
    expect(human).toEqual({ data: { email: 'x@y.z' }, isBot: false });
    const bot = readForm(makeForm({ email: 'x@y.z', [HONEYPOT_FIELD]: 'spam' }));
    expect(bot.isBot).toBe(true);
  });

  it('reports failure on non-2xx and network errors', async () => {
    const orig = globalThis.fetch;
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 500 }) as unknown as typeof fetch;
    expect((await netlifySubmitter.submit('newsletter', { email: 'a@b.c' })).ok).toBe(false);
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('down')) as unknown as typeof fetch;
    expect((await netlifySubmitter.submit('newsletter', { email: 'a@b.c' })).ok).toBe(false);
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, status: 200 }) as unknown as typeof fetch;
    expect((await netlifySubmitter.submit('newsletter', { email: 'a@b.c' })).ok).toBe(true);
    globalThis.fetch = orig;
  });
});
