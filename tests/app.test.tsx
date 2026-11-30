import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from '../src/app/App';
import { pages } from '../src/app/routes';

function at(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('routes', () => {
  it.each(pages.map((p) => p.meta.path))('%s renders exactly one h1 and valid meta', (path) => {
    const { container, unmount } = at(path);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    const meta = pages.find((p) => p.meta.path === path)!.meta;
    expect(meta.title.length).toBeGreaterThan(5);
    expect(meta.description).not.toMatch(/TODO/);
    expect(meta.description.length).toBeGreaterThanOrEqual(70);
    expect(meta.description.length).toBeLessThanOrEqual(170);
    unmount();
  });

  it('has unique titles and descriptions', () => {
    const titles = new Set(pages.map((p) => p.meta.title));
    const descs = new Set(pages.map((p) => p.meta.description));
    expect(titles.size).toBe(pages.length);
    expect(descs.size).toBe(pages.length);
  });

  it('renders the 404 page for unknown paths', () => {
    at('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('toggles the mobile menu', async () => {
    at('/');
    const toggle = screen.getByRole('button', { name: /open menu/i });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile menu after navigating', async () => {
    at('/');
    const toggle = screen.getByRole('button', { name: /open menu/i });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const link = nav.querySelector<HTMLAnchorElement>('.nav__links a[href="/services"]');
    expect(link).not.toBeNull();
    if (link) await userEvent.click(link);
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('mobile menu keyboard', () => {
  it('closes on Escape', async () => {
    at('/');
    const toggle = screen.getByRole('button', { name: /open menu/i });
    await userEvent.click(toggle);
    await userEvent.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
