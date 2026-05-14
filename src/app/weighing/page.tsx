import Image from 'next/image';
import SiteNav from '@/components/SiteNav';

const productRange = [
  { label: 'Belt Weigh Scales' },
  { label: 'Belt Weigh Feeders' },
  { label: 'Loss-in-Weight Feeders' },
  { label: 'Hopper Weighing Solutions' },
];

const panelWorks = [
  'Compact plants where sensors and the control panel are in close proximity',
  'Sites where existing cable infrastructure can be reused',
  'Teams highly familiar with conventional wiring practices',
];

const panelChallenges = [
  'Long cable runs increase material and labour costs significantly',
  'Extended signal paths are susceptible to EMI from motors, VFDs and power cables',
  'Fault diagnosis means tracing the full cable length — slow during a stoppage',
  'Scaling up requires returning to the panel to add more wiring',
];

const fieldbusBenefits = [
  'Wiring costs fall significantly — one fibre trunk replaces hundreds of metres of multi-core cable',
  'Signal integrity is protected from the moment of measurement — no long copper path exposed to plant noise',
  'Optical fibre is immune to ground loops, surge events and EMI',
  'Faults are localised to a small zone around the field unit — faster diagnosis, shorter downtime',
  'Scaling up means deploying a new field DAS-32 — no panel re-wiring needed',
  'The digital backbone is ready for remote diagnostics, advanced analytics and IIoT',
];

const costTable = [
  {
    area: 'Cable Cost',
    panel:
      'Long shielded cables from each sensor to the panel — significant material cost over plant distances',
    fieldbus:
      'Short local cables from sensors to the nearby DAS-32. A single fibre trunk carries all data back to the panel',
  },
  {
    area: 'Installation Labour',
    panel:
      'Cable pulling, ferruling, termination and loop testing across long routes — a substantial portion of total project cost',
    fieldbus:
      'Fewer long-distance runs, fewer terminations, faster loop checkout — a measurable reduction in site hours',
  },
  {
    area: 'Panel Complexity',
    panel:
      'High wiring density, more terminal blocks — larger panel, longer assembly time',
    fieldbus:
      'Cleaner panel, fewer cable entries, smaller footprint — simpler to assemble and easier to maintain over time',
  },
  {
    area: 'Net Project Cost',
    panel: 'Higher — cable volume, installation effort and panel size',
    fieldbus:
      'Lower overall — savings in wiring, labour and panel assembly outweigh the hardware difference',
  },
];

const atAGlance = [
  {
    title: 'Lower Total Cost',
    body: 'Reduced cable quantities, faster installation and lower maintenance overhead deliver a better total cost of ownership over the plant lifecycle. Fewer fault-related production losses compound the saving further.',
  },
  {
    title: 'Higher Reliability',
    body: 'Digitising signals at source eliminates the most common cause of measurement errors. Faster fault localisation means shorter recovery windows and a more stable production environment.',
  },
  {
    title: 'Installation Simplicity',
    body: 'One digital trunk replaces many long analog cables — fewer terminations, less conduit, simpler panel. Installation becomes faster and more predictable.',
  },
];

export default function WeighingPage() {
  return (
    <div className="bg-white text-zinc-900">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-zinc-50 via-white to-white px-6 pb-24 pt-28 sm:pt-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Solution 01 · Weighing & Material Handling
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              In-house weighing technology, engineered for the plant floor.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-700">
              Subtleweigh Electric has over two decades of experience in weighing
              and dosing of bulk materials across mining, steel, power generation
              and chemicals. At the heart of our process weighing is the{' '}
              <strong className="text-zinc-900">SWC-64-ETH</strong> — a smart
              weigh controller designed to transform plant operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#architecture"
                className="rounded-md bg-red-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
              >
                See the architecture
              </a>
              <a
                href="#contact"
                className="rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-100"
              >
                Talk to engineers
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/weighing/swc-64-eth.png"
              alt="SWC-64-ETH Smart Weigh Controller — front and side views"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Mission paragraph */}
      <section className="border-b border-zinc-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-xl leading-relaxed text-zinc-700 sm:text-2xl">
            Our control architecture continuously monitors and drives plant
            productivity, maximising asset utilisation and process efficiency.
            By maintaining tight control over raw material consumption, our
            weighing solutions help reduce cost of production and improve
            product quality.
          </p>
        </div>
      </section>

      {/* Product range */}
      <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Product Range
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Precision weighing systems, engineered for accuracy and consistency.
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <ul className="space-y-3 text-zinc-800">
              {productRange.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-5 py-4 shadow-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-red-700" />
                  <span className="text-base">{p.label}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-4">
              <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
                <Image
                  src="/weighing/lwf.png"
                  alt="Loss-in-Weight Feeder"
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-contain"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/90 to-transparent px-4 py-3 text-xs uppercase tracking-wider text-zinc-700">
                  (a) Loss-in-Weight Feeder
                </figcaption>
              </figure>
              <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
                <Image
                  src="/weighing/bwf.png"
                  alt="Belt Weigh Feeder"
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-contain"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/90 to-transparent px-4 py-3 text-xs uppercase tracking-wider text-zinc-700">
                  (b) Belt Weigh Feeder
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SWC-64 spotlight */}
      <section className="border-b border-zinc-200 bg-white px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/weighing/swc-64-eth.png"
              alt="SWC-64-ETH Smart Weigh Controller"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Fig. 1 — SWC-64-ETH
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              End-to-end in-house capability — from signal acquisition to
              process communication.
            </h2>
            <div className="mt-6 space-y-5 text-zinc-700">
              <div>
                <h3 className="text-base font-semibold text-zinc-900">
                  Proprietary Weighing Controller
                </h3>
                <p className="mt-2 leading-relaxed">
                  Designed and developed in-house, with native support for
                  PROFIBUS, PROFINET, and Modbus TCP/IP communication protocols
                  — enabling seamless integration with leading PLC and DCS
                  platforms.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-zinc-900">
                  Robust Signal Acquisition Device
                </h3>
                <p className="mt-2 leading-relaxed">
                  A dedicated high-precision signal acquisition unit for load
                  cell and tachometer measurement, engineered to deliver
                  stable, accurate readings in electrically noisy industrial
                  environments.
                </p>
              </div>
              <p className="leading-relaxed">
                This end-to-end in-house capability — from signal acquisition
                through to process communication — allows Subtleweigh to offer
                tightly integrated, field-proven weighing solutions with full
                control over hardware, firmware, and software.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture intro */}
      <section
        id="architecture"
        className="border-b border-zinc-200 bg-zinc-50 px-6 py-24"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Panel-Based vs Field-Based Signal Acquisition
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            A guide for plant decision makers.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-700">
            Subtleweigh&apos;s distributed acquisition architecture improves
            signal reliability and simplifies installation. By minimising
            long-distance analog wiring and shifting to a digital backbone, the
            system reduces installation complexity and overall project cost —
            making it well-suited to modern, large-scale industrial plants.
          </p>
          <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-zinc-600">
            Both Panel Series and Fieldbus Series architectures are fully
            supported. The right choice depends on your layout, your scale, and
            where your plant is headed next.
          </p>
        </div>
      </section>

      {/* Panel Series */}
      <section className="border-b border-zinc-200 bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                Panel Series
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                Proven, familiar, centralised.
              </h2>
              <p className="mt-5 leading-relaxed text-zinc-700">
                Every signal from the field — load cells, tachometers, digital
                inputs and outputs — travels back to the control panel over its
                own copper cable, all the way to the DAS-32. The DAS-32 and
                SWC-64-ETH then communicate via Ethernet using
                Subtleweigh&apos;s HSDC protocol.
              </p>
            </div>
            <figure className="relative">
              <div className="relative aspect-[17/7] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <Image
                  src="/weighing/panel-series.png"
                  alt="Panel Series — centralised signal acquisition architecture"
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs uppercase tracking-wider text-zinc-500">
                Fig. 2 — Panel Series: Centralised Signal Acquisition
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                Where it works well
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
                {panelWorks.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span className="text-emerald-600">›</span> {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-700">
                Where it creates challenges
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
                {panelChallenges.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span className="text-amber-600">›</span> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-zinc-600">
            As plant scale and automation complexity increase, signal routing
            becomes a significant engineering and maintenance consideration.
          </p>
        </div>
      </section>

      {/* Fieldbus Series */}
      <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <figure className="relative order-last lg:order-first">
              <div className="relative aspect-[17/7] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <Image
                  src="/weighing/fieldbus-series.png"
                  alt="Fieldbus Series — field-based signal acquisition architecture"
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs uppercase tracking-wider text-zinc-500">
                Fig. 3 — Fieldbus Series: Field-Based Signal Acquisition
              </figcaption>
            </figure>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                Fieldbus Series
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                Engineered for modern plant layouts.
              </h2>
              <p className="mt-5 leading-relaxed text-zinc-700">
                The DAS-32 is a ruggedised field unit mounted close to the
                sensors — near the conveyor, weigh feeder, or measurement
                point. Sensors connect over very short local runs, and the
                DAS-32 digitises the signal right at the source. A single
                communication link then carries clean digital data back to the
                SWC-64-ETH in the panel.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                Optical Fibre — preferred for reliability
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-700">
                Immune to EMI. Suitable for any distance. Stable digital
                backbone for modern plant environments.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
                Shielded RJ45 — short distances
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-700">
                Suitable where distance is under 100 metres and familiarity
                with copper is preferred.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <h3 className="text-base font-semibold text-zinc-900">
              What this means for your plant
            </h3>
            <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-zinc-700 sm:grid-cols-2">
              {fieldbusBenefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="text-red-700">›</span> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cost comparison */}
      <section className="border-b border-zinc-200 bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Understanding Project Cost
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Where the economics of both architectures actually land.
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-zinc-700">
            The hardware cost difference between the two architectures is
            small. The bigger variable is wiring and installation — and
            that&apos;s where the Fieldbus Series delivers a meaningful cost
            advantage, particularly as plant size increases.
          </p>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-200 shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-zinc-100 text-zinc-700">
                <tr>
                  <th className="px-5 py-4 font-semibold">Cost Area</th>
                  <th className="px-5 py-4 font-semibold">Panel Series</th>
                  <th className="px-5 py-4 font-semibold text-red-700">
                    Fieldbus Series
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white text-zinc-700">
                {costTable.map((row) => (
                  <tr key={row.area} className="align-top">
                    <td className="px-5 py-4 font-semibold text-zinc-900">
                      {row.area}
                    </td>
                    <td className="px-5 py-4 leading-relaxed">{row.panel}</td>
                    <td className="px-5 py-4 leading-relaxed">{row.fieldbus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            At a Glance
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Three reasons modern plants are moving to the Fieldbus Series.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {atAGlance.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-lg font-bold text-zinc-900">{card.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Plant in design, expansion, or migration?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">
            Talk to our weighing engineers about whether the Panel Series or
            Fieldbus Series is the right fit for your layout and scale. No
            obligation — just an informed conversation about what suits the
            plant you&apos;re building.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@subtleweighelectric.com?subject=Weighing%20Architecture%20Enquiry"
              className="rounded-md bg-red-800 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
            >
              Email our team
            </a>
            <a
              href="tel:+919830322382"
              className="rounded-md border border-zinc-300 bg-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-100"
            >
              +91 98303 22382
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white px-6 py-10">
        <div className="mx-auto max-w-6xl text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Subtleweigh Electric (India) Pvt. Ltd. —
          The Power of Integration
        </div>
      </footer>
    </div>
  );
}
