// Pure math helpers for the hero scroll system. No React, no DOM.

export const clamp = (n: number, min = 0, max = 1): number =>
  Math.max(min, Math.min(max, n));

export const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * t;

// ease-out cubic — matches the existing reveal feel in BuiltForMetal.tsx
export const ease = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);

// Map a sub-window [start,end] of overall progress to a 0..1 ramp.
export const revealAt = (progress: number, start: number, end: number): number =>
  clamp((progress - start) / (end - start));

// Interpolate between two "#rrggbb" hex colors. Returns "rgb(r, g, b)".
export const mixColor = (fromHex: string, toHex: string, t: number): string => {
  const parse = (hex: string): [number, number, number] => {
    const h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  };
  const [r1, g1, b1] = parse(fromHex);
  const [r2, g2, b2] = parse(toHex);
  const k = clamp(t);
  const r = Math.round(lerp(r1, r2, k));
  const g = Math.round(lerp(g1, g2, k));
  const b = Math.round(lerp(b1, b2, k));
  return `rgb(${r}, ${g}, ${b})`;
};
