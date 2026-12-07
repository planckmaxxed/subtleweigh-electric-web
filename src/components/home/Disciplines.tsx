'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const ITEMS = [
  {
    id: 'weighing',
    title: 'Weighing',
    href: '/weighing',
    image: '/sw/home/system-left-hq.webp',
    text: 'Measure material movement and control feed rate with mechanical equipment, proprietary electronics and drive integration.',
  },
  {
    id: 'automation',
    title: 'Automation',
    href: '/automation',
    image: '/sw/home/system-centre-hq.webp',
    text: 'Connect instrumentation, PLC/DCS, operator systems and equipment into a process that works together.',
  },
  {
    id: 'power',
    title: 'Power',
    href: '/power',
    image: '/sw/home/system-right-hq.webp',
    text: 'Receive, protect and distribute power across your plant.',
  },
];

const SIZES = '(max-width: 900px) 100vw, 680px';

/** The plant illustration lights the discipline under the pointer or the keyboard focus. */
export default function Disciplines() {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="disciplines">
      <figure className="fig stage">
        <Image
          src="/sw/home/system-all_light-hq.webp"
          alt="Integrated weighing, process automation and electrical power systems"
          width={2200}
          height={1795}
          sizes={SIZES}
          data-on={on === null}
        />
        {ITEMS.map((it) => (
          <Image key={it.id} src={it.image} alt="" width={2200} height={1795} sizes={SIZES} data-on={on === it.id} />
        ))}
      </figure>
      <div className="disciplines__list">
        {ITEMS.map((it, i) => (
          <Link
            key={it.id}
            href={it.href}
            className="discipline"
            data-on={on === it.id}
            onMouseEnter={() => setOn(it.id)}
            onMouseLeave={() => setOn(null)}
            onFocus={() => setOn(it.id)}
            onBlur={() => setOn(null)}
          >
            <h3>
              <span className="num">0{i + 1}</span>
              {it.title}
            </h3>
            <p>{it.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
