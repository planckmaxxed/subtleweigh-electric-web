import { open } from '../power/geometry.js';

// Keep the overview and detail anchors shareable, including Back navigation.
function syncChapter(event) {
  for (const section of document.querySelectorAll('.au-product')) {
    const details = location.hash === '#' + section.id + '-details';
    const heading = section.querySelector('.au-details h2');
    heading.id = section.id + '-scope-title';
    section.setAttribute('aria-labelledby', details ? heading.id : section.id + '-title');
    if (event && details) heading.focus({ preventScroll: true });
    if (event && location.hash === '#' + section.id && event.oldURL?.endsWith('#' + section.id + '-details'))
      section.querySelector('.au-primary').focus({ preventScroll: true });
  }
}
syncChapter();
window.addEventListener('hashchange', syncChapter);

const text = (x, y, value, cls = '') =>
  `<text class="${cls}" text-anchor="middle" x="${x}" y="${y}">${value}</text>`;
function box(x, y, w, title, sub, active = false) {
  return `<g class="au-node ${active ? 'selected' : ''}"><rect x="${x}" y="${y}" width="${w}" height="92" rx="4"/>
 ${text(x + w / 2, y + (sub ? 40 : 54), title)}${sub ? text(x + w / 2, y + 68, sub, 'au-sub') : ''}</g>`;
}
function wire(points, on = true) {
  const [x, y] = points.at(-1),
    [X, Y] = points.at(-2);
  const angle = (Math.atan2(y - Y, x - X) * 180) / Math.PI;
  return `<g class="au-wire ${on ? 'live' : ''}"><path d="${open(points)}"/>
 <path d="M-10 -5L-1 0L-10 5" transform="translate(${x} ${y}) rotate(${angle})"/></g>`;
}
function graphic(desc, body) {
  return `<svg class="au-drawing" viewBox="0 0 720 370" role="img" aria-label="${desc}">${body}</svg>`;
}
function interactive(el, title, states, render) {
  el.innerHTML = `<div class="au-board-head"><span>${title}</span><span>Illustrative</span></div>
 <div class="au-options" role="group" aria-label="${title}">${states.map(([label]) => `<button type="button">${label}</button>`).join('')}</div>
 <div class="au-plot"></div><p class="au-answer" aria-live="polite"></p>`;
  const buttons = [...el.querySelectorAll('button')];
  function choose(i) {
    buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === i)));
    const note = states[i][1];
    el.querySelector('.au-plot').innerHTML = graphic(note, render(i));
    el.querySelector('.au-answer').textContent = note;
  }
  buttons.forEach((button, i) => (button.onclick = () => choose(i)));
  choose(0);
}
function dcs(el) {
  interactive(
    el,
    'Redundant controllers',
    [
      [
        'Primary active',
        'Controller A handles the process signals. Controller B is on standby, ready to take over the same control task.',
      ],
      [
        'Standby takes over',
        'Controller B now handles the signals. The field interfaces and operator station stay connected to the same system.',
      ],
    ],
    (i) => {
      const paths = [0, 1].map((n) => {
        const y = 93 + 180 * n;
        return (
          wire(
            [
              [174, 183],
              [221, 183],
              [221, y],
              [269, y],
            ],
            i === n,
          ) +
          wire(
            [
              [451, y],
              [499, y],
              [499, 183],
              [546, 183],
            ],
            i === n,
          ) +
          box(
            269,
            y - 46,
            182,
            'Controller ' + (n ? 'B' : 'A'),
            i === n ? 'Active' : i === 0 ? 'Standby' : 'Offline',
            i === n,
          )
        );
      });
      return (
        paths[1 - i] +
        paths[i] +
        box(8, 137, 166, 'Field I/O', 'Signals') +
        box(546, 137, 166, 'Operator', 'Station')
      );
    },
  );
}
function plc(el) {
  interactive(
    el,
    'PLC signal path',
    [
      [
        '01  Input',
        'A level transmitter sends a measurement to an analogue input. The PLC reads it as a tank level.',
      ],
      ['02  Logic', 'The controller compares the measured level with the operator’s setpoint.'],
      [
        '03  Output',
        'An analogue output carries the controller’s demand to the valve positioner. The resulting level is measured again.',
      ],
    ],
    (i) =>
      box(8, 126, 180, 'Level', 'Analogue input', i === 0) +
      box(270, 126, 180, 'PLC', 'Control logic', i === 1) +
      box(532, 126, 180, 'Valve', 'Analogue output', i === 2) +
      wire(
        [
          [188, 172],
          [270, 172],
        ],
        i >= 1,
      ) +
      wire(
        [
          [450, 172],
          [532, 172],
        ],
        i === 2,
      ) +
      wire(
        [
          [622, 218],
          [622, 299],
          [98, 299],
          [98, 218],
        ],
        i === 2,
      ) +
      text(360, 336, 'Level feedback', 'au-sub') +
      text(360, 50, 'Setpoint', 'au-sub') +
      wire(
        [
          [360, 65],
          [360, 126],
        ],
        i === 1,
      ),
  );
}
function remote(el) {
  interactive(
    el,
    'I/O location',
    [
      [
        'Central I/O',
        'Each field signal travels on its own cable to the input modules in the main control panel.',
      ],
      [
        'Remote I/O',
        'Short field cables terminate at a nearby I/O station. A network connection carries the signals back to the controller.',
      ],
    ],
    (i) => {
      const offset = i ? 234 : 332;
      return (
        `<rect class="au-boundary" x="${i ? 507 : 309}" y="67" width="${i ? 205 : 403}" height="213"/>` +
        text(i ? 610 : 510, 100, 'Control panel', 'au-sub') +
        ['Flow', 'Level', 'Pressure']
          .map((s, j) => {
            const y = 65 + 120 * j,
              turn = offset - 44 + j * 11;
            return (
              box(6, y - 46, 141, s) +
              wire([
                [147, y],
                [turn, y],
                [turn, 158 + j * 27],
                [offset, 158 + j * 27],
              ])
            );
          })
          .join('') +
        box(offset, 139, 164, i ? 'Remote I/O' : 'Local I/O', i ? 'In the field' : 'In the panel', true) +
        wire([
          [offset + 164, 185],
          [538, 185],
        ]) +
        (i ? text(463, 165, 'Network', 'au-sub') : '') +
        box(538, 139, 154, 'PLC / DCS', 'Controller')
      );
    },
  );
}
function trend(el) {
  const samples = [
    48, 48, 49, 50, 49, 52, 56, 58, 59, 62, 66, 72, 78, 82, 86, 84, 82, 78, 74, 70, 66, 63, 62, 62, 61, 59,
    58, 60, 61, 60, 60,
  ];
  const x = (i) => 78 + i * 20,
    y = (v) => 306 - (v - 40) * 4.5;
  el.innerHTML = `<div class="au-board-head"><span>Tank level</span><span>Simulated trend</span></div>
 <div class="au-plot">${graphic(
   'Tank level rises above the example alarm threshold of 80 percent, then returns below it.',
   [40, 60, 80, 100]
     .map(
       (v) =>
         text(37, y(v) + 7, v + '%', 'au-sub') +
         `<path class="${v === 80 ? 'au-threshold' : 'au-axis'}" d="M78 ${y(v)} H678"/>`,
     )
     .join('') +
     [0, 10, 20, 30].map((i) => text(x(i), 343, '10:' + String(i).padStart(2, '0'), 'au-sub')).join('') +
     text(562, 107, 'High level · 80%', 'au-alarm') +
     `<path class="au-curve" d="${open(samples.map((v, i) => [x(i), y(v)]))}"/>
 <path class="au-marker"/><circle class="au-point" r="8"/>`,
 )}</div>
 <label class="au-reading">Review the trend <output for="au-time"></output></label>
 <input id="au-time" type="range" min="0" max="30" value="14" aria-label="Review time">
 <p class="au-answer"></p>`;
  const slider = el.querySelector('input');
  function update() {
    const i = +slider.value,
      level = samples[i];
    const time = '10:' + String(i).padStart(2, '0');
    const status = level >= 80 ? 'High level' : 'Below threshold';
    const readout = time + '  ·  ' + level + '%  ·  ' + status;
    el.querySelector('output').textContent = readout;
    slider.setAttribute('aria-valuetext', readout);
    el.querySelector('.au-marker').setAttribute('d', `M${x(i)} 36V306`);
    el.querySelector('circle').setAttribute('cx', x(i));
    el.querySelector('circle').setAttribute('cy', y(level));
    el.querySelector('.au-answer').textContent =
      level >= 80
        ? 'The level is above the example alarm threshold. Compare the rise with earlier readings.'
        : i < 13
          ? 'Move the time slider forward to see when the level crosses the alarm threshold.'
          : 'The level has fallen below the threshold. The trend preserves the earlier peak for review.';
  }
  slider.oninput = update;
  update();
}
// Illustrative shift only. The Giridhan operating screens are in the case study.
function shiftReview(el) {
  const hours = [10, 12, 16];
  const stop = 11;
  const restart = 12;
  const plan = (hour) => (hour - 8) * 10;
  const actual = (hour) => plan(hour) - 10 * Math.max(0, Math.min(hour, restart) - stop);
  const x = (hour) => 54 + (hour - 8) * 79;
  const y = (tonnes) => 294 - tonnes * 3.2;
  const point = (hour) => [x(hour), y(actual(hour))];
  const line = open([8, stop, restart, 16].map(point));
  const time = (h) => String(h).padStart(2, '0') + ':00';
  el.querySelector('.shift-plot').innerHTML = `
    <svg viewBox="0 0 736 360" role="img" aria-label="Illustrative shift. Output follows the plan until an hour-long stop at 11:00. The shift ends at 70 tonnes against a plan of 80.">
      <defs>
        <pattern id="stop-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M-2 2L2 -2M0 8L8 0M6 10L10 6" stroke="var(--cu)" opacity=".29"/>
        </pattern>
        <linearGradient id="output-wash" x2="0" y2="1">
          <stop stop-color="var(--active)" stop-opacity=".23"/>
          <stop offset="1" stop-color="var(--active)" stop-opacity=".015"/>
        </linearGradient>
      </defs>
      ${[0,20,40,60,80].map(t => `<path class="au-axis" d="M54 ${y(t)}H686"/>${text(19,y(t)+8,t)}`).join('')}
      ${[8,10,12,14,16].map(h => text(x(h),338,time(h))).join('')}
      <rect x="${x(stop)}" y="38" width="${x(restart)-x(stop)}" height="256" fill="url(#stop-hatch)"/>
      ${text((x(stop)+x(restart))/2,24,'1 h stop','shift-stop')}
      <path d="${line}V294H54Z" fill="url(#output-wash)"/>
      <path d="${line}" class="shift-actual"/>
      <path d="M54 294L686 38" class="shift-plan"/>
      <g class="shift-marker"></g>
    </svg>`;
  const notes = [
    'The line is producing 10 tonnes an hour, exactly as planned.',
    'The line stopped at 11:00. By restart, output was 10 tonnes behind plan.',
    'The line returned to 10 tonnes an hour. The 10-tonne gap remained.',
  ];
  const buttons = el.querySelectorAll('button');
  function select(i) {
    buttons.forEach((button, j) => button.setAttribute('aria-pressed', String(i === j)));
    const h = hours[i];
    const [cx, cy] = point(h);
    const target = y(plan(h));
    el.querySelector('.shift-marker').innerHTML = `
      <path class="au-marker" d="M${cx} ${target}V294"/>
      ${cy === target ? '' : `<circle cx="${cx}" cy="${target}" r="6" fill="var(--soft)"/>`}
      <circle cx="${cx}" cy="${cy}" r="17" fill="var(--active)" opacity=".17"/>
      <circle cx="${cx}" cy="${cy}" r="9" fill="var(--active)" stroke="var(--base)" stroke-width="3"/>`;
    el.querySelector('.au-answer').innerHTML =
      `<strong>${actual(h)} t produced · ${plan(h)} t planned</strong>${notes[i]}`;
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  select(1);
}
shiftReview(document.querySelector('#mom .shift'));
const renderers = { overview: dcs, hardware: plc, 'remote-io': remote, scada: trend };
document.querySelectorAll('[data-diagram]').forEach((el) => renderers[el.dataset.diagram](el));

const cabinetViews = document.querySelectorAll('.dcs-gallery button');
for (const button of cabinetViews) {
  button.addEventListener('click', () => {
    for (const view of cabinetViews) {
      view.setAttribute('aria-pressed', String(view === button));
      document.getElementById(view.getAttribute('aria-controls')).hidden = view !== button;
    }
  });
}
