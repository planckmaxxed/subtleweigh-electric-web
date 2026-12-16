import { Cam, proj, circ, poly, open } from '../power/geometry.js';
const camera = Cam(-29, 0.39, 1);
camera.ox = 120;
camera.oy = 178;
const P = proj(camera),
  face = 'var(--face)',
  topInk = 'var(--top)',
  side = 'var(--side)',
  edge = 'var(--rim)',
  lit = 'var(--accent)';
export function controlArt(i) {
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
  function meter() {
    for (const x of [-43, 27]) {
      box(x, -22, 0, 15, 44, 5);
      box(x + 3, -12, 5, 9, 24, 23, side);
    }
    tube(86, 0, 34, 16, 31, 'x');
    for (const x of [61, 54]) tube(x, 0, 34, 27, 5, 'x');
    tube(49, 0, 34, 21, 18, 'x');
    tube(32, 0, 34, 28, 64, 'x');
    for (const x of [29, 23, -22, -28]) tube(x, 0, 34, 29, 2, 'x', edge);
    tube(-31, 0, 34, 21, 18, 'x');
    for (const x of [-48, -55]) tube(x, 0, 34, 27, 5, 'x');
    for (let j = 0; j < 10; j++) {
      let a = (j * Math.PI) / 5;
      path(loop(-60, 22 * Math.cos(a), 34 + 22 * Math.sin(a), 1.5, 'x'), side, edge, 0.85);
    }
    tube(-60, 0, 34, 16, 26, 'x');
    path(loop(-86, 0, 34, 13, 'x'), side);
    path(loop(-86, 0, 34, 9, 'x'), face, edge);
    tube(0, 0, 60, 11, 6, 'z');
    tube(0, 0, 66, 7, 17, 'z');
    tube(0, -18, 105, 22, 10, 'y');
    tube(0, -9, 105, 21, 22, 'y');
    tube(0, 13, 105, 23, 6, 'y');
    path(loop(0, 19, 105, 19, 'y'), side, lit, 1.3);
    rect(-13, 19, 101, 26, 11, 'var(--wash)', lit);
    for (let x of [-7, 0, 7]) path(loop(x, 19, 96, 1.25, 'y'), lit, 'none');
    for (let [x, segments] of [
      [-10, [1, 2]],
      [-4, [0, 1, 6, 4, 3]],
      [4, [0, 1, 6, 4, 3]],
    ]) {
      const points = [
        [x, 110],
        [x + 4, 110],
        [x + 4, 106.5],
        [x + 4, 103],
        [x, 103],
        [x, 106.5],
      ];
      for (let j of segments) {
        const [a, b] = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 0],
          [5, 2],
        ][j];
        line([points[a][0], 19, points[a][1]], [points[b][0], 19, points[b][1]], lit, 0.88);
      }
    }
    path(loop(2, 19, 103, 0.6, 'y'), lit, 'none');
    tube(-20, -1, 101, 5, 9, 'x');
    tube(-28, -1, 101, 4, 5, 'x');
    for (let j = 0; j < 3; j++) line([-11 + j * 9, 28, 30], [-11 + j * 9, 28, 39], lit, 1.3);
  }
  function terminals() {
    box(-61, -21, 0, 122, 32, 124, side);
    rect(-56, 11, 5, 112, 114, face);
    box(-61, 10, 0, 5, 15, 124);
    box(56, 10, 0, 5, 15, 124);
    box(-56, 10, 0, 112, 15, 5);
    box(-56, 10, 119, 112, 15, 5);
    for (let z of [14, 49, 84]) {
      box(-49, 11, z + 2, 98, 6, 12, side, edge);
      for (let n = 10; n >= 0; n--) {
        let x = -43 + n * 8;
        const color = (i === 1 && n === 4) || n === 5 ? lit : edge;
        path(
          [
            [x + 3, 14, z + 15],
            [x + 3, 14, z + 21],
            [x + 9, 14, z + 25],
            [x + 9, 14, z + 30],
          ],
          'none',
          color,
          0.9,
          false,
        );
        box(x, 16, z, 7, 9, 17, n === 5 ? 'var(--wash)' : face, color, 0.9);
        for (let dz of [4, 13]) path(loop(x + 3.5, 25, z + dz, 1.55, 'y'), side, color, 0.8);
        line([x, 25, z + 8.5], [x + 7, 25, z + 8.5], color, 0.8);
      }
      box(-52, 13, z + 24, 104, 9, 5, side, edge, 0.95);
    }
    for (let j = 0; j < 8; j++) line([-61, -13, 12 + j * 4], [-61, 5, 12 + j * 4], edge, 1);
  }
  function plc() {
    box(-70, -16, 12, 140, 19, 78, side, edge);
    box(-68, -4, 0, 136, 20, 13, side);
    for (let n = 6; n >= 0; n--) {
      const x = n === 0 ? -67 : -36 + (n - 1) * 17,
        w = n === 0 ? 30 : 16;
      box(x, -19, 8, w, 42, 91, face);
      for (let j = 3; j < w - 1; j += 3.5) line([x + j, -13, 99], [x + j, 14, 99], edge, 1);
      rect(x + 2, 23, 64, w - 4, 31, side, edge, 0.8);
      line([x + 3, 23, 88], [x + w - 3, 23, 88], edge);
      for (let j = 0; j < 4; j++)
        for (let k = 0; k < 2; k++)
          path(loop(x + 5 + k * 5, 23, 83 - j * 5, 1.35, 'y'), (j + k + n) % 3 ? lit : edge, 'none');
      if (n === 0) {
        rect(x + 4, 23, 41, w - 8, 18, 'var(--wash)', lit);
        for (let j = 0; j < 3; j++) line([x + 8, 23, 45 + j * 4], [x + 18 - j * 2, 23, 45 + j * 4], lit, 1);
        for (let j = 0; j < 2; j++) rect(x + 5 + j * 11, 23, 18, 9, 12, side);
      } else {
        box(x + 2, 23, 13, w - 4, 4, 45, side, edge, 0.9);
        for (let j = 0; j < 7; j++) line([x + 5, 27, 18 + j * 5.6], [x + 11, 27, 18 + j * 5.6], edge, 1);
      }
    }
    for (let j = 0; j < 10; j++) line([-67, -12, 18 + j * 6], [-67, 15, 18 + j * 6], edge, 0.9);
  }
  function consoleDesk() {
    box(-38, -19, 1, 76, 30, 5);
    box(-7, -12, 6, 14, 12, 23);
    box(-68, -15, 27, 136, 12, 89);
    rect(-63, -3, 34, 126, 77, side, 'var(--stroke)');
    rect(-60, -3, 99, 120, 9, face, edge);
    for (let j = 0; j < 3; j++) path(loop(-55 + j * 5, -3, 103, 1.3, 'y'), lit, 'none');
    for (let j = 0; j < 5; j++) line([-57, -3, 42 + j * 12], [21, -3, 42 + j * 12], 'var(--rim)', 0.52);
    for (let j = 0; j < 7; j++) line([-56 + j * 12, -3, 42], [-56 + j * 12, -3, 91], edge, 0.45);
    path(
      [
        [-56, -3, 51],
        [-45, -3, 52],
        [-38, -3, 67],
        [-32, -3, 60],
        [-25, -3, 76],
        [-19, -3, 80],
        [-12, -3, 70],
        [-6, -3, 74],
        [0, -3, 65],
        [9, -3, 74],
        [20, -3, 74],
      ],
      'none',
      lit,
      2,
      false,
    );
    for (let j = 0; j < 3; j++) {
      rect(25, -3, 40 + j * 19, 31, 16, face);
      rect(29, -3, 44 + j * 19, 7 + j * 6, 3, lit, lit, 0.5);
      line([29, -3, 51 + j * 19], [45, -3, 51 + j * 19], edge);
    }
    path(loop(0, -3, 30, 1, 'y'), lit, 'none');
    box(-55, 19, 0, 89, 24, 4, side);
    for (let j = 0; j < 4; j++) line([-51, 21 + j * 5, 4], [30, 21 + j * 5, 4], edge, 0.8);
    for (let j = 0; j < 14; j++)
      line([-51 + j * 6, 21, 4], [-51 + j * 6, j > 3 && j < 10 ? 36 : 41, 4], edge, 0.85);
    tube(50, 29, 0, 8, 5, 'z', edge);
    line([50, 22, 5], [50, 29, 5], lit, 1.1);
  }
  function controller() {
    box(-53, -30, 0, 106, 60, 10);
    box(-50, -26, 10, 100, 52, 90);
    for (let j = 0; j < 9; j++) line([-50, -18, 60 + j * 3], [-50, 15, 60 + j * 3]);
    rect(-46, 26, 16, 92, 79, face);
    rect(-40, 26, 49, 80, 38, side, lit, 1.35);
    for (let j = 0; j < 4; j++) line([-35, 26, 54 + j * 9], [34, 26, 54 + j * 9], edge, 0.55);
    path(
      [
        [-35, 26, 53],
        [-29, 26, 56],
        [-23, 26, 70],
        [-17, 26, 65],
        [-9, 26, 76],
        [0, 26, 73],
        [6, 26, 77],
        [22, 26, 76],
        [34, 26, 76],
      ],
      'none',
      lit,
      2,
      false,
    );
    for (let j = 0; j < 5; j++) rect(-39 + 16 * j, 26, 26, 12, 11, j === 4 ? lit : side);
    for (let j = 0; j < 7; j++) line([-39 + 12 * j, -20, 100], [-39 + 12 * j, 13, 100]);
  }
  box(-83, -47, -9, 166, 94, 9, 'var(--side)', 'currentColor', 1.25);
  line([-83, 47, -4], [83, 47, -4], 'currentColor', 0.9);
  for (let n = 0; n < 3; n++) line([-75 + n * 5, 47, -2], [-73 + n * 5, 47, -2], lit, 1.4);

  [meter, controller, plc, consoleDesk, terminals][i]();
  return '<svg aria-hidden="true" viewBox="0 0 240 238">' + markup + '</svg>';
}
