import { useState, type ReactNode } from 'react';
import { LINKEDIN } from './data';

const links = [
  ['#services', 'Services'],
  ['#experience', 'Experience'],
  ['#rsg', 'Client Work'],
  ['#process', 'Process'],
  ['#about', 'About'],
  ['#faq', 'FAQ'],
];


/** `base` is '' on the home page and '/' elsewhere, so section links still work. */
export default function Layout({ base = '', children }: { base?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="nav">
        <div className="wrap nav__in">
          <a className="brand" href={base || '#top'}>
            <img src="/facecard.jpeg" alt="" width="34" height="34" />
            Pritam Laskar
          </a>
          <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            Menu
          </button>
          <nav id="menu" className={open ? 'nav__links is-open' : 'nav__links'} aria-label="Primary">
            {links.map(([href, label]) => (
              <a key={href} href={base + href} onClick={close}>{label}</a>
            ))}
            <a href="https://scrantonanimation.com/" onClick={close}>Animation Lab</a>
            <a href="/pricing.html" onClick={close}>Pricing</a>
            <a href="/privacy-policy.html" onClick={close}>Privacy</a>
            <a href="/terms.html" onClick={close}>Terms</a>
            <a href="/contact.html" onClick={close}>Contact</a>
            <a className="btn btn--primary btn--sm" href={base + '#book'} onClick={close}>Book a free call</a>
          </nav>
        </div>
      </header>

      <main id="top">{children}</main>

      <footer className="footer">
        <div className="wrap footer__top">
          <p>Automation, dashboards and technical content for companies that make, build and move.</p>
          <a className="btn btn--light" href={base + '#book'}>Book a free call</a>
        </div>
        <div className="wrap footer__in">
          <span>© {new Date().getFullYear()} Pritam Laskar · AI and automation, data engineering and industrial digital strategy</span>
          <span className="footer__links">
            <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
            <a href="/pricing.html">Pricing</a>
            <a href="/contact.html">Contact</a>
            <a href="/privacy-policy.html">Privacy Policy</a>
            <a href="/terms.html">Terms</a>
            <a href="#top">Back to top</a>
          </span>
        </div>
      </footer>
    </>
  );
}
