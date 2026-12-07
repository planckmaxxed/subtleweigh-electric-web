import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import Closing from '@/components/ui/Closing';
import SubNav from '@/components/shell/SubNav';
import './deliver.css';

export const metadata = { title: 'How we deliver' };

const INPUTS = [
  ['Power', 'What needs to run?', 'Loads, starting duties, supply conditions and distribution requirements.'],
  ['Instrumentation and measurement', 'What needs to be measured?', 'Weighing, process signals and electrical measurement: ranges, accuracy and installation needs.'],
  ['Process and control', 'How should it operate?', 'Sequences, existing equipment, operator functions and system connections.'],
];

const EXCHANGES = [
  ['HMI / SCADA', 'Commands and status', 'PLC / DCS'],
  ['Field instruments', 'Process signals via I/O', 'PLC / DCS'],
  ['PLC / DCS', 'Setpoint and status', 'Weighing controller'],
  ['Weighing controller', 'Speed reference and drive status', 'Drive and motor'],
  ['PLC / DCS', 'Motor commands and status', 'Drive and motor'],
  ['Power distribution', 'Power', 'Drive and motor'],
];

const ROLES = [
  ['HMI / SCADA', 'Operator functions'],
  ['PLC / DCS', 'Sequences and interlocks'],
  ['Field instruments', 'Process measurements'],
  ['Weighing controller', 'Load and speed inputs'],
  ['Drive and motor', 'Motor circuits'],
  ['Power distribution', 'Protection and feeders'],
];

const REVIEW = ['Design', 'Customer review', 'Approved design'];

const STREAMS = [
  ['Panel manufacturing and integration', 'Fabrication, assembly and wiring. Enclosures, busbars, devices and wiring are built from the released drawings.'],
  ['PLC / DCS programming', 'Sequences, permissives and interlocks. The application implements equipment commands, interlocks, I/O handling and operating sequences.'],
  ['SCADA development', 'Screens, alarms, trends and reports. Process displays, operating commands, alarm handling and reporting follow the control specification.'],
];

type Photo = [file: string, width: number, height: number, caption: string];

const WORKS: { label: string; area: string; title: string; copy: string; photos: Photo[] }[] = [
  {
    label: 'Electrical assembly',
    area: '~12,000 sq ft',
    title: 'Complete lineups. Parallel assembly.',
    copy: 'A dedicated electrical shop floor brings complete panel lineups together, with several projects progressing side by side. Working access is maintained throughout the build.',
    photos: [
      ['assembly-access', 1448, 1086, 'Working aisles. Access maintained on both faces throughout build.'],
      ['assembly-lineups', 1448, 1086, 'Completed lineups staged for testing before dispatch.'],
      ['busbar-bay', 900, 1200, 'Busbar bay. Prepared bars staged for assembly against the panel drawing.'],
    ],
  },
  {
    label: 'CNC and fabrication',
    area: '~10,000 sq ft',
    title: 'From sheet metal to enclosure.',
    copy: 'Cutting, punching and bending are supported by a dedicated machine floor, enclosure fabrication and material storage. Amada CNC equipment prepares parts for the next stage of manufacture.',
    photos: [
      ['cnc-floor', 1448, 1086, 'CNC machine floor for sheet-metal cutting, punching and forming.'],
      ['cnc-turret-punch', 1448, 1086, 'Amada AE2510-NT CNC turret punch press.'],
      ['cnc-punch', 1448, 1086, 'Amada ARIES 255 CNC punching machine.'],
      ['cnc-press-brake', 1448, 1086, 'Amada HRB-1003 CNC press brake for bending.'],
      ['enclosure-fabrication', 1448, 1086, 'Enclosure structures assembled and welded before electrical fit-out.'],
      ['material-store', 1448, 1086, 'Material and output store for sheet stock and fabricated parts.'],
    ],
  },
  {
    label: 'Paint shop',
    area: '~6,000 sq ft',
    title: 'Prepare the steel. Build the finish.',
    copy: 'Nine-tank pretreatment prepares the metal before powder application. The powder spray booth, coating line and paint-test laboratory support a consistent, checked finish.',
    photos: [
      ['surface-pretreatment', 1448, 1086, 'Nine-tank pretreatment line with sequential dip tanks and overhead handling.'],
      ['powder-booth', 1448, 1086, 'Powder spray booth with extraction and recovery.'],
      ['coating-line', 1447, 1087, 'Coating line with an overhead conveyor for panel parts.'],
      ['coating-lab', 1448, 1086, 'Paint-test laboratory for coating checks.'],
    ],
  },
];

const CHECKS = [
  ['Electrical', 'Inspect the assembly and perform the applicable routine electrical checks.'],
  ['Signals', 'Verify I/O mapping, measured values and equipment status.'],
  ['Operation', 'Check interlocks, sequences, commands, alarms and indication.'],
  ['Deliverable', 'Inspection and functional test records, with outstanding items identified.'],
];

const HANDOVER = [
  ['Site integration', 'Connect the supplied equipment to site systems and check installation readiness.'],
  ['Commissioning', 'Verify installed signals, equipment responses and operating sequences.'],
  ['Handover', 'Review the operating information and confirm the handover documents.'],
  ['Support', 'Provide technical assistance for the delivered equipment and software.'],
];

function StageHead({ no, title, text }: { no: string; title: string; text: string }) {
  return (
    <>
      <span className="label num stage-no">{no}</span>
      <div className="section-head">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </>
  );
}

export default function HowWeDeliver() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Company', href: '/company' }, { label: 'How we deliver' }]}
        title="From your process to a working system."
        lede="Electrical, weighing and automation engineering from the first requirement through commissioning."
        actions={[{ label: 'Tell us what your plant needs', href: '/contact', primary: true }]}
      />
      <SubNav
        title="How we deliver"
        items={[
          { id: 'define', label: 'Define' },
          { id: 'engineer', label: 'Engineer' },
          { id: 'build', label: 'Build' },
          { id: 'test', label: 'Test' },
          { id: 'commission', label: 'Commission' },
        ]}
      />

      <section id="define" className="section">
        <div className="wrap">
          <StageHead no="01" title="Define the requirement." text="We review plant loads, measurement duties, material behaviour and existing equipment before defining the work." />
          <div className="cols-3">
            {INPUTS.map(([area, question, text]) => (
              <div className="cell" key={question}>
                <span className="label">{area}</span>
                <h3>{question}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <dl className="facts after-block">
            <div>
              <dt>Outcome</dt>
              <dd>Agreed project scope.</dd>
            </div>
            <div>
              <dt>Related products</dt>
              <dd>
                <Link href="/weighing#swc64" className="tlink">
                  Weighing and controllers
                </Link>
                {', '}
                <Link href="/power#systems" className="tlink">
                  Energy metering
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="engineer" className="section section--band">
        <div className="wrap">
          <StageHead no="02" title="Engineer the system." text="We develop the layouts, schematics, I/O lists and control sequences together, then issue them for customer review." />
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h3>Functional architecture</h3>
              <p className="muted" style={{ marginTop: 8, fontSize: 16 }}>
                Example: a material-feed system.
              </p>
              <dl className="facts" style={{ marginTop: 20 }}>
                {ROLES.map(([system, role]) => (
                  <div key={system}>
                    <dt>{system}</dt>
                    <dd>{role}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <div className="register-scroll">
                <table className="register">
                  <thead>
                    <tr>
                      <th>From</th>
                      <th>Exchange</th>
                      <th>To</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXCHANGES.map(([from, exchange, to]) => (
                      <tr key={from + to}>
                        <td>{from}</td>
                        <td>{exchange}</td>
                        <td>{to}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="caption">Functional connections shown; I/O, protocols and control ownership are selected for the application.</p>
            </div>
          </div>
          <ol className="stages after-block" style={{ '--n': 3 } as CSSProperties}>
            {REVIEW.map((step, i) => (
              <li key={step}>
                <span className="num">0{i + 1}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 20, maxWidth: '60ch', fontSize: 16 }}>
            Review comments return to the design team before drawings and software requirements are released.
          </p>
        </div>
      </section>

      <section id="build" className="section">
        <div className="wrap">
          <StageHead no="03" title="Build equipment and software together." text="Panel manufacture, PLC/DCS programming and SCADA development proceed in parallel from the approved design." />
          <div className="cols-3">
            {STREAMS.map(([title, text]) => (
              <div className="cell" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className="works">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2>Inside our manufacturing facility.</h2>
              <p>Precision fabrication, dedicated surface treatment and complete panel assembly at our Kolkata works.</p>
            </div>
            {WORKS.map((group) => (
              <div className="works-group" key={group.label}>
                <div className="works-group__head">
                  <div>
                    <span className="label">{group.label}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <p>{group.copy}</p>
                  <span className="num works-group__area">{group.area}</span>
                </div>
                <div className="photo-grid">
                  {group.photos.map(([file, width, height, caption]) => (
                    <figure className="fig" style={{ aspectRatio: '4 / 3' }} key={file}>
                      <Image src={`/sw/site/${file}.webp`} alt={caption} width={width} height={height} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 400px" />
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="test" className="section section--band">
        <div className="wrap">
          <StageHead no="04" title="Test the complete system." text="We check the assembly, then verify signals and operating functions across equipment, controllers and operator systems." />
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <ol className="stages" style={{ '--n': 3 } as CSSProperties}>
                {['Equipment', 'Controller and I/O', 'Operator system'].map((name) => (
                  <li key={name}>
                    <h3>{name}</h3>
                  </li>
                ))}
              </ol>
              <p className="muted" style={{ marginTop: 20, fontSize: 16 }}>
                Equipment, controller and operator system exchange signals and commands during functional testing.
              </p>
            </div>
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>Check</th>
                    <th>What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {CHECKS.map(([check, text]) => (
                    <tr key={check}>
                      <td>{check}</td>
                      <td>{text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="commission" className="section">
        <div className="wrap">
          <StageHead no="05" title="Commission and hand over." text="At the plant, we verify site connections and operation, then hand over the documentation and support route." />
          <ol className="stages" style={{ '--n': 4 } as CSSProperties}>
            {HANDOVER.map(([title, text], i) => (
              <li key={title}>
                <span className="num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <dl className="facts after-block">
            <div>
              <dt>Deliverable</dt>
              <dd>Final drawings, operating information and system records.</dd>
            </div>
          </dl>
          <p className="caption">Deliverables and site responsibilities are defined in the project scope.</p>
        </div>
      </section>

      <Closing
        title="Tell us what your plant needs to do."
        text="Share your process requirements, load schedule or existing-system details."
        action={{ label: 'Discuss your project', href: '/contact?area=Complete%20project' }}
      />
    </>
  );
}
