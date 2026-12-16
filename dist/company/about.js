import { Cam, proj, poly, open, circ } from '../power/geometry.js';
import { controlArt } from '../engineering/instruments.js';
import { plant } from '../engineering/plant.js';

const nav = document.querySelector('.company-route');
const root = document.documentElement;
function alignNav() {
  const height = document.querySelector('.sw-header').offsetHeight + nav.offsetHeight;
  root.style.setProperty('--co-nav', height + 'px');
}
new ResizeObserver(alignNav).observe(nav);
window.addEventListener('resize', alignNav);
alignNav();

// Use the same Hairline projection as Engineering, with a shared work surface.
function model(kind) {
  const camera = Cam(-29, 0.39, 1);
  camera.ox = 130;
  camera.oy = 161;
  const project = proj(camera);
  const face = 'var(--face)',
    side = 'var(--side)',
    top = 'var(--top)',
    edge = 'var(--rim)',
    accent = 'var(--accent)',
    ink = 'var(--stroke)',
    wash = 'var(--wash)';
  let art = '';
  function path(points, fill, stroke = ink, width = 1) {
    const d = (fill ? poly : open)(points.map((p) => project(...p)));
    art +=
      '<path d="' +
      d +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      width +
      '" fill="' +
      (fill || 'none') +
      '"/>';
  }
  function block(x, y, z, w, d, h, front = face, line = ink, roof = top) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    path(
      [
        [x, y, z],
        [x, Y, z],
        [x, Y, Z],
        [x, y, Z],
      ],
      side,
      line,
    );
    path(
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      front,
      line,
    );
    path(
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      roof,
      line,
    );
  }
  function rect(x, y, z, w, h, c = face, line = edge) {
    path(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y, z + h],
        [x, y, z + h],
      ],
      c,
      line,
    );
  }
  const line = (a, b, c = edge, w = 0.85) => path([a, b], null, c, w);
  block(-90, -52, -8, 180, 104, 8, side, edge, face);
  for (let i = 0; i < 3; i++) line([-82 + i * 6, 52, -4], [-79 + i * 6, 52, -4], accent, 1.6);
  if (kind === 'workstation' || kind === 'shift') {
    block(-28, -32, 0, 56, 28, 4);
    block(-8, -25, 4, 16, 9, 31, side);
    block(-69, -30, 28, 138, 9, 89);
    rect(-63, -21, 34, 126, 77, side);
    if (kind === 'shift') {
      for (let i = 0; i < 11; i++) {
        const h = [26, 24, 30, 38, 32, 13, 8, 26, 33, 35, 39][i];
        rect(-55 + i * 10, -21, 43, 6, h, i === 5 || i === 6 ? accent : wash);
      }
      line([-56, -21, 85], [55, -21, 85], edge);
      path(
        [
          [-54, -21, 97],
          [-31, -21, 100],
          [-9, -21, 97],
          [-2, -21, 90],
          [9, -21, 90],
          [22, -21, 98],
          [51, -21, 103],
        ],
        null,
        accent,
        1.7,
      );
    } else {
      // A dimensioned panel elevation on the CAD monitor.
      for (let i = 0; i < 3; i++) {
        const x = -49 + i * 25;
        rect(x, -21, 47, 23, 50, wash, accent);
        for (let k = 0; k < 3; k++) rect(x + 3, -21, 52 + k * 13, 17, 10, face, edge);
        line([x + 4, -21, 92], [x + 12, -21, 92], accent, 2);
      }
      line([-49, -21, 102], [24, -21, 102], accent);
      for (const x of [-49, 24]) line([x, -21, 99], [x, -21, 105], accent);
      for (let j = 0; j < 9; j++) line([35, -21, 99 - j * 6], [j % 2 ? 50 : 56, -21, 99 - j * 6], edge);
    }
    block(-55, 10, 0, 92, 27, 4);
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 13; i++) block(-52 + i * 6.6, 12 + j * 5.8, 4, 5, 4, 1.2, side, edge);
    block(51, 14, 0, 14, 20, 6, wash);
  } else if (kind === 'press') {
    block(-76, -33, 0, 152, 62, 14, side);
    block(-72, -34, 14, 144, 30, 95);
    for (const x of [-72, 57]) block(x, -6, 14, 15, 37, 92);
    block(-58, 4, 14, 116, 21, 32);
    block(-78, -27, 81, 156, 56, 37);
    rect(-67, 29, 88, 134, 22, wash, accent);
    for (let i = 0; i < 9; i++) line([-59 + i * 5, 29, 94], [-59 + i * 5, 29, 104], edge);
    block(-56, 14, 63, 112, 12, 18, side);
    for (let i = 0; i < 8; i++) rect(-56 + i * 14, 26, 64, 14, 15, face);
    block(-55, 17, 56, 110, 6, 7, wash, accent);
    block(-54, 14, 46, 108, 12, 4, side);
    block(-46, 19, 50, 87, 29, 1.2, face, accent, wash);
    for (const x of [-39, 27]) block(x, 25, 29, 7, 18, 4);
    block(64, 27, 36, 16, 9, 32);
    rect(66, 36, 53, 12, 11, wash, accent);
    for (let i = 0; i < 3; i++) rect(66 + i * 4, 36, 44, 2, 3, accent);
  } else if (kind === 'board') {
    // Bench instrument, component package and terminal strip.
    block(-68, -41, 0, 115, 38, 78);
    rect(-62, -3, 17, 73, 53, side);
    for (let i = 0; i < 5; i++) line([-56 + i * 15, -3, 20], [-56 + i * 15, -3, 67], edge, 0.45);
    for (let i = 0; i < 4; i++) line([-59, -3, 24 + i * 13], [7, -3, 24 + i * 13], edge, 0.45);
    path(
      Array.from({ length: 69 }, (_, i) => [i - 60, -3, 44 + 14 * Math.sin(i * 0.22)]),
      null,
      accent,
      1.7,
    );
    for (const z of [58, 35])
      for (const x of [22, 36])
        path(
          circ(5, 24).map((q) => [x + q.u, -3, z + q.v]),
          wash,
          accent,
        );
    for (let i = 0; i < 5; i++) rect(18 + 5 * i, -3, 16, 3, 6, top);
    block(-69, 4, 2, 143, 43, 4, side, accent, wash);
    for (let i = 0; i < 9; i++) {
      const x = -63 + 7 * i;
      line([x, 22, 6], [x, 41, 6], edge);
      block(x, 34, 6, 6, 9, 9, face, edge);
      rect(x + 1, 43, 8, 3, 4, side);
    }
    block(-41, 9, 6, 31, 18, 5, side);
    for (let i = 0; i < 8; i++) line([-39 + i * 3.7, 27, 7], [-39 + i * 3.7, 30, 6], ink);
    for (let i = 0; i < 4; i++) block(7 + i * 14, 10, 6, 10, 13, 10);
    for (let i = 0; i < 5; i++) block(8 + i * 12, 30, 6, 7, 8, 3, face, edge, accent);
  }
  return '<svg viewBox="0 0 260 224" aria-hidden="true">' + art + '</svg>';
}
for (const host of document.querySelectorAll('[data-model]')) host.innerHTML = model(host.dataset.model);

const chapters = [...document.querySelectorAll('.co-chapters details')];
const scene = document.querySelector('.co-illustration');
const quote = document.querySelector('.co-scene blockquote');
const quotes = [
  quote.textContent,
  '“Our half was execution. Making systems work. Commissioning them properly. Staying accountable long after the order closed.”',
  '“The process does not care where one vendor’s scope ends and another begins. It cares about steady flow, shift after shift.”',
  '“After twenty-five years, I believe our most interesting work together is still in front of us.”',
];
const views = [() => controlArt(2), () => controlArt(3), plant, () => model('shift')];
function showChapter(index) {
  scene.innerHTML = views[index]();
  quote.textContent = quotes[index];
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.animate(
      [
        { opacity: 0.35, transform: 'translateY(7px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 280 },
    );
  }
}
chapters.forEach((chapter, index) => {
  chapter.querySelector('summary').addEventListener('click', (e) => {
    if (chapter.open) e.preventDefault();
  });
  chapter.addEventListener('toggle', () => {
    if (chapter.open) showChapter(index);
  });
});
showChapter(0);

const preview = document.querySelector('.co-preview');
for (const button of document.querySelectorAll('.co-credentials button')) {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    const image = preview.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    preview.showModal();
    preview.scrollTop = 0;
  });
}
preview.addEventListener('click', (e) => {
  if (e.target === preview) preview.close();
});
