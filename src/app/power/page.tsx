import Image from 'next/image';
import Link from 'next/link';
import SubNav from '@/components/shell/SubNav';
import Closing from '@/components/ui/Closing';
import CustomFigure from '@/components/ui/CustomFigure';
import PageHero from '@/components/ui/PageHero';

export const metadata = { title: 'Power' };

type Panel = {
  id: string;
  label: string;
  title: string;
  lede: string;
  image: { src: string; alt: string };
  facts: [string, string][];
  points: [string, string][];
};

const PANELS: Panel[] = [
  {
    id: 'pcc',
    label: 'Power control centres',
    title: 'Power, under control.',
    lede: 'The backbone of your plant’s electrical system. Engineered to receive, protect and distribute power with confidence.',
    image: { src: '/sw/pcc-hero.webp', alt: 'Subtleweigh PCC panel lineup, presented in a dark studio setting' },
    facts: [
      ['Current rating', '5000 A; 6300 A on request'],
      ['Short-circuit rating', 'Up to 65 kA'],
      ['Degree of protection', 'IP31–IP55'],
      ['Form of separation', '2b, 3b; 4B on request'],
      ['Construction', 'Bolted, modular, expandable'],
      ['Front arrangement', 'Single or dual front'],
      ['Bus arrangement', 'Single or double tier'],
      ['Cable entry', 'Bottom, with cable support'],
    ],
    points: [
      [
        'Protection and operation',
        'Incoming protection and feeder distribution follow your electrical scheme. Metering, indication and switching keep each bay’s operating status accessible.',
      ],
      ['Modular by design', 'Bolted, expandable construction accommodates single or dual fronts and single or double-tier bus arrangements.'],
    ],
  },
  {
    id: 'mcc',
    label: 'Motor control centres',
    title: 'Motors, under control.',
    lede: 'Motor starters, protection and control in one modular lineup. Engineered around the way your plant operates.',
    image: { src: '/sw/mcc-hero.webp', alt: 'Selected Subtleweigh MCC module arrangement presented in a dark studio setting' },
    facts: [
      ['Short-circuit rating', 'Up to 65 kA'],
      ['Degree of protection', 'IP31–IP55'],
      ['Form of separation', '2b, 3b; 4B on request'],
      ['Fabrication', 'CNC-aided, 2 mm CRCA sheets'],
      ['Construction', 'Bolted, modular, expandable'],
      ['Front arrangement', 'Single or dual front'],
      ['Cable entry', 'Bottom, with cable support'],
    ],
    points: [
      ['Conventional or intelligent', 'Conventional motor control or Intelligent MCC options with integrated monitoring and supervision.'],
      [
        'Built around your motor list',
        'Standardised feeder modules, starter arrangements and protection are selected for your motors and operating philosophy.',
      ],
    ],
  },
  {
    id: 'apfc',
    label: 'Automatic power factor correction',
    title: 'Power factor, in balance.',
    lede: 'Reactive power compensation that follows your load. Engineered to improve power factor as your plant’s demand changes.',
    image: { src: '/sw/apfc-hero.webp', alt: 'Open APFC cabinet with contactors, yellow reactors and capacitors in a dark studio setting' },
    facts: [
      ['Switching options', 'Contactor or thyristor'],
      ['Voltage rating', 'Up to 690 V'],
      ['Degree of protection', 'IP42–IP65'],
      ['Controller display', 'PF, kVAR demand and switching steps'],
      ['Construction', 'Bolted, modular, scalable'],
      ['Installation', 'Indoor or outdoor configuration'],
    ],
    points: [
      ['Switching for your load', 'Contactor switching for general applications; thyristor switching for rapidly changing loads.'],
      [
        'Compensation at a glance',
        'An automatic controller switches capacitor steps to match demand, displaying power factor, kVAR demand and active steps.',
      ],
    ],
  },
  {
    id: 'vfd',
    label: 'Variable frequency drive panels',
    title: 'Speed, under control.',
    lede: 'Bring motor speed into step with your process. Integrated drive panels for controlled starting, adjustable speed and coordinated operation.',
    image: { src: '/sw/vfd-hero.webp', alt: 'Open two-bay VFD cabinet with drive, busbars and wiring in a dark studio setting' },
    facts: [
      ['Supply system', '3 phase, 3 or 4 wire, 50 Hz'],
      ['Operational voltage', '230, 380, 415 or 440 V AC'],
      ['Control mode', 'Open-loop or closed-loop'],
      ['Degree of protection', 'IP42–IP65'],
      ['Ambient temperature', '45 °C'],
      ['Feeder arrangement', 'Semi draw-out or fixed'],
    ],
    points: [
      [
        'Control that fits the process',
        'Open-loop or closed-loop control for pumps, HVAC, conveyors and other industrial drives, with adjustable voltage and frequency.',
      ],
      [
        'Ready for integration',
        'Factory-wired and pre-programmed drive panels, with communication options selected for your plant’s control system.',
      ],
    ],
  },
];

const BRANCHES = [
  ['Supply', 'Incoming supply', 'Transformer secondary or LV incomer.'],
  ['Main distribution', 'PCC', 'Protection, busbars and outgoing feeders.'],
  ['Motor loads', 'MCC and VFD panels', 'Starter or variable speed drive circuits feed plant motors.'],
  ['Auxiliary loads', 'Distribution boards', 'Sub-distribution and lighting circuits serve plant areas.'],
  ['Reactive compensation', 'APFC branch', 'Capacitor stages connect in parallel to the distribution bus.'],
];

const DUTY = [
  ['Electrical basis', 'Voltage, continuous current, fault level and protection coordination'],
  ['Construction', 'Access, cable entry, separation, enclosure protection and service conditions'],
  ['Control interfaces', 'Motor list, local/remote operation, interlocks and PLC/DCS communication'],
  ['Supporting evidence', 'Design-specific test records and project routine inspection plan'],
];

const BUSBAR_PHOTOS = [
  { src: '/sw/site/busbar-terminations.webp', alt: 'Bolted terminations with colour-coded busbars.', width: 1500, height: 844 },
  { src: '/sw/site/busbar-risers.webp', alt: 'Vertical busbar risers and formed connections through the lineup.', width: 675, height: 1200 },
  { src: '/sw/site/busbar-phase-drops.webp', alt: 'Sleeved phase drops at the connection block.', width: 1448, height: 1086 },
];

const BUSBAR_POINTS = [
  ['Carry the load.', 'Cross-section and arrangement are selected for the operating current and permitted temperature rise.'],
  ['Restrain the forces.', 'Support spacing and bracing are coordinated with the declared short-circuit duty.'],
  ['Control the joint.', 'Prepared mating faces, alignment and controlled tightening keep the connection part of the design.'],
];

export default function PowerPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Power' }]}
        title="Power for the whole process."
        lede="Distribution, motor control, drives and reactive compensation. Panels selected around the electrical scheme and the way your plant operates."
        image={{ src: '/sw/pcc-hero.webp', alt: 'Subtleweigh PCC lineup', width: 1659, height: 948 }}
        actions={[{ label: 'Discuss your panel requirements', href: '/contact?area=Power', primary: true }]}
      />
      <SubNav
        title="Power"
        items={[
          { id: 'pcc', label: 'PCC' },
          { id: 'mcc', label: 'MCC' },
          { id: 'apfc', label: 'APFC' },
          { id: 'vfd', label: 'VFD' },
          { id: 'scheme', label: 'Scheme' },
          { id: 'busbars', label: 'Busbars' },
          { id: 'systems', label: 'More systems' },
        ]}
      />

      {PANELS.map((panel, i) => (
        <section key={panel.id} id={panel.id} className="section">
          <div className="wrap">
            <div className={i % 2 === 0 ? 'split' : 'split split--flip'}>
              <div>
                <span className="label">{panel.label}</span>
                <h2>{panel.title}</h2>
                <p className="lede" style={{ marginTop: 20 }}>
                  {panel.lede}
                </p>
                <dl className="facts" style={{ marginTop: 28 }}>
                  {panel.facts.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className="render">
                <Image src={panel.image.src} alt={panel.image.alt} width={1659} height={948} sizes="(max-width: 900px) 100vw, 640px" />
              </figure>
            </div>
            <div className="cols-2" style={{ marginTop: 40 }}>
              {panel.points.map(([title, text]) => (
                <div key={title} className="cell">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="scheme" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>A coordinated distribution scheme.</h2>
            <p>
              APFC is a parallel compensation branch; motor power does not flow through it. Incoming MV equipment and transformer coordination are
              defined by the project electrical scheme.
            </p>
          </div>
          <div className="split">
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>Branch</th>
                    <th>Equipment</th>
                    <th>Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {BRANCHES.map(([branch, equipment, role]) => (
                    <tr key={branch}>
                      <td>{branch}</td>
                      <td>{equipment}</td>
                      <td>{role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <CustomFigure name="distribution" caption="An incomer, a busbar and three feeders." />
          </div>
          <div className="split" style={{ marginTop: 56, alignItems: 'start' }}>
            <div>
              <h3>Define the duty. Then the assembly.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                Catalogue values describe available configurations. Applicable ratings, verification evidence and construction are confirmed against
                the approved project specification.
              </p>
            </div>
            <dl className="facts">
              {DUTY.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="busbars" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The spine of the panel.</h2>
            <p>
              A busbar does more than carry current. Its cross-section, formed geometry, supports and bolted joints shape how the power path handles
              continuous load and fault forces.
            </p>
          </div>
          <div className="cols-3">
            {BUSBAR_PHOTOS.map((photo) => (
              <div key={photo.src}>
                <figure className="fig" style={{ aspectRatio: '4 / 3' }}>
                  <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 900px) 100vw, 400px" />
                </figure>
                <p className="caption">{photo.alt}</p>
              </div>
            ))}
          </div>
          <p className="lede" style={{ marginTop: 40 }}>
            We cut, punch, bend and sleeve busbars in our own shop, keeping preparation, fit and joint control within the same engineering process.
          </p>
          <div className="cols-3" style={{ marginTop: 32 }}>
            {BUSBAR_POINTS.map(([title, text]) => (
              <div key={title} className="cell">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="actions" style={{ marginTop: 32 }}>
            <Link href="/how-we-deliver#build" className="tlink">
              Explore engineering and delivery
            </Link>
          </div>
        </div>
      </section>

      <section id="systems" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>More systems.</h2>
          </div>
          <div className="cols-3">
            <div className="cell">
              <span className="label">Authorised LV system</span>
              <h3>ABB ArTu K</h3>
              <p>
                A dedicated LV switchboard system integrated using ABB components. Explore the labelled assembly, separation arrangements and
                system-specific ratings.
              </p>
              <p style={{ marginTop: 14 }}>
                <Link href="/power/artu-k" className="tlink">
                  Inside ArTu K
                </Link>
              </p>
            </div>
            <div className="cell">
              <span className="label">Project-specific engineering</span>
              <h3>MV switchgear</h3>
              <p>
                Medium-voltage metal-clad panel capability is included in the company scope. Define voltage, fault duty, switching, protection and
                installation needs before selecting an arrangement.
              </p>
              <p style={{ marginTop: 14 }}>
                <Link href="/contact?area=Power" className="tlink">
                  Discuss MV requirements
                </Link>
              </p>
            </div>
            <div className="cell">
              <span className="label">Power and energy instrumentation</span>
              <h3>Energy metering and electrical measurement</h3>
              <p>
                Our in-house electronics include devices for voltage, current and energy monitoring. Measurement and communication are coordinated
                with the plant’s BMS or SCADA requirements.
              </p>
              <p style={{ marginTop: 14 }}>
                <Link href="/contact?area=Power" className="tlink">
                  Request energy-meter product information
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Closing
        title="Discuss your panel requirements."
        text="Share your single-line diagram, load schedule, motor list, fault level and installation environment."
        action={{ label: 'Discuss a project', href: '/contact?area=Power' }}
      />
    </>
  );
}
