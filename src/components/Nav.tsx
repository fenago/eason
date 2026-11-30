import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { primaryNav, site } from '../content/site';
import { brandMark } from '../content/media';
import { Picture } from './Media';

export function Nav() {
  const { pathname } = useLocation();
  // The mobile menu belongs to the page it was opened on, so navigating closes it — derived during
  // render instead of a setState-in-effect (which costs an extra render pass).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the open mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav aria-label="Main" className="nav__inner">
        <Link to="/" className="nav__brand">
          <Picture image={brandMark} sizes="32px" className="brand-mark" eager />
          {site.shortName}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__toggle-bar" aria-hidden="true" />
          <span className="nav__toggle-bar" aria-hidden="true" />
        </button>
        <div id="nav-menu" className={`nav__menu ${open ? 'is-open' : ''}`}>
          <ul role="list" className="nav__links">
            {primaryNav.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/donate" className="btn btn--primary btn--sm btn--sheen">
            Donate
          </Link>
        </div>
      </nav>
    </header>
  );
}
