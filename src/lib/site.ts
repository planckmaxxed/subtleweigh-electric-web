/** One source for the navigation tree, contact details and documents. The header, mobile menu, footer and search all read from here. */

export type NavLink = { title: string; href: string; desc?: string };

export type NavTab = {
  id: string;
  label: string;
  /** Where the pane title links to. */
  href: string;
  desc: string;
  links: NavLink[];
  /** Columns of links in the pane. */
  cols: 1 | 2;
  image?: { src: string; alt: string };
};

export type NavCategory = {
  id: string;
  label: string;
  /** The category's overview page. */
  href: string;
  overview: string;
  tabs: NavTab[];
};

export const NAV: NavCategory[] = [
  {
    id: 'power',
    label: 'Power',
    href: '/power',
    overview: 'Power overview',
    tabs: [
      {
        id: 'panels',
        label: 'Panels',
        href: '/power',
        desc: 'Distribution, motor control, drives and reactive compensation.',
        cols: 2,
        image: { src: '/sw/pcc-hero.webp', alt: 'PCC panel lineup' },
        links: [
          { title: 'PCC', href: '/power#pcc', desc: 'Main LV distribution, outgoing feeders and lighting distribution boards.' },
          { title: 'MCC', href: '/power#mcc', desc: 'Motor starters, protection and VFD panels selected around the motor list, duty and control philosophy.' },
          { title: 'APFC', href: '/power#apfc', desc: 'Contactor or thyristor-switched compensation, selected for the load variation and harmonic environment.' },
          { title: 'VFD', href: '/power#vfd', desc: 'Variable speed drive panels, including drives with weighing control.' },
        ],
      },
      {
        id: 'artuk',
        label: 'ABB ArTu K',
        href: '/power/artu-k',
        desc: 'Authorised system integrator for ABB ArTu K switchboards.',
        cols: 1,
        image: { src: '/sw/artuk-lineup-hero.png', alt: 'ABB ArTu K switchboard lineup' },
        links: [
          { title: 'Inside the system', href: '/power/artu-k#system', desc: 'Every part, part of a coordinated kit.' },
          { title: 'Form separation', href: '/power/artu-k#separation', desc: 'Form 4b defined compartments.' },
          { title: 'Power path', href: '/power/artu-k#routes', desc: 'Six busbar routes, 250 to 6300 A.' },
          { title: 'Authorisation', href: '/power/artu-k#authorisation', desc: 'ABB authorisation and technical presentation.' },
        ],
      },
      {
        id: 'distribution',
        label: 'Distribution and MV',
        href: '/power#systems',
        desc: 'The systems around the panel lineup.',
        cols: 1,
        image: { src: '/sw/site/busbar-terminations.webp', alt: 'Bolted busbar terminations' },
        links: [
          { title: 'Where each panel sits', href: '/power#scheme', desc: 'From incomer to motor loads, distribution boards and the APFC branch.' },
          { title: 'Busbar engineering', href: '/power#busbars', desc: 'Cut, punched, bent and sleeved in our own shop.' },
          { title: 'MV switchgear and metering', href: '/power#systems', desc: 'MV switchgear, energy metering and electrical measurement.' },
        ],
      },
    ],
  },
  {
    id: 'weighing',
    label: 'Weighing',
    href: '/weighing',
    overview: 'Weighing overview',
    tabs: [
      {
        id: 'feeders',
        label: 'Feeders and scales',
        href: '/weighing#equipment',
        desc: 'Measure material. Control the feed.',
        cols: 2,
        image: { src: '/sw/weighing/belt-studio.webp', alt: 'WS-400 belt weighfeeder' },
        links: [
          { title: 'WS-400 belt weighfeeder', href: '/weighing/ws-400', desc: 'Continuous feed with measured control.' },
          { title: 'Loss-in-weight dosing', href: '/weighing#equipment', desc: 'Dosing measured by weight change.' },
          { title: 'Belt scales', href: '/weighing#equipment', desc: 'Flow and total on an existing conveyor.' },
          { title: 'Hopper weighing', href: '/weighing#equipment', desc: 'Load-cell weighing for bins and hoppers.' },
        ],
      },
      {
        id: 'electronics',
        label: 'Electronics and panels',
        href: '/weighing#swc64',
        desc: 'Proprietary electronics, from the load cell to the plant network.',
        cols: 1,
        image: { src: '/sw/weighing/controller-studio.webp', alt: 'SWC-64 weighing controller' },
        links: [
          { title: 'SWC-64 controller', href: '/weighing#swc64', desc: 'Static and dynamic weighing, reporting and plant communication.' },
          { title: 'Signal acquisition', href: '/weighing#acquisition', desc: 'Panel-mounted or field-mounted, compared.' },
          { title: 'Integrated weighing panels', href: '/weighing#panels', desc: 'Control, down to the connections.' },
        ],
      },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    href: '/automation',
    overview: 'Automation overview',
    tabs: [
      {
        id: 'control',
        label: 'Control systems',
        href: '/automation#dcs',
        desc: 'Field instruments to the operator view.',
        cols: 1,
        image: { src: '/sw/automation/dcs-full-navy-studio.webp', alt: 'DCS cabinet' },
        links: [
          { title: 'DCS', href: '/automation#dcs', desc: 'An assembly built around your process.' },
          { title: 'PLC and field I/O', href: '/automation#plc', desc: 'Every signal with a defined role.' },
          { title: 'Remote I/O', href: '/automation#remote-io', desc: 'Field signals brought together.' },
        ],
      },
      {
        id: 'operator',
        label: 'Operator systems and services',
        href: '/automation#scada',
        desc: 'Where the plant is seen and run.',
        cols: 1,
        image: { src: '/sw/automation/scada-control-room-clean.webp', alt: 'SCADA control room' },
        links: [
          { title: 'SCADA', href: '/automation#scada', desc: 'The plant in view: process views, alarms, trends and reporting.' },
          { title: 'Control desks and LCS', href: '/automation#desks', desc: 'Control where the work happens.' },
          { title: 'Programming and commissioning', href: '/automation#scope', desc: 'From control logic to plant operation.' },
        ],
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    overview: 'Industries overview',
    tabs: [
      {
        id: 'applications',
        label: 'Applications',
        href: '/industries#applications',
        desc: 'Start with the process requirement.',
        cols: 2,
        image: { src: '/sw/site/dri.webp', alt: 'DRI plant' },
        links: [
          { title: 'DRI and sponge iron', href: '/industries#applications' },
          { title: 'Pelletising and beneficiation', href: '/industries#applications' },
          { title: 'Casting, rolling and wire rod', href: '/industries#applications' },
          { title: 'Power generation', href: '/industries#applications' },
          { title: 'Cement', href: '/industries#applications' },
        ],
      },
      {
        id: 'projects',
        label: 'Projects and clients',
        href: '/industries#projects',
        desc: 'Specific relationships with a clear scope.',
        cols: 1,
        links: [
          { title: 'Selected projects', href: '/industries#projects', desc: 'Tata Steel Kalinganagar, Jindal Angul and ANRM Nigeria.' },
          { title: 'Client list', href: '/industries#clients', desc: 'Across power, steel, cement and industrial projects.' },
        ],
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company',
    overview: 'About Subtleweigh',
    tabs: [
      {
        id: 'about',
        label: 'About',
        href: '/company',
        desc: 'Built on engineering. Since 2003.',
        cols: 1,
        image: { src: '/sw/site/building.webp', alt: 'Subtleweigh Electric works, Kolkata' },
        links: [
          { title: 'About us', href: '/company', desc: 'Connected disciplines and a practical manufacturing base.' },
          { title: 'Quality and certificates', href: '/company#quality', desc: 'DNV ISO 9001:2015 and ABB ArTu K system integrator.' },
          { title: 'Careers', href: '/company#careers', desc: 'Work at the meeting point of disciplines.' },
        ],
      },
      {
        id: 'deliver',
        label: 'How we deliver',
        href: '/how-we-deliver',
        desc: 'From your process to a working system, in five stages.',
        cols: 2,
        links: [
          { title: 'Define', href: '/how-we-deliver#define', desc: 'The requirement.' },
          { title: 'Engineer', href: '/how-we-deliver#engineer', desc: 'The system.' },
          { title: 'Build', href: '/how-we-deliver#build', desc: 'Equipment and software, at our Kolkata works.' },
          { title: 'Test', href: '/how-we-deliver#test', desc: 'The complete system.' },
          { title: 'Commission', href: '/how-we-deliver#commission', desc: 'And hand over.' },
        ],
      },
      {
        id: 'resources',
        label: 'Resources and contact',
        href: '/resources',
        desc: 'Details to support the next decision.',
        cols: 1,
        links: [
          { title: 'Document library', href: '/resources', desc: 'Product information, certificates and the company profile.' },
          { title: 'Contact', href: '/contact', desc: 'Bring us the engineering question.' },
        ],
      },
    ],
  },
];

export const CONTACT = {
  company: 'Subtleweigh Electric (India) Pvt. Ltd.',
  email: 'info@subtleweighelectric.com',
  phone: '+91 98319 28126',
  phoneHref: 'tel:+919831928126',
  address: ['Beraberi, Shikherbagan, Sir Ramesh Mitra Road', 'P.S. Airport, P.O. Gopalpur', 'Kolkata 700136, West Bengal, India'],
};

export const DOCUMENTS: NavLink[] = [
  { title: 'ISO 9001:2015 certificate', href: '/sw/downloads/iso-9001-2026-2029.pdf', desc: 'PDF' },
  { title: 'ABB ArTu K authorisation', href: '/sw/artuk-certificate-2026.pdf', desc: 'PDF' },
  { title: 'ABB ArTu K technical presentation', href: '/sw/artuk-technical-presentation.pdf', desc: 'PDF' },
  { title: 'Company profile', href: '/sw/downloads/company-profile-supplied.pdf', desc: 'PDF' },
  { title: 'WS-400 product information', href: '/sw/downloads/ws400-product-information.pptx', desc: 'PPTX' },
];

/** Every destination, flattened for search. */
export function searchIndex(): { title: string; href: string; context: string }[] {
  const out: { title: string; href: string; context: string }[] = [];
  for (const cat of NAV) {
    out.push({ title: cat.label, href: cat.href, context: 'Overview' });
    for (const tab of cat.tabs) {
      for (const l of tab.links) out.push({ title: l.title, href: l.href, context: `${cat.label}, ${tab.label}` });
    }
  }
  for (const d of DOCUMENTS) out.push({ title: d.title, href: d.href, context: `Document, ${d.desc}` });
  return out;
}
