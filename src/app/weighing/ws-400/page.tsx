import Image from 'next/image';
import Link from 'next/link';
import SubNav from '@/components/shell/SubNav';
import Closing from '@/components/ui/Closing';
import CustomFigure from '@/components/ui/CustomFigure';
import PageHero from '@/components/ui/PageHero';
import MaterialGuide from '@/components/weighing/MaterialGuide';
import '../weighing.css';

export const metadata = { title: 'WS-400 belt weighfeeder' };

const NAV = [
  { id: 'overview', label: 'What it does' },
  { id: 'inside', label: 'Inside' },
  { id: 'selection', label: 'Choosing' },
  { id: 'models', label: 'Models' },
  { id: 'envelope', label: 'Specifications' },
  { id: 'applications', label: 'Applications' },
];

const LOOP = [
  ['Measurement', 'Load + speed', 'kg/m from the load cell; m/s from the tachometer.'],
  ['Compare', 'Weighing controller', 'Calculate actual flow, compare with the feed-rate setpoint.'],
  ['Command', 'Variable speed drive', 'The controller requests a change in motor speed.'],
  ['Process', 'Belt & material flow', 'Belt movement changes the discharge rate.'],
];

const COMPONENTS = [
  ['Feed hopper', 'Introduces material to the belt; inlet geometry follows material behaviour.'],
  ['Conveyor belt', 'Carries material through the measuring section.'],
  ['Weighing idler & load cell', 'Transmit belt load to the measurement system.'],
  ['Geared motor', 'Drives the belt under the controller’s speed command.'],
  ['Tachometer', 'Measures belt speed; optional second tacho/ZSS shown in the source.'],
  ['Cleaning mechanisms', 'Internal plough and belt scraper manage carry-back; steering assembly guides tracking.'],
];

const INPUTS = [
  ['Material behaviour', 'Free-flowing, sticky or pulverised. Include bulk density, moisture and particle size.'],
  ['Feed-rate window', 'Required minimum, normal and maximum flow, with the process accuracy requirement.'],
  ['Belt & layout', 'Review width, head–tail distance, headroom, access and incoming material conditions.'],
  ['Hopper & interfaces', 'Select inlet geometry, cleaning, belt guidance and electrical/control options.'],
];

const CODE = [
  ['BWF', 'Belt weighfeeder family'],
  ['800', 'Belt width, mm'],
  ['19D', 'Frame / pulley type'],
  ['25', '2.5 m centre distance'],
  ['T2', 'Hopper model'],
];

const FAMILIES = [
  ['T1 / T2', 'Free-flowing granular material; T3 is a special-application option'],
  ['V1 / V2', 'Sticky or granular feed; V3 is a special-application option'],
  ['S1 / S2', 'Special applications for pulverised materials'],
  ['Frame / pulley types', '19D / 27D / 32D; larger arrangements require review'],
];

const ENVELOPE = [
  ['Stated accuracy range', '±0.25–0.5%'],
  ['Maximum belt speed', '0.4 m/s'],
  ['Material temperature range', '−10 °C to 180 °C'],
  ['Belt widths', '500–1800 mm'],
  ['Head–tail centre distance', '1.5–10.0 m; special applications beyond this range'],
];

const CAPACITY = [
  ['500', '18', '27'],
  ['800', '94', '140'],
  ['1200', '217', '325'],
  ['1600', '367', '550'],
  ['1800', '434', '650'],
];

const APPLICATIONS = [
  {
    title: 'DRI & pelletising',
    text: 'Review ore, coal and additive feeding duties, inlet conditions and coordination with upstream and downstream plant sequences.',
    link: 'DRI applications',
    href: '/industries#dri',
  },
  {
    title: 'Beneficiation, power & cement',
    text: 'Review the flow characteristics and process requirements for the particular material and handling system.',
    link: 'Explore applications',
    href: '/industries',
  },
  {
    title: 'Control integration',
    text: 'SWC-64 and signal acquisition connect measured flow with the drive and the plant PLC/DCS.',
    link: 'SWC-64 & signal acquisition',
    href: '/weighing#swc64',
  },
];

export default function Ws400Page() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Weighing', href: '/weighing' }, { label: 'WS-400 belt weighfeeder' }]}
        title="Continuous feed. Measured control."
        lede="A configurable gravimetric feeding platform for demanding bulk-material applications in DRI, pelletising, beneficiation, power and cement."
        actions={[
          { label: 'Discuss WS-400', href: '/contact?area=Weighing', primary: true },
          { label: 'View specifications', href: '#envelope' },
        ]}
        image={{ src: '/sw/weighing/belt-studio.webp', alt: 'Subtleweigh WS-400 belt weighfeeder', width: 1536, height: 1024 }}
      />
      <SubNav title="WS-400" items={NAV} />

      <section id="overview" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Weigh the moving material. Regulate its discharge.</h2>
            <p>The controller combines belt load and speed to calculate mass flow, then trims belt speed to follow the feed-rate setpoint.</p>
          </div>
          <div className="split">
            <div>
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
                    {LOOP.map(([stage, system, role], i) => (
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
              <p className="caption">
                Actual belt load and speed are measured continuously and return to the controller. PLC/DCS provides the setpoint, permissives and plant supervision.
              </p>
            </div>
            <CustomFigure name="weighfeeder" caption="Closed-loop gravimetric feeding: mass flow is belt load times belt speed." />
          </div>
          <p className="muted w-gap" style={{ maxWidth: '72ch' }}>
            A belt scale measures flow on an existing conveyor. A weighfeeder also regulates it by controlling belt speed. Mechanical condition and material flow remain part of measurement performance.
          </p>
        </div>
      </section>

      <section id="inside" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>The parts behind precise feeding.</h2>
            <p>Hopper, measuring section, drive and cleaning mechanisms work as a complete assembly. Open the labelled drawing for a closer inspection.</p>
          </div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <figure className="fig" style={{ aspectRatio: '809 / 739' }}>
                <a className="fig-link" href="/sw/site/ws400-components.webp" target="_blank" rel="noopener">
                  <Image
                    src="/sw/site/ws400-components-dark.webp"
                    alt="Original labelled weighfeeder drawing showing hopper, belt, carrying and weighing idlers, load cell assembly, geared motor, tachometers, plough and belt scrapers"
                    width={809}
                    height={739}
                    sizes="(max-width: 900px) 100vw, 560px"
                  />
                </a>
              </figure>
              <p className="caption">
                WS-400 component drawing.{' '}
                <a href="/sw/site/ws400-components.webp" target="_blank" rel="noopener" className="tlink">
                  Open the original
                </a>
              </p>
            </div>
            <dl className="facts">
              {COMPONENTS.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="selection" className="section">
        <div className="wrap">
          <h2 style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }}>Four inputs shape the configuration.</h2>
          <div className="cols-4">
            {INPUTS.map(([title, text]) => (
              <div key={title} className="cell">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="w-gap">
            <MaterialGuide />
          </div>
        </div>
      </section>

      <section id="models" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Read the model. Define the duty.</h2>
            <p>The model system combines belt width, frame/pulley type, head–tail distance and hopper geometry.</p>
          </div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <figure className="fig fig--plate" style={{ aspectRatio: '1530 / 1980' }}>
                <a className="fig-link" href="/sw/site/ws400-models.webp" target="_blank" rel="noopener">
                  <Image src="/sw/site/ws400-models.webp" alt="WS-400 model and codification sheet" width={1530} height={1980} sizes="(max-width: 900px) 100vw, 560px" />
                </a>
              </figure>
              <p className="caption">
                <a href="/sw/site/ws400-models.webp" target="_blank" rel="noopener" className="tlink">
                  Open original model and codification sheet
                </a>
              </p>
            </div>
            <div>
              <dl className="facts">
                {CODE.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>
                      <span className="num">{dt}</span>
                    </dt>
                    <dd>{dd}</dd>
                  </div>
                ))}
              </dl>
              <dl className="facts" style={{ marginTop: 36 }}>
                {FAMILIES.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </div>
                ))}
              </dl>
              <div className="cell" style={{ marginTop: 36 }}>
                <h3>A platform, not one fixed assembly.</h3>
                <p>
                  Belt guidance, scraper arrangements, tensioning, hopper geometry, communications and field instrumentation are configured for the duty. Options are not all standard on every unit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="envelope" className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="label">Representative technical envelope</span>
              <h2>A starting point for engineering.</h2>
            </div>
            <p>From the WS-400 product information. Values depend on material properties, configuration and operating conditions.</p>
          </div>
          <div className="cols-2" style={{ alignItems: 'start' }}>
            <div className="register-scroll">
              <table className="register">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {ENVELOPE.map(([k, v]) => (
                    <tr key={k}>
                      <td>{k}</td>
                      <td className="num">{v}</td>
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
                      <th>Belt width, mm</th>
                      <th>m³/h</th>
                      <th>t/h</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAPACITY.map(([w, v, t]) => (
                      <tr key={w}>
                        <td className="num">{w}</td>
                        <td className="num">{v}</td>
                        <td className="num">{t}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="caption">
                Selected capacity examples from the source. These paired volumetric/gravimetric examples imply a source bulk density of about 1.5 t/m³. They are representative brochure values, not guaranteed capacities for an unspecified material. Accuracy basis and conditions require confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="applications" className="section">
        <div className="wrap">
          <h2 style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }}>Continuous bulk-material processes.</h2>
          <div className="cols-3">
            {APPLICATIONS.map((a) => (
              <div key={a.title} className="cell">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <p style={{ marginTop: 16 }}>
                  <Link href={a.href} className="tlink">
                    {a.link}
                  </Link>
                </p>
              </div>
            ))}
          </div>
          <div className="actions w-gap">
            <a href="/sw/downloads/ws400-product-information.pptx" download className="tlink">
              WS-400 product information (PPTX)
            </a>
            <Link href="/industries#projects" className="tlink">
              Weighfeeder project references
            </Link>
          </div>
        </div>
      </section>

      <Closing
        title="Define your WS-400 application."
        text="Final dimensional drawings and a duty-specific offer follow application review."
        action={{ label: 'Discuss weighing', href: '/contact?area=Weighing' }}
      />
    </>
  );
}
