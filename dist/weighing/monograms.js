import { themeMark } from './logo-themes.js?v=continuous';

// Weighing header design review. Each letter is a separate centreline on a 100 × 84 grid.
// Colours are ordered S, W for light backgrounds, then S, W for dark backgrounds.
const designs = [
  {
    name: 'Loop', colors: ['#76243e','#576172','#f05575','#c9d3dd'],
    s: 'M54 17C37 3 11 8 11 22C11 41 49 29 49 49C49 66 24 72 9 57',
    w: 'M31 22V55C31 81 63 81 63 55V30V55C63 81 90 81 90 55V16', weight: 10, round: true, split: 46,
  },
  {
    name: 'Splice', colors: ['#343942','#8e1735','#e2e4e8','#e34967'],
    s: 'M66 14H23C5 14 5 42 23 42H32C50 42 50 70 32 70H6',
    w: 'M41 5L57 70L71 29L81 70L94 14', weight: 11, split: 0,
  },
  {
    name: 'Keystone', colors: ['#555d65','#69142f','#b9c0cc','#cf365c'],
    s: 'M71 17L50 6L25 19V30L75 50V63L50 78L29 66',
    w: 'M5 22L23 54L50 23L77 54L95 22', weight: 8, split: 0,
  },
  {
    name: 'Shift', colors: ['#232c39','#ad3227','#eff0f4','#ff694e'],
    s: 'M66 16H27L10 40H41L25 66H2',
    w: 'M50 6L43 66L66 27L69 66L95 16', weight: 11, split: 0,
  },
  {
    name: 'Silk', colors: ['#6f142b','#ac7544','#e5546f','#ffcf90'],
    s: 'M71 16C58 3 24 6 24 22C24 40 76 40 76 59C76 77 42 81 29 67',
    w: 'M7 22Q18 60 29 57Q38 56 50 26Q62 56 71 57Q82 60 93 22', weight: 9, round: true, split: 0,
  },
  {
    name: 'Rail', colors: ['#4f5660','#80162e','#acb5c0','#ef5a6a'],
    s: 'M53 10H11V37H46V60H6',
    w: 'M29 23V74H64V29V74H89V10', weight: 10, split: 49,
  },
  {
    name: 'Tidal', colors: ['#123d47','#047c7a','#dbf6ef','#25b8ac'],
    s: 'M57 17C46 3 19 10 19 24C19 42 48 35 48 52C48 68 26 82 7 65',
    w: 'M42 24C34 82 49 87 68 28C63 88 84 82 94 15', weight: 10, split: 0,
  },
  {
    name: 'Foundry', colors: ['#393536','#a45924','#c4c0b9','#ff9959'],
    s: 'M76 8H35L24 19L34 29H64L74 39L63 50H27',
    w: 'M6 27L27 76L50 46L73 76L94 27', weight: 9, split: 0,
  },
  {
    name: 'Circuit', colors: ['#515968','#912345','#dce3eb','#ee467b'],
    s: 'M58 10H24A15 15 0 0 0 24 40H31A16 16 0 0 1 31 72H7',
    w: 'M40 31L52 70L67 27L79 70L92 22', weight: 8, split: 0, terminals: [[39,25],[93,16]],
  },
  {
    name: 'Crest', colors: ['#80132e','#42464d','#f54762','#ccd1d8'],
    s: 'M61 17L37 7L13 17V30L48 46V62L29 76L6 62',
    w: 'M32 22L49 62L66 27L79 58L93 11', weight: 9, split: 0,
  },
  {
    name: 'Trace', colors: ['#424955','#74152f','#e5e7ee','#ea4a6d'], motion: 'trace',
    s: 'M51 10H22C5 10 5 37 22 37H32C53 37 52 64 32 64H9',
    w: 'M29 24L42 74L66 24L79 74L92 12', weight: 9, round: true, split: 48,
  },
  {
    name: 'Clasp', colors: ['#781531','#666970','#e94160','#dfdfe1'], motion: 'clasp',
    s: 'M58 13H20L8 26L21 39H34L48 53L34 67H5',
    w: 'M36 25L51 69L68 25L80 69L94 12', weight: 10, split: 0,
  },
  {
    name: 'Current', colors: ['#193351','#1066b4','#d5eaff','#4da4ff'], motion: 'current',
    s: 'M53 11H24C7 11 7 34 24 34H32C50 34 50 57 32 57H9',
    w: 'M28 23Q31 72 41 72Q51 72 62 25Q64 72 74 72Q84 72 93 14', weight: 9, round: true, split: 48,
  },
  {
    name: 'Relay', colors: ['#4c515a','#983039','#c7ccd6','#ff6858'], motion: 'relay',
    s: 'M60 20H23Q10 20 10 33Q10 46 23 46H29Q42 46 42 59Q42 72 29 72H5',
    w: 'M39 1L55 69L70 28L81 69L94 15', weight: 10, split: 27,
  },
  {
    name: 'Polish', colors: ['#77233c','#946838','#dc4468','#f3ca8b'], motion: 'polish',
    s: 'M76 9H39C22 9 22 30 39 30H61C78 30 78 52 61 52H23',
    w: 'M7 21L26 75L50 42L74 75L93 21', weight: 9, split: 0,
  },
];

function mark(design, id) {
  const {s, w, colors, weight, split, round, motion, terminals = []} = design;
  const stroke = (letter, d) => `<path class="sw-ink-${letter}" pathLength="100" d="${d}"/>`;
  const paths = {s: stroke('s', s), w: stroke('w', w)};
  // Knock out just the underpass, alternating which stroke sits on top.
  // The clearance stays transparent over either header background.
  function underpass(letter, y, height) {
    return `<mask id="${id}-${letter}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="84">
      <rect width="100" height="84" fill="white"/>
      <g fill="none" stroke="black" stroke-width="${weight + 6}">${paths[letter]}</g>
      <rect y="${y}" width="100" height="${height}" fill="white"/>
    </mask>`;
  }
  function layer(letter, other) {
    const highlight = motion === 'current' || motion === 'polish'
      ? `<g class="sw-sheen" stroke="white">${paths[letter]}</g>` : '';
    return `<g mask="url(#${id}-${other})" stroke="var(--ink-${letter})">
      ${paths[letter]}${highlight}
    </g>`;
  }
  return `<svg viewBox="0 0 100 84" aria-hidden="true" class="sw-monogram ${motion || ''}"
    style="--sl:${colors[0]};--wl:${colors[1]};--sd:${colors[2]};--wd:${colors[3]}"
    stroke-linejoin="${round ? 'round' : 'bevel'}" stroke-linecap="${round ? 'round' : 'butt'}">
    <defs>${underpass('s', split, 84 - split)}${underpass('w', 0, split)}</defs>
    <g fill="none" stroke-width="${weight}">${layer('s', 'w')}${layer('w', 's')}</g>
    ${terminals.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="var(--ink-w)" stroke-width="4"/>`).join('')}
  </svg>`;
}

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

// The published theme list defines the order. Derive every number from it.
const theme = (name, scene) => ({name, scene, motion: true});
const groups = [
  ['Engineering', [
    theme('CAD drawing', 'cad'), theme('Blueprint', 'blueprint'),
    theme('Exploded assembly', 'assembly'), theme('Isometric view', 'isometric')
  ]],
  ['Manufacturing', [
    cutting, theme('CNC punching', 'punching'), theme('Busbar bending', 'metal'),
    theme('Powder coating', 'powder'), theme('Panel assembly', 'panel')
  ]],
  ['Power', [
    currentFlow, theme('Single-line diagram','singleLine'), theme('Three-phase power','threePhase'),
    theme('Energy metering','metering')
  ]],
  ['Automation', [
    routing, theme('PLC ladder logic','ladder'), theme('DCS network','network'),
    theme('SCADA','scada'), theme('Field wiring','fieldWires'), theme('Signal acquisition','acquisition')
  ]],
  ['Weighing', [
    theme('Belt weigh feeder','conveyor'), theme('Load cell','loadCell'),
    theme('Gravimetric dosing','dosing'), theme('Calibration','calibration'), theme('Closed-loop control','control')
  ]],
  ['Brand', [originalLight]]
];
const themes = groups.flatMap(([,items]) => items);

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
    <rect x="-5" y="-3" width="110" height="118" rx="3" fill="url(#${id}-metal)" stroke="#98a4b2"/>
    <rect x="-5" y="-3" width="110" height="118" rx="3" fill="url(#${id}-grain)"/>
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
      <path class="sw-sparks" stroke="#ff8614" d="M-3 -3L-15 -16M-4 1L-19 3M-3 4L-10 18M2 4L7 14"/>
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
    <rect x="-5" y="-3" width="110" height="118" rx="6" fill="#073e3c" stroke="#24877d" stroke-width="2"/>
    <path stroke="#318579" stroke-width="1.5" d="M1 34V11M1 44V60L6 65M58 3V12L65 19M99 28L83 44H73M43 107V101L53 91M1 77H17L27 67M94 99H90L83 92"/>
    ${routes.map(([d,x,y]) =>
      `<path class="sw-route" pathLength="100" d="${d}" stroke="#ffc260" stroke-width="2.4"/>
       <circle cx="${x}" cy="${y}" r="3.2" stroke="#ffce7e" stroke-width="2" fill="#123836"/>`).join('')}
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

// Centre lines guide only the glint. Both silhouettes come from the official
// SVG masks built in tools/weighing.py, including all of its original overlaps.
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
      ${motion === 'rail' && letter === 's' ? `<path d="${d}" stroke="#202735" opacity=".22"/>` : ''}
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

// Player and selection sheet are local to this page. Retain the original linked
// image so switching back uses the site's own artwork and theme treatment.
const brand = document.querySelector('.sw-bar .global-brand');
const original = brand.querySelector('img');
const slot = document.createElement('span');
slot.className = 'sw-mark-slot';
original.before(slot);
slot.append(original);

const icons = {
  previous: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  play: 'M7 4l12 8-12 8z', pause: 'M8 5v14M16 5v14', close: 'M5 5l14 14M19 5L5 19',
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" class="sw-review-icon" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}
let collection = themes;
const number = i => (collection === designs ? 'F' : '') + String(i + 1).padStart(2,'0');
const render = (design, id) => collection === themes ? wovenMark(design, id) : mark(design, id);
const player = document.createElement('div');
player.className = 'sw-review';
player.setAttribute('role', 'group');
player.setAttribute('aria-label', 'Logo preview');
player.innerHTML = `
  <button class="sw-browse" aria-haspopup="dialog">${icon('grid')}<span></span></button>
  <button class="sw-prev" aria-label="Previous logo" title="Previous logo">${icon('previous')}</button>
  <button class="sw-run"></button>
  <button class="sw-next" aria-label="Next logo" title="Next logo">${icon('next')}</button>`;
brand.after(player);
const [browse, prev, run, next] = player.querySelectorAll('button');

const sheet = document.createElement('dialog');
sheet.className = 'sw-sheet';
sheet.setAttribute('aria-labelledby', 'sw-sheet-title');
sheet.innerHTML = `
  <div class="sw-sheet-heading">
    <h2 id="sw-sheet-title">S/W monograms</h2>
    <button class="sw-original"><img alt="" src="${original.getAttribute('src')}">Original</button>
    <button class="sw-dismiss" aria-label="Close logo gallery" autofocus>${icon('close')}</button>
  </div>
  <div class="sw-disciplines" role="group" aria-label="Filter logo animations"></div>
  <div class="sw-choices"></div>
  <div class="sw-sheet-footer">
    <button class="sw-switch-round"></button>
    <button class="sw-roll">${icon('play')} Play all</button>
  </div>`;
document.body.append(sheet);
const grid = sheet.querySelector('.sw-choices');
const switchRound = sheet.querySelector('.sw-switch-round');
const filters = sheet.querySelector('.sw-disciplines');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function syncStudy(svg) {
  if (reduced.matches) {
    svg.pauseAnimations();
    svg.setCurrentTime(3.2);
  } else {
    svg.setCurrentTime(0);
    svg.unpauseAnimations();
  }
}

function refreshGallery(filter = -1) {
  const focused = collection === themes;
  sheet.classList.toggle('sw-themes', focused);
  sheet.classList.toggle('sw-filtered', filter !== -1);
  sheet.querySelector('h2').textContent = focused ? 'S/W animations' : 'First round';
  switchRound.textContent = focused ? 'First round (15)' : 'Back to animations';
  filters.hidden = !focused;
  filters.innerHTML = focused ? ['All 25', ...groups.map(([name]) => name)].map((name,i) =>
    `<button aria-pressed="${filter === i-1}">${name}</button>`).join('') : '';
  filters.querySelectorAll('button').forEach((button,i) => {
    button.onclick = () => {
      refreshGallery(i-1);
      filters.children[i].focus({preventScroll:true});
    };
  });
  grid.innerHTML = collection.map((d,i) => {
    if (filter >= 0 && !groups[filter][1].includes(d)) return '';
    return `<button data-logo="${i}" aria-pressed="${currentSet === collection && i === current}">
      <span>${number(i)}${d.motion ? icon('play') : ''}</span>
      ${render(d, 'choice-'+i)}
      <strong>${d.name}</strong>
    </button>`;
  }).join('');
  grid.querySelectorAll('button').forEach(button => {
    button.onclick = () => select(Number(button.dataset.logo));
  });
  grid.querySelectorAll('.sw-study').forEach(syncStudy);
  grid.scrollTop = 0;
}

const reference = sheet.querySelector('.sw-original');
// A review link can hold one study while the viewer compares colour modes.
const study = Number(new URLSearchParams(location.search).get('logo'));
const pinned = Number.isInteger(study) && study >= 1 && study <= themes.length;
let current = pinned ? study - 1 : 0;
let currentSet = themes;
let rolling = !pinned && !reduced.matches;
let timer;

function schedule() {
  clearTimeout(timer);
  if (rolling && !sheet.open && !document.hidden) {
    timer = setTimeout(() => show((current + 1) % collection.length), collection === themes ? 6000 : 4800);
  }
}
function playback(on) {
  rolling = on;
  const label = on ? 'Pause logo rotation' : 'Play all logos';
  run.title = label;
  run.setAttribute('aria-label', label);
  run.innerHTML = icon(on ? 'pause' : 'play');
  schedule();
}
// Keep the outgoing drawing alive during the handoff. A unique prefix lets
// both drawings use their own masks, gradients and clipping paths concurrently.
let revision = 0;
let displayed = original;
function transitionTo(design) {
  const previous = displayed;
  const firstRender = revision === 0;
  if (design) {
    slot.insertAdjacentHTML('beforeend', render(design, 'header-'+(++revision)));
    displayed = slot.lastElementChild;
    if (displayed.matches('.sw-study')) syncStudy(displayed);
  } else {
    displayed = original;
    original.hidden = false;
  }

  const discard = () => {
    if (previous === displayed) return;
    if (previous === original) previous.hidden = true;
    else previous.remove();
  };
  // Do not accumulate artwork when quickly stepping through the carousel.
  for (const item of [...slot.children]) {
    if (item !== previous && item !== displayed) {
      if (item === original) item.hidden = true;
      else item.remove();
    }
  }
  const opacity = getComputedStyle(previous).opacity;
  for (const animation of previous.getAnimations()) {
    if (animation.id === 'sw-blend') animation.cancel();
  }
  if (firstRender || previous === displayed || reduced.matches) {
    discard();
    return;
  }
  const timing = {duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', id:'sw-blend'};
  previous.animate([{opacity, transform:'scale(1)'},{opacity:0, transform:'scale(.93)'}], timing).onfinish = discard;
  displayed.animate([{opacity:0, transform:'scale(.93)'},{opacity:1, transform:'scale(1)'}], timing);
}

function show(index) {
  current = index;
  currentSet = collection;
  const design = collection[index];
  transitionTo(design);
  const label = design ? number(index) + ' · ' + design.name : 'Original';
  slot.title = label;
  browse.querySelector('span').textContent = design ? number(index) : 'SW';
  browse.title = label + ' — View all logos';
  browse.setAttribute('aria-label', browse.title);
  reference.setAttribute('aria-pressed', String(!design));

  schedule();
}
function select(index) {
  playback(false);
  show(index);
  if (sheet.open) sheet.close();
}
prev.onclick = () => select(current <= 0 ? collection.length - 1 : current - 1);
next.onclick = () => select((current + 1) % collection.length);
run.onclick = () => {
  if (current < 0) show(0);
  playback(!rolling);
};
browse.onclick = () => {
  refreshGallery();
  sheet.showModal();
  schedule();
};
sheet.querySelector('.sw-dismiss').onclick = () => sheet.close();
sheet.addEventListener('close', () => {
  // Exploring another round without choosing a mark leaves the header unchanged.
  collection = currentSet;
  // Stop the gallery's SVG timelines while the header is on its own.
  grid.replaceChildren();
  schedule();
});
sheet.addEventListener('keydown', event => event.stopPropagation());
sheet.addEventListener('click', event => {
  if (event.target === sheet) {
    const r = sheet.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) sheet.close();
  }
});
switchRound.onclick = () => {
  collection = collection === themes ? designs : themes;
  refreshGallery();
  sheet.scrollTop = 0;
  sheet.querySelector('.sw-dismiss').focus();
};
reference.onclick = () => select(-1);
sheet.querySelector('.sw-roll').onclick = () => {
  sheet.close();
  show(0);
  playback(true);
};
document.addEventListener('visibilitychange', schedule);
reduced.addEventListener('change', () => {
  playback(false);
  document.querySelectorAll('.sw-study').forEach(syncStudy);
});
show(current);
playback(rolling);
