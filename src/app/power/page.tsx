import Image from 'next/image';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import ProductTabs, { type Product } from './ProductTabs';

const products: Product[] = [
  {
    code: 'PCC',
    fullName: 'Power Control Centre',
    blurb: 'Centralised LV distribution backbone.',
    description:
      'Modular enclosures, constructed as fully type-tested assemblies conforming to all relevant standards. PCCs receive power from the incoming source and distribute it across feeders — engineered for safe, efficient operation with built-in protection against faults and overloads.',
    photos: [
      { src: '/power/pcc/lineup.png', alt: 'PCC line-up installed at site' },
      { src: '/power/pcc/room.png', alt: 'PCC line-up in an industrial control room' },
      { src: '/power/pcc/close.png', alt: 'Close-up of PCC panel array' },
    ],
    specs: [
      {
        section: 'Technical Specifications',
        rows: [
          { label: 'Short Circuit Rating', value: '65 kA' },
          { label: 'Current Ratings', value: '5000 A / 6300 A (on request)' },
          { label: 'Degree of Protection', value: 'IP31 – IP55' },
          { label: 'Form of Design', value: '2b / 3b / 4B (on request)' },
        ],
      },
      {
        section: 'Salient Features',
        rows: [
          { label: 'Structure', value: 'Bolted, modular, scalable' },
          {
            label: 'Front Design',
            value: 'Single / Dual front, Single / Double-tier bus',
          },
          { label: 'Cable Entry', value: 'Bottom, with cable support' },
          { label: 'Expandability', value: '3D expandable' },
          { label: 'Compliance', value: 'IEC 61439 / IEC 60439' },
        ],
      },
    ],
  },
  {
    code: 'DGSP',
    fullName: 'DG Synchronization Panel',
    blurb: 'Paralleling, load sharing and auto-changeover for DG sets.',
    description:
      'Subtleweigh provides an innovative solution for power management, synchronisation and control for DG sets and turbine/grid configurations — used in captive power plants across industry and in commercial infrastructure (offices, IT parks, malls, hotels, hospitals). Synchronisation and load management for the total system is designed on PLC/DCS, handling paralleling of two or more DG sets, load sharing, auto / manual synchronisation with the mains and between generators, plus protection and monitoring.',
    photos: [
      { src: '/power/dgsp/front.png', alt: 'DG Synchronization Panel — front with mimic' },
      { src: '/power/dgsp/mimic.png', alt: 'DG Synchronization Panel — mimic + breaker view' },
    ],
    specs: [
      {
        section: 'Technical Specifications',
        rows: [
          {
            label: 'Synchronization Parameters',
            value: 'Voltage, Frequency, Phase Angle, Phase Sequence, Waveform',
          },
          {
            label: 'Application',
            value: 'Grid – DG / TG synchronisation for power management',
          },
          {
            label: 'Load Sharing',
            value: 'Automatic (PLC), Active & Reactive sharing',
          },
          {
            label: 'AMF Operation',
            value: 'Auto Mains Failure (automatic switching)',
          },
          { label: 'Degree of Protection', value: 'IP42 – IP65' },
        ],
      },
      {
        section: 'Key Features',
        rows: [
          {
            label: 'Generator Protection',
            value: 'Overload, Short Circuit, Reverse Power, Engine Protection',
          },
          {
            label: 'Alternator Protection',
            value: 'Protection against electrical faults',
          },
          {
            label: 'Auxiliary Control',
            value: 'Enhanced control for additional functions',
          },
          {
            label: 'Paralleling Functions',
            value: 'Automatic load balancing & synchronisation',
          },
          {
            label: 'Communication',
            value: 'Integrated with Power Management Systems',
          },
          { label: 'Control Mode', value: 'Manual / Automatic' },
          { label: 'Compliance', value: 'IEC 61439 / IEC 60439' },
        ],
      },
      {
        section: 'Applications',
        rows: [
          {
            label: 'Industries',
            value: 'Refineries, Petrochemicals, Steel Mills, Mines, Cement, Food Processing',
          },
          {
            label: 'Infrastructure',
            value: 'Hospitals, Hotels, Telecom, Malls, Residential Complexes',
          },
        ],
      },
    ],
  },
  {
    code: 'VFD',
    fullName: 'Variable Frequency Drive Panel',
    blurb: 'Speed control and energy savings on motor drives.',
    description:
      "No matter how complex or powerful the drive system, Subtleweigh has the capability and know-how to deliver harmonised, coordinated drive solutions — from simple pump and HVAC applications to demanding rolling mills. Our drive panels are typically built around ABB drive ranges and offered across LV AC, MV AC and DC drives, with the digital communication options the plant needs.",
    photos: [
      { src: '/power/drive/aisle.png', alt: 'Long aisle of drive panels installed at site' },
      { src: '/power/drive/cabinet.png', alt: 'Two-door drive panel cabinet' },
      { src: '/power/drive/row-clean.png', alt: 'Drive panel lineup — front view' },
      { src: '/power/drive/row-yellow.png', alt: 'Drive panel lineup with yellow trim on the shop floor' },
      { src: '/power/drive/row-warehouse.png', alt: 'Drive panel lineup ready for dispatch' },
      { src: '/power/drive/internal.png', alt: 'Internal view of a drive panel — doors open' },
    ],
    specs: [
      {
        section: 'Technical Specifications',
        rows: [
          { label: 'System', value: '3 Phase, 3 or 4 wire, 50 Hz' },
          { label: 'Rated Current', value: 'Up to 5000 A' },
          { label: 'Operational Voltage', value: '230 V / 380 V / 415 V / 440 V AC' },
          { label: 'Rated Insulation', value: '1000 V' },
          { label: 'Rated Service Voltage', value: '690 V' },
          { label: 'Ambient Temperature', value: '45 °C' },
          { label: 'Short Time Current', value: 'Up to 65 kA for 1 sec, 105 kA peak' },
          { label: 'Degree of Protection', value: 'IP42 – IP65' },
          { label: 'Form of Separation', value: 'Up to 3B / 4B' },
          { label: 'Type Tested For', value: 'Short-time current withstand, temperature rise, degree of protection' },
          { label: 'Bus Bar System', value: 'Interleaved above 3200 A' },
          { label: 'Bus Bar Material', value: 'Aluminium or Copper' },
          { label: 'Feeder Configuration', value: 'Semi draw-out or fixed type' },
        ],
      },
      {
        section: 'Control Features',
        rows: [
          { label: 'Frequency Control', value: 'Adjustable voltage and frequency' },
          { label: 'Control Type', value: 'Open-loop / Closed-loop' },
          { label: 'Starting Current Limitation', value: 'Low-frequency startup to limit inrush current' },
          { label: 'Power Factor Correction', value: 'Inbuilt correction circuit in DC link' },
        ],
      },
      {
        section: 'Operational Benefits',
        rows: [
          { label: 'Energy Saving', value: 'Reduces energy consumption by adjusting speed as needed' },
          { label: 'Smooth Operation', value: 'Reduces thermal and mechanical stress on motors' },
          { label: 'Closed-Loop Control', value: 'Maintains accurate motor speed under varying load' },
          { label: 'Easy Installation', value: 'Pre-programmed and factory-wired' },
        ],
      },
      {
        section: 'Special Options',
        rows: [
          { label: 'Panel Types', value: 'Purge & pressurised, flameproof & explosion-proof' },
          { label: 'Safety Systems', value: 'SIL safety PLC systems, Distributed Control Systems' },
          { label: 'Compliance', value: 'IEC 61439 type-tested assembly' },
        ],
      },
      {
        section: 'Applications',
        rows: [
          { label: 'Industrial Usage', value: 'Pumps, HVAC systems, feed conveyors' },
          { label: 'Specialised Applications', value: 'Rolling mills, material handling systems' },
        ],
      },
    ],
  },
  {
    code: 'APFC',
    fullName: 'Auto Power Factor Correction',
    blurb: 'Contactor, thyristor and IGBT-based VAR compensation.',
    description:
      'Subtleweigh supplies high-technology solutions for optimised LV power quality — reducing harmonic disturbance and improving power factor. We offer contactor-switched APFC for general-purpose compensation, thyristor-switched APFC for transient-free ultra-rapid response, and IGBT-based VArPro™ static synchronous compensators for step-less real-time reactive power, voltage regulation and flicker reduction.',
    photos: [
      { src: '/power/apfc/contactor-1.png', alt: 'Contactor-switched APFC panel — open view' },
      { src: '/power/apfc/contactor-2.png', alt: 'Contactor APFC — internal busbar view' },
      { src: '/power/apfc/thyristor-1.png', alt: 'Thyristor-switched APFC cabinet' },
      { src: '/power/apfc/thyristor-2.png', alt: 'Thyristor APFC — twin-door internal view' },
      { src: '/power/apfc/thyristor-3.png', alt: 'Thyristor APFC — capacitor stack' },
    ],
    specs: [
      {
        section: 'Technical Specifications',
        rows: [
          { label: 'Harmonic Reduction', value: 'Limits Total Harmonic Distortion (THD)' },
          { label: 'Power Factor Improvement', value: 'Enhances true power factor' },
          { label: 'Voltage Rating', value: 'Up to 690 V' },
          { label: 'Power Step Range', value: '100 – 400 kVAR' },
          { label: 'Degree of Protection', value: 'IP42 – IP65' },
          { label: 'Operating Temperature', value: 'Up to +60 °C' },
        ],
      },
      {
        section: 'Types of APFC Panels',
        rows: [
          { label: 'Contactor Switching', value: 'Automatic power factor correction' },
          { label: 'Thyristor Switching', value: 'Transient-free applications' },
          { label: 'Active Harmonics Filter', value: 'Reduces harmonic distortion' },
          { label: 'IGBT-Based Compensator', value: 'Real-time reactive power compensation' },
        ],
      },
      {
        section: 'Salient Features',
        rows: [
          { label: 'Structure', value: 'Bolted, modular, scalable (indoor / outdoor)' },
          {
            label: 'Display',
            value:
              'LCD: PF, kVAR demand, switching steps, over-temperature, compensation status',
          },
          {
            label: 'Protection',
            value: 'Over/Under Voltage, THD voltage distortion',
          },
          { label: 'Compliance', value: 'IEC 61439 / IEC 60439' },
        ],
      },
    ],
  },
  {
    code: 'LDB',
    fullName: 'Lighting Distribution Board',
    blurb: 'Manual or automatic illumination control across the plant.',
    description:
      'Subtleweigh supplies Lighting Distribution Boards for system illumination with both manual and automatic control. Automatic mode provides 24-hour on/off scheduling with very high operational reliability and a high degree of personal safety — across main, sub, emergency and emergency-sub configurations.',
    photos: [
      { src: '/power/ldb/lineup-wide.png', alt: 'Wide LDB line-up — front' },
      { src: '/power/ldb/lineup-front.png', alt: 'LDB line-up — clean front view' },
      { src: '/power/ldb/lineup-angled.png', alt: 'LDB line-up — angled perspective' },
    ],
    specs: [
      {
        section: 'Types of LDB',
        rows: [
          {
            label: 'Variants',
            value:
              'MLDB (Main LDB) / SLDB (Sub LDB) / ELDB (Emergency LDB) / ESLDB (Emergency Sub LDB)',
          },
        ],
      },
      {
        section: 'Technical Specifications',
        rows: [
          { label: 'Short Circuit Rating', value: '65 kA' },
          { label: 'Degree of Protection', value: 'IP4X – IP6X' },
          { label: 'Form of Design', value: '2b / 3b / 4B (on request)' },
        ],
      },
      {
        section: 'Salient Features',
        rows: [
          { label: 'Fabrication', value: 'CNC-aided, 2 mm CRCA sheets' },
          { label: 'Structure', value: 'Bolted, modular, scalable — indoor / outdoor' },
          {
            label: 'Front Design',
            value: 'Single / Dual front, Single / Double-tier bus',
          },
          { label: 'Cable Entry', value: 'Bottom / Top, with cable support' },
          { label: 'Expandability', value: '3D expandable' },
          { label: 'Compliance', value: 'IEC 61439 / IEC 60439' },
        ],
      },
    ],
  },
  {
    code: 'Bus Duct',
    fullName: 'Bus Duct & Flexible Bus Bars',
    blurb: 'LV trunking from the transformer to the switchgear.',
    description:
      'A wide range of bus duct systems for LV applications — power transmission from transformer to switchgear and between switchgear sections. Bus bars are made of Aluminium or Copper (Tin-coated on request). To negate the effect of thermal expansion and vibration, flexible connections are provided at the transformer end and pre-installed at our works.',
    photos: [
      { src: '/power/bus-duct/internal-busbars.png', alt: 'Internal view — sandwich-style bus duct with bus bars on FRP insulators' },
      { src: '/power/bus-duct/termination.png', alt: 'Bus duct termination at the transformer with flexible connections' },
      { src: '/power/bus-duct/section.png', alt: 'Bus duct section with vented top cover' },
    ],
    specs: [
      {
        section: 'Construction',
        rows: [
          { label: 'Configuration', value: '3 phase, 4 / 3 wire bus bars in a common metallic Al/MS enclosure' },
          { label: 'Support', value: 'FRP insulators' },
          { label: 'Build', value: 'Fixed / modular construction' },
          { label: 'Bus Bar Material', value: 'Aluminium or Copper (Tin-coated on request)' },
          { label: 'Transformer End', value: 'Flexible connections, pre-installed at our works' },
        ],
      },
      {
        section: 'Salient Features',
        rows: [
          { label: 'Short-Circuit', value: 'Rigid to withstand short-circuit forces' },
          { label: 'Degree of Protection', value: 'IP55 (outdoor) / IP54 (indoor)' },
          { label: 'Installation', value: 'Easy and quick to install' },
          { label: 'Safety', value: 'Reliable, high degree of personal safety' },
        ],
      },
    ],
  },
  {
    code: 'MCC',
    fullName: 'Motor Control Centre',
    blurb: 'Centralised motor starters, protection and control.',
    description:
      "Subtleweigh's Motor Control Centre boards are characterised by standardised modules — letting you define the final configuration with high flexibility, and modify it even after installation. Alongside the conventional MCC, we engineer a state-of-the-art Smart MCC for the demanding communication and supervision needs of modern industries, giving the user not just a panel but a complete solution.",
    photos: [
      { src: '/power/mcc/aisle.png', alt: 'MCC line-up installed at site' },
      { src: '/power/mcc/lineup.png', alt: 'Long MCC line-up — perspective view' },
      { src: '/power/mcc/front.png', alt: 'MCC panel — clean front view' },
      { src: '/power/mcc/detail.png', alt: 'MCC panel — detailed module view' },
    ],
    specs: [
      {
        section: 'Technical Specifications',
        rows: [
          { label: 'Short Circuit Rating', value: '65 kA' },
          { label: 'Degree of Protection', value: 'IP31 – IP55' },
          { label: 'Form of Design', value: '2b / 3b / 4B (on request)' },
        ],
      },
      {
        section: 'Salient Features',
        rows: [
          { label: 'Fabrication', value: 'CNC-aided, 2 mm CRCA sheets' },
          { label: 'Structure', value: 'Bolted, modular, scalable' },
          {
            label: 'Front Design',
            value: 'Single / Dual front, Single / Double-tier bus',
          },
          { label: 'Cable Entry', value: 'Bottom, with cable support' },
          { label: 'Expandability', value: '3D expandable' },
          { label: 'Compliance', value: 'IEC 61439 / IEC 60439' },
        ],
      },
      {
        section: 'Advanced Options',
        rows: [
          {
            label: 'MCC Variants',
            value: 'Standard MCC, Smart MCC, Intelligent MCC',
          },
          {
            label: 'Communication',
            value: 'Integrated monitoring & supervision',
          },
        ],
      },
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

      {/* Common build quality — applies to every panel we ship */}
      <section className="border-b border-zinc-200 bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Common to every panel we ship
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Built the same way, every time.
          </h2>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Complete bolted structure',
              'CNC-aided fabrication',
              'CRCA sheets',
              '9-tank pre-treatment + powder coat',
              'CPRI certified — 65 kA short-circuit',
              'Temperature rise tested',
              'Ingress protection up to IP:55',
              '3D expandable, single / double tier',
            ].map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-snug text-zinc-700"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductTabs products={products} />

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
