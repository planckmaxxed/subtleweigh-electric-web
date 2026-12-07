import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import Closing from '@/components/ui/Closing';
import { CONTACT } from '@/lib/site';

export const metadata = { title: 'Company' };

const CAPABILITY = [
  {
    title: 'Engineering and integration',
    text: 'Electrical and control-system design, application programming, panel integration and commissioning support.',
    link: ['Automation capabilities', '/automation#scope'],
  },
  {
    title: 'Manufacturing',
    text: 'Dedicated CNC/fabrication, surface-treatment and electrical assembly areas at the Kolkata facility.',
    link: ['Inside manufacturing', '/how-we-deliver#build'],
  },
  {
    title: 'Research and development',
    text: 'Proprietary weighing controllers, signal acquisition and industrial monitoring electronics.',
    link: ['Explore weighing electronics', '/weighing#swc64'],
  },
];

const QUALITY = [
  {
    dates: '27 April 2026 to 26 April 2029',
    title: 'DNV ISO 9001:2015',
    text: 'Management-system certification for design, manufacture, installation and commissioning of LV/MV metal-clad panel boards, control panels and static/dynamic weighing systems.',
    link: ['View ISO certificate', '/sw/downloads/iso-9001-2026-2029.pdf'],
  },
  {
    dates: '1 February to 31 December 2026',
    title: 'ABB ArTu K system integrator',
    text: 'Authorisation for ArTu K LV switchboards using ABB components, within the system integrator agreement. It applies specifically to this system.',
    link: ['View ABB authorisation', '/sw/artuk-certificate-2026.pdf'],
  },
];

export default function Company() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Company' }]}
        title="Built on engineering. Since 2003."
        lede="A Kolkata-based engineering company bringing power distribution, precision weighing and process automation together for industrial plants."
        image={{ src: '/sw/site/building.webp', alt: 'Subtleweigh facility building, Kolkata', width: 1448, height: 1086 }}
      />

      <section id="about" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Connected disciplines. A practical manufacturing base.</h2>
            <p>
              Established in 2003, {CONTACT.company} designs and manufactures electrical panels and weighing systems, and delivers industrial automation engineering.
            </p>
          </div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <p>Experience centres on metal and heavy process industries, with project references in power and cement. The company profile also identifies food and beverage work.</p>
              <p style={{ marginTop: 16 }}>
                Mechanical manufacture, electrical assembly, proprietary measurement electronics and process programming meet within one engineering organisation. That connection is the basis for the power of
                integration.
              </p>
              <div className="actions" style={{ marginTop: 28 }}>
                <Link href="/#solutions" className="btn">
                  Explore the three disciplines
                </Link>
              </div>
            </div>
            <div>
              <div className="dim-row" style={{ marginBottom: 24 }}>
                <span className="num">2003</span>
                <span className="dim" />
                <span className="num">2026</span>
              </div>
              <dl className="facts">
                <div>
                  <dt>Year established</dt>
                  <dd>
                    <span className="num">2003</span>
                  </dd>
                </div>
                <div>
                  <dt>Company team</dt>
                  <dd>
                    <span className="num">~200</span>
                  </dd>
                </div>
                <div>
                  <dt>Skilled production workforce</dt>
                  <dd>
                    <span className="num">~90</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="capability" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>From concept to the shop floor.</h2>
            <p>People and capability.</p>
          </div>
          <div className="cols-3">
            {CAPABILITY.map((c) => (
              <div className="cell" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p style={{ marginTop: 14 }}>
                  <Link href={c.link[1]} className="tlink">
                    {c.link[0]}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quality" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Read the scope. See the evidence.</h2>
            <p>Quality and authorisation.</p>
          </div>
          <div className="cols-2">
            {QUALITY.map((q) => (
              <div className="cell" key={q.title}>
                <span className="label num">{q.dates}</span>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
                <p style={{ marginTop: 14 }}>
                  <a href={q.link[1]} target="_blank" rel="noopener noreferrer" className="tlink">
                    {q.link[0]}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Work at the meeting point of disciplines.</h2>
            <p>Interested in engineering, electronics, manufacturing or plant integration? Introduce your experience and the work you would like to do.</p>
          </div>
          <p className="muted" style={{ maxWidth: '62ch' }}>
            No specific vacancies are advertised on this website. A careers introduction is an expression of interest. Include your area of interest and relevant experience, and attach your résumé in your
            email application.
          </p>
          <div className="actions" style={{ marginTop: 24 }}>
            <a href={`mailto:${CONTACT.email}?subject=Careers%20introduction`} className="btn">
              Email a careers introduction
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <h2>Contact details.</h2>
            <dl className="facts">
              <div>
                <dt>Company</dt>
                <dd>{CONTACT.company}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {CONTACT.address.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`} className="tlink">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="tlink num">
                    {CONTACT.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <Closing title="Talk to the right engineering team." action={{ label: 'Discuss a project', href: '/contact' }} />
    </>
  );
}
