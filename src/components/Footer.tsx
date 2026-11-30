import { Link } from 'react-router';
import { footerColumns, site } from '../content/site';
import { NewsletterForm } from './forms/NewsletterForm';
import { brandMark } from '../content/media';
import { Picture } from './Media';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <Picture image={brandMark} sizes="48px" className="brand-mark brand-mark--footer" />
            <p className="footer__name">{site.name}</p>
          </div>
          <p className="footer__tag">{site.tagline}</p>
          <NewsletterForm />
        </div>
        <div className="footer__cols">
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="footer__heading">{col.heading}</p>
              <ul role="list">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <p>
          © {site.year} {site.name}. All rights reserved.
        </p>
        <p className="footer__legal">
          Liberté Globale Holdings and its affiliates are not a bank or a registered broker-dealer unless and until so licensed. Nothing on this site is an offer
          to sell or a solicitation of an offer to buy any security, or a commitment to lend.
        </p>
      </div>
    </footer>
  );
}
