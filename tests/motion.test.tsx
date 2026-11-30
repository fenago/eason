import { act, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { CountUp, parseStat } from '../src/components/motion/CountUp';
import { Hero, Stats } from '../src/components/ui';

// ---- test doubles: matchMedia + a controllable IntersectionObserver + manual rAF clock ----
function mockMotion(reduce: boolean) {
  window.matchMedia = (query: string) => ({
    matches: query.includes('no-preference') ? !reduce : query.includes('reduce') ? reduce : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

type IOCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;
const observers: { cb: IOCallback; targets: Element[] }[] = [];
class FakeIO {
  private rec: { cb: IOCallback; targets: Element[] };
  constructor(cb: IOCallback) {
    this.rec = { cb, targets: [] };
    observers.push(this.rec);
  }
  observe(el: Element) {
    this.rec.targets.push(el);
  }
  unobserve() {}
  disconnect() {
    this.rec.targets = [];
  }
  takeRecords() {
    return [];
  }
}
function fireIntersection(isIntersecting: boolean) {
  for (const o of [...observers]) for (const target of o.targets) o.cb([{ isIntersecting, target }]);
}

let frames: FrameRequestCallback[] = [];
let now = 0;
function flushFrames(ms: number) {
  const end = now + ms;
  while (now < end && frames.length) {
    now += 16;
    const run = frames;
    frames = [];
    run.forEach((f) => f(now));
  }
}

/** Text a screen reader would get: everything except aria-hidden subtrees. */
function accessibleText(el: Element): string {
  let out = '';
  el.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) out += n.textContent ?? '';
    else if (n instanceof Element && n.getAttribute('aria-hidden') !== 'true') out += accessibleText(n);
  });
  return out;
}

const realIO = globalThis.IntersectionObserver;
beforeEach(() => {
  observers.length = 0;
  frames = [];
  now = 0;
  globalThis.IntersectionObserver = FakeIO as unknown as typeof IntersectionObserver;
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    frames.push(cb);
    return frames.length;
  });
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  vi.spyOn(performance, 'now').mockImplementation(() => now);
});
afterEach(() => {
  vi.restoreAllMocks();
  // jsdom has no matchMedia: remove the stub so other suites see the real environment.
  Reflect.deleteProperty(window, 'matchMedia');
  globalThis.IntersectionObserver = realIO;
});

describe('parseStat', () => {
  it('splits prefix, number, decimals and suffix', () => {
    expect(parseStat('6')).toEqual({ prefix: '', to: 6, decimals: 0, suffix: '' });
    expect(parseStat('0%')).toEqual({ prefix: '', to: 0, decimals: 0, suffix: '%' });
    expect(parseStat('$1.5M')).toEqual({ prefix: '$', to: 1.5, decimals: 1, suffix: 'M' });
    expect(parseStat('n/a')).toBeNull();
  });
});

describe('CountUp', () => {
  it('prerenders the final value as plain text (crawlers, no-JS)', () => {
    const html = renderToString(<CountUp value="6" />);
    expect(html).toBe('<span class="count-up">6</span>');
  });

  it('reduced motion: shows the final value immediately and never arms', () => {
    mockMotion(true);
    const { container } = render(<CountUp value="6" />);
    const el = container.querySelector('.count-up')!;
    expect(el.textContent).toBe('6');
    expect(observers).toHaveLength(0);
    expect(el.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it('stays static when it is already on screen at load (no jump back to 0)', () => {
    mockMotion(false);
    const { container } = render(<CountUp value="6" />);
    act(() => fireIntersection(true));
    const el = container.querySelector('.count-up')!;
    expect(el.textContent).toBe('6');
    expect(el.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it('while counting, assistive tech gets the final number and the digits are aria-hidden', () => {
    mockMotion(false);
    const { container } = render(<CountUp value="6" />);
    act(() => fireIntersection(false)); // first observation: off-screen → arm
    const el = container.querySelector('.count-up')!;
    expect(accessibleText(el)).toBe('6');
    const digits = el.querySelector('.count-up__digits')!;
    expect(digits).toHaveAttribute('aria-hidden', 'true');
    expect(digits.textContent).toBe('0');

    act(() => fireIntersection(true)); // scrolled into view → count
    act(() => flushFrames(200));
    expect(accessibleText(el)).toBe('6');
    const mid = Number(el.querySelector('.count-up__digits')?.textContent);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThanOrEqual(6);

    act(() => flushFrames(800));
    expect(el.textContent).toBe('6'); // done: back to a single plain final value
    expect(el.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it('does not animate a zero value (e.g. "0%")', () => {
    mockMotion(false);
    const { container } = render(<CountUp value="0%" />);
    expect(observers).toHaveLength(0);
    expect(container.textContent).toBe('0%');
  });

  it('Stats prerender every final number', () => {
    const html = renderToString(<Stats items={[{ big: '6', text: 'a' }, { big: '4', text: 'b' }, { big: '0%', text: 'c' }]} />);
    for (const n of ['>6<', '>4<', '>0%<']) expect(html).toContain(n);
  });
});

describe('Hero revealTitle', () => {
  it('keeps the full headline as text content and as the accessible name', () => {
    const title = 'Empowering today’s visionaries.';
    render(
      <MemoryRouter>
        <Hero title={title} revealTitle />
      </MemoryRouter>,
    );
    const h1 = screen.getByRole('heading', { level: 1, name: title });
    expect(h1.textContent).toBe(title);
    expect(h1.querySelectorAll('.split-word')).toHaveLength(3);
  });

  it('prerendered HTML has no inline style attributes', () => {
    const html = renderToString(
      <MemoryRouter>
        <Hero title="One two three" revealTitle />
        <CountUp value="6" />
      </MemoryRouter>,
    );
    expect(html).not.toMatch(/\sstyle=/);
  });
});
