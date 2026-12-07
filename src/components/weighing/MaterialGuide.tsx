'use client';

import Link from 'next/link';
import { useState } from 'react';

const OPTIONS = [
  ['unknown', 'Not yet characterised'],
  ['free', 'Free-flowing granular material'],
  ['sticky', 'Moist or sticky granular material'],
  ['powder', 'Pulverised / powder material'],
] as const;

type Key = (typeof OPTIONS)[number][0];

const GUIDANCE: Record<Key, { title: string; body: string }> = {
  unknown: {
    title: 'Begin with the material and the process.',
    body: 'Share a material description or test data, bulk density, particle-size range, temperature and the required feed-rate window. Engineering can then review hopper, belt width and installation constraints together.',
  },
  free: {
    title: 'Start with a controlled inlet.',
    body: 'For free-flowing granular material, discuss the T hopper family. Confirm bulk density, particle size, minimum and maximum feed rates, and upstream head pressure. T1 and T2 are shown in the supplied model sheet; T3 requires application review.',
  },
  sticky: {
    title: 'Make material flow part of the design.',
    body: 'For moist or sticky granular feed, discuss the V hopper family. Share moisture range, tendency to bridge, adhesion and the cleaning duty. V1 and V2 are shown in the supplied model sheet; V3 requires application review.',
  },
  powder: {
    title: 'Review flow control before selecting a model.',
    body: 'Pulverised materials need application-specific inlet and flow-control review. S1/S2 are special-application configurations. Share aeration, dust, flooding and containment requirements.',
  },
};

/** The WS-400 application guide: pick a material behaviour, read where the conversation starts. */
export default function MaterialGuide() {
  const [key, setKey] = useState<Key>('unknown');
  const g = GUIDANCE[key];

  return (
    <div className="split" style={{ alignItems: 'start' }}>
      <div>
        <div className="field">
          <label htmlFor="material-behaviour">What is the material behaviour?</label>
          <select id="material-behaviour" value={key} onChange={(e) => setKey(e.target.value as Key)}>
            {OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <p className="caption">Application guide only. Engineering reviews the final selection; this does not calculate a model or guaranteed capacity.</p>
      </div>
      <div className="cell" aria-live="polite">
        <h3>{g.title}</h3>
        <p>{g.body}</p>
        <p style={{ marginTop: 20 }}>
          <Link href="/contact?area=Weighing" className="tlink">
            Carry these requirements into an enquiry
          </Link>
        </p>
      </div>
    </div>
  );
}
