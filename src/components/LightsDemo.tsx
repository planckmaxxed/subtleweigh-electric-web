'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type View = 'default' | 'left' | 'centre' | 'right' | 'all';

const sources: Record<View, string> = {
  default: '/lights/all_dark.png',
  left: '/lights/left.png',
  centre: '/lights/centre.png',
  right: '/lights/right.png',
  all: '/lights/all_light.png',
};

const buttons: { view: Exclude<View, 'default'>; label: string; href: string }[] = [
  { view: 'left', label: 'Weighing', href: '/weighing' },
  { view: 'centre', label: 'Process Automation', href: '/#automation' },
  { view: 'right', label: 'Power', href: '/power' },
];

export default function LightsDemo() {
  const [view, setView] = useState<View>('default');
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

  const headingT = revealAt(progress, 0.05, 0.18);
  const imageT = revealAt(progress, 0.15, 0.3);
  const buttonsT = revealAt(progress, 0.3, 0.45);

  // dark → light handoff at the tail. Light end matches the /lights/plant-light
  // image's bottom (floor) colour — rgb(249,245,245) — so the boundary into the next
  // (Weighing) section is visually seamless.
  const handoffT = revealAt(progress, 0.78, 0.86);
  const lerp = (a: number, b: number) => Math.round(a + (b - a) * handoffT);
  const bg = `rgb(${lerp(0, 249)}, ${lerp(0, 245)}, ${lerp(0, 245)})`;
  const isLight = handoffT > 0.5;

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10"
      style={{ backgroundColor: bg, minHeight: '200vh' }}
    >
      <div className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden">
        {/* Dark interactive plant — fades out during the handoff */}
        <div
          className="absolute inset-x-0 bottom-0 top-[2%]"
          style={{ ...revealStyle(imageT), opacity: (1 - handoffT) * Math.max(0, Math.min(1, imageT)) }}
        >
          {(Object.keys(sources) as View[]).map((key) => (
            <Image
              key={key}
              src={sources[key]}
              alt={key}
              fill
              sizes="100vw"
              className={`object-cover object-top transition-opacity duration-300 ${
                view === key ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Light plant — same positioning and scale as the dark plant for a clean handoff */}
        <div
          className="absolute inset-x-0 bottom-0 top-[5%]"
          style={{ opacity: handoffT }}
        >
          <Image
            src="/lights/plant-light.png"
            alt="Integrated plant — light view"
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        {/* Heading at top — colors flip to dark as bg goes light */}
        <div
          className={`absolute inset-x-0 top-0 z-10 bg-gradient-to-b ${
            isLight
              ? 'from-white/80 via-white/30 to-transparent'
              : 'from-black/70 via-black/30 to-transparent'
          } px-6 pb-16 pt-24 text-center`}
          style={revealStyle(headingT)}
        >
          <p
            className={`text-xs uppercase tracking-[0.3em] ${
              isLight ? 'text-zinc-500' : 'text-zinc-300'
            }`}
          >
            Three Businesses · One Capability
          </p>
          <h2
            className={`mt-3 cursor-default text-3xl font-semibold tracking-tight sm:text-4xl ${
              isLight ? 'text-zinc-900' : 'text-white'
            }`}
            onMouseEnter={() => setView('all')}
            onMouseLeave={() => setView('default')}
            onFocus={() => setView('all')}
            onBlur={() => setView('default')}
            tabIndex={0}
          >
            Explore our <span className="text-red-500">integrated</span> solutions
          </h2>
          <p
            className={`mx-auto mt-3 max-w-2xl text-sm sm:text-base ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            Hover a button below to see each solution come alive — or hover the
            heading to see the full plant lit up.
          </p>
        </div>

        {/* Buttons — flip styling between dark and light */}
        <div
          className="absolute bottom-[12%] left-1/2 z-10 flex -translate-x-1/2 flex-wrap justify-center gap-4 px-6"
          style={revealStyle(buttonsT)}
        >
          {buttons.map(({ view: target, label, href }) => (
            <a
              key={target}
              href={href}
              onMouseEnter={() => setView(target)}
              onMouseLeave={() => setView('default')}
              onFocus={() => setView(target)}
              onBlur={() => setView('default')}
              className={`group relative inline-flex min-w-[160px] items-center justify-center px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] transition focus:outline-none ${
                isLight ? 'text-zinc-900' : 'text-white'
              }`}
            >
              <span
                className={`absolute inset-0 border backdrop-blur-md transition ${
                  isLight
                    ? 'border-zinc-300 bg-white/70 group-hover:border-zinc-900 group-hover:bg-white'
                    : 'border-white/30 bg-black/40 group-hover:border-white group-hover:bg-black/70'
                }`}
              />
              <span
                className={`absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                  isLight ? 'bg-zinc-900' : 'bg-white'
                }`}
              />
              <span className="relative">{label}</span>
            </a>
          ))}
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
    transform: `translateY(${(1 - eased) * 32}px)`,
    transition: 'opacity 120ms linear, transform 120ms linear',
  };
}
