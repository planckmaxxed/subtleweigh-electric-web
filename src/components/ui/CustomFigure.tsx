'use client';

import { useEffect, useRef, useState } from 'react';

type Kernel = {
  inject: (root: Document) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
  tour: (stage: Element, stops: unknown, onStop: (i: number) => void) => { stop: () => void };
  LAP: unknown;
};
type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  tour: unknown;
  mount: (parts: { stage: Element; svg: SVGSVGElement; read: { textContent: string | null } }, value: number) => { destroy: () => void };
};

let kernel: Promise<Kernel> | null = null;
/** The Hairline engine, loaded once for every figure on the page. */
function loadKernel(): Promise<Kernel> {
  kernel ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/hairline/kernel.js';
    s.onload = () => resolve((window as unknown as { HL: Kernel }).HL);
    s.onerror = () => reject(new Error('Hairline engine failed to load'));
    document.head.appendChild(s);
  });
  return kernel;
}

/**
 * One of this site's own Hairline figures (public/hairline/<name>.js), drawn on the shared engine.
 * It walks its tour on its own until a pointer arrives, and its read-out sits in the caption row.
 */
export default function CustomFigure({ name, caption }: { name: 'weighfeeder' | 'distribution'; caption: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState('rest');

  useEffect(() => {
    let dead = false;
    let cleanup = () => {};
    (async () => {
      const [HL, src] = await Promise.all([loadKernel(), fetch(`/hairline/${name}.js`).then((r) => r.text())]);
      const host = stage.current;
      if (dead || !host) return;
      let figure: Figure | null = null;
      // The figure file ends by declaring itself through hairline({...}); collect that declaration.
      new Function('HL', 'hairline', src)(HL, (f: Figure) => {
        figure = f;
      });
      const fig = figure as Figure | null;
      if (!fig) return;
      HL.inject(document);
      host.setAttribute('data-hairline', fig.name);
      const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, host);
      const handle = fig.mount(
        {
          stage: host,
          svg,
          read: {
            get textContent() {
              return null;
            },
            set textContent(v: string | null) {
              setRead(v ?? '');
            },
          },
        },
        fig.range[1],
      );
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lap = still ? null : HL.tour(host, fig.tour ?? HL.LAP, () => {});
      cleanup = () => {
        lap?.stop();
        handle.destroy();
        svg.remove();
      };
    })();
    return () => {
      dead = true;
      cleanup();
    };
  }, [name]);

  return (
    <figure className="hl">
      <div ref={stage} className="hl__stage" role="img" aria-label={caption} />
      <figcaption>
        <span>{caption}</span>
        <span className="num">{read}</span>
      </figcaption>
    </figure>
  );
}
