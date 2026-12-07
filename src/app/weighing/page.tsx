import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import SubNav from '@/components/shell/SubNav';
import Closing from '@/components/ui/Closing';
import CustomFigure from '@/components/ui/CustomFigure';
import PageHero from '@/components/ui/PageHero';
import './weighing.css';

export const metadata = { title: 'Weighing' };

const NAV = [
  { id: 'equipment', label: 'Equipment' },
  { id: 'swc64', label: 'SWC-64 controller' },
  { id: 'acquisition', label: 'Signal acquisition' },
  { id: 'panels', label: 'Weighing panels' },
];

const LOOP = [
  ['Measure', 'Load cell and tachometer'],
  ['Compare', 'Actual flow and set point'],
  ['Adjust', 'Drive and motor speed'],
  ['Feed', 'Controlled material flow'],
];

const READINGS = [
  ['Set point', 'Required feed rate'],
  ['Flow rate', 'Measured material flow'],
  ['Linear weight', 'Material load per metre'],
  ['Belt speed', 'Measured belt movement'],
];

const CONTROLLER = [
  ['Static and dynamic weighing', 'A controller platform supporting both measurement tasks.'],
  ['Reporting and access', 'Report generation and web-server connectivity.'],
  ['Plant communication', 'Modbus RTU / TCP, Profibus and Profinet options, selected for the project.'],
];

const LAYOUTS = [
  {
    file: 'architecture-panel',
    label: 'Panel Series: acquisition in the panel',
    title: 'Centralised and familiar.',
    text: 'Each signal travels to the panel DAS-32 on its own copper run. Longer routes add cable and termination work and can pick up electrical noise from motors, VFDs and power cables. HSDC over Ethernet connects the DAS-32 to the controller inside the panel.',
    alt: 'Separate load-cell, tachometer and digital I/O cables run to the panel DAS-32; HSDC Ethernet links it to SWC-64-ETH. Long field runs are exposed to EMI.',
  },
  {
    file: 'architecture-field',
    label: 'Fieldbus Series: acquisition near the feeder',
    title: 'Digitise close to the measurement.',
    text: 'The DAS-32 sits in a field enclosure close to the feeder. Separate short sensor and I/O runs reach the field unit; one digital link continues to the panel controller. Optical fibre is preferred; shielded RJ45 copper Ethernet is an alternative for runs under 100 m.',
    alt: 'Separate short sensor and digital I/O runs connect to DAS-32 in a field enclosure. Optical fibre, or shielded RJ45 under 100 m, links it to SWC-64-ETH in the electrical panel.',
  },
];

const COMPARE = [
  ['Cable routing', 'Compare individual sensor runs with short local wiring and a digital link.'],
  ['Installation effort', 'Review cable pulling, terminations, panel entries and loop checkout.'],
  ['Maintenance access', 'Locate acquisition where the team can inspect signals and trace faults.'],
];

const CAPABILITIES = [
  ['Load-cell inputs', 'Up to 2', 'Up to 4'],
  ['Tacho inputs', 'Up to 2', 'Up to 2'],
  ['AI / AO / DI / DO status view', 'Not listed', 'Available'],
  ['Static and dynamic weighing', 'Supported', 'Supported'],
  ['Web-server connectivity', 'Supported', 'Supported'],
  ['Report generation', 'Supported', 'Supported'],
];

const CABINET = [
  ['Inside the cabinet', 'Controller, drive and field connections'],
  ['Front access', 'Glazed door and local operation'],
  ['Assembly detail', 'Equipment arrangement and wiring'],
  ['Operator panel', 'Indicators and local controls'],
];

export default function WeighingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Weighing' }]}
        title="Measured flow. Controlled feed."
        lede="From the feeder to the control panel. Equipment, weighing electronics and drive control, engineered around your process."
        actions={[{ label: 'Discuss your weighing duty', href: '/contact?area=Weighing', primary: true }]}
        image={{
          src: '/sw/weighing/lineup-studio.webp',
          alt: 'Subtleweigh weighing and drive panel lineup with individual controller bays',
          width: 1536,
          height: 1024,
        }}
      />
      <SubNav title="Weighing" items={NAV} />

      <section id="equipment" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Start with the material.</h2>
            <p>Continuous feeding, controlled dosing or weighing on an existing process. Choose the measurement task first.</p>
          </div>

          <div className="split">
            <div>
              <span className="label">WS-400 belt weighfeeder</span>
              <h3>Measure the load. Regulate the rate.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                Load and belt speed determine material flow. The controller compares that flow with the set point and adjusts the drive to maintain the required feed rate.
              </p>
              <p style={{ marginTop: 20 }}>
                <Link href="/weighing/ws-400" className="tlink">
                  Explore WS-400 specifications
                </Link>
              </p>
            </div>
            <figure className="render">
              <Image src="/sw/weighing/belt-studio.webp" alt="Blue belt weigh feeder with inlet hopper, conveyor and geared motor" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 640px" />
            </figure>
          </div>

          <div className="split w-gap">
            <div>
              <h3>The feeding loop</h3>
              <p className="num" style={{ marginTop: 8, marginBottom: 28, fontSize: 15 }}>
                Mass flow = belt load × belt speed
              </p>
              <ol className="stages" style={{ '--n': 4 } as CSSProperties}>
                {LOOP.map(([step, text], i) => (
                  <li key={step}>
                    <span className="num">0{i + 1}</span>
                    <h3>{step}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
              <p className="caption" style={{ marginTop: 16 }}>
                Continuous load and speed feedback returns to the controller.
              </p>
            </div>
            <CustomFigure name="weighfeeder" caption="A hopper feeds a belt on a load cell; the bed deepens to meet the rate asked for." />
          </div>

          <div className="split split--flip w-gap">
            <div>
              <span className="label">Loss-in-weight feeding</span>
              <h3>Dosing, measured by weight change.</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                The reduction in weight of the feeding assembly determines the discharge rate. Material behaviour, refill sequence and process duty guide the configuration.
              </p>
              <p style={{ marginTop: 20 }}>
                <Link href="/contact?area=Weighing" className="tlink">
                  Discuss your dosing requirement
                </Link>
              </p>
            </div>
            <figure className="render">
              <Image src="/sw/weighing/liw-studio.webp" alt="Loss-in-weight feeding assembly with hopper, support frame and discharge drive" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 640px" />
            </figure>
          </div>

          <div className="cols-2 w-gap">
            <div className="cell">
              <h3>Belt scales</h3>
              <p>Measure flow and total material on an existing conveyor.</p>
            </div>
            <div className="cell">
              <h3>Hopper weighing</h3>
              <p>Load-cell based weighing for bins and hoppers.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="swc64" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>The operator’s view of the process.</h2>
            <p>Set the required feed rate and see the measured response. Subtleweigh’s controller brings weighing, local operation and process communication together.</p>
          </div>
          <div className="split split--flip">
            <dl className="facts">
              {READINGS.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
            <figure className="render">
              <Image src="/sw/weighing/controller-studio.webp" alt="SWC-64-ETH weighing controller, front display and angled enclosure" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 560px" />
            </figure>
          </div>
          <div className="cols-3 w-gap">
            {CONTROLLER.map(([title, text]) => (
              <div key={title} className="cell">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="acquisition" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Two layouts. The same control platform.</h2>
            <p>The DAS-32 acquires field signals. Its position determines how those signals travel to the SWC-64-ETH.</p>
          </div>

          {LAYOUTS.map((l) => (
            <div key={l.file} className="arch">
              <div className="arch__head">
                <div>
                  <span className="label">{l.label}</span>
                  <h3>{l.title}</h3>
                </div>
                <p>{l.text}</p>
              </div>
              <figure className="fig gridded">
                <Image className="arch__wide" src={`/sw/weighing/${l.file}.svg`} alt={l.alt} width={1240} height={450} unoptimized />
                <Image className="arch__narrow" src={`/sw/weighing/${l.file}-mobile.svg`} alt={l.alt} width={420} height={730} unoptimized />
              </figure>
              <p className="caption">Signal routing and equipment locations, schematic.</p>
            </div>
          ))}

          <div className="cols-2 w-gap" style={{ alignItems: 'start' }}>
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>Consideration</th>
                    <th>What to review</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([k, v]) => (
                    <tr key={k}>
                      <td>{k}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <div className="register-scroll">
                <table className="register">
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>Panel Series</th>
                      <th>Fieldbus Series</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAPABILITIES.map(([k, a, b]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{a}</td>
                        <td>{b}</td>
                      </tr>
                    ))}
                    <tr>
                      <td>Plant interfaces</td>
                      <td colSpan={2}>Modbus RTU, Modbus TCP/IP, Profibus, Profinet</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="caption">
                SWC-64-ETH architecture guide, stated configurations. Final I/O, interfaces and communication hardware are confirmed for the selected configuration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="panels" className="section section--band">
        <div className="wrap">
          <div className="split">
            <div>
              <figure className="fig" style={{ aspectRatio: '2 / 3', maxWidth: 460 }}>
                <Image src="/sw/weighing/cabinet-open.webp" alt="Open weighing cabinet showing controller display, ABB drive and terminal wiring" width={1024} height={1536} sizes="(max-width: 900px) 100vw, 460px" />
              </figure>
              <p className="caption">Inside the cabinet, representative assembly.</p>
            </div>
            <div>
              <span className="label">Integrated weighing panels</span>
              <h2>Control, down to the connections.</h2>
              <p className="lede" style={{ marginTop: 20 }}>
                The weighing interface, drive and control wiring, brought together in a coordinated panel assembly.
              </p>
              <dl className="facts" style={{ marginTop: 28 }}>
                {CABINET.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </div>
                ))}
              </dl>
              <p style={{ marginTop: 28 }}>
                <Link href="/how-we-deliver" className="tlink">
                  How we engineer and deliver the system
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Closing title="Define the duty. We’ll work through the system." action={{ label: 'Discuss your weighing requirement', href: '/contact?area=Weighing' }} />
    </>
  );
}
