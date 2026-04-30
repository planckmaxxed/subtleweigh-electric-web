'use client';

import {
  ClipboardList,
  Compass,
  Factory,
  FileCheck2,
  Headphones,
  Package,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const steps: {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: 'Initial Enquiry', Icon: ClipboardList },
  { label: 'Order Confirmation', Icon: FileCheck2 },
  { label: 'Technical Drawings', Icon: Compass },
  { label: 'Production Initiation', Icon: Factory },
  { label: 'Quality Check', Icon: ShieldCheck },
  { label: 'Customer Inspection', Icon: Search },
  { label: 'Packaging & Shipment', Icon: Package },
  { label: 'Post-Delivery Support', Icon: Headphones },
];

export default function CapabilityProcess() {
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

  // heading reveals first, then 8 steps stagger in along the timeline
  const headingT = revealAt(progress, 0.05, 0.16);
  const stepTs = steps.map((_, i) =>
    revealAt(progress, 0.2 + i * 0.05, 0.28 + i * 0.05),
  );
  const lineT = revealAt(progress, 0.22, 0.2 + (steps.length - 1) * 0.05 + 0.08);

  // light → dark transition once timeline has fully landed (kept tight)
  const bgT = revealAt(progress, 0.86, 0.93);
  const lerp = (a: number, b: number) => Math.round(a + (b - a) * bgT);
  const bg = `rgb(${lerp(244, 0)}, ${lerp(244, 0)}, ${lerp(245, 0)})`;
  const dark = bgT > 0.5;

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-zinc-200"
      style={{ backgroundColor: bg, color: dark ? '#fafafa' : '#18181b', minHeight: '220vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          {/* From Vision to Reality intro */}
          <div className="text-center" style={revealStyle(headingT)}>
            <h2
              className={`text-3xl font-bold tracking-tight sm:text-4xl ${
                dark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              From Vision to <span className="text-red-700">Reality</span>
            </h2>
            <p
              className={`mt-3 text-lg font-medium ${
                dark ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              Seamless Processes, Exceptional Outcomes
            </p>
            <p
              className={`mx-auto mt-4 max-w-3xl ${
                dark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              At every step, we prioritize precision, transparency, and customer
              satisfaction. From enquiry to delivery, our meticulous process
              ensures reliable solutions tailored to your needs.
            </p>
          </div>

          {/* 8-step animated timeline */}
          <div className="relative mt-12">
            {/* Track + fill behind the icons — anchored to icon centres (desktop only) */}
            <div
              className={`pointer-events-none absolute left-[6.25%] right-[6.25%] top-8 hidden h-[2px] lg:block ${
                dark ? 'bg-white/15' : 'bg-zinc-300'
              }`}
            >
              <div
                className="h-full bg-red-800"
                style={{
                  width: `${lineT * 100}%`,
                  transition: 'width 120ms linear',
                }}
              />
            </div>

            <ol className="relative grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 lg:grid-cols-8">
              {steps.map((step, i) => {
                const t = stepTs[i];
                const isFirst = i === 0;
                const isLast = i === steps.length - 1;
                let bubble: string;
                if (isLast) {
                  bubble = 'border-red-800 bg-red-800 text-white';
                } else if (isFirst) {
                  bubble = dark
                    ? 'border-white/15 bg-zinc-800 text-zinc-400'
                    : 'border-zinc-300 bg-zinc-200 text-zinc-500';
                } else {
                  bubble = dark
                    ? 'border-white/40 bg-white text-zinc-900'
                    : 'border-zinc-300 bg-white text-zinc-700';
                }
                const { Icon } = step;
                return (
                  <li
                    key={step.label}
                    className="flex flex-col items-center"
                    style={revealStyle(t)}
                  >
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full border shadow-sm transition-colors duration-300 ${bubble}`}
                      style={{ transform: `scale(${0.8 + 0.2 * t})` }}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div
                      className={`mt-3 text-center text-xs font-semibold leading-tight ${
                        dark ? 'text-zinc-200' : 'text-zinc-900'
                      }`}
                    >
                      {step.label}
                    </div>
                  </li>
                );
              })}
            </ol>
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
    transform: `translateY(${(1 - eased) * 36}px)`,
    transition: 'opacity 120ms linear, transform 120ms linear',
  };
}
