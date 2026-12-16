import { Cam, proj, poly, open, circ } from '../power/geometry.js';
import { controlArt } from '../engineering/instruments.js';

const face = 'var(--face)',
  side = 'var(--side)',
  top = 'var(--top)',
  rim = 'var(--rim)',
  ink = 'var(--stroke)',
  lit = 'var(--accent)',
  wash = 'var(--wash)',
  copper = 'var(--cu)';
const sequence = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const label = (x, y, text, anchor = 'middle', cls = '') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${text}</text>`;
export function drawing(description, body, height = 470) {
  return `<svg class="wf-svg" viewBox="0 0 780 ${height}" role="img" aria-label="${description}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

// All machine dimensions are in the same local coordinate system.
function bench(ox, oy, az = -23, k = 0.36) {
  const P = proj({ ...Cam(az, k, 1), ox, oy });
  const path = (pts, fill, stroke = ink, width = 1.4) =>
    `<path d="${(fill ? poly : open)(pts.map((p) => P(...p)))}" stroke="${stroke}" stroke-width="${width}" fill="${fill || 'none'}"/>`;
  const line = (a, b, color = rim, w = 1) => path([a, b], null, color, w);
  function box(x, y, z, w, d, h, color = face, stroke = ink) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    return (
      path(
        [
          [x, y, z],
          [x, Y, z],
          [x, Y, Z],
          [x, y, Z],
        ],
        side,
        stroke,
      ) +
      path(
        [
          [x, Y, z],
          [X, Y, z],
          [X, Y, Z],
          [x, Y, Z],
        ],
        color,
        stroke,
      ) +
      path(
        [
          [x, y, Z],
          [x, Y, Z],
          [X, Y, Z],
          [X, y, Z],
        ],
        top,
        stroke,
      )
    );
  }
  function drum(x, y, z, r, d, color = face, stroke = ink) {
    const end = (offset, R) =>
      path(
        circ(R, 44).map(({ u, v }) => [x + u, offset, z + v]),
        color,
        stroke,
      );
    return (
      end(y, r) +
      path(
        [
          [x, y, z + r],
          [x, y + d, z + r],
          [x, y + d, z - r],
          [x, y, z - r],
        ],
        side,
        stroke,
      ) +
      end(y + d, r) +
      end(y + d, r * 0.44)
    );
  }
  return { P, path, line, box, drum };
}

function feeder() {
  const { box, path, line, drum } = bench(72, 361);
  let m = box(-10, -8, -7, 498, 140, 7, side, rim);
  for (const x of [20, 212, 435]) {
    for (const y of [4, 88]) m += box(x - 7, y - 5, 0, 27, 24, 5) + box(x, y, 5, 13, 14, 53, side);
    if (x !== 435) m += line([x + 13, 95, 6], [x + 182, 95, 52], rim, 4);
  }
  m += box(0, 2, 53, 467, 100, 12) + box(9, 7, 65, 450, 89, 28, side);
  for (let i = 0; i < 18; i++) m += drum(41 + i * 22.5, 96, 79, 8, 4, top, rim);
  m += drum(15, 6, 79, 15, 96) + drum(454, 6, 79, 15, 96) + box(13, 6, 93, 443, 96, 5, wash, lit);
  for (let x = 20; x < 452; x += 13) m += line([x, 7, 98], [x, 101, 98]);
  // Weigh bridge and pick-up at the tail pulley.
  m +=
    box(201, 103, 64, 83, 9, 29, wash, lit) +
    box(221, 107, 46, 41, 17, 18, wash, lit) +
    box(211, 107, 41, 61, 17, 5) +
    drum(15, 103, 79, 10, 22, wash, lit);
  m += path(
    [
      [90, 25, 99],
      [453, 25, 99],
      [453, 83, 99],
      [90, 83, 99],
    ],
    wash,
    copper,
  );
  for (let x = 136; x < 432; x += 43)
    m += path(
      [
        [x, 39, 100],
        [x + 15, 54, 100],
        [x, 69, 100],
      ],
      null,
      copper,
      2.6,
    );
  // Hopper legs, throat, flange and inlet grille.
  for (const x of [12, 150]) for (const y of [0, 103]) m += box(x, y, 65, 9, 9, 147, side, rim);
  m += path(
    [
      [0, -8, 199],
      [0, 115, 199],
      [55, 84, 114],
      [55, 22, 114],
    ],
    side,
  );
  m += path(
    [
      [0, 115, 199],
      [174, 115, 199],
      [117, 84, 114],
      [55, 84, 114],
    ],
    face,
  );
  m += box(53, 21, 103, 68, 65, 12, wash, lit) + box(0, -8, 199, 174, 123, 65);
  for (const z of [196, 259]) m += box(-4, -12, z, 182, 131, 6, wash);
  for (const x of [11, 84, 157]) m += box(x, 115, 203, 6, 4, 55, side, rim);
  m += path(
    [
      [4, -4, 265],
      [170, -4, 265],
      [170, 111, 265],
      [4, 111, 265],
    ],
    side,
    rim,
  );
  for (let i = 0; i < 8; i++) m += line([10 + i * 22, -4, 265], [10 + i * 22, 111, 265]);
  for (let i = 0; i < 5; i++) m += line([4, 6 + i * 24, 265], [170, 6 + i * 24, 265]);
  // Gearbox and finned motor.
  m += box(425, 104, 47, 53, 26, 52, wash) + drum(453, 131, 74, 23, 39, wash, lit);
  for (let i = 0; i < 7; i++) m += line([435, 134 + i * 5, 88], [435, 134 + i * 5, 60], rim, 1.6);
  return m;
}
const controller = (x, y, size) =>
  controlArt(1).replace('<svg ', `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);
export function beltDrawing() {
  const signals = [
    ['Load cell', 343, 317, 334, 453, 'M343 317 V389 H696 V181 H652'],
    ['Belt speed', 135, 327, 119, 453, 'M135 327 V413 H732 V160 H652'],
    ['SWC-64', 622, 152, 615, 52, 'M622 152 V213 H555 V278'],
    ['Drive', 555, 278, 585, 366, 'M555 278 H490 V211 L266 244'],
  ];
  return drawing(
    'Belt weighfeeder. Load and speed signals reach the controller, which adjusts the drive.',
    feeder() +
      controller(511, 51, 204) +
      signals
        .map(
          ([name, x, y, tx, ty, d], i) => `<g class="wf-signal" data-index="${i}">
 <path d="${d}" class="wf-wire"/><path d="${d}" class="wf-pulse"/>
 <circle cx="${x}" cy="${y}" r="11" class="wf-ring"/><circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>
 ${label(tx, ty, name)}</g>`,
        )
        .join('') +
      `<path class="wf-leader" d="M119 427 V349 L127 337 M334 427 V360 L343 350 M585 339 V303 L566 286"/>`,
  );
}
export function dosingDrawing() {
  const { box, line, path, drum, P } = bench(66, 369, -19, 0.31);
  let m = box(-6, -15, -6, 213, 144, 6, side, rim);
  for (const x of [8, 181])
    for (const y of [2, 101])
      m +=
        box(x - 6, y - 5, 0, 24, 21, 6) +
        box(x, y, 6, 10, 11, 176) +
        box(x - 4, y - 4, 182, 18, 20, 12, wash, lit);
  m += box(37, 17, 47, 211, 73, 37) + box(226, 22, 20, 21, 64, 27) + drum(29, 26, 65, 24, 62, wash);
  for (let i = 0; i < 10; i++) m += line([60 + i * 17, 91, 49], [77 + i * 17, 91, 82], rim, 2);
  m +=
    path(
      [
        [3, -6, 205],
        [3, 117, 205],
        [72, 90, 87],
        [72, 16, 87],
      ],
      side,
    ) + box(3, -6, 205, 194, 123, 116);
  m += path(
    [
      [3, 117, 205],
      [197, 117, 205],
      [127, 90, 87],
      [72, 90, 87],
    ],
    face,
  );
  m += box(70, 13, 82, 60, 80, 9, wash) + box(-2, -11, 321, 204, 133, 8, wash) + box(71, 24, 329, 58, 55, 40);
  const window = poly(
    [
      [12, 117, 314],
      [188, 117, 314],
      [188, 117, 206],
      [122, 90, 94],
      [77, 90, 94],
      [12, 117, 206],
    ].map((p) => P(...p)),
  );

  return drawing(
    'Cutaway of a dosing hopper and the corresponding material weight during discharge and refill.',
    m +
      `<defs><clipPath id="wf-window"><path d="${window}"/></clipPath><pattern id="wf-grain" width="10" height="9" patternUnits="userSpaceOnUse"><circle fill="var(--accent)" cx="2" cy="2" r="1.45"/><circle fill="var(--accent)" cx="7" cy="7" r="1.3"/></pattern></defs>
 <g clip-path="url(#wf-window)"><g class="wf-fill"><rect width="315" height="280" fill="${wash}"/><rect width="315" height="280" fill="url(#wf-grain)"/><path d="M0 0 H315" stroke="${lit}" stroke-width="4"/></g></g><path d="${window}" fill="none" stroke="${rim}"/>
 ${label(185, 440, 'Dosing hopper')}${label(409, 92, 'Material weight', 'start', 'wf-bold')}${label(744, 381, 'Cycle time →', 'end')}
 ${sequence(5, (i) => `<path d="M411 ${132 + i * 52} H742" stroke="var(--rule)"/>`)}
 <path d="M411 132 V340 H742" fill="none" stroke="${rim}"/>
 <path class="wf-history" fill="none" stroke="${rim}" stroke-dasharray="5 6" stroke-width="2.5"/>
 <path class="wf-progress" fill="none" stroke="${lit}" stroke-width="3.4"/>
 <path class="wf-pointer" stroke="${copper}" stroke-dasharray="4 5" stroke-width="1.6"/>
 <circle class="wf-point" r="7" fill="${copper}" stroke="${face}" stroke-width="2"/>`,
  );
}
// Signal acquisition is a block schematic. The dashed outlines indicate where
// equipment is installed. Each sensor has its own input on the DAS-32.
export function acquisitionDrawing(field) {
  const inputs = ['Load cells', 'Tachometers', 'Digital I/O'];
  const desc = field
    ? 'Short sensor runs connect to the DAS-32 at the feeder. One digital link runs to the SWC-64-ETH in the panel.'
    : 'Three separate sensor runs reach the DAS-32 in the panel. HSDC over Ethernet connects it to the SWC-64-ETH.';
  const boundary = (x, y, w, h, name, portrait = false) =>
    `<rect class="wf-enclosure" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>` +
    (portrait
      ? `<g transform="translate(${x - 15} ${y + h / 2}) rotate(-90)">${label(0, 0, name, 'middle', 'wf-zone')}</g>`
      : label(x + w / 2, y + 28, name, 'middle', 'wf-zone'));
  const block = (x, y, w, h, title, sub) =>
    `<rect class="wf-block${title === 'DAS-32' ? ' wf-module' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>` +
    label(x + w / 2, y + h / 2 + (sub ? -4 : 6), title, 'middle', sub ? 'wf-part' : '') +
    (sub ? label(x + w / 2, y + h / 2 + 20, sub, 'middle', 'wf-detail') : '');
  const wire = (points, digital = false) => {
    const [x, y] = points[0],
      [ex, ey] = points.at(-1);
    const vertical = ex === points.at(-2)[0];
    return `<g stroke="${digital ? lit : copper}" stroke-width="${digital ? 2 : 1.55}" fill="none">
      <path d="${open(points)}"/><circle cx="${x}" cy="${y}" r="3" fill="${face}"/>
      <path transform="translate(${ex} ${ey}) rotate(${vertical ? 90 : 0})" d="M-8 -4 L-1 0 L-8 4"/></g>`;
  };
  const controllerBlock = (x, y, w) => block(x, y, w, 84, 'SWC-64-ETH', 'Weighing controller');
  const rows = [117, 222, 327];
  const desktop =
    label(103, 54, 'AT THE FEEDER', 'middle', 'wf-zone') +
    inputs.map((s, i) => block(16, rows[i] - 30, 174, 60, s)).join('') +
    (field
      ? boundary(244, 117, 206, 182, 'FIELD ENCLOSURE') +
        boundary(554, 117, 222, 182, 'ELECTRICAL PANEL') +
        block(261, 170, 172, 104, 'DAS-32', 'Acquisition') +
        controllerBlock(570, 180, 190) +
        wire(
          [
            [433, 222],
            [570, 222],
          ],
          true,
        ) +
        label(501, 204, 'Optical fibre', 'middle', 'wf-detail')
      : boundary(514, 26, 260, 377, 'ELECTRICAL PANEL') +
        block(536, 74, 216, 112, 'DAS-32', 'Acquisition') +
        controllerBlock(536, 294, 216) +
        wire(
          [
            [644, 186],
            [644, 294],
          ],
          true,
        ) +
        label(658, 232, 'HSDC', 'start', 'wf-detail') +
        label(658, 253, 'Ethernet', 'start', 'wf-detail') +
        label(335, 87, 'Separate copper runs', 'middle', 'wf-detail')) +
    rows
      .map((y, i) => {
        const end = field ? 261 : 536,
          port = field ? 196 + i * 26 : 117 + i * 24;
        const bend = field ? 222 : 429 + i * 26;
        return wire([
          [190, y],
          [bend, y],
          [bend, port],
          [end, port],
        ]);
      })
      .join('');
  // Narrow layouts read from top to bottom, keeping signal names legible.
  const mobile =
    label(210, 27, 'AT THE FEEDER', 'middle', 'wf-zone') +
    inputs.map((s, i) => block(3 + 140 * i, 48, 134, 48, s)).join('') +
    (field
      ? boundary(73, 119, 274, 152, 'FIELD ENCLOSURE', true) +
        boundary(73, 338, 274, 159, 'ELECTRICAL PANEL', true)
      : boundary(73, 190, 274, 307, 'ELECTRICAL PANEL', true)) +
    block(99, field ? 157 : 220, 222, 77, 'DAS-32', 'Acquisition') +
    controllerBlock(99, 375, 222) +
    inputs
      .map((_, i) =>
        wire([
          [70 + i * 140, 96],
          [70 + i * 140, 107],
          [135 + i * 75, 107],
          [135 + i * 75, field ? 157 : 220],
        ]),
      )
      .join('') +
    wire(
      [
        [210, field ? 234 : 297],
        [210, 375],
      ],
      true,
    ) +
    label(224, field ? 310 : 342, field ? 'Optical fibre' : 'HSDC Ethernet', 'start', 'wf-detail');
  return `<svg class="wf-routing" role="img" aria-label="${desc}" viewBox="0 0 790 430" stroke-linejoin="round">${desktop}</svg>
    <svg class="wf-routing wf-portrait" role="img" aria-label="${desc}" viewBox="0 0 420 518" stroke-linejoin="round">${mobile}</svg>`;
}
