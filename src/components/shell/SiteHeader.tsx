'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText, Mail, Menu, Search, X } from 'lucide-react';
import { CONTACT, DOCUMENTS, NAV, searchIndex } from '@/lib/site';
import './shell.css';

type Tool = 'search' | 'contact' | 'documents';
const TOOLS: { id: Tool; label: string; Icon: typeof Search }[] = [
  { id: 'search', label: 'Search', Icon: Search },
  { id: 'contact', label: 'Contact', Icon: Mail },
  { id: 'documents', label: 'Documents', Icon: FileText },
];

/**
 * The Arm-pattern header. Categories and tools open on click; one thing is open at a time; the
 * page behind blurs. Below 1024px the categories become a three-level drill-down.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null); // a category id, a tool id, or 'mobile'
  const [tab, setTab] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [level, setLevel] = useState<{ cat: number | null; tab: number | null }>({ cat: null, tab: null });
  const [query, setQuery] = useState('');
  const lastY = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => setOpen(null);
  /** A link inside a panel closes it, including links to a section of the page already open. */
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(null);
  };
  const toggle = (id: string) => {
    setTab(0);
    setQuery('');
    setLevel({ cat: null, tab: null });
    setOpen((cur) => (cur === id ? null : id));
  };

  // Solid after the first scroll. Where a page has an on-this-page bar, the main bar steps aside
  // on the way down and returns on the way up, so the two never stack to 136px of chrome.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const hasSubnav = document.querySelector('[data-subnav]') !== null;
      if (hasSubnav && y > 320 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y <= 320) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const stowed = hidden && open === null;
  useEffect(() => {
    document.documentElement.style.setProperty('--bar-offset', stowed ? '0px' : 'var(--nav-h)');
  }, [stowed]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // The mobile menu and full-screen cards own the scroll while open.
  useEffect(() => {
    const lock = open !== null && window.matchMedia('(max-width: 1023px)').matches;
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const category = NAV.find((c) => c.id === open) ?? null;
  const pane = category ? category.tabs[Math.min(tab, category.tabs.length - 1)] : null;
  const clear = pathname === '/' && !scrolled && open === null;

  const index = useMemo(() => searchIndex(), []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return index.filter((r) => `${r.title} ${r.context}`.toLowerCase().includes(q)).slice(0, 12);
  }, [index, query]);

  const onTabKey = (e: React.KeyboardEvent, i: number, n: number) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const mobileCat = level.cat !== null ? NAV[level.cat] : null;
  const mobileTab = mobileCat && level.tab !== null ? mobileCat.tabs[level.tab] : null;

  return (
    <>
      <header className="bar" data-clear={clear} data-hidden={stowed}>
        <div className="bar__inner">
          <Link href="/" className="brand" aria-label="Subtleweigh Electric, home">
            <Image src="/sw/logo-mark.svg" alt="" width={30} height={34} unoptimized />
            <span className="brand__word">
              subtleweigh
              <small>ELECTRIC</small>
            </span>
          </Link>

          <nav className="bar__cats" aria-label="Main">
            {NAV.map((c) => (
              <button key={c.id} type="button" className="cat" aria-expanded={open === c.id} aria-controls="mega" onClick={() => toggle(c.id)}>
                <span>{c.label}</span>
              </button>
            ))}
          </nav>

          <div className="bar__tools">
            {TOOLS.map(({ id, label, Icon }) => (
              <button key={id} type="button" className="tool" aria-label={label} aria-expanded={open === id} onClick={() => toggle(id)}>
                <Icon size={19} strokeWidth={1.6} aria-hidden />
              </button>
            ))}
            <button
              type="button"
              className="tool tool--menu"
              aria-label={open === 'mobile' ? 'Close menu' : 'Open menu'}
              aria-expanded={open === 'mobile'}
              onClick={() => toggle('mobile')}
            >
              {open === 'mobile' ? <X size={22} strokeWidth={1.6} aria-hidden /> : <Menu size={22} strokeWidth={1.6} aria-hidden />}
            </button>
          </div>
        </div>

        {category && pane && (
          <div id="mega" className="mega" onClick={closeOnLink}>
            <div className="mega__side">
              <span className="mega__label">{category.label}</span>
              <div role="tablist" aria-orientation="vertical" aria-label={category.label} style={{ display: 'contents' }}>
                {category.tabs.map((t, i) => (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    className="tab"
                    aria-selected={pane.id === t.id}
                    tabIndex={pane.id === t.id ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={(e) => onTabKey(e, i, category.tabs.length)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <Link href={category.href} className="mega__overview">
                {category.overview}
                <ArrowRight size={14} strokeWidth={1.6} aria-hidden />
              </Link>
            </div>

            <div className="mega__pane" role="tabpanel" data-image={pane.image ? 'true' : 'false'}>
              <div>
                <Link href={pane.href} className="pane__title">
                  {pane.label}
                  <ArrowRight size={20} strokeWidth={1.4} aria-hidden />
                </Link>
                <p className="pane__desc">{pane.desc}</p>
                <ul className="pane__links" data-cols={pane.cols}>
                  {pane.links.map((l) => (
                    <li key={l.title}>
                      <Link href={l.href} className="plink">
                        <span className="plink__title">
                          {l.title}
                          <ArrowRight size={13} strokeWidth={1.6} aria-hidden />
                        </span>
                        {l.desc && <span className="plink__desc">{l.desc}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {pane.image && (
                <div className="pane__image">
                  <Image src={pane.image.src} alt={pane.image.alt} fill sizes="401px" />
                </div>
              )}
            </div>
          </div>
        )}

        {open === 'search' && (
          <div className="card" role="dialog" aria-label="Search" onClick={closeOnLink}>
            <h2 className="card__title" style={{ textTransform: 'none' }}>
              Search
            </h2>
            <input
              className="search__input"
              type="search"
              placeholder="Products, pages and documents"
              aria-label="Search products, pages and documents"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {results.length > 0 && (
              <ul className="card__rows search__results">
                {results.map((r) => (
                  <li key={`${r.title}-${r.href}-${r.context}`}>
                    <Link href={r.href}>
                      {r.title}
                      <small>{r.context}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query.trim().length >= 2 && results.length === 0 && <p className="search__empty">Nothing matches that. Try a product name such as MCC or WS-400.</p>}
          </div>
        )}

        {open === 'contact' && (
          <div className="card" role="dialog" aria-label="Contact" onClick={closeOnLink}>
            <h2 className="card__title" style={{ textTransform: 'none' }}>
              Contact Subtleweigh
            </h2>
            <ul className="card__rows">
              <li>
                <a href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                  <small>Email</small>
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                  <small>Phone</small>
                </a>
              </li>
            </ul>
            <address>
              {CONTACT.address.map((line) => (
                <span key={line} style={{ display: 'block' }}>
                  {line}
                </span>
              ))}
            </address>
            <Link href="/contact" className="btn btn--violet">
              Discuss a project
            </Link>
          </div>
        )}

        {open === 'documents' && (
          <div className="card" role="dialog" aria-label="Documents" onClick={closeOnLink}>
            <h2 className="card__title" style={{ textTransform: 'none' }}>
              Documents
            </h2>
            <ul className="card__rows">
              {DOCUMENTS.map((d) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noreferrer">
                    {d.title}
                    <small>{d.desc}</small>
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/resources" className="tlink">
              All resources
            </Link>
          </div>
        )}
      </header>

      {open !== null && open !== 'mobile' && <button type="button" className="veil" aria-label="Close" tabIndex={-1} onClick={close} />}

      {open === 'mobile' && (
        <nav className="mobile" aria-label="Main" onClick={closeOnLink}>
          {/* Level 1: categories */}
          {!mobileCat && (
            <ul className="mobile__level" key="l1">
              {NAV.map((c, i) => (
                <li key={c.id}>
                  <button type="button" className="mobile__row" onClick={() => setLevel({ cat: i, tab: null })}>
                    {c.label}
                    <ChevronRight size={20} strokeWidth={1.6} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Level 2: the category's tabs */}
          {mobileCat && !mobileTab && (
            <ul className="mobile__level" key={`l2-${mobileCat.id}`}>
              <li>
                <button type="button" className="mobile__row mobile__back" onClick={() => setLevel({ cat: null, tab: null })}>
                  <ChevronLeft size={18} strokeWidth={1.6} aria-hidden />
                  All categories
                </button>
              </li>
              <li>
                <Link href={mobileCat.href} className="mobile__row">
                  {mobileCat.overview}
                  <ArrowRight size={18} strokeWidth={1.6} aria-hidden />
                </Link>
              </li>
              {mobileCat.tabs.map((t, i) => (
                <li key={t.id}>
                  <button type="button" className="mobile__row" onClick={() => setLevel({ cat: level.cat, tab: i })}>
                    {t.label}
                    <ChevronRight size={20} strokeWidth={1.6} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Level 3: the tab's links */}
          {mobileCat && mobileTab && (
            <ul className="mobile__level" key={`l3-${mobileTab.id}`}>
              <li>
                <button type="button" className="mobile__row mobile__back" onClick={() => setLevel({ cat: level.cat, tab: null })}>
                  <ChevronLeft size={18} strokeWidth={1.6} aria-hidden />
                  {mobileCat.label}
                </button>
              </li>
              <li>
                <p className="mobile__heading">{mobileTab.label}</p>
                <p className="mobile__desc">{mobileTab.desc}</p>
              </li>
              {mobileTab.links.map((l) => (
                <li key={l.title}>
                  <Link href={l.href} className="mobile__row">
                    <span>
                      {l.title}
                      {l.desc && <small>{l.desc}</small>}
                    </span>
                    <ArrowRight size={18} strokeWidth={1.6} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      )}
    </>
  );
}
