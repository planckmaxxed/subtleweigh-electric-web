import LightsDemo from '@/components/LightsDemo';
import SiteNav from '@/components/SiteNav';

const stats = [
  { value: '10,000+', label: 'Projects Delivered' },
  { value: '200', label: 'Team Strength' },
  { value: '33', label: 'Cities Served' },
  { value: '2003', label: 'Established' },
];

const weighingItems = [
  'Belt Weigh Scales',
  'Belt Weigh Feeders',
  'Loss-in-Weight Feeders',
  'Hopper Weighing Solutions',
];

const automationItems = [
  'System Engineering & Design',
  'Panel Manufacturing & Integration',
  'PLC / DCS Programming',
  'SCADA Development',
  'On-Site Commissioning & Support',
];

const powerLV = ['MCC', 'PCC', 'VFD', 'APFC', 'LDB'];
const powerAuto = ['PLC Panels', 'DCS Panels', 'Remote I/O', 'LCS', 'Control Desks'];
const powerMV = ['MV Switchgear'];

const industries = [
  'Steel Plants',
  'Pellet Plants',
  'Sinter Plants',
  'DRI Plants',
  'Rolling Mills',
  'Cement',
  'Food & Beverage',
];

const cnc = [
  { eq: 'Laser Cutting Machine', model: 'Amada LC-1212 A3NT', year: 2006, cap: '4 MT / 8 hrs' },
  { eq: 'CNC Punch (Cutting & Punching)', model: 'Amada ARIES 255', year: 2006, cap: '3 MT / 8 hrs' },
  { eq: 'CNC Punch (Cutting & Punching)', model: 'Amada AE2510-NT', year: 2021, cap: '5 MT / 8 hrs' },
  { eq: 'CNC Press Brake (Bending)', model: 'Amada RG 80', year: 2006, cap: '3 MT / 8 hrs' },
  { eq: 'CNC Press Brake (Bending)', model: 'Amada HRB-1003', year: 2021, cap: '5 MT / 8 hrs' },
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="bg-black text-zinc-100">
      <SiteNav />
      <LightsDemo />

      {/* Mission / Built for Metal */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Built for Metal · Built for Heavy Industry
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            From vision to reality —
            <br className="hidden sm:block" /> seamless processes, exceptional outcomes.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
            Driven by engineering excellence and customer-centric innovation,
            delivering high-performance, future-ready automation solutions
            for blast furnaces, pellet plants, DRI plants, and steel rolling
            mills.
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Featured Work" title="Recent project highlights" />
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <article
                key={n}
                className="group overflow-hidden rounded-lg border border-white/10 bg-zinc-950 transition hover:border-white/30"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-zinc-800 to-zinc-900" />
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">
                    Featured Item 0{n}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    Project Title {n}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {/* TODO: replace with real case-study summary, client, scope, outcome. */}
                    Brief case study — client, scope of supply, integration
                    highlights, and measurable outcome.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="About Us" title="Engineering integration since 2003" />
          <p className="text-lg leading-relaxed text-zinc-300">
            Subtleweigh Electric (India) Pvt. Ltd. is a Kolkata-based company
            engaged in industrial automation and electrical panel
            manufacturing. Over more than two decades we have built our
            expertise around the metal and heavy process industries, with
            strong delivery in cement and food & beverage as well. We take
            pride in our in-house engineering capability and aim to deliver
            reliable, well-built systems for the industries we serve.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-zinc-950 p-6 text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">{s.value}</div>
                <div className="mt-2 text-xs uppercase tracking-wider text-zinc-400">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weighing */}
      <section id="weighing" className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Solution 01" title="Weighing & Material Handling" />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            Precision weighing systems engineered for high accuracy and
            consistency in demanding industrial environments — backed by
            proprietary, in-house developed controllers and signal acquisition.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-black p-6">
              <h3 className="text-lg font-semibold">Product Range</h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {weighingItems.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-zinc-500">›</span> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 bg-black p-6">
              <h3 className="text-lg font-semibold">Smart Weighing Controller SWC-64</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Designed and developed in-house, with native PROFIBUS,
                PROFINET, and Modbus TCP/IP for seamless integration with
                leading PLC and DCS platforms. Paired with a dedicated
                high-precision signal acquisition unit for stable load cell
                and tachometer readings in electrically noisy environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Automation */}
      <section id="automation" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Solution 02" title="Process Automation" />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            End-to-end automation across the full project lifecycle — from
            sensor to dashboard. Our automation panel range covers PLC
            cabinets, DCS panels, remote I/O, local control stations, and
            operator desks.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <ul className="space-y-3 text-zinc-300">
              {automationItems.map((i) => (
                <li
                  key={i}
                  className="rounded-lg border border-white/10 bg-zinc-950 px-5 py-3"
                >
                  {i}
                </li>
              ))}
            </ul>
            <div className="rounded-lg border border-white/10 bg-zinc-950 p-6">
              <h3 className="text-lg font-semibold">Track Record</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Extensive delivery across steel plants, pellet plants, sinter
                plants, DRI plants, and rolling mills — with cement and F&B
                projects demonstrating versatility across diverse process
                environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Power */}
      <section id="power" className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Solution 03" title="Power & Electrical Panels" />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            A comprehensive range of low-voltage and medium-voltage panels,
            built with an emphasis on reliability, safety, and superior finish.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-black p-6">
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Low Voltage</h3>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {powerLV.map((p) => (
                  <li key={p} className="rounded-full border border-white/15 px-3 py-1 text-zinc-200">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 bg-black p-6">
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Automation</h3>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {powerAuto.map((p) => (
                  <li key={p} className="rounded-full border border-white/15 px-3 py-1 text-zinc-200">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 bg-black p-6">
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Medium Voltage</h3>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {powerMV.map((p) => (
                  <li key={p} className="rounded-full border border-white/15 px-3 py-1 text-zinc-200">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-amber-200/20 bg-gradient-to-br from-amber-500/10 to-transparent p-6">
            <h3 className="text-lg font-semibold text-amber-200">
              ABB ArTuK Authorised System Integrator
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Certified to manufacture, integrate, and sell ArTuK low-voltage
              switchboards using ABB components, adhering to{' '}
              <strong>IEC 61439</strong> standards. Issued by ABB India
              Limited, Smart Power Division — reflecting our manufacturing
              capability and commitment to internationally recognised quality.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Capabilities" title="Manufacturing Infrastructure" />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            A fully integrated setup combining precision CNC fabrication, a
            skilled production workforce, and a dedicated 9-tank pre-treatment
            and powder-coating facility — delivering panels of consistent
            quality and finish.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10">
            {[
              { v: '~90', l: 'Skilled Workforce' },
              { v: '9', l: 'Pre-Treatment Tanks' },
              { v: '5', l: 'CNC Machines' },
            ].map((s) => (
              <div key={s.l} className="bg-zinc-950 p-6 text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">{s.v}</div>
                <div className="mt-2 text-xs uppercase tracking-wider text-zinc-400">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-lg border border-white/10">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-zinc-900 text-zinc-300">
                <tr>
                  <th className="px-4 py-3 font-medium">Equipment</th>
                  <th className="px-4 py-3 font-medium">Make / Model</th>
                  <th className="px-4 py-3 font-medium">Year</th>
                  <th className="px-4 py-3 font-medium">Capacity / Shift</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-zinc-950 text-zinc-200">
                {cnc.map((row) => (
                  <tr key={row.model}>
                    <td className="px-4 py-3">{row.eq}</td>
                    <td className="px-4 py-3">{row.model}</td>
                    <td className="px-4 py-3 text-zinc-400">{row.year}</td>
                    <td className="px-4 py-3">{row.cap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Industries" title="Where we deliver" />
          <ul className="flex flex-wrap gap-3">
            {industries.map((i) => (
              <li
                key={i}
                className="rounded-full border border-white/15 bg-black px-5 py-2 text-sm text-zinc-200"
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Careers" title="Join the team" />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            We&apos;re always looking for engineers, technicians, and project
            managers who share our commitment to engineering excellence. If
            you want to build systems that run heavy industry, we&apos;d like
            to hear from you.
          </p>
          <a
            href="mailto:info@subtleweighelectric.com?subject=Careers%20Inquiry"
            className="mt-8 inline-block rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Send us your CV →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Contact" title="Get in touch" />
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Address</h3>
              <p className="mt-3 leading-relaxed text-zinc-200">
                Beraberi, Shikherbagan,
                <br />
                Sir Ramesh Mitra Road,
                <br />
                P.S.-Airport, P.O. Gopalpur,
                <br />
                Kolkata 700136, West Bengal
              </p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Phone</h3>
              <p className="mt-3 leading-relaxed text-zinc-200">
                <a href="tel:+919830322382" className="block hover:underline">
                  +91 98303 22382
                </a>
                <a href="tel:+919831928126" className="block hover:underline">
                  +91 98319 28126
                </a>
              </p>
              <h3 className="mt-6 text-sm uppercase tracking-wider text-zinc-400">
                Office Hours
              </h3>
              <p className="mt-3 text-zinc-200">Monday – Saturday · 10 AM – 5 PM</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-zinc-400">Email</h3>
              <a
                href="mailto:info@subtleweighelectric.com"
                className="mt-3 inline-block text-lg text-white underline-offset-4 hover:underline"
              >
                info@subtleweighelectric.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center text-xs text-zinc-500 sm:flex-row sm:text-left">
          <div>
            © {new Date().getFullYear()} Subtleweigh Electric (India) Pvt. Ltd. — The Power of Integration
          </div>
          <ul className="flex gap-5">
            {[
              { label: 'LinkedIn', href: '#' },
              { label: 'Instagram', href: '#' },
              { label: 'Facebook', href: '#' },
              { label: 'YouTube', href: '#' },
              { label: 'Twitter', href: '#' },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="transition hover:text-white"
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
