import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import SubNav from '@/components/shell/SubNav';
import Closing from '@/components/ui/Closing';
import PageHero from '@/components/ui/PageHero';
import StockFigure from '@/components/ui/StockFigure';

export const metadata = { title: 'Automation' };

const CONTACT = '/contact?area=Automation';

type Product = {
  id: string;
  title: string;
  text: string;
  facts: [string, string][];
  note: string;
  image: { src: string; alt: string; width: number; height: number; photo?: boolean };
};

const PRODUCTS: Product[] = [
  {
    id: 'dcs',
    title: 'An assembly built around your process.',
    text: 'Controllers, communications and field wiring in one DCS assembly.',
    facts: [
      ['Control', 'Controllers and power supplies'],
      ['Communication', 'Network equipment and system links'],
      ['Field connections', 'I/O, marshalling and cable terminations'],
      ['Availability', 'Redundancy where the process requires it'],
    ],
    note: 'Hardware, redundancy and cabinet layout follow the project specification. Cabinet visualisation based on supplied photographs.',
    image: {
      src: '/sw/automation/dcs-full-navy-studio.webp',
      alt: 'Complete three-bay DCS cabinet with glazed doors, controllers, I/O and marshalling',
      width: 1448,
      height: 1086,
    },
  },
  {
    id: 'plc',
    title: 'Every signal. A defined role.',
    text: 'Bring equipment signals into the control system. I/O selection and application logic follow your equipment list, operating sequences and interlocks.',
    facts: [
      ['Inputs', 'Equipment feedback and process measurements'],
      ['Outputs', 'Commands to equipment and actuators'],
      ['Application logic', 'Sequences, permissives and interlocks'],
      ['Interfaces', 'Drives, weighing and plant control systems'],
    ],
    note: 'Signal types, module quantities and communication options are selected for the application.',
    image: {
      src: '/sw/automation/plc-io-bank-front.webp',
      alt: 'PLC I/O modules, network equipment and organised blue and yellow field wiring',
      width: 1870,
      height: 841,
    },
  },
  {
    id: 'remote-io',
    title: 'Field signals. Brought together.',
    text: 'Organised connections between field instruments and the control system. Remote I/O and marshalling bring signal connections together in a dedicated cabinet.',
    facts: [
      ['Field side', 'Instrument and equipment cable terminations'],
      ['Acquisition', 'I/O modules matched to the signal schedule'],
      ['System side', 'Communication to the PLC or DCS'],
      ['Arrangement', 'Access, segregation and spare capacity to specification'],
    ],
    note: 'Cabinet visualisation based on supplied photographs. Final equipment and arrangement follow the approved I/O list.',
    image: {
      src: '/sw/automation/remote-io-full-navy-studio.webp',
      alt: 'Full-height two-bay remote I/O cabinet with glass doors, I/O modules and marshalling terminals',
      width: 1448,
      height: 1086,
    },
  },
  {
    id: 'scada',
    title: 'The plant. In view.',
    text: 'Process values, equipment status and controls come together at the operator’s desk. Screens organised around the way the plant is run.',
    facts: [
      ['Process displays', 'Flowsheets, measurements and equipment status'],
      ['Operation', 'Commands and setpoints with defined permissions'],
      ['Alarms and trends', 'Events and process behaviour over time'],
      ['Reporting', 'Production information for your plant'],
    ],
    note: 'Screens, alarm handling and reports are developed around the operating requirements.',
    image: {
      src: '/sw/automation/scada-control-room-clean.webp',
      alt: 'Control room with operator workstations and process displays',
      width: 1870,
      height: 841,
      photo: true,
    },
  },
  {
    id: 'desks',
    title: 'Control where the work happens.',
    text: 'Operator desks bring plant controls and indication within reach. Controls arranged around the equipment and the operator’s working sequence.',
    facts: [
      ['Operator desks', 'Grouped controls for coordinated operation'],
      ['Local control stations', 'Pushbuttons, selectors and indication at the equipment'],
      ['Command selection', 'Local and remote control priorities'],
      ['Integration', 'Connections to your plant control system'],
    ],
    note: 'Control positions, indications and command priorities follow the operating philosophy.',
    image: {
      src: '/sw/automation/control-desk-navy-studio.webp',
      alt: 'Full multi-section industrial control desk with pushbuttons, selectors and indication',
      width: 1774,
      height: 887,
    },
  },
];

const CHAIN = [
  ['Field instruments', 'Level, pressure, flow, load, speed and position.'],
  ['I/O & marshalling', 'Field terminations. Local or remote acquisition.'],
  ['PLC / DCS', 'Sequences, interlocks, permissives and setpoints.'],
  ['HMI / SCADA', 'Process views, alarms, trends and reporting.'],
];

const RELATED = [
  ['/power', 'Power', 'MCC and drives'],
  ['/weighing', 'Weighing', 'Measurement and feed control'],
  ['/how-we-deliver', 'Engineering and delivery', 'Design through commissioning'],
];

export default function AutomationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Automation' }]}
        title="The process. Under control."
        lede="Controllers, communications and field wiring in one assembly. Connected to your process, from the first measurement to the operator’s screen."
        image={PRODUCTS[0].image}
        actions={[{ label: 'Discuss your control system', href: CONTACT, primary: true }]}
      />
      <SubNav
        title="Automation"
        items={[
          { id: 'dcs', label: 'DCS' },
          { id: 'plc', label: 'PLC and I/O' },
          { id: 'remote-io', label: 'Remote I/O' },
          { id: 'scada', label: 'SCADA' },
          { id: 'desks', label: 'Control desks' },
          { id: 'chain', label: 'Control chain' },
          { id: 'scope', label: 'Services' },
        ]}
      />

      {PRODUCTS.map((p, i) => (
        <section key={p.id} id={p.id} className="section">
          <div className="wrap">
            <div className={i % 2 === 1 ? 'split split--flip' : 'split'}>
              <div>
                <h2>{p.title}</h2>
                <p className="lede" style={{ marginTop: 20 }}>
                  {p.text}
                </p>
                <dl className="facts" style={{ marginTop: 28 }}>
                  {p.facts.map(([dt, dd]) => (
                    <div key={dt}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </div>
                  ))}
                </dl>
                <p className="caption">{p.note}</p>
              </div>
              {p.image.photo ? (
                <figure className="fig" style={{ aspectRatio: '16 / 9' }}>
                  <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 900px) 100vw, 640px" />
                </figure>
              ) : (
                <figure className="render">
                  <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 900px) 100vw, 640px" />
                </figure>
              )}
            </div>
          </div>
        </section>
      ))}

      <section id="chain" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>One connected system.</h2>
            <p>Measurements reach the controller. Logic coordinates the equipment. Operators see the result and issue commands.</p>
          </div>
          <ol className="stages" style={{ '--n': 4 } as CSSProperties}>
            {CHAIN.map(([title, text], i) => (
              <li key={title}>
                <span className="num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="split" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
            <div>
              <p className="lede">
                Commands return to the process: from the controller, through the I/O or drive interface, to drives and actuators, with field feedback.
              </p>
              <p className="muted" style={{ marginTop: 16 }}>
                Functional architecture. Signal types, communication links and operating priorities are defined for each application.
              </p>
            </div>
            <StockFigure name="relay" caption="Measurements reach the controller; commands return to the process." />
          </div>
        </div>
      </section>

      <section id="scope" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>From control logic to plant operation.</h2>
            <p>Coordinate the software with motor control, drives and weighing. Test the sequences and signal exchange, then support commissioning and handover.</p>
          </div>
          <div className="cols-3">
            {RELATED.map(([href, title, text]) => (
              <div key={href} className="cell">
                <h3>{title}</h3>
                <p>{text}</p>
                <p style={{ marginTop: 12 }}>
                  <Link href={href} className="tlink">
                    Explore {title.toLowerCase()}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closing
        title="Discuss your process."
        text="Bring a process overview, I/O list and existing system details."
        action={{ label: 'Discuss your control system', href: CONTACT }}
      />
    </>
  );
}
