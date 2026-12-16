import { equipment as powerArt } from '../power/equipment.js';
import { controlArt } from './instruments.js';
// Concept illustration for a material-feed panel. Tags identify example symbols only.
function singleLineDiagram() {
  const ink = 'var(--fg)',
    accent = 'var(--accent)',
    copper = 'var(--cu)',
    paper = 'var(--face)';
  const wire = (d, color = ink, width = 2.1) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  const circle = (x, y, r, color = ink, fill = paper) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" stroke-width="2" fill="${fill}"/>`;
  const tag = (x, y, label) =>
    `<text x="${x}" y="${y}" font-family="monospace" font-size="17" fill="${accent}">${label}</text>`;
  const group = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;
  const breaker = (x, y, id) =>
    group(
      x,
      y,
      wire('M0 -24V-13 M-5 -18L5 -8 M-5 -8L5 -18 M0 14L-16 -11 M0 14V24') + circle(0, 14, 3.2) + tag(21, 6, id),
    );
  const converter = (x, id, dc) =>
    group(
      x,
      326,
      `<rect x="-34" y="-27" width="68" height="54" fill="var(--side)" stroke="${ink}" stroke-width="2"/>` +
        wire('M-34 27L34 -27 M-25 -11q5 -10 10 0t10 0') +
        wire(dc ? 'M6 10H26 M6 16h5m3 0h4m3 0h5' : 'M6 13q5 -10 10 0t10 0') +
        tag(46, 6, id),
    );
  const barY = 205;
  let svg =
    wire('M450 94V131 M450 179V205 M442 103L450 95L458 103') +
    wire('M444 112l12 -7 M444 118l12 -7 M444 124l12 -7', ink, 1.55) +
    txt(425, 116, 'Incoming supply · 3~', 18, ink, 'end') +
    breaker(450, 155, 'QF0') +
    txt(521, 161, 'Incomer', 17, 'var(--soft)', 'start') +
    wire('M68 205H832', copper, 6) +
    txt(68, 190, 'Main busbar', 18, copper, 'start');
  for (const [i, x] of [158, 450, 742].entries()) {
    svg +=
      group(x, barY, wire('M0 0V23 M0 71V94')) +
      circle(x, barY, 4.8, copper, copper) +
      breaker(x, 252, 'QF' + (i + 1));
  }
  svg +=
    converter(158, 'VFD1', false) +
    wire('M158 353V375') +
    circle(158, 402, 27) +
    txt(158, 404, 'M', 22, ink) +
    txt(158, 421, '3~', 14, ink) +
    tag(200, 409, 'M1') +
    converter(450, 'PS1', true) +
    wire('M450 353V403 M443 395l7 8 7 -8') +
    txt(469, 386, 'DC', 16, accent, 'start') +
    wire('M742 299V402') +
    circle(742, 406, 5) +
    tag(761, 412, 'X1');
  for (const [x, title] of [
    [158, 'Feeder motor'],
    [450, 'Control supply'],
    [742, 'Spare feeder'],
  ]) {
    svg += txt(x, 463, title, 20, ink);
  }
  return svg;
}
const $ = (s) => document.querySelector('#design ' + s);
const pages = [...document.querySelectorAll('#design .de-pages button')];
const intro = [
  [
    'How does it connect?',
    [
      [
        'All connections',
        'Follow power from the distribution panel to the motor. The controller links the drive, instruments and operator screen.',
      ],
      [
        'Power',
        'The distribution panel supplies the drive. The drive controls the motor that moves the feeder belt.',
      ],
      [
        'Signals & control',
        'The PLC sends a target to the weighing controller. The controller uses belt load and speed to adjust the drive.',
      ],
    ],
  ],
  [
    'What do you review?',
    [
      [
        'Layout',
        'The layout shows the panel arrangement and device positions. The customer reviews space and access before we release the drawings.',
      ],
      [
        'Single-line diagram',
        'Trace the incoming supply through the main busbar to the feeder motor, control supply and spare feeder. We review each circuit with the customer.',
      ],
      [
        'I/O list',
        'Each signal has a source, a destination and a purpose. We resolve comments before releasing the approved design for build and programming.',
      ],
    ],
  ],
];
const states = [0, 0];
let part = 0;
const stage = $('.de-stage');
const diagramNames = [
  'Distribution',
  'PLC / DCS',
  'HMI / SCADA',
  'Drive & motor',
  'Weighing controller',
  'Field instruments',
];
const views = [powerArt('pcc'), controlArt(2), controlArt(3), powerArt('motor'), controlArt(1), controlArt(0)].map(
  (el) => el.slice(el.indexOf('>') + 1, el.lastIndexOf('</svg>')),
);
const smallScreen = matchMedia('(max-width:600px)');
const txt = (x, y, t, size = 17, color = 'var(--soft)', anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${t}</text>`;
const picture = (label, content) => `<svg role="img" aria-label="${label}" viewBox="0 0 900 560">${content}</svg>`;
function architecture(k, animate) {
  const small = smallScreen.matches;
  const device = ([x, y], i) => {
    const dim = (k === 1 && i !== 0 && i !== 3) || (k === 2 && i === 0);
    const scale = small ? 0.92 : 0.81;
    const name = diagramNames[i].replace('&', '&amp;');
    const label = small
      ? ['Distribution', 'PLC / DCS', 'HMI / SCADA', 'Drive &amp; motor', 'Weighing', 'Instruments'][i]
      : name;
    return `<g opacity="${dim ? 0.48 : 1}" color="${dim ? 'var(--rim)' : 'var(--accent)'}"><g transform="translate(${x} ${y}) scale(${scale}) translate(-120 -119)" stroke-width="1.3">${views[i]}</g>${txt(x, y + 111, label, small ? 29 : 21, 'var(--fg)')}</g>`;
  };
  let art = '';
  // Each route includes the bend positions and its adjacent label in drawing coordinates.
  const links = [
    ['M114 222V333', 133, 280, ['Power'], 'start', false, true],
    ['M554 91H686', 620, 52, ['Commands / status'], 'middle', true],
    ['M450 222V333', 469, 268, ['Setpoint', '&amp; status'], 'start', true],
    [
      'M349 91H299Q279 91 279 111V410Q279 430 259 430H213',
      262,
      195,
      ['Motor', 'commands', '&amp; status'],
      'end',
      true,
    ],
    [
      'M786 332V287Q786 266 765 266H600Q580 266 580 246V162Q580 143 560 143H544',
      693,
      246,
      ['Process signals'],
      'middle',
      false,
    ],
    ['M348 450H213', 280, 481, ['Speed reference', '&amp; status'], 'middle', true],
  ];
  for (const [d, x, y, labels, anchor, both, power] of links) {
    const active = k === 0 || (power ? k === 1 : k === 2);
    const color = power ? 'var(--cu)' : 'var(--accent)';
    if (!active) continue;
    const key = power ? 'cu' : 'sig';
    const arrows = `marker-end="url(#end-${key})" ${both ? 'marker-start="url(#end-' + key + ')"' : ''}`;
    art += `<g color="${color}"><path class="wire" d="${d}" ${arrows}/>${animate ? `<path pathLength="100" class="packet" d="${d}"/>` : ''}</g>`;
    if (!small) labels.forEach((label, row) => (art += txt(x, y + row * 21, label, 16, color, anchor)));
  }
  const markers = ['cu', 'sig']
    .map(
      (id, i) =>
        `<marker id="end-${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M1 1 L7 4 L1 7" fill="none" stroke="var(--${i ? 'accent' : 'cu'})" stroke-width="1.3"/></marker>`,
    )
    .join('');
  return picture(
    'Material-feed system. ' + intro[0][1][k][1],
    '<defs>' +
      markers +
      '</defs>' +
      art +
      [
        [114, 90],
        [450, 90],
        [786, 90],
        [114, 422],
        [450, 422],
        [786, 422],
      ]
        .map(device)
        .join(''),
  );
}
function sheet(k) {
  const line = (d, color = 'var(--rim)', w = 1.3) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
  const box = (x, y, w, h, color = 'var(--stroke)', bg = 'none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${color}" fill="${bg}" stroke-width="1.4"/>`;
  const ac = 'var(--accent)',
    fg = 'var(--fg)',
    side = 'var(--side)',
    rim = 'var(--rim)';
  let drawing = box(8, 10, 884, 540, rim, 'var(--face)') + line('M8 76H892M8 487H892M670 487V550');
  drawing +=
    txt(37, 52, ['Panel layout', 'Single-line diagram', 'Signal schedule'][k], 28, fg, 'start') +
    txt(865, 50, 'MATERIAL FEED  /  0' + (k + 1), 17, ac, 'end') +
    txt(37, 526, 'Illustrative design · For discussion', 19, 'var(--soft)', 'start') +
    txt(781, 526, ['Front elevation', 'SLD · 02', 'I/O list'][k], 19, ac);
  if (!k) {
    const device = (x, y, w, h) => box(x, y, w, h, ac, 'var(--wash)') + box(x + 6, y + 6, w - 12, h - 12, rim);
    drawing +=
      box(109, 140, 570, 285, fg) +
      box(109, 425, 570, 14, fg, side) +
      line('M109 156H679M109 402H679M299 140V425M489 140V425M110 220H298M110 330H298M490 312H679');
    for (const [i, t] of ['Distribution', 'Drive', 'Control'].entries()) {
      const x = 109 + 190 * i;
      drawing += txt(x + 95, 121, t, 21, ac);
      for (const y of [161, 347]) {
        for (let n = 0; n < 4; n++) drawing += line('M' + (x + 19) + ' ' + (y + 6 * n) + 'h33m82 0h33');
      }
      for (let n = 0; n < 3; n++) drawing += box(x + 161, 193 + n * 75, 5, 22, rim);
      drawing += box(x + 12, 261, 7, 47, rim, side) + line('M' + (x + 15) + ' 269v24', ac, 3);
    }
    drawing +=
      device(165, 248, 78, 53) + device(353, 213, 82, 99) + device(540, 194, 87, 58) + device(548, 269, 71, 30);
    for (let n = 0; n < 5; n++) drawing += line('M370 ' + (264 + 7 * n) + 'h48');
    for (let n = 0; n < 3; n++)
      drawing +=
        '<circle cx="' + (181 + n * 23) + '" cy="200" r="5" fill="none" stroke="var(--accent)" stroke-width="2"/>';
    drawing +=
      line('M582 222H724M583 284H724', ac) +
      txt(739, 229, 'HMI', 20, fg, 'start') +
      txt(739, 290, 'Weighing', 20, fg, 'start') +
      txt(739, 314, 'controller', 20, fg, 'start');
  } else if (k === 1) {
    drawing += singleLineDiagram();
  } else {
    const rows = [
      ['Signal', 'From', 'To'],
      ['Feed-rate target', 'PLC / DCS', 'Weighing controller'],
      ['Speed reference', 'Weighing controller', 'Drive'],
      ['Drive status', 'Drive', 'PLC / DCS'],
      ['Process value', 'Field instrument', 'PLC / DCS'],
      ['Run command', 'PLC / DCS', 'Drive'],
    ];
    rows.forEach((row, i) => {
      const y = 105 + i * 59;
      if (i === 0) drawing += box(33, y, 834, 59, side, 'var(--wash)');
      drawing += line('M33 ' + (y + 59) + 'H867', i === 0 ? ac : rim);
      row.forEach((t, j) => (drawing += txt([51, 321, 600][j], y + 38, t, 21, i ? fg : ac, 'start')));
    });
  }
  return picture(
    k === 1
      ? 'Illustrative single-line diagram of a three-phase incomer and busbar feeding a motor drive, a control supply and a spare circuit.'
      : 'Example ' + intro[1][1][k][0],
    drawing,
  );
}
function choose(i, animate = true) {
  states[part] = i;
  [...$('.de-options').children].forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
  $('.de-note').textContent = intro[part][1][i][1];
  stage.innerHTML = part ? sheet(i) : architecture(i, animate);
}
function view(next) {
  part = next;
  pages.forEach((el, n) => el.setAttribute('aria-pressed', String(part === n)));
  $('.de-aside h3').textContent = intro[part][0];
  $('.de-options').setAttribute('aria-label', part ? 'Review documents' : 'Show connections');
  $('.de-options').replaceChildren(
    ...intro[part][1].map(([name], i) => {
      const button = document.createElement('button');
      button.innerHTML = '<small>0' + (i + 1) + '</small>' + name + '<i aria-hidden="true">→</i>';
      button.onclick = () => choose(i);
      return button;
    }),
  );
  $('.de-enlarge').hidden = !part;
  $('.de-foot ol').hidden = !part;
  $('.de-legend').hidden = !!part;
  $('.de-next').textContent = part ? '← Back to architecture' : 'View drawings & review →';
  choose(states[part], false);
}
const zoom = $('dialog');
$('.de-enlarge').onclick = () => {
  $('.de-zoom').innerHTML = sheet(states[1]);
  zoom.showModal();
  $('.de-zoom').scrollLeft = 0;
};
$('.de-close').onclick = () => zoom.close();
zoom.onclick = (e) => {
  if (e.target === zoom) zoom.close();
};
pages.forEach((button, index) => (button.onclick = () => view(index)));
$('.de-next').onclick = () => view(1 - part);
smallScreen.addEventListener('change', () => choose(states[part], false));
view(0);
