'use client';

import { mixColor } from '@/lib/heroMotion';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Weighing', href: '/weighing' },
  { label: 'Automation', href: '/#automation' },
  { label: 'Power', href: '/power' },
  { label: 'About', href: '/#about' },
  { label: 'Careers', href: '/#careers' },
  { label: 'Contact', href: '/#contact' },
];

export default function HeroNav({ t }: { t: number }) {
  // t: 0 = dark (load), 1 = light (scrolled)
  const surface = mixColor('#141414', '#ffffff', t);
  const border = mixColor('#2a2a2a', '#dddddd', t);
  const text = mixColor('#cfcfcf', '#444444', t);

  return (
    <div
      className="fixed top-3 right-0 z-40 hidden md:block"
      style={{ pointerEvents: 'auto' }}
    >
      <nav
        className="flex items-center gap-5 rounded-l-xl border border-r-0 px-5 py-2 text-xs"
        style={{ background: surface, borderColor: border, color: text }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="whitespace-nowrap uppercase tracking-wider transition-opacity hover:opacity-70"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
