import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { primaryNav, site } from '../content/site';

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav aria-label="Main" className="nav__inner">
        <Link to="/" className="nav__brand">
          {site.shortName}
        </Link>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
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
          <Link to="/donate" className="btn btn--primary btn--sm">
            Donate
          </Link>
        </div>
      </nav>
    </header>
  );
}
