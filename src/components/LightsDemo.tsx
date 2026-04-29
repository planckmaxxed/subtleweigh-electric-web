'use client';

import Image from 'next/image';
import { useState } from 'react';

type View = 'default' | 'left' | 'centre' | 'right';

const sources: Record<View, string> = {
  default: '/all_dark.png',
  left: '/left.png',
  centre: '/centre.png',
  right: '/right.png',
};

const buttons: { view: Exclude<View, 'default'>; label: string; href: string }[] = [
  { view: 'left', label: 'Weighing', href: '#weighing' },
  { view: 'centre', label: 'Process Automation', href: '#automation' },
  { view: 'right', label: 'Power', href: '#power' },
];

export default function LightsDemo() {
  const [view, setView] = useState<View>('default');

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black">
      {(Object.keys(sources) as View[]).map((key) => (
        <Image
          key={key}
          src={sources[key]}
          alt={key}
          fill
          priority={key === 'default'}
          sizes="100vw"
          className={`object-cover object-[center_25%] transition-opacity duration-300 ${
            view === key ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/60 to-transparent pb-10 pt-6">
        <div className="mx-auto flex max-w-6xl items-end justify-between px-6">
          <div className="text-white">
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-300">
              The Power of Integration
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Subtleweigh Electric
            </h1>
          </div>
        </div>
      </div>

      <div className="absolute bottom-1/4 left-1/2 z-10 flex -translate-x-1/2 flex-wrap justify-center gap-4">
        {buttons.map(({ view: target, label, href }) => (
          <a
            key={target}
            href={href}
            onMouseEnter={() => setView(target)}
            onMouseLeave={() => setView('default')}
            onFocus={() => setView(target)}
            onBlur={() => setView('default')}
            className="group relative inline-flex min-w-[160px] items-center justify-center px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white transition focus:outline-none"
          >
            <span className="absolute inset-0 border border-white/30 bg-black/40 backdrop-blur-md transition group-hover:border-white group-hover:bg-black/70" />
            <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-white transition-all duration-300 group-hover:w-full" />
            <span className="relative">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
