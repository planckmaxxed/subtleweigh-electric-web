import Image from 'next/image';
import Link from 'next/link';
import Disciplines from '@/components/home/Disciplines';
import StockFigure from '@/components/ui/StockFigure';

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

const CHAIN = [
  ['Distribute', 'PCC / MCC', 'Protected power reaches the drive and control systems.'],
  ['Move', 'Drive and motor', 'Motor speed sets the movement of the feeder belt.'],
  ['Measure', 'Load and belt speed', 'Load cells and tachometer measure the moving material.'],
  ['Calculate', 'SWC-64 controller', 'Measured mass flow is compared with the required feed rate.'],
  ['Coordinate', 'PLC / DCS', 'Sequences, permissives and the plant feed-rate request.'],
  ['Operate', 'HMI / SCADA', 'Operators see flow, totals, alarms and system status.'],
];

const ROUTES = [
  ['Power', 'Distribution, motor control, drives and panels'],
  ['Weighing', 'Material measurement and controlled feeding'],
  ['Automation', 'Instrumentation, controls and operator systems'],
  ['Complete project', 'Bring the engineering disciplines together'],
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__image">
          <Image src="/sw/pcc-hero.webp" alt="Subtleweigh electrical panel lineup" fill sizes="100vw" preload />
        </div>
        <div className="wrap">
          <h1>The power of integration.</h1>
          <p className="lede">Power distribution, precision weighing and process automation, from engineering to commissioning.</p>
          <div className="actions">
            <Link href="#solutions" className="btn btn--primary">
              Explore our solutions
            </Link>
            <Link href="/contact" className="btn">
              Discuss your project
            </Link>
          </div>
        </div>
        <div className="home-hero__since">
          <div className="wrap">
            <div className="dim-row">
              <span className="num">2003</span>
              <span className="dim dim--draw" />
              <span className="num">2026</span>
              <span>Engineering since 2003</span>
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Three disciplines. One engineering partner.</h2>
            <p>From incoming power to measured material flow and coordinated control, we connect the systems your process depends on.</p>
          </div>
          <Disciplines />
        </div>
      </section>

      <section id="integration" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>From electrical supply to controlled material flow.</h2>
            <p>One connected plant, shown for continuous material feeding. A functional relationship: the equipment and interfaces are selected for each application.</p>
          </div>
          <div className="split">
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Stage</th>
                    <th>System</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {CHAIN.map(([stage, system, role], i) => (
                    <tr key={system}>
                      <td className="num">0{i + 1}</td>
                      <td>{stage}</td>
                      <td>{system}</td>
                      <td>{role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <StockFigure name="relay" caption="The path from supply to operator, hop by hop." />
          </div>
        </div>
      </section>

      <section id="clients" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Our clients.</h2>
            <p>Across power, steel, cement and industrial projects.</p>
          </div>
          <ul className="logo-wall">
            {CLIENTS.map(([file, name]) => (
              <li key={file}>
                <Image src={`/sw/clients/${file}.png`} alt={name} width={140} height={128} />
              </li>
            ))}
            <li>
              <Link href="/industries#projects" className="tlink" style={{ fontSize: 15 }}>
                Industries and projects
              </Link>
            </li>
          </ul>
          <div className="cols-2">
            <div className="cell">
              <span className="label">Coke oven, weighing</span>
              <h3>Tata Steel, Kalinganagar</h3>
              <p>Retractable weighfeeders for the 1.5 MTPA coke oven project. Through L&T Construction.</p>
            </div>
            <div className="cell">
              <span className="label">Coke oven, weighing</span>
              <h3>Jindal Steel & Power, Angul</h3>
              <p>Weighfeeders for coke oven duty.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="works" className="section section--band">
        <div className="wrap">
          <div className="split">
            <figure className="fig" style={{ aspectRatio: '4 / 3' }}>
              <Image src="/sw/site/assembly-access.webp" alt="Working aisles on the electrical assembly floor, with access kept on both faces of each lineup" width={1448} height={1086} sizes="(max-width: 900px) 100vw, 560px" />
            </figure>
            <div>
              <h2>Made in Kolkata.</h2>
              <p className="lede" style={{ marginTop: 20 }}>
                Precision fabrication, dedicated surface treatment and complete panel assembly at our own works.
              </p>
              <dl className="facts" style={{ marginTop: 28 }}>
                <div>
                  <dt>Electrical assembly</dt>
                  <dd>
                    <span className="num">~12,000 sq ft</span>
                  </dd>
                </div>
                <div>
                  <dt>CNC and fabrication</dt>
                  <dd>
                    <span className="num">~10,000 sq ft</span>
                  </dd>
                </div>
                <div>
                  <dt>Paint shop</dt>
                  <dd>
                    <span className="num">~6,000 sq ft</span>
                  </dd>
                </div>
              </dl>
              <div className="actions" style={{ marginTop: 28 }}>
                <Link href="/how-we-deliver#build" className="btn">
                  See how we deliver
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Where does your next challenge begin?</h2>
            <p>Prepare a brief, review it and open an email draft to our team.</p>
          </div>
          <div className="cols-4">
            {ROUTES.map(([area, text]) => (
              <Link key={area} href={`/contact?area=${encodeURIComponent(area)}`} className="cell-link">
                <h3>{area}</h3>
                <p className="muted" style={{ fontSize: 15, marginTop: 8 }}>
                  {text}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
