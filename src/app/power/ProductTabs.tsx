'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export type SpecGroup = {
  section: string;
  rows: { label: string; value: string }[];
};

export type Product = {
  code: string;
  fullName: string;
  blurb: string;
  description: string;
  features?: string[];
  photos: { src: string; alt: string }[];
  specs?: SpecGroup[];
};

export default function ProductTabs({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const [showSpecs, setShowSpecs] = useState(false);
  const product = products[active];

  // close the spec drawer when the product changes
  useEffect(() => {
    setShowSpecs(false);
  }, [product.code]);

  // ESC to close
  useEffect(() => {
    if (!showSpecs) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSpecs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSpecs]);

  return (
    <section
      id="products"
      className="relative border-b border-zinc-200 bg-zinc-50 pb-20"
    >
      {/* Header + tabs (centred) */}
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">The range</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Seven panel types, one engineering team.
        </h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-zinc-700">
          Pick a panel below — engineered, fabricated, wired and tested in
          full at our Kolkata facility.
        </p>

        <div
          role="tablist"
          aria-label="Power panel types"
          className="mt-10 -mx-2 flex gap-2 overflow-x-auto px-2 pb-2"
        >
          {products.map((p, i) => {
            const isActive = i === active;
            return (
              <button
                key={p.code}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`group flex shrink-0 flex-col items-start rounded-xl border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-red-300 bg-white shadow-md'
                    : 'border-zinc-200 bg-white/60 hover:border-zinc-300 hover:bg-white'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    isActive ? 'text-red-700' : 'text-zinc-500'
                  }`}
                >
                  {p.code}
                </span>
                <span
                  className={`mt-1 text-sm font-semibold leading-tight ${
                    isActive ? 'text-zinc-900' : 'text-zinc-700'
                  }`}
                >
                  {p.fullName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Medium-size rolling image stage with overlay */}
      <div className="mx-auto mt-8 max-w-6xl px-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-900 shadow-lg sm:aspect-[16/9]">
          <RollingImages product={product} />

          {/* Glass content overlay (bottom) */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="bg-gradient-to-t from-black/85 via-black/55 to-transparent px-6 pb-8 pt-24 backdrop-blur-[2px] sm:px-10 sm:pb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-red-300">
                  {product.code}
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  {product.fullName}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {product.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                {product.specs && (
                  <button
                    type="button"
                    onClick={() => setShowSpecs(true)}
                    className="rounded-md bg-red-800 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-red-700"
                  >
                    View specifications →
                  </button>
                )}
                <Link
                  href="/#contact"
                  className="rounded-md border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Request a quote
                </Link>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features + no-specs note (centred) */}
      <div className="mx-auto max-w-6xl px-6">
        {product.features && product.features.length > 0 && (
          <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {product.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm leading-snug text-zinc-700 shadow-sm"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700" />
                {f}
              </li>
            ))}
          </ul>
        )}

        {!product.specs && (
          <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white px-5 py-4 text-xs leading-relaxed text-zinc-500">
            <strong className="text-zinc-700">Specifications:</strong> A
            detailed type-test and design-data table is available on request —
            share your plant requirements and we&apos;ll send the relevant
            tables for {product.code}.
          </div>
        )}
      </div>

      {/* Slide-in spec drawer */}
      <SpecDrawer
        open={showSpecs}
        onClose={() => setShowSpecs(false)}
        product={product}
      />
    </section>
  );
}

function RollingImages({ product }: { product: Product }) {
  const [idx, setIdx] = useState(0);
  const photos = product.photos;
  const count = photos.length;

  useEffect(() => {
    setIdx(0);
  }, [product.code]);

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), 5000);
    return () => clearInterval(t);
  }, [product.code, count]);

  if (count === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-200 text-sm text-zinc-500">
        Photos coming soon
      </div>
    );
  }

  return (
    <>
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {photos.map((ph) => (
          <div key={ph.src} className="relative h-full w-full shrink-0">
            <Image
              src={ph.src}
              alt={ph.alt}
              fill
              sizes="(min-width: 1280px) 1100px, (min-width: 768px) 90vw, 100vw"
              priority
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-center gap-1.5">
          {photos.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all ${
                i === idx ? 'w-8 bg-white' : 'w-4 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

function SpecDrawer({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      {/* Panel */}
      <aside
        aria-hidden={!open}
        aria-label={`${product.code} specifications`}
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red-700">
              {product.code}
            </p>
            <h4 className="mt-0.5 text-lg font-bold text-zinc-900">
              Technical Data Sheet
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition hover:bg-zinc-100"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-6">
          {product.specs ? (
            <div className="overflow-hidden rounded-xl border border-zinc-200">
              <table className="min-w-full text-left text-sm">
                <tbody className="divide-y divide-zinc-200">
                  {product.specs.map((group) => (
                    <SpecRows key={group.section} group={group} />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-zinc-600">
              Specifications for {product.code} are available on request.
            </p>
          )}
        </div>
      </aside>
    </>
  );
}

function SpecRows({ group }: { group: SpecGroup }) {
  return (
    <>
      <tr className="bg-zinc-50">
        <th
          colSpan={2}
          className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.15em] text-zinc-600"
        >
          {group.section}
        </th>
      </tr>
      {group.rows.map((row) => (
        <tr key={row.label} className="align-top">
          <td className="w-1/3 px-5 py-3 text-sm font-semibold text-zinc-900">
            {row.label}
          </td>
          <td className="px-5 py-3 text-sm leading-relaxed text-zinc-700">
            {row.value}
          </td>
        </tr>
      ))}
    </>
  );
}
