import { Cam, proj, poly, open, circ } from './geometry.js';

// Isometric concepts, not dimensional fabrication drawings.
function drawBusbars(view) {
  const joint = view === 2;
  const cam = joint ? Cam(-59, 0.35, 1.1) : Cam(-42, 0.34, 1.05);
  cam.ox = 280;
  cam.oy = 165;
  if (view === 1) cam.ox -= 19;
  const project = proj(cam);
  // Local axes run down the conductors, across the phases and out towards the viewer.
  const P = (x, y, z) => project(-y, joint ? z : z - 60, -x);
  const ink = 'var(--bb-line)',
    rim = 'var(--bb-rim)',
    accent = 'var(--bb-accent)',
    base = 'var(--bb-face)',
    side = 'var(--bb-side)',
    top = 'var(--bb-top)';
  let s = '';
  function path(d, fill = 'none', stroke = ink, weight = 1.12, cls = '') {
    s +=
      '<path class="' +
      cls +
      '" d="' +
      d +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      weight +
      '" fill-rule="evenodd"/>';
  }
  const ring = (x, y, z, r, n = 40) => circ(r, n).map(({ u, v }) => P(x + u, y + v, z));
  const line = (a, b, color = rim, w = 0.9, cls = '') => path(open([P(...a), P(...b)]), 'none', color, w, cls);
  function box(x, y, z, w, d, h, material = '', holes = []) {
    const X = x + w,
      Y = y + d,
      Z = z + h;
    const copper = material === 'copper',
      support = material === 'support';
    const stroke = copper ? 'var(--bb-cu)' : support ? accent : ink;
    path(poly([P(x, y, z), P(x, Y, z), P(x, Y, Z), P(x, y, Z)]), copper ? 'var(--bb-end)' : side, stroke);
    path(poly([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)]), copper ? 'var(--bb-cu-side)' : base, stroke);
    let lid = poly([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)]);
    for (const [u, v, r] of holes) lid += poly(ring(u, v, Z, r));
    path(lid, copper ? 'var(--bb-cu-top)' : support ? 'var(--bb-wash)' : top, stroke, 1.35);
  }
  function cylinder(x, y, z, r, h, n = 40, inner = 0, stroke = ink) {
    const a = ring(x, y, z, r, n),
      b = ring(x, y, z + h, r, n);
    // Measure across the projected axis to find the two silhouette edges.
    const dx = b[0][0] - a[0][0],
      dy = b[0][1] - a[0][1];
    const across = ([u, v]) => dx * v - dy * u;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (across(a[i]) > across(a[j]))
        path(poly([a[i], a[j], b[j], b[i]]), n === 6 && i === 2 ? side : base, n === 6 ? stroke : base, 1);
    }
    // Follow the visible lower arc from the right to the left tangent.
    const right = a.indexOf(a.reduce((p, q) => (across(p) > across(q) ? p : q))),
      left = a.indexOf(a.reduce((p, q) => (across(p) < across(q) ? p : q)));
    const arc = [b[right], a[right]];
    for (let i = right; i !== left; ) {
      i = (i + 1) % n;
      arc.push(a[i]);
    }
    path(open([...arc, b[left]]), 'none', stroke, 1);
    path(poly(b) + (inner ? poly(ring(x, y, z + h, inner)) : ''), top, stroke, 1.17);
  }
  function callout(point, x, y, text, bend = 0.52) {
    const [a, b] = P(...point),
      left = x < a;
    const elbow = x + (a - x) * bend;
    path(
      open([
        [a, b],
        [elbow, y],
        [x, y],
      ]),
      'none',
      accent,
      1.1,
    );
    s +=
      '<circle cx="' +
      a +
      '" cy="' +
      b +
      '" r="3" fill="' +
      accent +
      '"/><text x="' +
      x +
      '" y="' +
      (y > b + 10 ? y + 20 : y - 8) +
      '" text-anchor="' +
      (left ? 'start' : 'end') +
      '">' +
      text +
      '</text>';
  }
  function movable(z, draw) {
    const origin = P(0, 0, 0),
      end = P(0, 0, z);
    s += `<g class="bb-piece" style="--slide:${end[0] - origin[0]}px;--rise:${end[1] - origin[1]}px">`;
    draw();
    s += '</g>';
  }
  if (!joint) {
    const supports = view === 1;
    const material = supports ? 'support' : '';
    const stroke = supports ? accent : ink;
    const stations = [49, -49];
    const phases = [-126, 0, 126];
    const lift = supports ? 65 : 0;
    // Each saddle widens at the rail and frames a single edge of the bar.
    function saddle(x, y, frontClamp, sign) {
      const z = frontClamp ? 101 : 19;
      const tip = z + (frontClamp ? -14 : 14);

      const a = y + sign * 7,
        b = y + sign * 29,
        c = y + sign * 17;
      const edge = (u) => [P(u, a, z), P(u, a, tip), P(u, c, tip), P(u, b, z)];
      const front = edge(x - 14),
        back = edge(x + 14);
      path(poly([front[1], front[2], back[2], back[1]]), top, stroke);
      const l = sign > 0 ? 2 : 0;
      path(poly([front[l], front[l + 1], back[l + 1], back[l]]), base, stroke);
      path(poly(front), supports ? 'var(--bb-wash)' : side, stroke);
    }
    function post(x, y) {
      cylinder(x, y, 19, 7, 82, 12, 0, stroke);
      if (supports) line([x, y, 101], [x, y, 101 + lift], accent, 1, 'bb-axis');
    }
    for (const x of stations) {
      box(x - 21, -180, 0, 42, 360, 8);
      line([x - 21, -176, 4], [x - 21, 176, 4]);
      box(x - 16, -169, 8, 32, 338, 11, material);
      post(x, -157);
    }
    for (const y of phases) {
      for (const x of stations) saddle(x, y, false, -1);
      // Punched ends on the broad face of each edgewise conductor.
      const face = (x, z) => P(x, y + 7, z);
      const cu = 'var(--bb-cu)';
      path(poly([P(-114, y - 7, 19), face(-114, 19), face(-114, 101), P(-114, y - 7, 101)]), 'var(--bb-end)', cu);
      path(
        poly([P(-114, y - 7, 101), P(114, y - 7, 101), face(114, 101), face(-114, 101)]),
        'var(--bb-cu-top)',
        cu,
      );
      path(poly([face(-114, 19), face(114, 19), face(114, 101), face(-114, 101)]), 'var(--bb-cu-side)', cu, 1.3);
      for (const end of [-97, 97]) {
        path(poly(circ(7, 32).map(({ u, v }) => face(end + u, 60 + v))), side, cu);
      }
      if (!supports) {
        const d = open([face(-82, 60), face(82, 60)]);
        path(d, 'none', cu, 0.85);
        path(d, 'none', 'var(--bb-pulse)', 3.5, 'bb-charge');
      }
      for (const x of stations) saddle(x, y, false, 1);
    }
    for (const x of stations) {
      post(x, 157);
      movable(lift, () => {
        for (const y of phases) {
          saddle(x, y, true, -1);
          saddle(x, y, true, 1);
        }
        box(x - 16, -169, 101, 32, 338, 11, material);
        for (const y of phases) {
          for (const offset of [-5, 0, 5]) line([x - 10, y + offset, 112], [x + 10, y + offset, 112], stroke, 1);
        }
        for (const y of [-157, 157]) {
          cylinder(x, y, 112, 10, 2, 24);
          cylinder(x, y, 114, 7, 6, 6);
        }
      });
    }
    if (!supports) {
      callout([-98, -126, 101], 546, 40, 'Copper bars', 0.6);
      callout([-114, 126, 60], 14, 36, 'Cross-section', 0.62);
    } else {
      s += '<g class="bb-labels">';
      callout([-49, -38, 177], 545, 53, 'Front clamp');
      callout([-63, 140, 24], 15, 43, 'Insulating saddle', 0.54);
      callout([49, 179, 6], 16, 298, 'Support rail');
      s += '</g>';
    }
  } else {
    line([0, 0, -196], [0, 0, 196], accent, 1.1, 'bb-axis');
    movable(-146, () => cylinder(0, 0, -36, 22, 20, 6, 10));
    // Draw the shank behind the plates so the mating faces hide it when closed.
    movable(151, () => {
      cylinder(0, 0, -38, 9, 54);
      for (let z = -36; z < -11; z += 3) path(open(ring(0, 0, z, 9).slice(3, 24)), 'none', rim, 0.8);
    });
    movable(-94, () => cylinder(0, 0, -16, 26, 5, 48, 11));
    movable(-28, () => box(-127, -43, -11, 173, 86, 11, 'copper', [[0, 0, 12]]));
    movable(28, () => box(-46, -43, 0, 173, 86, 11, 'copper', [[0, 0, 12]]));
    movable(72, () => cylinder(0, 0, 11, 26, 5, 48, 11));
    movable(151, () => {
      cylinder(0, 0, 16, 22, 17, 6);
      path(poly(ring(0, 0, 33, 12, 6)), 'none', rim, 0.9);
    });
    s += '<g class="bb-labels">';
    callout([0, 0, 172], 510, 135, 'Bolt');
    callout([0, 21, 86], 502, 256, 'Washer');
    callout([22, 23, -28], 63, 245, 'Contact faces');
    callout([0, 0, -172], 40, 73, 'Nut');
    s += '</g>';
  }
  return s;
}

function busbarExplorer(section) {
  const grid = section.querySelector('.busbar-feature-grid');
  const articles = [...section.querySelectorAll('.busbar-principles article')];
  const photo = section.querySelector('[data-photo-gallery]');
  const copy = section.querySelector('.busbar-feature-copy');
  const wrap = section.querySelector('.wrap');
  const details = [
    [
      'Copper conductors',
      'The three copper bars stand vertically with their broad faces parallel. The cross-section of each bar depends on the current it carries and the permitted temperature rise.',
      'Trace current',
    ],
    [
      'Insulating supports',
      'Each copper bar sits in its own insulating saddle. The clamps hold the bars apart as short-circuit forces push or pull them sideways.',
      'Open clamps',
    ],
    [
      'Bolted connection',
      'Flat contact faces, aligned holes and controlled tightening help maintain contact across the joint.',
      'Explode joint',
    ],
  ];
  const diagrams = details.map((_, i) => drawBusbars(i));
  const tabs = document.createElement('div');
  tabs.className = 'bb-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Busbar details');
  tabs.innerHTML = articles
    .map(
      (article, i) =>
        '<button type="button" role="tab" id="bb-tab-' +
        i +
        '" aria-controls="bb-panel"><span>0' +
        (i + 1) +
        '</span>' +
        article.querySelector('h3').textContent.replace(/\.$/, '') +
        '</button>',
    )
    .join('');
  const buttons = [...tabs.children];
  const panel = document.createElement('div');
  panel.className = 'bb-panel';
  panel.id = 'bb-panel';
  panel.setAttribute('role', 'tabpanel');
  panel.innerHTML =
    '<svg viewBox="0 0 560 330" role="img" class="bb-art"></svg><div class="bb-info"><span></span><button type="button" class="bb-action"></button></div><p></p>';
  const svg = panel.querySelector('svg'),
    action = panel.querySelector('button');
  let active = 0;
  function expand(value) {
    panel.classList.toggle('bb-open', value);
    action.textContent = value ? (active === 1 ? 'Close clamps' : 'Assemble joint') : details[active][2];
  }
  function select(i, transition = true) {
    active = i;
    buttons.forEach((b, j) => {
      b.setAttribute('aria-selected', String(j === i));
      b.tabIndex = i === j ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', buttons[i].id);
    panel.querySelector('span').textContent = details[i][0];
    panel.querySelector('p').textContent = details[i][1];
    svg.setAttribute('aria-label', details[i][0] + ' · conceptual illustration');
    panel.classList.remove('bb-open');
    svg.innerHTML = diagrams[i];
    // Commit the assembled position before transitioning to the exploded view.
    if (i && transition) svg.getBoundingClientRect();
    expand(i !== 0);
  }
  action.onclick = () => {
    if (active) expand(!panel.classList.contains('bb-open'));
    else
      for (const pulse of svg.querySelectorAll('.bb-charge')) {
        pulse.getAnimations().forEach((a) => {
          a.currentTime = 0;
          a.play();
        });
      }
  };
  buttons.forEach((b, i) => {
    b.onclick = () => select(i);
    b.onkeydown = (e) => {
      const next = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      e.stopPropagation();
      buttons[next].focus();
      select(next);
    };
  });
  select(0, false);
  const intro = document.createElement('div');
  intro.className = 'bb-header';
  intro.innerHTML =
    '<div><p class="eyebrow">Busbar engineering</p><h2 id="busbar-feature-title">The spine of <span>the panel.</span></h2></div>';
  intro.append(copy.querySelector('a'));
  const workshop = document.createElement('div');
  workshop.className = 'bb-workshop';
  const caption = document.createElement('p');
  caption.textContent = 'We cut, punch, bend and sleeve copper busbars in our workshop.';
  photo.replaceWith(workshop);
  workshop.append(photo, caption);
  copy.remove();
  section.querySelector('.busbar-principles').remove();
  section.classList.add('bb-explorer');
  wrap.prepend(intro, tabs);
  grid.append(panel);
  // Keep arrow navigation. Pause the existing carousel once its controls are ready.
  function pausePhoto() {
    if (!photo.dataset.rotationState) return false;
    if (photo.dataset.rotationState !== 'paused') photo.querySelector('.photo-playback').click();
    return true;
  }
  if (!pausePhoto()) {
    const watch = new MutationObserver(() => {
      if (pausePhoto()) watch.disconnect();
    });
    watch.observe(photo, { attributes: true, attributeFilter: ['data-rotation-state'] });
  }
}
const busbars = document.querySelector('.panels-page #busbars');
if (busbars) busbarExplorer(busbars);
