import Image from 'next/image';
import SubNav from '@/components/shell/SubNav';
import Closing from '@/components/ui/Closing';
import PageHero from '@/components/ui/PageHero';
import './artu-k.css';

export const metadata = { title: 'ABB ArTu K switchboards' };

const PARTS = [
  'Base and top',
  'Uprights',
  'Three-way joint',
  'Functional frame',
  'Device mounting plate',
  'Busbar support',
  'Front glass door',
  'Internal door',
  'Side door',
  'Rear door',
];

const KIT = [
  [
    'A frame for every function.',
    'Functional frames support non-segregated or segregated construction. The selected compartment arrangement defines the separation of busbars, equipment and connections.',
  ],
  [
    'Designed to fit together.',
    'Dedicated ACB and MCCB mounting kits position the apparatus within the structure. Mounting plates and compartment fronts are coordinated with the selected breaker arrangement.',
  ],
  [
    'Access, protection and visibility.',
    'Blind or glazed front doors, compartment doors, metering apertures and DIN-rail openings bring the operating interface to the front of the switchboard.',
  ],
];

const ROUTES = [
  { key: 'a', width: 240, name: 'Top main busbar', text: 'The main horizontal busbar sits in the top compartment, with cable entry from below.' },
  { key: 'b', width: 240, name: 'Bottom main busbar', text: 'The main horizontal busbar sits in the bottom compartment, with cable entry from above.' },
  {
    key: 'c',
    width: 240,
    name: 'Incoming connection',
    text: 'The main busbar connects to the incoming circuit-breaker. Its compartment can sit at a suitable height within the middle of the panel.',
  },
  {
    key: 'd',
    width: 390,
    name: 'Top cubicle link',
    text: 'The top horizontal busbar links two side-by-side cubicles and feeds the distribution busbar. The presentation shows an 800 mm busbar length.',
  },
  {
    key: 'e',
    width: 390,
    name: 'Bottom cubicle link',
    text: 'The bottom horizontal busbar links two side-by-side cubicles and feeds the distribution busbar. The presentation shows an 800 mm busbar length.',
  },
  {
    key: 'f',
    width: 240,
    name: 'Vertical distribution',
    text: 'The distribution busbar runs down the left side of the cubicle to feed the outgoing circuit-breakers. The presentation shows a 2000 mm busbar length.',
  },
];

const BUSBARS = [
  ['Copper', 'Flexible', '250–1250 A'],
  ['Copper', 'Shaped', '400–3200 A'],
  ['Copper', 'Flat', '400–6300 A'],
  ['Aluminium', 'Flat', '100–5000 A'],
];

const VERIFIED = [
  ['Assembly', 'IEC 61439', 'Assembly verification covering the system’s electrical, thermal and mechanical requirements.'],
  ['Internal arc', '65 kA 0.3 s', 'Internal arc performance stated in the presentation, with IEC 61641 as the reference.'],
  ['Seismic', '0.7 g Zone 4', 'Seismic performance stated for the ArTu K system in the ABB partner presentation.'],
];

const SPECS = [
  ['Rated current', 'Up to 6300 A'],
  ['Short-time withstand current', '105 kA for 1 s; 50 kA for 3 s'],
  ['Peak withstand current', '254 kA'],
  ['Service / insulation voltage', 'Up to 1000 V'],
  ['Rated frequency', '50–60 Hz'],
  ['Construction and installation', 'Kit enclosure, floor-mounted, indoor'],
  ['Internal separation', 'Form 1, 2a, 3a, 3b, 4b'],
  ['Mechanical resistance', 'IK10 with blind door; IK09 with glazed door'],
  ['Standard finish', 'Grey, RAL 7035'],
];

const ENCLOSURE = [
  ['IP31 / IP41', 'Without door / without door with accessories'],
  ['IP65 / IP41', 'With door, copper: up to 4000 A / 6300 A'],
  ['IP54 / IP42', 'With door, aluminium: up to 2500 A / 5000 A'],
];

export default function ArtuKPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Power', href: '/power' }, { label: 'ABB ArTu K' }]}
        title="Power, built as a system."
        lede="From the structural frame to the final connection. Discover the engineering inside ABB ArTu K, integrated around your plant by Subtleweigh."
        image={{
          src: '/sw/artuk-lineup-hero.png',
          alt: 'Seven-bay ABB ArTu K switchboard lineup from the partner presentation, retouched in a dark studio setting',
          width: 1659,
          height: 948,
        }}
        actions={[
          { label: 'Discuss your ArTu K project', href: '/contact?area=Power', primary: true },
          { label: 'Our ABB authorisation', href: '#authorisation' },
        ]}
      />
      <SubNav
        title="ABB ArTu K"
        items={[
          { id: 'system', label: 'Inside' },
          { id: 'separation', label: 'Separation' },
          { id: 'routes', label: 'Power path' },
          { id: 'performance', label: 'Performance' },
          { id: 'authorisation', label: 'Authorisation' },
        ]}
      />

      <section id="system" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Every part. Part of a system.</h2>
            <p>Structure, separation, protection and access. Designed to work together, from the inside out.</p>
          </div>
          <div className="split">
            <div>
              <figure className="fig fig--plate" style={{ aspectRatio: '1207 / 1303' }}>
                <Image
                  src="/sw/artuk-assembly-cutout.webp"
                  alt="ABB exploded assembly diagram of the ArTu K structure, doors, frame and busbar supports"
                  width={1207}
                  height={1303}
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </figure>
              <p className="caption">ArTu K assembly, enhanced reference illustration.</p>
            </div>
            <div>
              <h3>Built from a coordinated kit.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                Top and base, uprights and three-way corner joints form the main structure. The functional frame, covers and mounting plates complete
                an assembly designed around its equipment.
              </p>
              <ul className="artuk-parts">
                {PARTS.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cols-3" style={{ marginTop: 56 }}>
            {KIT.map(([title, text]) => (
              <div key={title} className="cell">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="separation" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Clear boundaries. Considered access.</h2>
            <p>Separate the busbars, functional units and connections to suit your project’s operating requirements.</p>
          </div>
          <div className="split split--flip">
            <div>
              <h3>Form 4b. Defined compartments.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                A closer look at the compartment fronts and internal partitions in ABB’s Form 4b MCCB arrangement.
              </p>
              <dl className="facts" style={{ marginTop: 28 }}>
                <div>
                  <dt>Application</dt>
                  <dd>MCCB assemblies</dd>
                </div>
                <div>
                  <dt>System</dt>
                  <dd>ArTu K</dd>
                </div>
                <div>
                  <dt>Internal separation</dt>
                  <dd>Form 1, 2a, 3a, 3b, 4b</dd>
                </div>
              </dl>
              <p className="caption" style={{ marginTop: 16 }}>
                The form of separation, terminal arrangement and access requirements are coordinated with your approved panel design.
              </p>
            </div>
            <div className="artuk-form">
              <figure className="fig" style={{ aspectRatio: '389 / 561' }}>
                <Image
                  src="/sw/artuk-form-4b.png"
                  alt="ABB photograph showing the Form 4b MCCB segregation arrangement"
                  width={389}
                  height={561}
                  sizes="389px"
                />
              </figure>
              <p className="caption">Form 4b, MCCB segregation. ABB reference photograph.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="routes" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>A route through every requirement.</h2>
            <p>Horizontal distribution. Vertical connections. Busbar positions coordinated with your cable entry.</p>
          </div>
          <div className="artuk-routes">
            {ROUTES.map((route) => (
              <div key={route.key} className="artuk-route">
                <figure>
                  <Image
                    src={`/sw/artuk-routes/${route.key}-mini.svg`}
                    alt={`Simplified ${route.name.toLowerCase()} schematic`}
                    width={route.width}
                    height={365}
                    unoptimized
                  />
                </figure>
                <div className="cell">
                  <span className="label">Position {route.key.toUpperCase()}</span>
                  <h3>{route.name}</h3>
                  <p>{route.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="caption" style={{ marginTop: 20 }}>
            Six positions from the ABB partner presentation. Schematic, not to scale.{' '}
            <a href="/sw/artuk-technical-presentation.pdf#page=22" className="tlink">
              View the reference
            </a>
          </p>

          <div className="split" style={{ marginTop: 56, alignItems: 'start' }}>
            <div>
              <h3>Material and profile selected for the duty.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                Ranges shown in the ABB partner presentation. Final busbar sizing and supports follow the selected design.
              </p>
            </div>
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Profile</th>
                    <th>Range</th>
                  </tr>
                </thead>
                <tbody>
                  {BUSBARS.map(([material, profile, range]) => (
                    <tr key={material + profile}>
                      <td>{material}</td>
                      <td>{profile}</td>
                      <td className="num">{range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="performance" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Engineered. Verified. Integrated.</h2>
            <p>System performance backed by defined test references. The applicable construction is part of the specification.</p>
          </div>
          <div className="cols-3">
            {VERIFIED.map(([label, figure, text]) => (
              <div key={label} className="cell">
                <span className="label">{label}</span>
                <h3>
                  <span className="num">{figure}</span>
                </h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="caption" style={{ marginTop: 20 }}>
            Values are ABB system ratings. The test evidence for your configuration is part of the project documentation.
          </p>

          <div className="split" style={{ marginTop: 56, alignItems: 'start' }}>
            <div>
              <h3>The details that define the duty.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                Electrical performance and enclosure choices, specified together. Based on the ABB partner presentation dated 1 August 2024. Ratings
                depend on the assembly configuration; maximum values are not a single combined panel rating.
              </p>
              <div className="actions" style={{ marginTop: 24 }}>
                <a href="/sw/artuk-technical-presentation.pdf" className="tlink">
                  Read the ABB presentation PDF
                </a>
              </div>
            </div>
            <div>
              <div className="register-scroll">
                <table className="register">
                  <thead>
                    <tr>
                      <th>Specification</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPECS.map(([term, value]) => (
                      <tr key={term}>
                        <td>{term}</td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="register-scroll" style={{ marginTop: 40 }}>
                <table className="register">
                  <thead>
                    <tr>
                      <th>Enclosure protection</th>
                      <th>Construction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ENCLOSURE.map(([ip, text]) => (
                      <tr key={ip}>
                        <td className="num">{ip}</td>
                        <td>{text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="authorisation" className="section">
        <div className="wrap">
          <div className="split">
            <div>
              <span className="label">ABB authorised system integrator</span>
              <h2>A partnership. With a defined scope.</h2>
              <p className="lede" style={{ marginTop: 20 }}>
                Subtleweigh Electric (India) Pvt. Ltd. is authorised by ABB India Limited to manufacture, promote, integrate and sell ArTu K
                low-voltage switchboards using ABB components.
              </p>
              <p className="muted" style={{ marginTop: 16 }}>
                Integration follows the relevant ABB guidelines and IS/IEC standards, within the terms of the system integrator agreement.
              </p>
              <dl className="facts" style={{ marginTop: 28 }}>
                <div>
                  <dt>Issued by</dt>
                  <dd>ABB India Limited, Smart Power</dd>
                </div>
                <div>
                  <dt>Certificate period</dt>
                  <dd>1 February – 31 December 2026</dd>
                </div>
              </dl>
              <div className="actions" style={{ marginTop: 28 }}>
                <a href="/sw/artuk-certificate-2026.pdf" className="btn">
                  View the certificate
                </a>
                <a href="/sw/artuk-technical-presentation.pdf" className="btn">
                  ABB technical presentation
                </a>
              </div>
            </div>
            <a href="/sw/artuk-certificate-2026.pdf" aria-label="ABB ArTu K system integrator certificate (PDF)">
              <figure className="fig fig--plate" style={{ aspectRatio: '1005 / 1300' }}>
                <Image
                  src="/sw/artuk-certificate-2026.png"
                  alt="ABB ArTu K system integrator certificate issued to Subtleweigh, valid through 31 December 2026"
                  width={1005}
                  height={1300}
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </figure>
            </a>
          </div>
        </div>
      </section>

      <Closing
        title="Your distribution scheme. Our next conversation."
        text="Share your single-line diagram, load schedule, fault level and installation requirements. Let’s shape the right switchboard arrangement."
        action={{ label: 'Discuss your ArTu K project', href: '/contact?area=Power' }}
      />
    </>
  );
}
