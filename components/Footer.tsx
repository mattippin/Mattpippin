import Link from 'next/link';
import { footerColumns, SITE } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-newsletter section-card glass-card">
        <div>
          <p className="eyebrow">Mossbark field notes</p>
          <h2>Evidence-first pet wellness in your inbox.</h2>
          <p>Nutrition guides, product recalls, seasonal checklists, and calm offers — never noise.</p>
        </div>
        <form className="newsletter-form" aria-label="Email signup">
          <label className="sr-only" htmlFor="footer-email">Email address</label>
          <input id="footer-email" type="email" placeholder="you@example.com" autoComplete="email" />
          <button className="button button-primary" type="submit">Join</button>
        </form>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">MB</span>
            <span>
              <strong>{SITE.name}</strong>
              <small>{SITE.tagline}</small>
            </span>
          </Link>
          <p>{SITE.shortDescription}</p>
          <p className="compliance-note">Mossbark educational content is informational only and is not veterinary diagnosis, treatment, or emergency advice.</p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© 2026 {SITE.legalName}. All rights reserved.</span>
        <span>HTTPS • PCI-ready checkout • GDPR/CCPA preferences • WCAG-minded design</span>
      </div>
    </footer>
  );
}
