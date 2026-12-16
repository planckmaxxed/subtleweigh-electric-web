import { themeMark } from './logo-themes.js?v=phases-3';

// The original mark has a common vertical axis. The S travels OVER the
// outside strokes of the W, UNDER its peak and behind both ends.
const [originalLight, currentFlow, cutting, routing] = [
  {name: 'Original flow', motion: 'original'},
  {
    name: 'Current flow', motion: 'loop', colors: ['#525d6a','#801d39','#d1d9e1','#f25773'],
    s: 'M89 23C68 5 9 5 9 31C9 59 89 45 89 75C89 103 32 104 11 82',
    w: 'M24 8L32 104L50 31L68 104L76 8',
    sWidth: 15, wWidth: 11, join: 'round', cap: 'round',
    peak: 'M32 104L50 31L68 104', crossings: 'M0 32H36V68H0Z M64 35H100V78H64Z'
  },
  {
    name: 'CNC cutting', motion: 'rail', colors: ['#404852','#80162e','#b9c2cd','#f05a68'],
    s: 'M98 18H11.5V53H88.5V88H2',
    w: 'M27 1V105H50V32M50 105H73V1',
    sWidth: 14, wWidth: 11, join: 'miter', cap: 'butt',
    crossings: 'M0 34H37V74H0Z M63 34H100V74H63Z'
  },
  {
    name: 'PCB routing', motion: 'circuit', colors: ['#4e5765','#912345','#dce3eb','#ee467b'],
    s: 'M97 22H26A16 16 0 0 0 26 54H74A18 18 0 0 1 74 90H3',
    w: 'M24 13L34 105L50 36L66 105L76 13',
    sWidth: 12, wWidth: 9, join: 'round', cap: 'butt',
    peak: 'M34 105L50 36L66 105', crossings: 'M0 34H36L37 72H0Z M64 34H100V72H63Z'
  }
];

// These IDs correspond to the page defaults in tools/identity.py.
const collection = [
  {number: 1, name: 'CAD drawing', scene: 'cad'},
  {number: 5, ...cutting},
  {number: 10, ...currentFlow},
  {number: 12, name: 'Three-phase power', scene: 'threePhase'},
  {number: 14, ...routing},
  {number: 25, ...originalLight}
];


// All of the process animation is drawn in the same grid as the two letters.
// Use unique paint IDs so an enlarged preview can run alongside the header.
function sheetMetal(id) {
  return `<g class="sw-process sw-plate">
    <linearGradient id="${id}-metal" x2="1" y2=".55">
      <stop stop-color="#63707d"/><stop offset=".26" stop-color="#d9dfe3"/>
      <stop offset=".56" stop-color="#939fa9"/><stop offset=".87" stop-color="#eff2f4"/>
      <stop offset="1" stop-color="#919da9"/>
    </linearGradient>
    <pattern id="${id}-grain" patternUnits="userSpaceOnUse" width="6" height="2">
      <path d="M0 1H6" stroke="#253645" stroke-opacity=".18" stroke-width=".55"/>
    </pattern>
    <rect x="-5" y="-3" width="110" height="118" rx="0" fill="url(#${id}-metal)" stroke="#98a4b2"/>
    <rect x="-5" y="-3" width="110" height="118" rx="0" fill="url(#${id}-grain)"/>
    ${[[2,4],[98,4],[2,108],[98,108]].map(([x,y]) =>
      `<circle cx="${x}" cy="${y}" r="2.8" fill="#37404a" stroke="#f4f5f7"/>`).join('')}
  </g>`;
}

function cutter(id, d) {
  return `<g class="sw-process sw-cutter" style="offset-path:path('${d}')">
    <radialGradient id="${id}-arc">
      <stop stop-color="white"/><stop offset=".22" stop-color="#fffbc7"/>
      <stop offset=".5" stop-color="#ffac23" stop-opacity=".9"/>
      <stop offset="1" stop-color="#ff5d00" stop-opacity="0"/>
    </radialGradient>
    <circle r="15" fill="url(#${id}-arc)"/>
    <g stroke-linecap="round" stroke-width="1.5">
      <path class="sw-sparks" stroke="#ff8614" d="M-3 -3L-17 -12M-4 1L-21 3M-3 4L-14 13M-4 4L-9 15"/>
      <path class="sw-sparks" stroke="#fff5c0" d="M-4 -2L-20 -9M-4 3L-16 13M1 -4L3 -19"/>
    </g>
    <circle r="5.6" stroke="#643b21" stroke-width="2" fill="#ff9c16"/>
    <circle r="3.4" fill="#fffce8"/>
  </g>`;
}

function board() {
  const routes = [
    ['M6 7H12L23 18',6,7], ['M94 7H88L77 18',94,7],
    ['M50 5V11L39 22',50,5], ['M8 71H16L30 57',8,71],
    ['M93 37H86L72 51',93,37], ['M50 75V65L61 54',50,75],
    ['M6 105H14L29 90',6,105], ['M94 105H87L72 90',94,105]
  ];
  return `<g class="sw-process sw-board">
    <rect x="-5" y="-3" width="110" height="118" rx="0" fill="#073e3c" stroke="#24877d" stroke-width="2"/>
    <path stroke="#318579" stroke-width="1.5" d="M1 34V11M1 44V60L6 65M58 3V12L65 19M99 28L83 44H73M43 107V101L53 91M1 77H17L27 67M94 99H90L83 92"/>
    ${routes.map(([d,x,y],i) =>
      `<path class="sw-route" style="--trace:${i*.18}s" pathLength="100" d="${d}" stroke="#ffc260" stroke-width="2.4"/>
       <circle class="sw-pad" style="--trace:${i*.18}s" cx="${x}" cy="${y}" r="3.2" stroke="#ffce7e" stroke-width="2" fill="#123836"/>`).join('')}
  </g>`;
}

function conductor(motion, letter, d, width) {
  if (motion === 'rail') return '';
  // Both the current and its highlight share the letter's underpass mask.
  return `<g class="sw-process sw-wire wire-${letter}" stroke-linecap="round">
    <path pathLength="100" d="${d}" stroke-width="${width * .66}" class="sw-insulation"/>
    <path pathLength="100" d="${d}" stroke-width="${width * .43}" class="sw-charge"/>
    <path pathLength="100" d="${d}" stroke-width="${width * .23}" class="sw-core"/>
  </g>`;
}

// The shared masks define the interwoven S and W. These paths guide the highlight.
function originalFlow() {
  const light = (letter, d) => `<g mask="url(#sw-official-${letter})">
    <rect x="96" y="70" width="592" height="680" fill="var(--ink-${letter})"/>
    <path class="sw-sheen" pathLength="100" transform="translate(104 78)" d="${d}"
      fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="116"/>
  </g>`;
  return `<svg class="sw-monogram sw-woven sw-original-flow" viewBox="96 70 592 680"
    style="--sl:#4a515b;--wl:#8a1734;--sd:#c9ced6;--wd:#db3a57" aria-hidden="true">
    ${light('s','M553 133C427 32 73 10 73 176C73 352 520 260 520 429C520 588 182 597 40 465')}
    ${light('w','M142 0L218 663L294 183L373 663L452 0')}
  </svg>`;
}

function wovenMark(design, id) {
  if (design.scene) return themeMark(design.scene, id);
  if (design.motion === 'original') return originalFlow();
  const { s, w, colors, sWidth, wWidth, join, cap, motion, crossings } = design;
  const [sl, wl, sd, wd] = colors;
  const nodes = motion === 'circuit' ? [23,77].map(x =>
    `<circle cx="${x}" cy="8" r="5.6" stroke-width="4.8" stroke="var(--ink-w)"/>
     <circle class="sw-node" cx="${x}" cy="8" r="3.4" fill="var(--ink-w)"/>`).join('') : '';
  const line = (letter, d) => `<path class="weave-${letter}" pathLength="100" d="${d}"/>`;
  const stroke = (letter, d, width) =>
    `<g mask="url(#${id}-cut-${letter})" stroke="var(--ink-${letter})" stroke-width="${width}">
      ${motion === 'rail' && letter === 's' ? `<path d="${d}" stroke="#202735" opacity=".32"/><path class="sw-cooling" pathLength="100" d="${d}" stroke="#ff8c36" stroke-width="10"/>` : ''}
      ${line(letter, d)}
      ${conductor(motion, letter, d, width)}
    </g>`;
  return `<svg viewBox="0 0 100 112" aria-hidden="true" class="sw-monogram sw-woven sw-${motion}"
    style="--sl:${sl};--wl:${wl};--sd:${sd};--wd:${wd}"
    fill="none" stroke-linejoin="${join}" stroke-linecap="${cap}">
    <defs>
      <clipPath id="${id}-over"><path d="${crossings}"/></clipPath>
      <mask id="${id}-cut-s" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="112">
        <rect width="100" height="112" fill="white"/>
        <path stroke="black" stroke-width="${wWidth+6}" d="${w}"/>
        <path fill="white" d="${crossings}"/>
        ${design.peak ? `<path stroke="black" stroke-width="${wWidth+6}" d="${design.peak}"/>` : ''}
      </mask>
      <mask id="${id}-cut-w" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="112">
        <rect width="100" height="112" fill="white"/>
        <path clip-path="url(#${id}-over)" stroke="black" stroke-width="${sWidth+6}" d="${s}"/>
      </mask>
    </defs>
    ${motion === 'rail' ? sheetMetal(id) : motion === 'circuit' ? board() : ''}
    ${stroke('s', s, sWidth)}${stroke('w', w, wWidth)}${nodes}
    ${motion === 'rail' ? cutter(id, s) : ''}
  </svg>`;
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const controls = {
  Pause: 'M8 5v14M16 5v14',
  Resume: 'M7 4l12 8-12 8z',
  Replay: 'M4 4v6h6M4 10a8 8 0 1 1 1 7'
};

// The header plays its page-specific design, then the official mark.
// Only the Company page has a second, full-size sequence.
function playMarks(host, designs, stage) {
  const toggle = stage?.querySelector('.co-motion');
  const title = stage?.querySelector('h2');
  const prefix = stage ? 'identity' : 'header';
  let visible = !stage;
  let paused = false;
  let index = 0;
  let timeline;
  let reveal;

  function control(action) {
    if (!toggle) return;
    toggle.hidden = reduced.matches;
    toggle.setAttribute('aria-label', action + ' animation');
    toggle.querySelector('path').setAttribute('d', controls[action]);
  }

  function finish() {
    if (timeline) {
      timeline.onfinish = null;
      timeline.cancel();
      timeline = null;
    }
    reveal?.cancel();
    host.classList.add('sw-still');
    if (!host.querySelector('.sw-original-flow')) host.innerHTML = originalFlow();
    host.dataset.logo = '25';
    stage?.classList.add('is-complete');
    control('Replay');
  }

  function draw() {
    const design = designs[index];
    const final = design.motion === 'original';
    host.dataset.logo = design.number;
    host.innerHTML = wovenMark(design, prefix);
    const svg = host.firstElementChild;
    svg.setCurrentTime(0);

    // A single opacity timeline drives the handoff without moving the artwork.
    const duration = final ? 3000 : 6000;
    const frames = [
      {opacity: index ? 0 : 1, offset: 0},
      {opacity: 1, offset: 300 / duration},
      {opacity: 1, offset: 1 - 240 / duration},
      {opacity: final ? 1 : 0, offset: 1}
    ];
    timeline = svg.animate(frames, duration);
    if (final && title) {
      reveal = title.animate([{opacity: 0}, {opacity: 1}], {
        delay: 1600, duration: 1200, easing: 'ease-out', fill: 'forwards'
      });
    }
    timeline.onfinish = () => {
      if (final) finish();
      else {
        index++;
        draw();
      }
    };
    sync();
  }

  function sync() {
    if (!timeline) return;
    const stop = paused || !visible || document.hidden;
    const svg = host.firstElementChild;
    if (stop) svg.pauseAnimations();
    else svg.unpauseAnimations();
    // Keep SVG paths, CSS effects, transitions and the final line in sync.
    for (const motion of (stage || host).getAnimations({subtree: true})) {
      if (stop && motion.playState === 'running') motion.pause();
      if (!stop && motion.playState === 'paused') motion.play();
    }
  }

  function start() {
    paused = false;
    index = 0;
    stage?.classList.remove('is-complete');
    host.classList.remove('sw-still');
    control('Pause');
    draw();
  }

  toggle?.addEventListener('click', () => {
    if (!timeline) return start();
    paused = !paused;
    control(paused ? 'Resume' : 'Pause');
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish();
    else control('Replay');
  });
  if (stage) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.4;
      sync();
    }, {threshold: 0.4}).observe(stage);
  }
  if (reduced.matches) finish();
  else start();
}

const original = document.querySelector('.sw-bar .global-brand img');
const slot = document.createElement('span');
slot.className = 'sw-mark-slot';
original.replaceWith(slot);
const pageMark = collection.find(mark => mark.number === Number(document.documentElement.dataset.logoDefault));
const official = collection.at(-1);
playMarks(slot, pageMark && pageMark !== official ? [pageMark, official] : [official]);

const stage = document.querySelector('#identity .co-mark');
if (stage) playMarks(stage, collection, stage.closest('section'));
