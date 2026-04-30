'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const clients = [
  { src: '/clients/ambuja.png', alt: 'Ambuja Cement' },
  { src: '/clients/bhel.png', alt: 'BHEL' },
  { src: '/clients/concast.png', alt: 'Concast' },
  { src: '/clients/jindal.png', alt: 'Jindal Steel' },
  { src: '/clients/lnt.png', alt: 'Larsen & Toubro' },
  { src: '/clients/nhpc.png', alt: 'NHPC' },
  { src: '/clients/ntpc.png', alt: 'NTPC' },
  { src: '/clients/rcrungta.png', alt: 'RC Rungta Group' },
  { src: '/clients/tatasteel.png', alt: 'Tata Steel' },
  { src: '/clients/tggenco.png', alt: 'TGGENCO' },
  { src: '/clients/ultratech.png', alt: 'UltraTech Cement' },
];

export default function ClientsIndustries() {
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

  const headT = revealAt(progress, 0.05, 0.2);
  const logoTs = clients.map((_, i) =>
    revealAt(progress, 0.22 + i * 0.05, 0.34 + i * 0.05),
  );

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="relative bg-white text-zinc-900"
      style={{ minHeight: '200vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div style={revealStyle(headT)}>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Our Esteemed Clients
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Trusted by industry <span className="text-red-700">leaders</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-700">
              We are proud to have partnered with leading organisations across
              steel, metals, cement, and process industries. Their trust
              reflects our commitment to quality and technical excellence.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {clients.map((c, i) => (
              <li
                key={c.src}
                className="flex aspect-[3/2] items-center justify-center rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
                style={revealStyle(logoTs[i])}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                    className="object-contain"
                  />
                </div>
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
