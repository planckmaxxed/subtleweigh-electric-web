'use client';

import { useState } from 'react';
import { Hub, Relay } from '@lucasmarkes/hairline/react';

const FIGURES = { relay: Relay, hub: Hub };

/** A stock Hairline figure with the site's caption row; it plays on its own until a pointer arrives. */
export default function StockFigure({ name, caption }: { name: keyof typeof FIGURES; caption: string }) {
  const [read, setRead] = useState('rest');
  const Figure = FIGURES[name];
  return (
    <figure className="hl">
      <Figure play theme="dark" intensity={0.6} label={caption} onRead={setRead} />
      <figcaption>
        <span>{caption}</span>
        <span className="num">{read}</span>
      </figcaption>
    </figure>
  );
}
