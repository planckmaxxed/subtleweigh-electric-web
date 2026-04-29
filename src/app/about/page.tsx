import Link from 'next/link';

export const metadata = {
  title: 'About — Subtleweigh Electric',
  description:
    'Subtleweigh Electric (India) Pvt. Ltd. — Kolkata-based industrial automation, weighing, and electrical panel manufacturing since 2003.',
};

const stats = [
  { value: '10,000+', label: 'Projects Delivered' },
  { value: '200', label: 'Team Strength' },
  { value: '33', label: 'Cities Served' },
  { value: '2003', label: 'Established' },
];

const competencies = [
  {
    title: 'Weighing & Material Handling',
    body: 'Precision systems engineered for accuracy and consistency in demanding environments — Belt Weigh Scales, Belt Weigh Feeders, Loss-in-Weight Feeders, and Hopper Weighing solutions.',
  },
  {
    title: 'Process Automation',
    body: 'Turnkey delivery: system engineering, PLC/DCS programming, SCADA development, panel manufacturing, and on-site commissioning across the full project lifecycle.',
  },
  {
    title: 'Power & Electrical Panels',
    body: 'LV and MV switchboards including MCC, PCC, VFD, APFC, LDB, and MV switchgear — manufactured as an ABB ArTuK Authorised System Integrator under IEC 61439.',
  },
];

const industries = [
  'Steel Plants',
  'Pellet Plants',
  'Sinter Plants',
  'DRI Plants',
  'Rolling Mills',
  'Cement',
  'Food & Beverage',
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <Link
          href="/"
          className="text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
        >
          ← Back
        </Link>

        <p className="mt-10 text-sm uppercase tracking-[0.2em] text-zinc-500">
          The Power of Integration
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          About Subtleweigh Electric
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-zinc-300">
          Established in 2003, Subtleweigh Electric (India) Pvt. Ltd. is a
          Kolkata-based company engaged in industrial automation and
          electrical panel manufacturing. Over more than two decades we have
          built our expertise around the metal and heavy process industries,
          with strong delivery in cement and food & beverage as well. We take
          pride in our in-house engineering capability and aim to deliver
          reliable, well-built systems for the industries we serve.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-zinc-950 p-6 text-center">
              <div className="text-3xl font-bold text-white sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-zinc-400">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-semibold">Core Competencies</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {competencies.map((c) => (
            <section
              key={c.title}
              className="rounded-lg border border-white/10 bg-zinc-950 p-6"
            >
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {c.body}
              </p>
            </section>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-semibold">In-House Technology</h2>
        <p className="mt-4 leading-relaxed text-zinc-300">
          A key differentiator is our proprietary, in-house developed
          technology — the <strong>Smart Weighing Controller SWC-64</strong>{' '}
          with native support for PROFIBUS, PROFINET, and Modbus TCP/IP, and
          a robust signal acquisition unit for high-precision load cell and
          tachometer measurement in electrically noisy environments. Owning
          the full stack — hardware, firmware, and software — lets us deliver
          tightly integrated, field-proven systems.
        </p>

        <h2 className="mt-16 text-2xl font-semibold">Industries We Serve</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {industries.map((i) => (
            <li
              key={i}
              className="rounded-full border border-white/15 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-200"
            >
              {i}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-semibold">Manufacturing</h2>
        <p className="mt-4 leading-relaxed text-zinc-300">
          A fully integrated setup combining precision CNC fabrication, a
          skilled production workforce of approximately 90, and a dedicated
          9-tank pre-treatment + powder-coating facility — delivering panels
          of consistent quality and finish. Our CNC line is built on Amada
          laser cutting, punching, and press-brake machinery.
        </p>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-zinc-400">
          <div>
            <strong className="text-zinc-200">Address:</strong> Beraberi,
            Shikherbagan, Sir Ramesh Mitra Road, P.S.-Airport, P.O. Gopalpur,
            Kolkata 700136, West Bengal
          </div>
          <div className="mt-2">
            <strong className="text-zinc-200">Email:</strong>{' '}
            <a
              href="mailto:info@subtleweighelectric.com"
              className="underline-offset-4 hover:underline"
            >
              info@subtleweighelectric.com
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
