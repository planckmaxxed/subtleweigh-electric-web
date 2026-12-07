'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

type Application = {
  id: string;
  filter: string;
  title: string;
  systems: string;
  text: string;
  link: { label: string; href: string };
  references: string;
  image: string;
};

const APPLICATIONS: Application[] = [
  {
    id: 'dri',
    filter: 'DRI',
    title: 'DRI & sponge iron',
    systems: 'Belt weighfeeders, SWC-64, drives, PLC/DCS',
    text: 'Continuous material feeding, coordinated conveyors and process permissives. Review material properties, feed-rate stability and electrical load duties together.',
    link: { label: 'Explore WS-400', href: '/weighing/ws-400' },
    references: 'Rungta Mines units; SMW Ispat, 2 × 500 TPD DRI; African Natural Resources & Mines, Nigeria, through Innov Engineering.',
    image: '/sw/site/dri.webp',
  },
  {
    id: 'pellet',
    filter: 'Pellet & beneficiation',
    title: 'Pelletising & beneficiation',
    systems: 'Weighing, MCC/VFD, process automation',
    text: 'Coordinate grinding, material transfer and feed preparation with measured feed and electrical control. Match measurement points and process interfaces to the plant flowsheet.',
    link: { label: 'Explore weighing systems', href: '/weighing' },
    references: 'Tech AIC DR Pellets: iron ore grinding and pellet plant; Brahmani River Pellets: beneficiation plant.',
    image: '/sw/site/dri-plant.webp',
  },
  {
    id: 'rolling',
    filter: 'Casting & rolling',
    title: 'Casting, rolling & wire rod',
    systems: 'MCC, VFD, instrumentation, operator systems',
    text: 'Motor circuits and drives must fit the equipment duty. Instrumentation, sequences and operator systems coordinate material movement and auxiliary services.',
    link: { label: 'Explore automation', href: '/automation' },
    references: 'Shyam Steel Manufacturing: TMT bar rolling mill and DRI; Shyam SEL & Power: rolling mill, wire drawing and associated process facilities.',
    image: '/sw/site/rolling.webp',
  },
  {
    id: 'power-generation',
    filter: 'Power generation',
    title: 'Power generation',
    systems: 'PCC, MCC, MV switchgear, PLC/DCS',
    text: 'Coordinate motor loads, distribution and plant auxiliaries with control-system interfaces. Review the electrical scheme and equipment packages before defining the panel and automation scope.',
    link: { label: 'Explore power systems', href: '/power' },
    references: 'NHPC, Teesta V Power Station: hydro power station; captive power plants for several steel projects.',
    image: '/sw/site/power-plant.webp',
  },
  {
    id: 'cement',
    filter: 'Cement',
    title: 'Cement',
    systems: 'Weighing, distribution, drives, control systems',
    text: 'Define material-feed duty, motor control and the operating interfaces across material handling and plant auxiliaries. Environmental conditions and maintenance access inform the equipment configuration.',
    link: { label: 'Discuss a cement application', href: '/contact?area=Complete%20project' },
    references: 'Meghalaya Cement: cement and power plant; Ghorahi Cement Industries, Dang, Nepal: cement plant.',
    image: '/sw/site/plant-auxiliaries.webp',
  },
];

/** The five application groups, with a filter that narrows the list to one. */
export default function Applications() {
  const [active, setActive] = useState<string | null>(null);
  const shown = APPLICATIONS.filter((a) => active === null || a.id === active);

  return (
    <>
      <div className="ind-filter" role="group" aria-label="Filter applications">
        <button type="button" aria-pressed={active === null} onClick={() => setActive(null)}>
          All applications
        </button>
        {APPLICATIONS.map((a) => (
          <button key={a.id} type="button" aria-pressed={active === a.id} onClick={() => setActive(a.id)}>
            {a.filter}
          </button>
        ))}
      </div>
      <div className="ind-list">
        {shown.map((a, i) => (
          <article key={a.id} id={a.id} className={i % 2 === 1 ? 'split split--flip' : 'split'}>
            <figure className="fig" style={{ aspectRatio: '16 / 9' }}>
              <Image src={a.image} alt={`${a.title} process plant`} width={1500} height={844} sizes="(max-width: 900px) 100vw, 560px" />
            </figure>
            <div>
              <span className="label">{a.systems}</span>
              <h3>{a.title}</h3>
              <p style={{ marginTop: 12 }}>{a.text}</p>
              <p className="muted ind-refs">
                <strong>Project references.</strong> {a.references}
              </p>
              <p style={{ marginTop: 16 }}>
                <Link href={a.link.href} className="tlink">
                  {a.link.label}
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="caption">
        Photographs show typical process environments.
      </p>
    </>
  );
}
