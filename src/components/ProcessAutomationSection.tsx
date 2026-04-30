'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const cards = [
  {
    title: 'System Engineering & Design',
    body: 'Load lists, single-line diagrams, panel GA, schematics and BOMs — built around your process before a single sheet is cut.',
    image: '/turnkey/engineering.png',
  },
  {
    title: 'Panel Manufacturing & Integration',
    body: 'CNC fabrication, 9-tank pre-treatment and powder coating, precision wiring and assembly — every panel built and tested under one roof.',
    image: '/turnkey/manufacturing.png',
  },
  {
    title: 'PLC / DCS Programming',
    body: 'Logic developed and simulated in-house across leading PLC and DCS platforms — interlocks, sequences and alarms tuned to your plant.',
    image: '/turnkey/programming.png',
  },
  {
    title: 'SCADA Development',
    body: 'Operator-grade SCADA with custom mimics, trends and reports — commissioned on site so the plant runs the way the team expects.',
    image: '/turnkey/scada.png',
  },
];

const industries = [
  'Steel Plants',
  'Pellet Plants',
  'Sinter Plants',
  'DRI Plants',
  'Rolling Mills',
  'Cement',
  'Food & Beverage',
];

export default function ProcessAutomationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrolled = vh - rect.top;
      const total = rect.height;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const headingT = revealAt(progress, 0.04, 0.16);
  const cardTs = cards.map((_, i) =>
    revealAt(progress, 0.18 + i * 0.06, 0.3 + i * 0.06),
  );
  const industriesHeadT = revealAt(progress, 0.62, 0.72);
  const industryTs = industries.map((_, i) =>
    revealAt(progress, 0.74 + i * 0.025, 0.82 + i * 0.025),
  );

  return (
    <section
      id="automation"
      ref={sectionRef}
      className="relative bg-white text-zinc-900"
      style={{ minHeight: '280vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div style={revealStyle(headingT)}>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Solution 02
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Process <span className="text-red-700">Automation</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-700">
              End-to-end automation across the full project lifecycle — from
              sensor to dashboard. Engineering, manufacturing, programming and
              SCADA, all delivered in-house.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, i) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
                style={revealStyle(cardTs[i])}
              >
                <div className="relative aspect-[3/4] w-full bg-zinc-50">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 90vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold leading-snug text-zinc-900">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16" style={revealStyle(industriesHeadT)}>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Industries
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Where we <span className="text-red-700">deliver</span>
            </h3>
          </div>

          <ul className="mt-6 flex flex-wrap gap-3">
            {industries.map((label, i) => (
              <li
                key={label}
                className="rounded-full border border-zinc-300 bg-white px-5 py-2 text-sm text-zinc-700 shadow-sm"
                style={revealStyle(industryTs[i])}
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function revealAt(progress: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (progress - start) / (end - start)));
}

function revealStyle(t: number): React.CSSProperties {
  const eased = 1 - Math.pow(1 - t, 3);
  return {
    opacity: eased,
    transform: `translateY(${(1 - eased) * 28}px)`,
    transition: 'opacity 120ms linear, transform 120ms linear',
  };
}
