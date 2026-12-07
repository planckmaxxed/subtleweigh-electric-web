import Image from 'next/image';
import Link from 'next/link';
import Applications from '@/components/industries/Applications';
import Closing from '@/components/ui/Closing';
import PageHero from '@/components/ui/PageHero';
import './industries.css';

export const metadata = { title: 'Industries' };

const CLIENTS = [
  ['tatasteel', 'Tata Steel'],
  ['jindal', 'Jindal Steel'],
  ['lnt', 'Larsen & Toubro'],
  ['bhel', 'BHEL'],
  ['ntpc', 'NTPC'],
  ['nhpc', 'NHPC'],
  ['tggenco', 'TGGENCO'],
  ['ambuja', 'Ambuja Cement'],
  ['ultratech', 'UltraTech Cement'],
  ['concast', 'Concast'],
  ['rcrungta', 'R C Rungta Group'],
];

const PROJECTS = [
  {
    title: 'Tata Steel, Kalinganagar',
    text: 'Retractable weighfeeders for the 1.5 MTPA coke oven project.',
    via: 'Through L&T Construction',
    link: { label: 'Explore weighing', href: '/weighing' },
  },
  {
    title: 'Jindal Steel & Power, Angul',
    text: 'Weighfeeders for coke oven duty.',
    via: 'Listed client reference',
    link: { label: 'Explore belt weighfeeders', href: '/weighing/ws-400' },
  },
  {
    title: 'African Natural Resources & Mines, Nigeria',
    text: 'Reference associated with a 4 × 350 TPD DRI project.',
    via: 'Through Innov Engineering Private Limited',
    link: { label: 'Explore DRI applications', href: '/industries#dri' },
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
        title="Start with the process requirement."
        lede="Material handling, motor duty and operating sequences change from one plant to another. Explore the connected systems behind the applications."
        actions={[{ label: 'Discuss your plant', href: '/contact', primary: true }]}
      />

      <section id="applications" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Where the systems meet.</h2>
          </div>
          <Applications />
        </div>
      </section>

      <section id="projects" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Specific relationships. Clear scope.</h2>
            <p>Selected projects. Plant capacities refer to the overall project.</p>
          </div>
          <div className="cols-3">
            {PROJECTS.map((p) => (
              <div key={p.title} className="cell">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p>{p.via}</p>
                <p style={{ marginTop: 12 }}>
                  <Link href={p.link.href} className="tlink">
                    {p.link.label}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Our clients.</h2>
            <p>Across power, steel, cement and industrial projects.</p>
          </div>
          <ul className="logo-wall" style={{ marginBottom: 0 }}>
            {CLIENTS.map(([file, name]) => (
              <li key={file}>
                <Image src={`/sw/clients/${file}.png`} alt={name} width={140} height={128} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing
        title="Start with your plant’s process."
        text="Tell us the material, operating duty and the systems you need to coordinate."
        action={{ label: 'Discuss your plant', href: '/contact' }}
      />
    </>
  );
}
