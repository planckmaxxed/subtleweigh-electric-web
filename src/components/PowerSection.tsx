'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const lvCells = [
  { code: 'MCC', name: 'Motor control centre' },
  { code: 'PCC', name: 'Power control centre' },
  { code: 'VFD', name: 'Variable frequency drive' },
  { code: 'APFC', name: 'Auto power factor correction' },
  { code: 'LDB', name: 'Lighting distribution board' },
];

const autoCells = [
  { code: 'PLC panels', name: 'Programmable logic control' },
  { code: 'DCS panels', name: 'Distributed control system' },
  { code: 'Remote I/O', name: 'Field I/O panels' },
  { code: 'LCS', name: 'Local control stations' },
  { code: 'Control desks', name: 'Operator control desks' },
];

type Tone = 'lv' | 'auto' | 'mv';
const toneClasses: Record<
  Tone,
  { cell: string; code: string; sub: string; label: string }
> = {
  lv: {
    cell: 'border-sky-200 bg-sky-50',
    code: 'text-sky-900',
    sub: 'text-sky-700/80',
    label: 'text-sky-700',
  },
  auto: {
    cell: 'border-emerald-200 bg-emerald-50',
    code: 'text-emerald-900',
    sub: 'text-emerald-700/80',
    label: 'text-emerald-700',
  },
  mv: {
    cell: 'border-zinc-300 bg-zinc-100',
    code: 'text-zinc-900',
    sub: 'text-zinc-600',
    label: 'text-zinc-600',
  },
};

export default function PowerSection() {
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
  const lvTs = lvCells.map((_, i) =>
    revealAt(progress, 0.22 + i * 0.04, 0.32 + i * 0.04),
  );
  const abbT = revealAt(progress, 0.46, 0.56);
  const autoTs = autoCells.map((_, i) =>
    revealAt(progress, 0.58 + i * 0.04, 0.68 + i * 0.04),
  );
  const mvT = revealAt(progress, 0.82, 0.92);

  return (
    <section
      id="power"
      ref={sectionRef}
      className="relative bg-zinc-50 text-zinc-900"
      style={{ minHeight: '260vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div style={revealStyle(headingT)}>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Solution 03
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              <span className="text-red-700">Power</span> & Electrical Panels
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-700">
              A comprehensive range of low-voltage and medium-voltage panels,
              built with an emphasis on reliability, safety, and superior
              finish.
            </p>
          </div>

          <div className="mt-10">
            {/* Low Voltage */}
            <PanelGroup label="Low Voltage" tone="lv">
              <PanelGrid>
                {lvCells.slice(0, 4).map((c, i) => (
                  <div key={c.code} style={revealStyle(lvTs[i])}>
                    <PanelCell tone="lv" code={c.code} name={c.name} />
                  </div>
                ))}
              </PanelGrid>
              <PanelGrid>
                <div style={revealStyle(lvTs[4])}>
                  <PanelCell tone="lv" code={lvCells[4].code} name={lvCells[4].name} />
                </div>
                <div
                  className="col-span-3 flex flex-col justify-center rounded-xl border border-blue-300 bg-blue-900 p-4 shadow-md"
                  style={revealStyle(abbT)}
                >
                  <h4 className="text-base font-semibold text-white">
                    ABB ArTuK certified
                  </h4>
                  <p className="mt-1 text-xs leading-snug text-blue-100">
                    Authorised LV integrator · IEC 61439 · Design-verified assembly
                  </p>
                </div>
              </PanelGrid>
            </PanelGroup>

            {/* Automation */}
            <PanelGroup label="Automation" tone="auto" className="mt-6">
              <PanelGrid>
                {autoCells.slice(0, 4).map((c, i) => (
                  <div key={c.code} style={revealStyle(autoTs[i])}>
                    <PanelCell tone="auto" code={c.code} name={c.name} />
                  </div>
                ))}
              </PanelGrid>
              <PanelGrid>
                <div style={revealStyle(autoTs[4])}>
                  <PanelCell
                    tone="auto"
                    code={autoCells[4].code}
                    name={autoCells[4].name}
                  />
                </div>
              </PanelGrid>
            </PanelGroup>

            {/* Medium Voltage */}
            <PanelGroup label="Medium Voltage" tone="mv" className="mt-6">
              <PanelGrid>
                <div style={revealStyle(mvT)}>
                  <PanelCell tone="mv" code="MV switchgear" name="Medium voltage panels" />
                </div>
              </PanelGrid>
            </PanelGroup>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-zinc-900">
                Want photos, descriptions and specifications for each panel?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                PCC, MCC, VFD, APFC, DGSP, LDP and Bus Duct — all in one place.
              </p>
            </div>
            <Link
              href="/power"
              className="rounded-md bg-red-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-red-700"
            >
              Explore Power →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelGroup({
  label,
  tone,
  className = '',
  children,
}: {
  label: string;
  tone: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const t = toneClasses[tone];
  return (
    <div className={`flex items-stretch gap-4 sm:gap-6 ${className}`}>
      <div
        className={`hidden w-5 shrink-0 items-center justify-center sm:flex ${t.label}`}
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          {label}
        </span>
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.3em] sm:hidden ${t.label}`}
        >
          {label}
        </p>
        {children}
      </div>
    </div>
  );
}

function PanelGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{children}</div>;
}

function PanelCell({
  tone,
  code,
  name,
}: {
  tone: Tone;
  code: string;
  name: string;
}) {
  const t = toneClasses[tone];
  return (
    <div
      className={`flex flex-col justify-center rounded-xl border ${t.cell} p-4 transition`}
    >
      <div className={`text-base font-semibold ${t.code}`}>{code}</div>
      <div className={`mt-1 text-xs leading-snug ${t.sub}`}>{name}</div>
    </div>
  );
}

function revealAt(progress: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (progress - start) / (end - start)));
}

function revealStyle(t: number): React.CSSProperties {
  const eased = 1 - Math.pow(1 - t, 3);
  return {
    opacity: eased,
    transform: `translateY(${(1 - eased) * 24}px)`,
    transition: 'opacity 120ms linear, transform 120ms linear',
  };
}
