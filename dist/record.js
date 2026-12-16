import { Cam, proj, poly, open, circ } from './power/geometry.js';

// Small, illustrative models for the five inputs and the shared run record.
export function recordArt(kind) {
  const cam = Cam(-32, 0.4, 1);
  cam.ox = 105;
  cam.oy = 126;
  const p = proj(cam);
  const face = 'var(--rf-face)',
    top = 'var(--rf-top)',
    side = 'var(--rf-side)',
    light = 'var(--rf-lit)',
    muted = 'var(--rf-rim)',
    ink = 'var(--rf-ink)',
    wash = 'var(--rf-wash)';
  let art = '';
  function shape(points, fill = face, stroke = ink, width = 1.35) {
    art +=
      '<path d="' +
      (fill ? poly : open)(points.map((pt) => p(...pt))) +
      '" fill="' +
      (fill || 'none') +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      width +
      '"/>';
  }
  const line = (a, b, color = muted, width = 1.1) => shape([a, b], null, color, width);
  function block(x, y, z, w, d, h, col = face, stroke = ink) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    shape(
      [
        [x, y, z],
        [x, Y, z],
        [x, Y, Z],
        [x, y, Z],
      ],
      side,
      stroke,
    );
    shape(
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      col,
      stroke,
    );
    shape(
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      top,
      stroke,
    );
  }
  const ring = (x, y, z, r, axis = 'z') =>
    circ(r, 48).map(({ u, v }) => (axis === 'y' ? [x + u, y, z + v] : [x + u, y + v, z]));
  function drum(x, y, z, r, height, axis = 'z', color = ink, fill = top) {
    const a = ring(x, y, z, r, axis),
      b = ring(x, y + (axis === 'y' ? height : 0), z + (axis === 'z' ? height : 0), r, axis);
    const edge = ([u, v, w]) =>
      axis === 'z' ? p(u, v, w)[0] : -(p(u, v, w)[1] + 0.4 * Math.tan(cam.az) * p(u, v, w)[0]);
    const vals = a.map(edge);
    const i = vals.indexOf(Math.min(...vals)),
      j = vals.indexOf(Math.max(...vals));
    const arc = (pts) => pts.concat(pts).slice(j, i + (i < j ? 49 : 1));
    shape([...arc(a), ...arc(b).reverse()], face, color);
    shape(b, fill, color);
  }
  function conveyor() {
    for (const y of [-25, 20]) {
      for (const x of [46, -53]) {
        block(x - 5, y - 3, 0, 18, 11, 4);
        block(x, y, 4, 7, 5, 37);
      }
      line([-46, y, 4], [46, y, 39], ink, 2);
      line([46, y, 4], [-46, y, 39], ink, 2);
      block(-69, y, 36, 138, 6, 8);
    }
    block(-71, -30, 44, 142, 60, 20);
    for (let x = -62; x < 72; x += 14) shape(ring(x, 30, 54, 5, 'y'), side, muted);
    block(-72, -31, 63, 144, 62, 4, wash, light);
    for (let x = -68; x < 72; x += 8) line([x, -29, 67], [x, 29, 67]);
    for (const [x, y, z] of [
      [36, -16, 21],
      [4, -16, 28],
      [-28, -16, 19],
      [-58, -16, 22],
    ]) {
      block(x, y, 67, 24, 32, z, wash, light);
      line([x + 12, y, 67 + z], [x + 12, y + 32, 67 + z], light);
      line([x + 12, y + 32, 67 + z], [x + 12, y + 32, 60 + z], light);
    }
  }
  function hopper() {
    for (const y of [-30, 26])
      for (const x of [39, -44]) {
        block(x - 4, y - 4, 0, 13, 13, 3);
        block(x, y, 3, 5, 5, 70);
      }
    block(-14, -12, 12, 28, 24, 14, side);
    block(-20, -15, 20, 40, 30, 5, wash, light);
    shape(
      [
        [-48, -34, 70],
        [-48, 34, 70],
        [-14, 12, 25],
        [-14, -12, 25],
      ],
      side,
    );
    shape([
      [-48, 34, 70],
      [48, 34, 70],
      [14, 12, 25],
      [-14, 12, 25],
    ]);
    block(-48, -34, 70, 96, 68, 27);
    block(-51, -37, 97, 102, 74, 4, top);
    shape(
      [
        [-44, -30, 101],
        [44, -30, 101],
        [44, 30, 101],
        [-44, 30, 101],
      ],
      side,
      muted,
    );
    for (let j = -2; j <= 2; j++)
      for (let i = 4; i >= -4; i--) {
        const x = i * 9,
          y = j * 11,
          z = 104 + Math.max(0, 11 - Math.abs(i) * 2 - Math.abs(j) * 3);
        shape(
          [
            [x - 5, y, z - 5],
            [x, y - 5, z + 1],
            [x + 6, y, z - 1],
            [x, y + 5, z - 5],
          ],
          wash,
          light,
          1,
        );
      }
    for (const z of [76, 82, 88]) line([-39, 34, z], [12, 34, z], light, 1.45);
  }
  function downtime() {
    block(-61, -34, 0, 122, 68, 7);
    block(-37, -20, 7, 72, 42, 16);
    drum(0, -37, 46, 35, 66, 'y');
    for (let y = -30; y < 29; y += 7) drum(0, y, 46, 37, 2, 'y', muted);
    drum(0, 29, 46, 35, 7, 'y');
    shape(ring(0, 36, 46, 26, 'y'), side, muted);
    drum(0, 36, 46, 13, 8, 'y');
    drum(0, 44, 46, 7, 20, 'y', light);
    block(-16, -20, 80, 32, 25, 12);
    drum(35, 20, 89, 28, 6, 'y', light, wash);
    for (let i = 0; i < 12; i++) {
      const pt = (r) => [35 + Math.cos((i * Math.PI) / 6) * r, 26, 89 + Math.sin((i * Math.PI) / 6) * r];
      line(pt(21), pt(24), light);
    }
    for (const x of [26, 38])
      shape(
        [
          [x, 26, 80],
          [x + 6, 26, 80],
          [x + 6, 26, 98],
          [x, 26, 98],
        ],
        light,
        light,
      );
  }
  function instruments() {
    block(-56, -20, 0, 112, 40, 7);
    for (const [x, r, h] of [
      [29, 24, 62],
      [-25, 31, 76],
    ]) {
      drum(x, 0, 7, 16, 5);
      drum(x, 0, 12, 9, 12);
      drum(x, 0, 24, 5, h - 24);
      drum(x, -12, h, r, 24, 'y');
      drum(x, 12, h, r - 3, 3, 'y', light, side);
      const dial = (a, rad) => [x + rad * Math.cos(a), 15, h + rad * Math.sin(a)];
      for (let i = 0; i < 21; i++) {
        const a = -0.7 + i * 0.227;
        line(dial(a, r - (i % 5 ? 8 : 11)), dial(a, r - 5), i % 5 ? muted : ink);
      }
      line([x, 15, h], dial(x > 0 ? 0.85 : 2.2, r - 9), light, 2.7);
      shape(ring(x, 15, h, 3, 'y'), light, light);
    }
  }
  function lab() {
    block(-59, -30, 0, 118, 60, 6);
    for (const x of [50, -55]) block(x, -23, 6, 5, 46, 49);
    block(-57, -26, 52, 114, 52, 5);
    for (const [x, h, level] of [
      [34, 87, 26],
      [0, 109, 39],
      [-34, 99, 33],
    ]) {
      drum(x, 0, 57, 13, 2, 'z', muted, side);
      drum(x, 0, 13, 10, h - 13);
      drum(x, 0, 13, 10, level, 'z', light, wash);
      drum(x, 0, h, 12, 6, 'z', ink, top);
      for (let z = 64; z < h - 3; z += 6) line([x - 5, 9, z], [x, 10, z], muted);
    }
    block(-55, 20, 6, 110, 5, 6);
    block(-56, 21, 49, 112, 5, 6);
  }
  function archive() {
    for (const z of [8, 24, 40]) block(-59, -42, z, 118, 84, 6, z === 40 ? wash : face, z === 40 ? light : ink);
    for (let x = -48; x < 49; x += 16) line([x, -30, 46], [x, 30, 46], muted);
    for (let y = -30; y < 31; y += 15) line([-48, y, 46], [48, y, 46], muted);
    shape(
      [
        [-48, 15, 46],
        [-24, -9, 46],
        [-8, 5, 46],
        [12, -16, 46],
        [30, -5, 46],
        [48, -26, 46],
      ],
      null,
      light,
      4,
    );
  }
  ({ conveyor, hopper, downtime, instruments, lab, archive })[kind]();
  return (
    '<svg viewBox="' +
    (kind === 'archive' ? '15 43 180 121' : '0 0 210 158') +
    '" aria-hidden="true" focusable="false">' +
    art +
    '</svg>'
  );
}

export const recordSources = [
  [
    'conveyor',
    'Did output match the plan?',
    'Compare actual production with the target for the run, then check how it contributed to the daily total.',
  ],
  [
    'hopper',
    'How much material did this run use?',
    'Read raw material consumption alongside output to compare material use across production runs.',
  ],
  [
    'downtime',
    'When did production stop?',
    'Match stoppages to gaps in output to see how much of the shift the line spent idle.',
  ],
  [
    'instruments',
    'What changed during the run?',
    'Compare process trends with the production timeline to see what changed as output rose or fell.',
  ],
  [
    'lab',
    'What did the sample show?',
    'Review laboratory results alongside the process conditions for the batch and compare them with earlier runs.',
  ],
];

function recordExplorer(section) {
  const original = section.querySelector('.mom-flow');
  const labels = Array.from(original.querySelectorAll('.mom-flow-sources span'), (el) => el.textContent);
  const panel = document.createElement('div');
  panel.className = 'rf-flow';
  panel.innerHTML = `<div class="rf-map">
    <div class="rf-inputs" role="group" aria-label="Select a source">
      ${recordSources.map(([icon], i) => `<button type="button" aria-pressed="false" aria-controls="rf-answer">${recordArt(icon)}<span>${labels[i]}</span></button>`).join('')}
    </div>
    <svg class="rf-lines" aria-hidden="true"></svg>
    <div class="rf-target">${recordArt('archive')}<strong>ABB MOM for Metals</strong><span>Integrated by Subtleweigh</span></div>
  </div>
  <div class="rf-review">
    <div id="rf-answer" aria-live="polite" aria-atomic="true"><h3></h3><p></p></div>
    <button type="button" class="rf-repeat"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/></svg>Replay trace</button>
  </div>`;
  const buttons = [...panel.querySelectorAll('.rf-inputs button')];
  const map = panel.querySelector('.rf-map'),
    wires = panel.querySelector('.rf-lines'),
    hub = panel.querySelector('.rf-target svg');
  let current = 0;
  function routes() {
    const bounds = map.getBoundingClientRect();
    if (!bounds.width) return;
    const target = hub.getBoundingClientRect();
    const narrow = matchMedia('(max-width:760px)').matches;
    const endX = target.left - bounds.left + (narrow ? 0 : target.width / 2);
    const endY = target.top - bounds.top + (narrow ? target.height / 2 : 6);
    wires.innerHTML = buttons
      .map((button, i) => {
        const r = button.getBoundingClientRect();
        const x = r.left - bounds.left + (narrow ? r.width : r.width / 2);
        const y = r.top - bounds.top + (narrow ? r.height / 2 : r.height);
        const mx = (x + endX) / 2,
          my = (y + endY) / 2;
        const route = narrow
          ? `M${x},${y} C${mx},${y} ${mx},${endY} ${endX},${endY}`
          : `M${x},${y} C${x},${my + 16} ${endX},${my - 16} ${endX},${endY}`;
        return `<g class="${i === current ? 'rf-selected' : ''}"><path d="${route}"/><circle cx="${x}" cy="${y}" r="3.5"/><path d="${route}" pathLength="100" class="rf-signal"/></g>`;
      })
      .join('');
  }
  function select(index, replay) {
    current = index;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(index === i)));
    panel.querySelector('h3').textContent = recordSources[index][1];
    panel.querySelector('p').textContent = recordSources[index][2];
    hub.getAnimations().forEach((a) => a.cancel());
    wires.classList.toggle('rf-playing', replay);
    routes();
    if (replay && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hub.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }],
        { duration: 420, delay: 830 },
      );
    }
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i, true)));
  panel.querySelector('.rf-repeat').onclick = () => select(current, true);
  section.querySelector('h2').innerHTML = 'Five sources. <span>One operating record.</span>';
  section.querySelector('.section-copy').textContent =
    'Select a source to see how the Giridhan team can use it to review a production run.';
  original.replaceWith(panel);
  section.classList.add('rf-ready');
  select(0, false);
  const observer = new ResizeObserver(() => {
    wires.classList.remove('rf-playing');
    routes();
  });
  observer.observe(map);
  observer.observe(hub);
}
const recordSection = document.getElementById('connected-record');
if (recordSection) recordExplorer(recordSection);
