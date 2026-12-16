import { Cam, proj, poly, open, circ } from '../power/geometry.js';
import { equipment } from '../power/equipment.js';
import { controlArt } from './instruments.js';

// All equipment uses the same axonometric camera and floor plane.
const camera = Cam(-29, 0.39, 1);
camera.ox = 400;
camera.oy = 327;
const P = proj(camera);
const face = 'var(--face)',
  side = 'var(--side)',
  top = 'var(--top)',
  ink = 'var(--stroke)',
  rim = 'var(--rim)',
  lit = 'var(--accent)',
  wash = 'var(--wash)';
export function plant() {
  let art = '';
  function path(points, fill, stroke = ink, w = 1.4, cls = '') {
    art +=
      '<path class="' +
      cls +
      '" fill="' +
      (fill || 'none') +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      w +
      '" d="' +
      (fill ? poly : open)(points.map((pt) => P(...pt))) +
      '"/>';
  }
  const line = (a, b, color = rim, w = 1) => path([a, b], null, color, w);
  const part = (cls, draw) => {
    art += '<g class="' + cls + '">';
    draw();
    art += '</g>';
  };
  function block(x, y, z, w, d, h, col = face, out = ink) {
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
      out,
    );
    path(
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      col,
      out,
    );
    path(
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      top,
      out,
    );
  }
  function mount(svg, x, y, s) {
    const [u, v] = P(x, y, 0);
    art +=
      '<g transform="translate(' +
      u +
      ' ' +
      v +
      ') scale(' +
      s +
      ') translate(-120 -186)">' +
      svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>')) +
      '</g>';
  }
  block(-310, -188, -13, 620, 376, 13, side, rim);
  for (let x = -280; x <= 280; x += 40) line([x, -188, 0], [x, 188, 0], 'var(--rule)');
  for (let y = -160; y <= 160; y += 40) line([-310, y, 0], [310, y, 0], 'var(--rule)');
  const runs = [
    [
      [131, -112, 1],
      [131, -13, 1],
      [30, -13, 1],
      [30, 128, 1],
      [10, 128, 1],
    ],
    [
      [-5, -117, 1],
      [0, -35, 1],
      [171, -35, 1],
      [171, 80, 1],
    ],
    [
      [-115, 105, 1],
      [-115, 154, 1],
      [114, 154, 1],
      [114, 77, 1],
      [159, 77, 1],
    ],
  ];
  runs.forEach((run, i) => {
    const color = i ? lit : 'var(--cu)';
    path(run, null, color, 2.4, 'j-cable');
    path(run, null, 'var(--fg)', 4, 'j-flow');
  });
  part('power', () => mount(equipment('pcc'), 160, -111, 1.34));
  part('control', () => mount(controlArt(2), -6, -125, 1));
  part('weigh', () => {
    // Open hopper and tapered outlet over the belt.
    for (const x of [-242, -138])
      for (const y of [-3, 91]) {
        block(x - 6, y - 4, 0, 21, 16, 5);
        block(x, y, 5, 9, 8, 177, side, rim);
      }
    path(
      [
        [-252, -12, 183],
        [-252, 110, 183],
        [-207, 73, 104],
        [-207, 23, 104],
      ],
      side,
    );
    path(
      [
        [-252, 110, 183],
        [-119, 110, 183],
        [-161, 73, 104],
        [-207, 73, 104],
      ],
      wash,
    );
    block(-207, 23, 94, 46, 50, 10, face, lit);
    block(-254, -13, 183, 137, 124, 65, wash);
    for (let z of [186, 240]) block(-257, -16, z, 143, 130, 5, face, lit);
    block(-260, -19, 248, 149, 136, 6);
    path(
      [
        [-252, -11, 254],
        [-119, -11, 254],
        [-119, 109, 254],
        [-252, 109, 254],
      ],
      side,
      rim,
    );
    for (let i = 0; i < 5; i++) {
      const x = -244 + i * 27;
      line([x, -9, 254], [x, 109, 254]);
    }
    for (let i = 0; i < 4; i++) line([-251, 7 + i * 27, 254], [-119, 7 + i * 27, 254]);
    for (const x of [-240, -190, -140]) line([x, 111, 192], [x, 111, 239], lit, 2);
    block(-269, 8, 53, 328, 80, 13);
    block(-266, 11, 66, 322, 74, 16, side);
    for (let i = 0; i < 22; i++)
      path(
        circ(5.6, 20).map(({ u, v }) => [-259 + i * 14.6 + u, 85, 74 + v]),
        top,
        rim,
      );
    block(-268, 10, 82, 326, 76, 6, face, lit);
    for (let x = -260; x < 58; x += 11) line([x, 12, 88], [x, 84, 88], rim);
    path(
      [
        [-181, 49, 90],
        [51, 49, 90],
      ],
      null,
      lit,
      4,
      'j-material',
    );
    for (let x of [-252, -122, 22]) {
      block(x - 6, 91, 0, 27, 19, 6);
      block(x, 91, 6, 13, 12, 56, side);
      block(x - 4, 90, 57, 20, 14, 9, wash, lit);
    }
    for (const x of [-238, -108]) line([x, 98, 8], [x + 110, 98, 54], rim, 3);
    block(-138, 91, 30, 44, 24, 20, wash, lit);
    line([-134, 115, 39], [-98, 115, 39], lit, 2);
  });
  part('power', () => {
    // Drive housing and ribbed motor on the near side of the conveyor.
    block(-19, 87, 0, 77, 55, 9);
    block(-12, 95, 9, 60, 39, 22);
    for (let y = 88; y <= 131; y += 6) {
      path(
        circ(22, 36).map(({ u, v }) => [19 + u, y, 41 + v]),
        side,
        rim,
        1.7,
      );
    }
    for (const r of [21, 16, 7])
      path(
        circ(r, 36).map(({ u, v }) => [19 + u, 136, 41 + v]),
        face,
        lit,
      );
    block(8, 100, 61, 22, 21, 9);
  });
  part('control', () => mount(controlArt(3), 204, 92, 1.03));
  return '<svg viewBox="0 0 800 490" aria-hidden="true" focusable="false">' + art + '</svg>';
}
