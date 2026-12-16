import { Cam, proj, poly } from './geometry.js';

// Project the enclosure, then draw each door in its own front plane.
function board(mv) {
  const widths = mv ? [116, 116, 116] : [94, 28, 80, 80, 28, 80, 80];
  const w = widths.reduce((sum, v) => sum + v, 0),
    h = mv ? 218 : 199,
    d = mv ? 145 : 76;
  const P = proj(Cam(-25, 0.32, 1));
  const [x, y] = P(1, 0, 0),
    [, z] = P(0, 0, 1);
  const [, bottom] = P(0, d, 0),
    [right, top] = P(w, 0, h);
  const face = (pts, fill) => `<path d="${poly(pts.map((p) => P(...p)))}" fill="var(--${fill})"/>`;
  const front = (a, b, items) =>
    `<g transform="matrix(${x} ${y} 0 ${-z} ${P(a, d, b).join(' ')})">${items}</g>`;
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const vent = (a, b, length) =>
    `<path stroke="var(--rim)" d="${repeat(5, (i) => 'M' + a + ' ' + (b + i * 3) + 'h' + length)}"/>`;
  const lamp = (a, b, on) => `<circle cx="${a}" cy="${b}" r="2.3" fill="var(--${on ? 'accent' : 'side'})"/>`;
  const relay = (a, b) => `<g transform="translate(${a} ${b})">
    <rect width="31" height="30" rx="2" fill="var(--side)"/><rect x="4" y="4" width="23" height="12" fill="var(--wash)"/>
    <path stroke="var(--accent)" d="M7 12h3l3-5 3 6 3-4h5M5 21h6m3 0h3m3 0h6M5 25h6m3 0h3m3 0h6"/></g>`;
  const handle = (a, b) => `<rect x="${a}" y="${b}" width="4" height="17" rx="1.6" fill="var(--side)"/>`;
  const lamps = (a, b) => repeat(3, (i) => lamp(a + i * 9, b, i === 1));
  function door(width, i) {
    const inner = width - 6;
    let parts = `<rect width="${width}" height="${h}" fill="var(--side)"/>
      <rect x="2" y="2" width="${width - 4}" height="${h - 4}" fill="var(--face)"/>
      <path stroke="var(--accent)" stroke-width="2" d="M7 8h${Math.min(18, width - 14)}"/>`;
    if (width === 28) return parts + vent(7, 20, 14) + vent(7, h - 34, 14) + handle(12, 91);
    if (mv) {
      parts += `<path d="M2 64H114M2 151H114M2 67H114M2 154H114"/>
        <rect x="21" y="82" width="74" height="54" rx="3" fill="var(--side)"/>
        <rect x="26" y="87" width="64" height="44" rx="2" fill="var(--top)"/>
        <path stroke="var(--rim)" d="M32 95h52M32 120h52M32 125h52"/>
        <path stroke="var(--accent)" d="M71 100v7l7 6m-7 0v4M43 102v12m-5-6h10"/>
        <circle cx="58" cy="108" r="6"/><circle cx="58" cy="108" r="2"/>
        <path d="M8 77v9m0 45v9m0 24v9m0 26v9" stroke-width="3"/>
        <path stroke="var(--accent)" d="M80 11v10l-6 9m6 0v18l-4-5m4 5 4-5M72 11h16"/>`;
      parts += relay(14, 17) + lamps(52, 54) + handle(104, 22) + handle(104, 98) + handle(104, 176);
      parts += vent(23, 181, 30) + vent(62, 181, 30) + lamp(58, 166, true);
    } else if (i === 0 || i === 2) {
      parts += `<path d="M2 60H${width - 2}M2 63H${width - 2}M2 146H${width - 2}"/>
       <rect x="16" y="79" width="${width - 32}" height="47" rx="2" fill="var(--top)"/>
       <rect x="21" y="84" width="${width - 42}" height="37" fill="var(--side)"/>
       <path d="M26 89h13v17H26zM26 111h13" stroke="var(--accent)"/>`;
      parts +=
        relay(10, 18) +
        lamps(47, 25) +
        lamp(47, 99, true) +
        lamp(55, 99, false) +
        handle(width - 11, 96) +
        vent(17, 166, width - 34);
    } else {
      const count = i === 5 ? 3 : 4;
      const step = (h - 14) / count;
      parts += repeat(
        count,
        (j) => `<g transform="translate(3 ${13 + j * step})">
        <rect width="${inner}" height="${step - 2}" fill="var(--face)"/>
        <path d="M7 8h14M7 12h8" stroke="var(--rim)"/>${lamps(37, 9)}
        <circle cx="37" cy="${step * 0.62}" r="7" fill="var(--side)"/>
        <path d="M37 ${step * 0.62 - 4}v9" stroke="var(--accent)" stroke-width="2.6"/>
        ${handle(inner - 10, step * 0.5 - 7)}${vent(7, step * 0.62 - 6, 14)}</g>`,
      );
    }
    return parts;
  }
  let svg = face(
    [
      [0, 0, -8],
      [w, 0, -8],
      [w, d, -8],
      [0, d, -8],
    ],
    'side',
  );
  svg += face(
    [
      [0, 0, -8],
      [0, d, -8],
      [0, d, h],
      [0, 0, h],
    ],
    'side',
  );
  svg += face(
    [
      [0, 0, h],
      [w, 0, h],
      [w, d, h],
      [0, d, h],
    ],
    'top',
  );
  svg += front(0, 0, `<rect width="${w}" height="8" fill="var(--side)"/>`);
  const sideLine = (a, b) => `<path d="M${P(...a).join(' ')}L${P(...b).join(' ')}" stroke="var(--rim)"/>`;
  for (const i of [5, d - 5, ...(mv ? [d * 0.45] : [])]) svg += sideLine([0, i, 0], [0, i, h]);
  for (const height of [12, h - 30])
    svg += repeat(6, (j) => sideLine([0, d * 0.55, height + j * 3], [0, d * 0.9, height + j * 3]));
  let a = 0;
  widths.forEach((width, i) => {
    svg += sideLine([a, 0, h], [a, d, h]) + front(a, h, door(width, i));
    if (mv)
      svg += face(
        [
          [a + 7, 8, h + 3],
          [a + width - 7, 8, h + 3],
          [a + width - 7, d * 0.65, h + 3],
          [a + 7, d * 0.65, h + 3],
        ],
        'side',
      );
    a += width;
  });
  return `<svg viewBox="-18 ${top - 14} ${right + 36} ${bottom - top + 38}" fill="none" stroke="var(--stroke)" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round">${svg}</svg>`;
}

document.querySelectorAll('[data-board]').forEach((el) => {
  el.innerHTML = board(el.dataset.board === 'mv');
});

const examples = [
  {
    label: 'Voltage',
    unit: 'V',
    note: 'Line-to-line voltage at the main incomer.',
    values: [
      412, 413, 414, 414, 413, 414, 415, 413, 411, 410, 412, 414, 412, 413, 414, 412, 410, 411, 413, 414, 416,
      414, 413, 414, 415,
    ],
  },
  {
    label: 'Current',
    unit: 'A',
    note: 'Current on one phase as the plant load changes.',
    values: [
      92, 91, 90, 93, 101, 112, 140, 170, 186, 179, 182, 189, 151, 155, 172, 193, 195, 182, 164, 157, 153,
      139, 127, 124, 128,
    ],
  },
  {
    label: 'Energy',
    unit: 'kWh',
    note: 'Cumulative energy recorded since the start of the day.',
    values: [
      0, 60, 120, 180, 242, 308, 382, 475, 587, 709, 827, 946, 1071, 1170, 1272, 1385, 1512, 1641, 1761, 1869,
      1972, 2073, 2165, 2249, 2331,
    ],
  },
];

const display = document.querySelector('.pw-display');
const controls = document.querySelector('.pw-options');
const buttons = [...controls.querySelectorAll('button')];
const status = document.querySelector('.pw-reading');
display.innerHTML = `<svg viewBox="0 0 750 378" fill="none" stroke="var(--stroke)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
  <g fill="var(--side)">
    <path d="M34 89L99 47H315V266L252 310H34Z"/>
    <path d="M34 89L99 47H315L252 89Z" fill="var(--top)"/>
    <path d="M78 71h178l30-19M110 52h164M262 112l43-30v128l-43 30Z" stroke="var(--rim)"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M270 ${126 + i * 10}l26-18" stroke="var(--rim)" stroke-width="3"/>`).join('')}
    <rect x="19" y="86" width="236" height="236" rx="12" fill="var(--face)"/>
    <rect x="26" y="93" width="222" height="222" rx="8"/>
    <rect x="40" y="132" width="194" height="119" rx="4" fill="var(--wash)"/>
    <path d="M41 115h9m6 0h9m6 0h9" stroke="var(--accent)" stroke-width="4"/>
    ${[57, 110, 163, 216].map((x) => `<circle cx="${x}" cy="283" r="13" fill="var(--top)"/>`).join('')}
    <path d="M52 287l5-7 5 7m43-7 5 7 5-7m53 1h-10m4-4-4 4 4 4m49-2 4 4 6-9"/>
  </g>
  <path d="M316 170H410" stroke="var(--accent)" stroke-dasharray="4 6" stroke-width="2"/>
  <path d="M397 163l10 7-10 7" stroke="var(--accent)" stroke-width="2"/>
  <g fill="var(--side)">
    <path d="M531 290h91l-7-55h-77Z"/><rect x="498" y="290" width="156" height="8" rx="3"/>
    <rect x="416" y="59" width="317" height="203" rx="9" fill="var(--top)"/>
    <rect x="427" y="70" width="295" height="167" rx="3" fill="var(--face)"/>
    <path d="M551 249h47" stroke="var(--rim)" stroke-width="3"/>
    <circle cx="706" cy="249" r="2" fill="var(--accent)"/>
  </g>
  <path d="M483 115H703M483 156H703M483 197H703M538 115V197M593 115V197M648 115V197" stroke="var(--rim)" opacity=".46" stroke-width="1"/>
  <g id="pw-curve"></g>
  <g stroke="none" fill="var(--pm-fg)" font-size="15" font-family="Manrope, sans-serif">
    <text x="55" y="157" id="pw-quantity"/><text x="215" y="231" text-anchor="end" font-size="19" id="pw-unit"/>
    <text x="137" y="208" text-anchor="middle" font-family="monospace" font-size="55" fill="var(--accent)" id="pw-value"/>
    <g text-anchor="end" font-size="13" fill="var(--pm-muted)">
      <text x="476" y="121" id="pw-max"/><text x="476" y="198" id="pw-min"/>
    </g>
    <text x="446" y="97">SCADA</text><text x="704" y="97" text-anchor="end" id="pw-trend"/>
    <g fill="var(--pm-muted)"><text x="483" y="220">00 h</text><text x="593" y="220" text-anchor="middle">12 h</text><text x="703" y="220" text-anchor="end">24 h</text></g>
    <g text-anchor="middle" font-size="18"><text x="137" y="360">Panel meter</text><text x="574" y="360">Plant monitoring</text></g>
  </g>
</svg>`;
function showReading(index) {
  const { label, unit, note, values } = examples[index];
  const value = values.at(-1),
    min = Math.min(...values),
    range = Math.max(...values) - min;
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  status.textContent = value.toLocaleString('en-IN') + ' ' + unit + ' · ' + note;
  for (const [id, text] of Object.entries({
    quantity: label,
    unit,
    value,
    min,
    max: min + range,
    trend: label + ' / ' + unit,
  })) {
    display.querySelector('#pw-' + id).textContent = text;
  }
  const points = values.map((v, i) => [
    483 + (i * 220) / (values.length - 1),
    195 - (78 * (v - min)) / range,
  ]);
  const [x, y] = points.at(-1);
  display.querySelector('#pw-curve').innerHTML =
    `<polyline points="${points.join(' ')}" pathLength="1" stroke-width="2.6" stroke="var(--accent)"/><circle cx="${x}" cy="${y}" r="4" fill="var(--accent)" stroke="none"/>`;
}
buttons.forEach((button, index) => button.addEventListener('click', () => showReading(index)));
controls.hidden = false;
display.parentElement.hidden = false;
showReading(0);
