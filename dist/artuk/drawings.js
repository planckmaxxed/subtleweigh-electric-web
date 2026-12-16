// Original conceptual views. Coordinates are proportions in drawing space, never fabrication dimensions.
import { Cam, proj, poly, open, circ } from '../power/geometry.js';

const ink = 'var(--ak-line)',
  thin = 'var(--ak-dim)',
  paper = 'var(--ak-face)',
  side = 'var(--ak-side)',
  top = 'var(--ak-top)',
  glass = 'var(--ak-glass)',
  signal = 'var(--ak-live)',
  tint = 'var(--ak-tint)',
  stripe = 'var(--ak-red)';
const range = (n) => Array.from({ length: n }, (_, i) => i);
const svg = (bounds, label, body) =>
  `<svg viewBox="${bounds}" role="img" aria-label="${label}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</svg>`;
const path = (d, stroke = ink, w = 1, fill = 'none') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const text = (x, y, name, color = ink, size = 15) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle">${name}</text>`;
const rect = (x, y, w, h, fill = paper, edge = ink, weight = 1) =>
  path(`M${x} ${y}h${w}v${h}h-${w}Z`, edge, weight, fill);
function drawing(az = -24, tilt = 0.33) {
  const P = proj(Cam(az, tilt, 1));
  let body = '',
    xs = [],
    ys = [];
  function draw(points, fill = 'none', edge = ink, width = 1, closed = true) {
    const pts = points.map((q) => P(...q));
    for (const [x, y] of pts) {
      xs.push(x);
      ys.push(y);
    }
    body += path((closed ? poly : open)(pts), edge, width, fill);
  }
  const line = (a, b, color = thin, w = 0.9) => draw([a, b], 'none', color, w, false);
  function front(x, y, z, w, h, c, edge = ink, weight = 1) {
    draw(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y, z + h],
        [x, y, z + h],
      ],
      c,
      edge,
      weight,
    );
  }
  function box(x, y, z, w, d, h, c = paper, roof = top, wall = side, edge = ink, weight = 1) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    draw(
      [
        [x, y, z],
        [x, Y, z],
        [x, Y, Z],
        [x, y, Z],
      ],
      wall,
      edge,
      weight,
    );
    front(x, Y, z, w, h, c, edge, weight);
    draw(
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      roof,
      edge,
      weight,
    );
  }
  function dot(x, y, z, r, color) {
    draw(
      circ(r, 16).map(({ u, v }) => [x + u, y, z + v]),
      color,
      ink,
      0.65,
    );
  }
  function finish(title, m = 14) {
    const x = Math.min(...xs) - m,
      y = Math.min(...ys) - m;
    return svg([x, y, Math.max(...xs) - x + m, Math.max(...ys) - y + m].join(' '), title, body);
  }
  return { front, box, line, draw, dot, finish };
}

// Closed doors, plinth and visible fascia only. The seven bays follow the exterior on slide 2.
export function exterior(count = 7, blind = false, paint = false) {
  const { front, box, line, dot, draw, finish } = drawing(
    count === 7 ? -23 : -32,
    count === 7 ? 0.29 : 0.38,
  );
  const W = count * 94,
    y = 80;
  const door = paint ? 'var(--finish)' : paper;
  const shadow = 'var(--ak-shadow)';
  draw(
    [
      [-8, -6, 0],
      [W + 10, -6, 0],
      [W + 10, 89, 0],
      [-8, 89, 0],
    ],
    shadow,
    'none',
  );
  box(2, 2, 0, W - 4, 76, 10, side, side, glass);
  function display(x, z, w, h) {
    front(x, y + 1, z, w, h, side, ink, 1.2);
    front(x + 3, y + 1, z + 3, w - 6, h - 6, tint, thin, 0.75);
    for (let i = 0; i < 3; i++)
      line([x + 5, y + 1, z + 5 + i * 2.3], [x + w - 6 - i * 2, y + 1, z + 5 + i * 2.3], signal, 0.8);
  }
  function breaker(x, z) {
    box(x, y, z, 42, 2, 49, side, top, glass);
    front(x + 2, 82, z + 2, 38, 44, glass, thin, 0.7);
    display(x + 6, z + 32, 19, 11);
    front(x + 3, 82, z + 28, 36, 1.7, stripe, 'none');
    front(x + 12, 82, z + 10, 18, 15, side, ink, 0.9);
    front(x + 16, 82, z + 14, 10, 7, paper, thin, 0.8);
    for (let i = 0; i < 5; i++) line([x + 28, 82, z + 34 + i * 2], [x + 36, 82, z + 34 + i * 2], thin, 0.7);
    dot(x + 14, 82, z + 6, 2.3, stripe);
    dot(x + 23, 82, z + 6, 2.3, signal);
  }
  for (let i = count - 1; i >= 0; i--) {
    const x = i * 94;
    box(x, 0, 10, 94, 80, 267, door, top, side);
    if (!i) {
      draw(
        [
          [0, 5, 16],
          [0, 74, 16],
          [0, 74, 270],
          [0, 5, 270],
        ],
        side,
        thin,
        0.85,
      );
      for (const z of [22, 143, 264]) for (const d of [10, 69]) line([0, d, z], [0, d, z + 1], ink, 1.5);
    }
    front(x + 2, y, 13, 90, 258, door, thin, 0.9);
    front(x, y, 273, 94, 3.7, stripe, 'none');
    line([x + 4, 4, 277], [x + 4, 76, 277], thin, 0.7);
    line([x + 4, 5, 277], [x + 90, 5, 277], thin, 0.7);
    if (!blind) {
      front(x + 12, y, 21, 70, 241, side, ink, 1.2);
      front(x + 15, y, 23, 64, 237, glass, thin, 0.9);
      for (const z of [56, 109, 136, 163, 249]) line([x + 15, y, z], [x + 79, y, z], thin, 0.8);
      if (i === 3) display(x + 28, 188, 38, 28);
      else if (i !== 6) breaker(x + 26, 175);
      if ([1, 2, 6].includes(i)) breaker(x + 26, 60);
      if (i !== 6) {
        for (let row = 0; row < ([1, 2].includes(i) ? 2 : 1); row++) {
          const z = 141 - row * 27;
          display(x + 39, z, 16, 12);
          for (let j = -1; j <= 1; j++) dot(x + 47 + j * 8, y, z + 17, 2.25, [stripe, top, signal][j + 1]);
        }
      } else front(x + 36, y, 193, 22, 17, side, thin);
      // Narrow diagonal glass glints, deliberately confined to the closed door.
      for (let j = 0; j < 3; j++)
        line([x + 18 + j * 6, y, 29], [x + 72 + j * 2, y, 100 - j * 7], thin, 0.5);
    }
    const handle = x + (i === 4 ? 86 : 4);
    box(handle, y, 135, 4, 3, 25, side, ink, glass, ink, 0.8);
    for (const z of [28, 244]) front(x + (i === 4 ? 2 : 89), y, z, 2, 10, thin, thin);
  }
  return finish(blind ? 'Closed blind doors' : 'Glazed switchboard exterior', 12);
}

// Plan based on the functional areas in slide 10. Arrows show the electrical
// sequence, independent of the physical direction of cable entry.
export function zones(selected) {
  const labels = ['Vertical busbar', 'Circuit-breaker', 'Terminals', 'Outgoing cables'];
  const areas = [
    [236, 16, 228, 204, 350, 57],
    [16, 228, 448, 108, 240, 318],
    [16, 128, 212, 92, 151, 181],
    [16, 16, 212, 104, 144, 75],
  ];
  let body = rect(8, 8, 464, 336, glass, ink, 1.6);
  areas.forEach(([x, y, w, h, tx, ty], i) => {
    const active = i === selected;
    body +=
      `<g data-zone="${i}" class="ak-zone">` +
      rect(x, y, w, h, active ? tint : paper, active ? signal : thin, active ? 2.5 : 1) +
      text(tx, ty, labels[i], active ? signal : 'var(--ak-ink)', 19) +
      '</g>';
  });
  body += '<g pointer-events="none">';
  // Trace one conceptual circuit with one conductor symbol at each end.
  body += rect(337, 78, 26, 115, 'var(--ak-copper)', ink, 1.2);
  for (const y of [97, 135, 173]) {
    body += `<circle cx="350" cy="${y}" r="5" fill="${side}" stroke="${ink}"/>`;
  }
  body += path('M350 193V266H277M203 266H58V193M58 155V96', signal, 3);
  for (const d of ['M342 228H358L350 241Z', 'M139 258V274L126 266Z', 'M50 132H66L58 119Z'])
    body += path(d, signal, 1, signal);
  body +=
    rect(203, 242, 74, 49, side) +
    rect(212, 249, 56, 12, glass, thin) +
    path('M216 255H231M238 255H246', signal, 2) +
    rect(227, 266, 26, 18, top, ink) +
    rect(231, 270, 18, 6, glass, thin);
  body +=
    rect(37, 155, 42, 38, side) +
    rect(43, 161, 30, 26, glass, thin) +
    `<circle cx="58" cy="174" r="8" stroke="${ink}" stroke-width="2"/>` +
    path('M53 179L63 169', ink, 2);
  const cable = 'M58 98V75Q58 57 34 45';
  body += path(cable, ink, 13) + path(cable, side, 10) + path(cable, signal, 3);
  body +=
    path('M16 351H464M21 347V355M459 347V355', ink, 1.6) + text(240, 379, 'FRONT DOOR', ink, 15) + '</g>';
  return svg(
    '0 0 480 390',
    'Top view, front door at the bottom. Power flows from the busbar on the right through the breaker at the front to the terminals and outgoing cables on the left. Selected zone: ' +
      labels[selected],
    body,
  );
}

// ABB technical catalogue p. 1/30. Open margins around the unit compartment
// in 2a and 3a keep terminals in the busbar space. Only partitions change.
export function separation(form) {
  const layouts = {
    1: [false, false, false, false],
    '2a': [true, false, false, false],
    '3a': [true, true, false, false],
    '3b': [true, true, true, false],
    '4b': [true, true, true, true],
  };
  const [enclose, divideUnits, encloseTerminals, divideTerminals] = layouts[form];
  const wall = 'var(--ak-wall)';
  let body = rect(4, 4, 232, 172, side, thin, 1.25);
  if (enclose) body += rect(28, 48, 184, 76, tint, wall, 2.5);
  if (divideUnits) body += path('M120 48V124', wall, 2.5);
  if (encloseTerminals) body += rect(28, 124, 184, 52, 'var(--ak-term-fill)', wall, 2.5);
  if (divideTerminals) body += path('M120 124V176', wall, 2.5);
  for (const x of [74, 166]) {
    body += path(`M${x} 26V151`, ink, 1.7);
    body += rect(x - 24, 69, 48, 34, glass, ink, 1.8);
    body += rect(x - 12, 78, 24, 8, paper, thin, 1);
    body += path(`M${x - 7} 94h14`, ink, 1.5);
    body += `<circle cx="${x}" cy="151" r="6.5" fill="${glass}" stroke="${ink}" stroke-width="2.5"/>`;
  }
  body += path('M26 26H214', 'var(--ak-bar)', 6);
  return svg('0 0 240 180', 'Form ' + form + ' separation', body);
}

function bay(x, stack = false, breaker = true) {
  let s =
    rect(x, 20, 152, 265, paper) +
    rect(x + 3, 285, 146, 10, side) +
    rect(x + 1, 21, 150, 3, stripe, 'none');
  s += rect(x + 6, 30, 140, 247, glass, thin);
  const n = stack ? 6 : 1;
  for (let i = 0; i < n; i++) {
    const y = stack ? 36 + i * 39 : 83;
    s += rect(x + 11, y, 130, stack ? 38 : 114, paper, thin);
    if (!breaker) continue;
    const w = stack ? 21 : 52,
      h = stack ? 22 : 56,
      a = x + 76 - w / 2,
      b = y + (stack ? 8 : 29);
    s +=
      rect(a, b, w, h, side) +
      rect(a + w * 0.18, b + h * 0.14, w * 0.64, h * 0.26, tint, thin, 0.7) +
      rect(a + w * 0.31, b + h * 0.54, w * 0.38, h * 0.3, glass, thin, 0.7) +
      path(`M${a + 2} ${b + h * 0.46}h${w - 4}`, stripe, 1.4) +
      path(`M${x + 129} ${y + 10}v14`, ink, 2);
    if (!stack)
      for (let k = 0; k < 3; k++) s += `<circle cx="${x + 65 + 11 * k}" cy="62" r="3" stroke="${thin}"/>`;
  }
  return s;
}
function trace(d, step = 0) {
  return (
    path(d, 'var(--ak-track)', 6) +
    `<path class="ak-flow" style="--step:${step}" d="${d}" stroke="${signal}" stroke-width="3" pathLength="1"/>`
  );
}
export function route(i) {
  const pair = i === 3 || i === 4;
  const x = pair ? 78 : 154;
  let body = bay(x, i === 5, i > 1 && !pair) + (pair ? bay(230, false, false) : '');
  const lines = ['M170 48H290', 'M170 256H290', 'M170 140H204', 'M94 48H366', 'M94 256H366', 'M179 39V253'];
  body += trace(lines[i]);
  if (i <= 1) {
    const y = i ? 0 : 314,
      dy = i ? 53 : -53;
    body += path(`M230 ${y}v${dy}m-6 ${i ? -7 : 7}l6 ${i ? 7 : -7}l6 ${i ? -7 : 7}`, ink, 2);
    body += text(84, i ? 19 : 306, 'Cable entry', ink, 14);
  }
  if (i === 5) for (let j = 0; j < 6; j++) body += trace(`M179 ${55 + 39 * j}H219`);
  return svg('0 -5 460 326', 'Busbar position ' + 'ABCDEF'[i], body);
}

// Four schematic elevations derived from the routing examples on slide 24.
export const arrangements = [
  {
    types: [1, 1, 0],
    caption: 'A lower link feeds two vertical runs, one for each stack of outgoing breakers.',
  },
  { types: [0, 0], caption: 'Two breaker bays connect through a common vertical run between them.' },
  { types: [0, 0, 0], caption: 'Three breaker bays share a route with connections at two levels.' },
  {
    types: [1, 0],
    caption: 'A single incoming breaker feeds the vertical run beside a stack of outgoing breakers.',
  },
];
export function lineup(i) {
  const { types, caption } = arrangements[i];
  const xs = types.map((_, j) => 305 - types.length * 76 + j * 152);
  let body = types.map((s, j) => bay(xs[j], s)).join('');
  const left = xs[0],
    right = xs.at(-1);
  if (i === 0 || i === 3) {
    body += trace(`M${right + 76} 169V248H${left + 19}`);
    for (const x of xs.slice(0, -1)) {
      body += trace(`M${x + 19} 248V55`, 1);
      for (let j = 0; j < 6; j++) body += trace(`M${x + 19} ${55 + j * 39}H${x + 65}`, 2);
    }
  } else if (i === 1) {
    body += trace('M229 169V250H305') + trace('M305 250V47H381', 1) + trace('M381 47V112', 2);
  } else {
    body += trace('M153 169V248H457') + trace('M381 248V47H305V112', 1) + trace('M457 248V169', 1);
  }
  return svg('0 5 610 305', caption, body);
}
export function plan(i) {
  let body = '';
  const points =
    i === 0
      ? range(9).map((k) => [k * 52, 100])
      : [...range(5).map((k) => [k * 52, 0]), ...range(4).map((k) => [0, (k + 1) * 52])];
  if (i === 2) points.push([52, 208], [104, 208], [156, 208]);
  for (const [x, y] of points) {
    body += rect(x, y, 52, 52, paper) + rect(x + 4, y + 4, 44, 44, side, thin, 0.7);
    if (x > 0 || i === 0) body += path(`M${x + 4} ${y + (y === 208 ? -4 : 56)}h44`, ink, 2);
    else if (y > 0 && y < 208) body += path(`M56 ${y + 4}v44`, ink, 2);
  }
  const d = ['M5 126H463', 'M255 26H48L26 48V255', 'M255 26H48L26 48V212L48 234H203'][i];
  body += trace(d);
  return svg(
    i ? ' -24 -18 308 296' : '-10 -24 488 300',
    ['Straight run', 'Corner detail', 'U-shaped lineup'][i],
    body,
  );
}
export function profile(type) {
  const { box, finish } = drawing(-28, 0.42);
  const c = type === 'aluminium' ? top : 'var(--ak-copper)';
  if (type === 'shaped') {
    box(0, 0, 0, 100, 34, 5, c, c, side);
    box(0, 14, 5, 100, 6, 19, c, c, side);
    box(0, 0, 24, 100, 34, 5, c, c, side);
  } else if (type === 'flexible') {
    for (let i = 0; i < 4; i++) box(0, 0, i * 4, 100, 27, 3, c, c, side);
  } else box(0, 0, 0, 100, 30, 10, c, c, side);
  return finish(type + ' profile illustration', 4);
}
