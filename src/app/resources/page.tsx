import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import Closing from '@/components/ui/Closing';

export const metadata = { title: 'Resources' };

type Row = { title: string; text: string; format: string; label: string; href: string };

const GROUPS: { id: string; title: string; rows: Row[] }[] = [
  {
    id: 'weighing',
    title: 'WS-400 & control electronics.',
    rows: [
      {
        title: 'WS-400 product information',
        text: 'Application, original assembly, variants and representative operating envelope. Final selection requires application review.',
        format: 'PPTX, 8 slides',
        label: 'Open product information',
        href: '/sw/downloads/ws400-product-information.pptx',
      },
      {
        title: 'WS-400 original component drawing',
        text: 'Hopper, belt, weighing idler, load cell, motor, tachometers and cleaning assemblies.',
        format: 'Image',
        label: 'Open labelled drawing',
        href: '/sw/site/ws400-components.webp',
      },
      {
        title: 'Model types & codification',
        text: 'Read the belt-width, frame/pulley, centre-distance and hopper model code.',
        format: 'Image',
        label: 'Open model sheet',
        href: '/sw/site/ws400-models.webp',
      },
      {
        title: 'SWC-64 & signal acquisition',
        text: 'Controller role and process communication. Detailed I/O and configuration are confirmed with engineering.',
        format: 'Web overview',
        label: 'Read controller overview',
        href: '/weighing#swc64',
      },
    ],
  },
  {
    id: 'power',
    title: 'Panel systems & ABB ArTu K.',
    rows: [
      {
        title: 'PCC / MCC / APFC / VFD catalogue',
        text: 'Direct access to overview, specifications and operating information for each panel family.',
        format: 'Web catalogue',
        label: 'Explore catalogue',
        href: '/power',
      },
      {
        title: 'ABB ArTu K technical presentation',
        text: 'System ratings and construction options. Maximum values depend on the configuration.',
        format: 'PDF, ABB partner presentation, 1 August 2024',
        label: 'Open ABB presentation',
        href: '/sw/artuk-technical-presentation.pdf',
      },
      {
        title: 'ABB ArTu K authorisation',
        text: 'Authorisation to manufacture, promote, integrate and sell ArTu K LV switchboards using ABB components.',
        format: 'PDF, effective 1 February to 31 December 2026',
        label: 'Open authorisation',
        href: '/sw/artuk-certificate-2026.pdf',
      },
    ],
  },
  {
    id: 'company-quality',
    title: 'Capabilities with a defined scope.',
    rows: [
      {
        title: 'Company profile',
        text: 'History, facilities, capabilities and selected clients in one document.',
        format: 'PDF, 6 pages',
        label: 'Open company profile',
        href: '/sw/downloads/company-profile-supplied.pdf',
      },
      {
        title: 'ISO 9001:2015 certificate',
        text: 'Scope: design, manufacture, installation and commissioning of LV/MV metal-clad panel boards, control panels and static/dynamic weighing systems.',
        format: 'PDF, DNV, 27 April 2026 to 26 April 2029',
        label: 'Open ISO certificate',
        href: '/sw/downloads/iso-9001-2026-2029.pdf',
      },
    ],
  },
];

const LABELS: Record<string, string> = { weighing: 'Weighing', power: 'Power', 'company-quality': 'Company and quality' };

export default function Resources() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Company', href: '/company' }, { label: 'Resources' }]}
        title="Details to support the next decision."
        lede="Product information, company capabilities and certificates, grouped by engineering subject."
      />

      {GROUPS.map((group) => (
        <section id={group.id} className="section" key={group.id}>
          <div className="wrap">
            <span className="label">{LABELS[group.id]}</span>
            <h2 style={{ marginBottom: 'clamp(24px, 3vw, 40px)' }}>{group.title}</h2>
            <div className="register-scroll">
              <table className="register" style={{ minWidth: 720 }}>
                <thead>
                  <tr>
                    <th style={{ width: '24%' }}>Document</th>
                    <th>Description</th>
                    <th style={{ width: '18%' }}>Format</th>
                    <th style={{ width: '20%', position: 'relative' }}>
                      <span className="sr-only">Link</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => (
                    <tr key={row.title}>
                      <td>{row.title}</td>
                      <td>{row.text}</td>
                      <td>{row.format}</td>
                      <td>
                        {row.href.startsWith('/sw/') ? (
                          <a href={row.href} target="_blank" rel="noopener noreferrer" className="tlink">
                            {row.label}
                          </a>
                        ) : (
                          <Link href={row.href} className="tlink">
                            {row.label}
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      <section id="evidence" className="section section--band">
        <div className="wrap">
          <div className="section-head">
            <h2>Test evidence for your design.</h2>
            <p>Test reports are shared on request, for the design under review.</p>
          </div>
          <div className="cols-2">
            <p>Our test records include CPRI LV short-circuit, temperature-rise and IP55 reports; MV test records; and an NSIC 2000 A temperature-rise report.</p>
            <p className="muted">Each report covers a specific design and test standard. We identify the evidence that applies to your proposed assembly.</p>
          </div>
          <div className="actions" style={{ marginTop: 28 }}>
            <Link href="/contact?area=Power" className="btn">
              Request relevant test evidence
            </Link>
            <Link href="/how-we-deliver#test" className="tlink">
              Routine testing capability
            </Link>
          </div>
        </div>
      </section>

      <Closing
        title="Need a project-specific detail?"
        text="Ask for dimensional drawings, controller I/O, interface details or the evidence relevant to your specification."
        action={{ label: 'Discuss your project', href: '/contact?area=Complete%20project' }}
      />
    </>
  );
}
