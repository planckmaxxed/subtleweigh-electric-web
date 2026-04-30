import Image from 'next/image';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';

type Product = {
  code: string;
  fullName: string;
  anchor: string;
  blurb: string;
  description: string;
  photos: { src: string; alt: string }[];
};

const products: Product[] = [
  {
    code: 'PCC',
    fullName: 'Power Control Centre',
    anchor: 'pcc',
    blurb: 'Centralised LV distribution backbone.',
    description:
      'A Power Control Centre is a centralised system for managing and distributing electrical power in industrial plants. PCCs receive power from the incoming source and distribute it across feeders, ensuring safe and efficient operation of downstream loads with built-in protection against faults and overloads.',
    photos: [
      { src: '/power/pcc-detail.webp', alt: 'PCC panel — detailed view' },
      { src: '/power/pcc-factory.webp', alt: 'PCC lineup at the factory floor' },
    ],
  },
  {
    code: 'DGSP',
    fullName: 'DG Synchronization Panel',
    anchor: 'dgsp',
    blurb: 'Synchronise multiple DG sets, share load cleanly.',
    description:
      "Subtleweigh's DG Synchronization Panel handles power management and synchronisation across multiple diesel generation sets — used in industries, offices, IT parks, hotels and hospitals. Synchronisation logic runs on PLC/DCS, keeping load sharing clean and the changeover seamless during grid outages.",
    photos: [
      { src: '/power/dgsp.png', alt: 'DG Synchronization Panel — front' },
      { src: '/power/dgsp-alt.png', alt: 'DG Synchronization Panel — alternate view' },
    ],
  },
  {
    code: 'VFD',
    fullName: 'Variable Frequency Drive Panel',
    anchor: 'vfd',
    blurb: 'Speed control and energy savings on motor drives.',
    description:
      'VFD panels house variable frequency drives and motor control components, providing speed regulation across a wide range of motors. Beyond control, they deliver measurable energy savings on pumps, fans, conveyors and process drives — and integrate cleanly with PLC/DCS over PROFIBUS, PROFINET, or Modbus TCP/IP.',
    photos: [{ src: '/power/vfd.png', alt: 'VFD panel — drive lineup' }],
  },
  {
    code: 'APFC',
    fullName: 'Auto Power Factor Correction',
    anchor: 'apfc',
    blurb: 'Keep power factor near unity, cut energy bills.',
    description:
      'Auto Power Factor Correction panels measure plant power factor in real time and switch capacitor banks in/out automatically to keep PF close to unity. The result is reduced reactive power demand, lower utility penalties, and cleaner voltage profiles for sensitive loads.',
    photos: [],
  },
  {
    code: 'LDP',
    fullName: 'Lighting & Distribution Board',
    anchor: 'ldp',
    blurb: 'Final distribution to lighting and small loads.',
    description:
      'Lighting & Distribution Boards form the last leg of LV distribution — feeding lighting circuits, sockets and small auxiliaries across the plant. Built with appropriately rated MCBs/RCCBs, neutral isolation and clear circuit labelling for safe day-to-day operation.',
    photos: [],
  },
  {
    code: 'Bus Duct',
    fullName: 'Bus Duct',
    anchor: 'bus-duct',
    blurb: 'High-current trunking from the transformer to the panel.',
    description:
      'Bus duct (busway) is a robust, prefabricated alternative to long cable runs for high-current distribution — typically from transformer to incomer panel, or between LV switchboards. It offers higher current density per cross-section, lower I²R losses, and a tidier installation than equivalent multi-core cabling.',
    photos: [{ src: '/power/bus-duct.png', alt: 'Bus duct trunking' }],
  },
  {
    code: 'MCC',
    fullName: 'Motor Control Centre',
    anchor: 'mcc',
    blurb: 'Centralised motor starters, protection and control.',
    description:
      'Motor Control Centres consolidate motor starters, protection devices and field interface in a single, compartmentalised structure. We build conventional fixed-type and intelligent MCCs with PLC interface, soft-starters, and VFD modules — engineered to IEC 61439 with the option of ABB ArTuK design verification.',
    photos: [
      { src: '/power/mcc.png', alt: 'Motor Control Centre — multi-section' },
      { src: '/power/mcc-alt.png', alt: 'Motor Control Centre — alternate view' },
      { src: '/power/mcc-abb.png', alt: 'ABB-branded MCC lineup' },
    ],
  },
];

export default function PowerPage() {
  return (
    <div className="bg-white text-zinc-900">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-zinc-50 via-white to-white px-6 pb-24 pt-28 sm:pt-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Solution 03 · Power & Electrical Panels
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              <span className="text-red-700">Power</span> built to IEC, finished to last.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-700">
              A comprehensive range of low-voltage panels — from PCC and MCC to
              VFD, APFC, DGSP and bus duct — manufactured in-house with
              precision CNC fabrication, a 9-tank pre-treatment line, and
              powder coating that holds up on the plant floor.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-md bg-red-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
              >
                See the range
              </a>
              <Link
                href="/#contact"
                className="rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-100"
              >
                Talk to engineers
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
            <Image
              src="/power/panel-aisle.jpeg"
              alt="Aisle of finished electrical panels"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Product tile grid (anchor nav) */}
      <section id="products" className="border-b border-zinc-200 bg-zinc-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">The range</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Seven panel types, one engineering team.
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-zinc-700">
            Pick the panel that fits your plant. Every type below is engineered,
            fabricated, wired and tested under one roof at our Kolkata facility.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.code}>
                <a
                  href={`#${p.anchor}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-red-300 hover:shadow-md"
                >
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-red-700">
                      {p.code}
                    </div>
                    <div className="mt-1 text-base font-bold leading-snug text-zinc-900">
                      {p.fullName}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {p.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-red-800 transition group-hover:gap-2">
                    Read on <span aria-hidden>→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Per-product deep-dive sections */}
      {products.map((p, i) => (
        <section
          key={p.code}
          id={p.anchor}
          className={`border-b border-zinc-200 px-6 py-24 ${
            i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'
          }`}
        >
          <div
            className={`mx-auto grid max-w-6xl gap-12 lg:items-center ${
              p.photos.length === 0
                ? 'lg:grid-cols-1'
                : 'lg:grid-cols-[1fr_1.1fr]'
            }`}
          >
            <div className={i % 2 === 0 ? '' : 'lg:order-last'}>
              <p className="text-xs uppercase tracking-[0.3em] text-red-700">
                {p.code}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                {p.fullName}
              </h2>
              <p className="mt-5 leading-relaxed text-zinc-700">
                {p.description}
              </p>
              <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-xs leading-relaxed text-zinc-500">
                <strong className="text-zinc-700">Specifications:</strong> A
                detailed type-test and design-data table is available on
                request — share your plant requirements and we&apos;ll send the
                relevant tables for {p.code}.
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="rounded-md bg-red-800 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
                >
                  Request specifications
                </Link>
                <a
                  href="#products"
                  className="rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-100"
                >
                  Back to range
                </a>
              </div>
            </div>
            {p.photos.length > 0 && (
              <div
                className={`grid gap-4 ${
                  p.photos.length === 1
                    ? 'grid-cols-1'
                    : p.photos.length === 2
                      ? 'grid-cols-2'
                      : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {p.photos.map((ph) => (
                  <figure
                    key={ph.src}
                    className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                  >
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, 45vw"
                      className="object-contain p-3"
                    />
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* ABB ArTuK callout */}
      <section className="border-b border-zinc-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-2xl border border-blue-200 bg-blue-900 px-8 py-10 text-white shadow-md sm:px-12 sm:py-12">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-200">
              Certification
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              ABB ArTuK Authorised System Integrator
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-blue-100">
              Subtleweigh is certified by ABB India Limited, Smart Power
              Division, to manufacture, integrate, and sell ArTuK low-voltage
              switchboards using ABB components — adhering to{' '}
              <strong className="text-white">IEC 61439</strong> standards.
              Reflects our manufacturing capability, technical competence, and
              commitment to internationally recognised quality.
            </p>
          </div>
        </div>
      </section>

      {/* Manufacturing teaser */}
      <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              Built in-house
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              From sheet metal to finished panel.
            </h2>
            <p className="mt-5 leading-relaxed text-zinc-700">
              Precision CNC fabrication on Amada machines, a 9-tank
              pre-treatment process, and powder coating — all on the same shop
              floor as our wiring and final test bays. The result is panels of
              consistent build, finish and quality, with full traceability.
            </p>
            <Link
              href="/#capabilities"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-red-800 transition hover:gap-3 hover:text-red-700"
            >
              See the manufacturing setup <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
            <Image
              src="/power/scada-room.png"
              alt="Operator monitoring SCADA dashboards"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Got a panel BOQ or single-line drawing?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">
            Send it across — our engineers will review and respond with the
            right panel configuration, design-verification data, and
            specification tables.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@subtleweighelectric.com?subject=Power%20Panel%20Enquiry"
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
