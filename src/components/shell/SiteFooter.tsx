import Link from 'next/link';
import { CONTACT, NAV } from '@/lib/site';

/** Five link columns that mirror the header's categories, then the address and a legal row. */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cols">
          {NAV.map((c) => (
            <div key={c.id}>
              <h3>
                <Link href={c.href}>{c.label}</Link>
              </h3>
              <ul>
                {c.tabs
                  .flatMap((t) => t.links)
                  .filter((l, i, all) => all.findIndex((o) => o.title === l.title) === i)
                  .slice(0, 7)
                  .map((l) => (
                    <li key={l.title}>
                      <Link href={l.href}>{l.title}</Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__contact">
          <address>
            {CONTACT.address.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </address>
          <div className="footer__reach">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <Link href="/contact">Discuss a project</Link>
          </div>
        </div>

        <div className="footer__legal">
          <span>© 2026 {CONTACT.company}</span>
          <span>Power, weighing and process automation</span>
        </div>
      </div>
    </footer>
  );
}
