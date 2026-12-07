'use client';

import { useEffect, useState } from 'react';

export type SubNavItem = { id: string; label: string };

/** The sticky "on this page" bar for long pages: section links, the one in view marked. */
export default function SubNav({ title, items }: { title: string; items: SubNavItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let active = sections[0].id;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) active = s.id;
      setCurrent(active);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  return (
    <nav className="subnav" data-subnav aria-label="On this page">
      <div className="wrap">
        <span className="subnav__title">{title}</span>
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className="subnav__link" aria-current={current === i.id ? 'true' : undefined}>
            {i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
