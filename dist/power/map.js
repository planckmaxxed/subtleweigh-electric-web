import { equipment } from './equipment.js';
import { tween, tval, tset, tdone, setReducedMotion } from './geometry.js';

const devices = [
  [
    'transformer',
    '01 / Source',
    'Incoming supply',
    'Transformer secondary and LV incomer.',
    'The transformer feeds the LV incomer. The upstream switchgear depends on the plant supply.',
    [['Switchboard systems', '#systems']],
  ],
  [
    'pcc',
    '02 / Distribution',
    'PCC',
    'Main busbars, protection and outgoing feeders.',
    'The power control centre distributes incoming power across the main busbars to outgoing feeders.',
    [
      ['PCC specifications', 'panels.html#pcc'],
      ['Busbars', 'panels.html#busbars'],
    ],
  ],
  [
    'motor',
    '03 / Motors',
    'MCC & VFD',
    'Starters or drives supply the plant motors.',
    'Conventional or intelligent MCCs control motor starters. A VFD adjusts speed to match process demand.',
    [
      ['MCC panels', 'panels.html#mcc'],
      ['VFD panels', 'panels.html#vfd'],
    ],
  ],
  [
    'lighting',
    '04 / Auxiliary',
    'Distribution boards',
    'Lighting and auxiliary circuits serve plant areas.',
    'Each board divides a feeder into smaller circuits for lighting and auxiliary equipment across the plant.',
    [['Discuss boards', 'contact.html?area=Power&product=Distribution%20boards']],
  ],
  [
    'apfc',
    '05 / Compensation',
    'APFC bank',
    'Switched capacitor stages correct power factor.',
    'Contactor or thyristor switching brings capacitor stages online in parallel with the loads as demand changes.',
    [['APFC options', 'panels.html#apfc']],
  ],
];

function mount(section) {
  const fallback = section.querySelector('.dist-tree');
  const figure = document.createElement('figure');
  figure.className = 'power-map';
  figure.innerHTML = `
 <div class="pm-grid" role="group" aria-label="Explore the electrical distribution paths">
   <svg class="pm-links" aria-hidden="true"></svg>
   ${devices
     .map(
       ([kind, role, title, description]) => `
   <button class="pm-unit" type="button" aria-pressed="false">
    ${equipment(kind)}<span class="pm-role">${role}</span>
    <span class="pm-title">${title}</span><span class="pm-desc">${description}</span>
   </button>`,
     )
     .join('')}
 </div>
 <figcaption class="pm-caption">
   <button class="pm-play" type="button"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 3L16 10L5 17Z"/></svg><span>Trace power</span></button>
   <p role="status" aria-atomic="true"></p>
   <div class="pm-products"></div>
 </figcaption>`;
  const units = [...figure.querySelectorAll('.pm-unit')];
  const grid = figure.querySelector('.pm-grid');
  const links = figure.querySelector('.pm-links');
  const play = figure.querySelector('.pm-play');
  const status = figure.querySelector('p');
  const products = figure.querySelector('.pm-products');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  setReducedMotion(motion.matches);
  motion.addEventListener('change', (e) => setReducedMotion(e.matches));
  const lifts = units.map(() => tween(0, 480));
  const routes = units.map(() => tween(0, 650));
  let raf,
    timer,
    running = false,
    selection = -1;

  // Keep the shared bus distinct from its three outgoing feeders at every size.
  // Coordinates use the rendered boxes so they also work with the site's desktop zoom.
  function layout() {
    const bounds = grid.getBoundingClientRect();
    if (!bounds.width) return;
    const points = units.map((button) => {
      const r = button.querySelector('svg').getBoundingClientRect();
      return { x: r.left + r.width / 2 - bounds.left, y: r.top - bounds.top, w: r.width, h: r.height };
    });
    const [a, b, c, d, e] = points,
      stacked = c.y > b.y + 1;
    const supply = a.y + a.h * 0.76,
      bus = stacked ? c.y - 8 : a.y + 7;
    const start = stacked ? bounds.width - 5 : (b.x + c.x) / 2;
    const paths = [
      `M${a.x} ${supply}H${b.x}`,
      `M${b.x} ${supply}H${start}V${bus}`,
      ...[c, d, e].map((p) => `M${start} ${bus}H${p.x}V${p.y + p.h * 0.158}`),
    ];
    const arrow = (x, y, down) =>
      `<path class="pm-arrow" d="M${x} ${y}${down ? 'l-4 -5m4 5 4 -5' : 'l-5 -4m5 4 -5 4'}"/>`;
    links.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    links.innerHTML = `<path class="pm-wire" d="${paths.slice(0, 2).join(' ')} M${start} ${bus}H${stacked ? c.x : e.x} ${[c, d, e].map((p) => 'M' + p.x + ' ' + bus + 'V' + (p.y + p.h * 0.158)).join(' ')}"/>
     ${paths.map((d, i) => `<path class="pm-live" data-route="${i}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="${d}"/>`).join('')}
     ${arrow((a.x + b.x) / 2 + 2, supply, false)}
     ${[c, d, e].map((p) => `<circle class="pm-tap" cx="${p.x}" cy="${bus}" r="3"/>` + arrow(p.x, p.y + p.h * 0.158, true)).join('')}`;
    draw(performance.now());
  }
  function draw(now) {
    cancelAnimationFrame(raf);
    lifts.forEach((lift, i) =>
      units[i].querySelector('g').setAttribute('transform', 'translate(0 ' + -9 * tval(lift, now) + ')'),
    );
    links
      .querySelectorAll('.pm-live')
      .forEach((path, i) => path.setAttribute('stroke-dashoffset', 1 - tval(routes[i], now)));
    if ([...lifts, ...routes].some((t) => !tdone(t, now))) raf = requestAnimationFrame(draw);
  }
  function select(index) {
    const now = performance.now();
    const fromStart = selection < 1;
    const delays = fromStart ? [0, 180, 340, 340, 340] : [0, 0, 100, 100, 100];
    selection = index;
    units.forEach((button, i) => {
      const active = i === index;
      button.setAttribute('aria-pressed', active);
      button.classList.toggle('pm-fed', active || (i < 2 && index > i));

      tset(lifts[i], active ? 1 : 0, now, 0);
      // Index 0 is the incomer link. Index 1 is the riser to the branch bus.
      const connected = i < 2 ? index > i : active;
      tset(routes[i], connected ? 1 : 0, now, connected ? delays[i] : 0);
    });
    const [, , title, , description, destinations] = devices[index];
    status.innerHTML = '<strong>' + title + '</strong> ' + description;
    products.replaceChildren(
      ...destinations.map(([label, url]) => {
        const link = document.createElement('a');
        link.className = 'pw-link';
        link.href = url;
        link.textContent = label + ' ↗';
        return link;
      }),
    );
    draw(now);
  }
  function stop() {
    clearTimeout(timer);
    running = false;
    play.querySelector('span').textContent = 'Trace power';
    play.querySelector('path').setAttribute('d', 'M5 3L16 10L5 17Z');
  }
  function trace(index) {
    select(index);
    timer = setTimeout(
      () => (index < devices.length - 1 ? trace(index + 1) : stop()),
      index === 0 ? 3600 : 5000,
    );
  }
  play.onclick = () => {
    if (running) {
      stop();
      return;
    }
    running = true;
    play.querySelector('span').textContent = 'Stop trace';
    play.querySelector('path').setAttribute('d', 'M5 5H15V15H5Z');
    trace(0);
  };
  units.forEach((button, i) => {
    button.onclick = () => {
      stop();
      select(i);
    };
    button.onkeydown = (e) => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      const dir = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1;
      const next = (i + dir + units.length) % units.length;
      units[next].focus();
      stop();
      select(next);
    };
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) stop();
  }).observe(figure);
  products.addEventListener('focusin', stop);
  products.addEventListener('pointerenter', stop);
  fallback.replaceWith(figure);
  section.classList.add('with-power-map');
  new ResizeObserver(layout).observe(grid);
  window.addEventListener('resize', layout);
  layout();
  select(1);
}
const section = document.querySelector('#overview');
if (section?.querySelector('.dist-tree')) mount(section);
