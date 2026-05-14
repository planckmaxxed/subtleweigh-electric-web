'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const productRange = [
  'Belt Weigh Scales',
  'Belt Weigh Feeders',
  'Loss-in-Weight Feeders',
  'Hopper Weighing Solutions',
];

const productImages = [
  { src: '/weighing/lwf.png', alt: 'Loss-in-Weight Feeder' },
  { src: '/weighing/bwf.png', alt: 'Belt Weigh Feeder' },
];

export default function WeighingSection() {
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

  const headingT = revealAt(progress, 0.04, 0.18);
  const rangeT = revealAt(progress, 0.22, 0.38);
  const productTs = productImages.map((_, i) =>
    revealAt(progress, 0.32 + i * 0.08, 0.46 + i * 0.08),
  );
  const controllerT = revealAt(progress, 0.55, 0.7);
  const ctaT = revealAt(progress, 0.78, 0.9);

  return (
    <section
      id="weighing"
      ref={sectionRef}
      className="relative text-zinc-900"
      style={{ backgroundColor: 'rgb(249, 245, 245)', minHeight: '260vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div style={revealStyle(headingT)}>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Solution 01
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              <span className="text-red-700">Weighing</span> & Material Handling
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-700">
              Precision weighing systems engineered for high accuracy and
              consistency in demanding industrial environments — backed by
              proprietary, in-house developed controllers and signal acquisition.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
            {/* Product range list */}
            <div
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
              style={revealStyle(rangeT)}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Product Range
              </p>
              <h3 className="mt-2 text-xl font-bold text-zinc-900">
                Built around the bulk material flow.
              </h3>
              <ul className="mt-5 space-y-3 text-zinc-700">
                {productRange.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3"
                  >
                    <span className="h-2 w-2 rounded-full bg-red-700" />
                    <span className="text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Two product photos side by side */}
            <div className="grid grid-cols-2 gap-4">
              {productImages.map((img, i) => (
                <figure
                  key={img.src}
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                  style={revealStyle(productTs[i])}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 45vw"
                    className="object-contain p-3"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/80 to-transparent px-4 py-3 text-xs uppercase tracking-wider text-zinc-700">
                    {img.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* SWC-64 Controller spotlight */}
          <div
            className="mt-10 grid gap-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm lg:grid-cols-[1.2fr_1fr]"
            style={revealStyle(controllerT)}
          >
            <div className="p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-red-700">
                In-house Technology
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Smart Weighing Controller SWC-64
              </h3>
              <p className="mt-4 leading-relaxed text-zinc-700">
                Designed and developed in-house — native PROFIBUS, PROFINET and
                Modbus TCP/IP for seamless integration with leading PLC and DCS
                platforms. Paired with a dedicated high-precision signal
                acquisition unit for stable load cell and tachometer readings
                in electrically noisy environments.
              </p>
              <Link
                href="/weighing"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-red-800 transition hover:text-red-700"
              >
                Read the architecture guide <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="relative aspect-[4/3] w-full bg-zinc-50 lg:aspect-auto">
              <Image
                src="/weighing/swc-64-eth.png"
                alt="SWC-64-ETH Smart Weigh Controller"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain p-6"
              />
            </div>
          </div>

          {/* CTA */}
          <div
            className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8"
            style={revealStyle(ctaT)}
          >
            <div>
              <h4 className="text-lg font-bold text-zinc-900">
                Want the full picture?
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Panel vs Fieldbus architecture, cost economics, plant-decision
                guide.
              </p>
            </div>
            <Link
              href="/weighing"
              className="rounded-md bg-red-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-red-700"
            >
              Explore Weighing →
            </Link>
          </div>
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
