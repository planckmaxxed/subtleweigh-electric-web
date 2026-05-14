'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const photos = [
  { src: '/industry/blast_furnace.jpg', alt: 'Blast furnace tap with sparks' },
  { src: '/industry/cooling_tower.jpg', alt: 'Cooling tower at sunset' },
  { src: '/industry/rolling_mill_close_up.jpg', alt: 'Hot steel in a rolling mill' },
];

export default function BuiltForMetal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress = 0 when section's top enters viewport bottom,
      // progress = 1 when sticky stage disengages at the bottom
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

  // every beat is tied to a scroll-progress window through the section.
  // sticky engages around p≈0.42 (vh/sectionHeight); heading lands during entry.
  const headingT = revealAt(progress, 0.05, 0.25);
  const quoteT = revealAt(progress, 0.18, 0.32);
  const img1T = revealAt(progress, 0.34, 0.46);
  const img2T = revealAt(progress, 0.46, 0.58);
  const img3T = revealAt(progress, 0.58, 0.7);
  const imgTs = [img1T, img2T, img3T];

  const ctaT = revealAt(progress, 0.78, 0.9);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-zinc-200 bg-zinc-50 text-zinc-900"
      style={{ minHeight: '240vh' }}
    >
      {/* Sticky stage — content stays in view while we scroll through the section */}
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          {/* Top row: heading + paragraph (left), quote (right) */}
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div style={revealStyle(headingT)}>
              <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                Built For <span className="text-red-700">Metal</span>
              </h2>
              <div className="mt-6 space-y-4 text-zinc-700">
                <p>
                  Engineered to meet the demands of power, precision, and
                  durability. From blast furnaces and pellet plants to DRI
                  plants and steel rolling mills, we build the systems that
                  form the backbone of the metal industry.
                </p>
                <p>
                  Whether you&apos;re working with steel, iron, or any other
                  heavy-duty material, our solutions are designed to withstand
                  the toughest conditions and perform where it matters most.
                </p>
              </div>
            </div>

            <div style={revealStyle(quoteT)}>
              <blockquote className="flex h-full items-center text-xl font-light leading-relaxed text-zinc-500 sm:text-2xl">
                &ldquo;Driven by engineering excellence and customer-centric
                innovation, delivering high-performance, future-ready
                automation solutions that power industries forward.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* 3 images in a row, scroll-driven sequential reveal */}
          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-6">
            {photos.map((img, i) => (
              <div
                key={img.src}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 shadow-xl"
                style={revealStyle(imgTs[i])}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center" style={revealStyle(ctaT)}>
            <h3 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Get a <span className="text-red-700">quote</span> for your upcoming project
            </h3>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-md bg-red-800 px-10 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-red-700"
            >
              Contact
            </a>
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
  // ease-out
  const eased = 1 - Math.pow(1 - t, 3);
  return {
    opacity: eased,
    transform: `translateY(${(1 - eased) * 48}px)`,
    transition: 'opacity 120ms linear, transform 120ms linear',
  };
}
