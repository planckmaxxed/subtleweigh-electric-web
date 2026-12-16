import { Cam, proj, circ, poly, open } from './geometry.js';

// One projection and common mounting plane keep the five drawings to scale.
const camera = Cam(-29, 0.39, 1);
camera.ox = 120;
camera.oy = 178;
const P = proj(camera);
const face = 'var(--face)',
  topInk = 'var(--top)',
  side = 'var(--side)',
  edge = 'var(--rim)',
  lit = 'var(--accent)';

export function equipment(kind) {
  let markup = '';
  function path(points, fill = 'none', stroke = 'var(--stroke)', width = 1.05, closed = true) {
    markup +=
      '<path d="' +
      (closed ? poly : open)(points.map((q) => P(...q))) +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      width +
      '"/>';
  }
  const line = (a, b, color = edge, width = 0.9) => path([a, b], 'none', color, width, false);
  const loop = (x, y, z, r, axis = 'z', ry = r) =>
    circ(r, 48).map(({ u, v }) =>
      axis === 'x'
        ? [x, y + u, z + (v * ry) / r]
        : axis === 'y'
          ? [x + u, y, z + (v * ry) / r]
          : [x + u, y + (v * ry) / r, z],
    );
  function box(x, y, z, w, d, h, col = face, ink = 'var(--stroke)', width = 1.05) {
    let X = x + w,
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
      ink,
      width,
    );
    path(
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      col,
      ink,
      width,
    );
    path(
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      topInk,
      ink,
      width,
    );
  }
  function rect(x, y, z, w, h, col = side, ink = edge, t = 0.95) {
    path(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y, z + h],
        [x, y, z + h],
      ],
      col,
      ink,
      t,
    );
  }
  function tube(x, y, z, r, len, axis, ink = 'var(--stroke)', col = face) {
    const a = loop(x, y, z, r, axis),
      b = loop(x + (axis === 'x' ? -len : 0), y + (axis === 'y' ? len : 0), z + (axis === 'z' ? len : 0), r, axis);
    let start = 0,
      end = 0,
      min = 1e9,
      max = -1e9;
    a.forEach((p, j) => {
      const [X, Y] = P(...p),
        [x1, y1] = P(...a[0]),
        [x2, y2] = P(...b[0]),
        v = (X - x1) * (y2 - y1) - (Y - y1) * (x2 - x1);
      if (v < min) {
        min = v;
        start = j;
      }
      if (v > max) {
        max = v;
        end = j;
      }
    });
    path(a, col, ink);
    path([a[start], a[end], b[end], b[start]], col, 'none');
    for (const k of [start, end]) line(a[k], b[k], ink, 1.05);
    path(b, col, ink);
  }
  const lamp = (x, y, z, r = 1.7) => path(loop(x, y, z, r, 'y'), lit, lit, 0.55);
  function vents(x, y, z, w, count = 4) {
    for (let i = 0; i < count; i++) line([x, y, z + i * 3], [x + w, y, z + i * 3], edge, 1);
  }
  function meter(x, y, z, w) {
    rect(x, y, z, w, 14, side, 'var(--stroke)');
    rect(x + 2, y, z + 4, w - 4, 8, 'var(--wash)', lit, 0.85);
    for (let i = 0; i < 3; i++) lamp(x + 3 + i * 3, y, z + 2, 0.58);
    line([x + 5, y, z + 8], [x + w - 5, y, z + 8], lit);
  }
  function transformer() {
    for (const x of [-50, 30]) box(x, -34, 0, 14, 68, 9);
    box(-59, -28, 9, 118, 56, 76);
    for (let i = 0; i < 8; i++) box(-70, 19 - 6 * i, 14, 10, 2.6, 63, face, edge);
    for (let i = 0; i < 16; i++) box(50 - i * 6.7, 28, 16, 2, 10, 60, side, edge, 0.9);
    box(-62, -31, 85, 124, 62, 5);
    for (const x of [40, 0, -40]) {
      tube(x, -12, 90, 8, 4, 'z');
      tube(x, -12, 94, 4, 30, 'z');
      for (let k = 0; k < 5; k++) tube(x, -12, 96 + k * 5, 7, 2, 'z', edge);
      tube(x, -12, 124, 3, 6, 'z', lit);
    }
    for (const x of [39, 13, -13, -39]) {
      tube(x, 18, 90, 6, 3, 'z');
      tube(x, 18, 93, 3, 13, 'z');
      for (let k = 0; k < 3; k++) tube(x, 18, 95 + 4 * k, 5, 1.6, 'z', edge);
      tube(x, 18, 106, 2, 3, 'z', lit);
    }
    rect(-18, 38, 39, 36, 16, face);
    vents(-13, 38, 43, 26, 3);
  }
  function pcc() {
    box(-72, -26, 0, 144, 52, 6, side);
    box(-72, -26, 6, 144, 52, 126);
    for (let j = 0; j < 3; j++) {
      const x = -72 + j * 48;
      rect(x + 1, 26, 7, 46, 122, face, 'var(--stroke)');
      rect(x + 3, 26, 102, 42, 24, side);
      meter(x + 7, 26, 107, 18);
      for (const dx of [30, 35, 40]) lamp(x + dx, 26, 115, 1.35);
      line([x + 1, 26, 97], [x + 47, 26, 97], lit, 2);
      if (j < 2) line([x + 47, 26, 97], [x + 49, 26, 97], lit, 2);
      if (j === 0) {
        rect(x + 9, 26, 48, 29, 34, side);
        box(x + 12, 26, 51, 23, 4, 28, face);
        rect(x + 16, 30, 65, 15, 9, side, edge);
        lamp(x + 18, 30, 58);
        lamp(x + 24, 30, 58);
        vents(x + 10, 26, 17, 26);
      } else {
        for (let z of [11, 39, 67]) {
          rect(x + 3, 26, z, 42, 26, face);
          rect(x + 12, 26, z + 6, 18, 14, side);
          line([x + 16, 26, z + 13], [x + 26, 26, z + 13], lit, 1.4);
          lamp(x + 37, 26, z + 18, 1.1);
        }
      }
    }
    vents(-63, 26, 86, 28, 3);
    for (let z of [18, 106]) for (let j = 0; j < 4; j++) line([-72, -16, z + j * 3], [-72, 14, z + j * 3], edge);
  }
  function motor() {
    box(-61, -41, 0, 72, 43, 6);
    box(-61, -41, 6, 72, 43, 116);
    rect(-58, 2, 9, 66, 110, face);
    meter(-48, 2, 93, 26);
    for (let x of [-15, -8, -1]) lamp(x, 2, 100);
    rect(-45, 2, 36, 37, 47, side);
    rect(-39, 2, 61, 25, 13, face, lit);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) lamp(-34 + 8 * i, 2, 44 + j * 8, 1.9);
    vents(-41, 2, 16, 32);
    path(
      [
        [3, 2, 13],
        [3, 14, 4],
        [21, 23, 4],
        [21, 23, 26],
      ],
      'none',
      lit,
      1.7,
      false,
    );
    box(-16, 8, 0, 75, 33, 5);
    tube(65, 24, 30, 23, 12, 'x');
    tube(53, 24, 30, 25, 60, 'x');
    for (let k = 0; k < 8; k++) tube(52 - 7 * k, 24, 30, 27, 2, 'x', edge);
    tube(-7, 24, 30, 26, 6, 'x');
    path(loop(-13, 24, 30, 20, 'x'), side, edge);
    tube(-13, 24, 30, 10, 6, 'x');
    tube(-19, 24, 30, 5, 19, 'x', lit);
    box(11, 13, 54, 25, 22, 10, side);
  }
  function lighting() {
    box(-72, -36, 0, 79, 30, 103);
    rect(-68, -6, 5, 71, 94, side);
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 7; i++) {
        let x = -10 - i * 9,
          z = 11 + 29 * j;
        box(x, -6, z, 8, 6, 21, face, edge, 0.86);
        rect(x + 1, 0, z + 6, 6, 7, side, edge, 0.75);
        line([x + 2, 0, z + 10], [x + 6, 0, z + 10], lit, 1.4);
        lamp(x + 4, 0, z + 17, 0.9);
      }
    }
    path(
      [
        [-32, 1, 6],
        [-32, 18, 2],
        [47, 18, 2],
      ],
      'none',
      lit,
      1.4,
      false,
    );
    tube(52, 21, 0, 13, 4, 'z');
    tube(52, 21, 4, 3, 111, 'z');
    box(19, 18, 113, 37, 6, 5);
    tube(20, 21, 101, 5, 13, 'z');
    tube(20, 21, 94, 14, 7, 'z');
    tube(20, 21, 90, 21, 4, 'z', lit, 'var(--wash)');
    for (let x of [-3, 19, 41]) {
      line([x, 21, 81], [x + (x - 19) * 0.45, 21, 59], lit, 1.4);
    }
  }
  function apfc() {
    box(-65, -32, 0, 130, 48, 122, side);
    rect(-61, 16, 4, 122, 114, face);
    rect(-59, 16, 86, 118, 30, side);
    meter(-49, 16, 94, 27);
    for (let j = 0; j < 5; j++) lamp(-8 + j * 10, 16, 100, 2);
    for (let z of [6, 46]) {
      box(-61, 16, z, 122, 28, 3, face);
      for (const x of [43, 14, -14, -43]) {
        tube(x, 30, z + 3, 11, 26, 'z');
        tube(x, 30, z + 29, 11, 2, 'z', lit);
        tube(x - 3.5, 30, z + 31, 1.4, 4, 'z', edge);
        tube(x + 3.5, 30, z + 31, 1.4, 4, 'z', edge);
        line([x - 3.5, 30, z + 35], [x - 3.5, 16, z + 38], lit, 0.85);
      }
    }
    for (let j = 0; j < 7; j++) line([-65, -21, 79 + j * 3], [-65, 6, 79 + j * 3], edge, 1);
  }
  box(-80, -46, -8, 160, 92, 8, side, 'currentColor', 1.28);
  line([-80, 46, -4], [80, 46, -4], 'currentColor');
  for (let i = 0; i < 3; i++) line([-73 + i * 5, 46, -2], [-71 + i * 5, 46, -2], lit, 1.5);
  ({ transformer, pcc, motor, lighting, apfc })[kind]();
  return '<svg aria-hidden="true" viewBox="0 0 240 238"><g>' + markup + '</g></svg>';
}
