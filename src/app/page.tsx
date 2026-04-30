import BuiltForMetal from '@/components/BuiltForMetal';
import CapabilityProcess from '@/components/CapabilityProcess';
import CareersTypewriter from '@/components/CareersTypewriter';
import ClientsIndustries from '@/components/ClientsIndustries';
import Hero from '@/components/Hero';
import LightsDemo from '@/components/LightsDemo';
import PowerSection from '@/components/PowerSection';
import ProcessAutomationSection from '@/components/ProcessAutomationSection';
import SiteNav from '@/components/SiteNav';
import WeighingSection from '@/components/WeighingSection';

const stats = [
  { value: '10,000+', label: 'Projects Delivered' },
  { value: '200', label: 'Team Strength' },
  { value: '33', label: 'Cities Served' },
  { value: '2003', label: 'Established' },
];

const cnc = [
  { eq: 'Laser Cutting Machine', model: 'Amada LC-1212 A3NT', year: 2006, cap: '4 MT / 8 hrs' },
  { eq: 'CNC Punch (Cutting & Punching)', model: 'Amada ARIES 255', year: 2006, cap: '3 MT / 8 hrs' },
  { eq: 'CNC Punch (Cutting & Punching)', model: 'Amada AE2510-NT', year: 2021, cap: '5 MT / 8 hrs' },
  { eq: 'CNC Press Brake (Bending)', model: 'Amada RG 80', year: 2006, cap: '3 MT / 8 hrs' },
  { eq: 'CNC Press Brake (Bending)', model: 'Amada HRB-1003', year: 2021, cap: '5 MT / 8 hrs' },
];

function SectionHeading({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-10">
      <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">{eyebrow}</p>
      <h2
        className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? 'text-zinc-900' : 'text-white'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="bg-black text-zinc-100">
      <SiteNav />
      <Hero />

      <BuiltForMetal />

      <CapabilityProcess />

      {/* About */}
      <section id="about" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="About Us"
            title={
              <>
                Engineering <span className="text-red-700">integration</span> since 2003
              </>
            }
          />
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

      {/* Interactive solutions overview */}
      <LightsDemo />

      <WeighingSection />

      <ProcessAutomationSection />

      <PowerSection />

      {/* Capabilities — light */}
      <section id="capabilities" className="bg-white px-6 py-24 text-zinc-900">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Manufacturing <span className="text-red-700">Infrastructure</span>
              </>
            }
            light
          />
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-700">
            A fully integrated setup combining precision CNC fabrication, a
            skilled production workforce, and a dedicated 9-tank pre-treatment
            and powder-coating facility — delivering panels of consistent
            quality and finish.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-zinc-200">
            {[
              { v: '~90', l: 'Skilled Workforce' },
              { v: '9', l: 'Pre-Treatment Tanks' },
              { v: '5', l: 'CNC Machines' },
            ].map((s) => (
              <div key={s.l} className="bg-white p-6 text-center">
                <div className="text-3xl font-bold text-zinc-900 sm:text-4xl">{s.v}</div>
                <div className="mt-2 text-xs uppercase tracking-wider text-zinc-500">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-lg border border-zinc-200 shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-zinc-100 text-zinc-700">
                <tr>
                  <th className="px-4 py-3 font-medium">Equipment</th>
                  <th className="px-4 py-3 font-medium">Make / Model</th>
                  <th className="px-4 py-3 font-medium">Year</th>
                  <th className="px-4 py-3 font-medium">Capacity / Shift</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white text-zinc-700">
                {cnc.map((row) => (
                  <tr key={row.model}>
                    <td className="px-4 py-3 font-medium text-zinc-900">{row.eq}</td>
                    <td className="px-4 py-3">{row.model}</td>
                    <td className="px-4 py-3 text-zinc-500">{row.year}</td>
                    <td className="px-4 py-3">{row.cap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClientsIndustries />

      {/* Careers — light, with typewriter hero */}
      <section id="careers" className="bg-zinc-50 px-6 py-24 text-zinc-900">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Careers"
            title={
              <>
                Join the <span className="text-red-700">team</span>
              </>
            }
            light
          />
          <CareersTypewriter />
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-600">
            We&apos;re always looking for engineers, technicians, and project
            managers who share our commitment to engineering excellence.
          </p>
          <a
            href="mailto:info@subtleweighelectric.com?subject=Careers%20Inquiry"
            className="mt-8 inline-block rounded-lg border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-100"
          >
            Send us your CV →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Get in <span className="text-red-500">touch</span>
              </>
            }
          />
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
