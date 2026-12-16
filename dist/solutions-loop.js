import { equipment } from './power/equipment.js';
import { controlArt } from './engineering/instruments.js';
import { Cam, proj, poly, open, circ } from './power/geometry.js';

// Use the same Hairline camera as the electrical and control equipment.
// Only the hopper, belt and end rollers need to read at this scale.
function weighfeeder() {
  const project = proj({ ...Cam(-29, 0.39, 1), ox: 120, oy: 178 });
  const draw = (points, fill, stroke = 'stroke', width = 1.35) => {
    const d = (fill ? poly : open)(points.map(p => project(...p)));
    return `<path d="${d}" fill="${fill ? 'var(--' + fill + ')' : 'none'}" stroke="var(--${stroke})" stroke-width="${width}"/>`;
  };
  const deck = (w, d, z) => [[-w,-d,z], [w,-d,z], [w,d,z], [-w,d,z]];
  const sides = (base, top, edge) =>
    draw([base[0],base[3],top[3],top[0]],'side',edge) +
    draw([base[3],base[2],top[2],top[3]],'face',edge);
  const plinth = deck(82,46,0);
  let art = sides(deck(82,46,-8),plinth,'rim') + draw(plinth,'top','rim');
  for (const x of [-56,56]) {
    art += draw([[x-5,20,0],[x+5,20,0],[x+5,20,28],[x-5,20,28]],'side');
  }
  // A continuous belt wraps the two end rollers.
  art += draw(deck(67,28,49),'top','accent',1.8);
  const arc = (x,y,start) => Array.from({length:19},(_,i)=>{
    const a = start + i*Math.PI/18;
    return [x+12*Math.cos(a),y,37+12*Math.sin(a)];
  });
  const left = y => arc(-67,y,Math.PI/2);
  art += draw([...left(-28),...left(28).reverse()],'side');
  art += draw([...left(28),...arc(67,28,-Math.PI/2)],'face','accent',1.8);
  for (const x of [-67,67]) {
    art += draw(circ(7.5,28).map(({u,v})=>[x+u,28,37+v]),'side');
  }
  const rim = deck(48,36,134);
  art += sides(deck(17,13,60),rim) + draw(rim,'top') + draw(deck(40,28,134),'side','accent',1.7);
  return `<svg aria-hidden="true" viewBox="0 0 240 238">${art}</svg>`;
}

const section = document.getElementById('integration');
const figure = section.querySelector('.feed-loop');
const plot = figure.querySelector('.flow-plot');
const wires = plot.querySelector('.flow-wires');
const units = [...plot.querySelectorAll('button')];
const trace = section.querySelector('.flow-trace');
const status = figure.querySelector('figcaption p');
const summary = status.textContent;
const art = [equipment('pcc'), equipment('motor'), weighfeeder(), controlArt(1), controlArt(2), controlArt(3)];
const descriptions = units.map(unit => document.getElementById(unit.getAttribute('aria-describedby')));
const links = [
  ['Electrical supply', 'The PCC and MCC supply the drive that powers the motor.'],
  ['Belt motion', 'The motor turns the belt. Its speed changes how much material leaves the feeder.'],
  ['Weight & speed', 'The SWC-64 multiplies belt load by belt speed to calculate mass flow.'],
  ['Speed command', 'The SWC-64 tells the drive to speed up or slow down to maintain the target flow.'],
  ['Setpoint & status', 'The plant controller sends the feed-rate target and reads back the measured flow.'],
  ['Communication', 'The operator sees flow, totals, alarms and status on the plant display.'],
];

// Use a separate drawing plane on phones so labels stay upright and legible.
// Each route starts at its source. The last two carry information both ways.
const wide = {
  width: 940, height: 552, size: 198,
  positions: [[120,8],[120,308],[470,8],[470,308],[820,8],[820,308]],
  routes: [
    ['M120 237V337',133,293,'start'],
    ['M209 410H280Q295 410 295 395V125Q295 110 310 110H381',336,92],
    ['M470 237V355',483,293,'start'],
    ['M382 433H210',296,460],
    ['M731 110H660Q645 110 645 125V395Q645 410 630 410H558',680,92],
    ['M820 237V343',807,293,'end'],
  ],
};
const narrow = {
  width: 480, height: 708, size: 168,
  positions: [[94,4],[386,4],[94,241],[386,241],[94,478],[386,478]],
  routes: [
    ['M170 105H310',240,83],
    ['M310 130H252Q240 130 240 142V206Q240 218 228 218H106Q94 218 94 230V264',168,241],
    ['M170 338H310',240,318],
    ['M386 278V198',373,240,'end'],
    ['M94 504V467Q94 455 106 455H374Q386 455 386 443V434',240,479],
    ['M170 570H310',240,550],
  ],
};
let currentLayout;
function layout() {
  const shape = figure.clientWidth < 660 ? narrow : wide;
  if (shape === currentLayout) return;
  currentLayout = shape;
  plot.classList.toggle('compact', shape === narrow);
  plot.style.aspectRatio = shape.width + '/' + shape.height;
  wires.setAttribute('viewBox', `0 0 ${shape.width} ${shape.height}`);
  units.forEach((unit,i) => {
    const [x,y] = shape.positions[i];
    unit.style.left = (x / shape.width * 100) + '%';
    unit.style.top = (y / shape.height * 100) + '%';
    unit.style.width = (shape.size / shape.width * 100) + '%';
  });
  wires.innerHTML = `<defs>
    <marker id="feed-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="11" markerHeight="11"
      orient="auto-start-reverse" markerUnits="userSpaceOnUse">
      <path d="M2 1L10 6L2 11" fill="none" stroke="context-stroke" stroke-width="1.7"/>
    </marker>
  </defs>` + shape.routes.map(([d,x,y,anchor='middle'],i) =>
    `<g class="route">
      <path d="${d}" marker-end="url(#feed-arrow)" ${i>=4?'marker-start="url(#feed-arrow)"':''}/>
      <path class="pulse" d="${d}" pathLength="100"/>
      <text x="${x}" y="${y}" text-anchor="${anchor}">${links[i][0].replace('&','&amp;')}</text>
    </g>`).join('');
  paint();
}

let active = -1;
let timer;
function paint() {
  const routes = wires.querySelectorAll('.route');
  units.forEach((unit,i) => {
    const selected = i === active;
    unit.setAttribute('aria-pressed', String(selected));
    routes[i].classList.toggle('selected', selected);
    descriptions[i].classList.toggle('selected', selected);
  });
}
function show(i) {
  active = i;
  paint();
  status.textContent = i < 0 ? summary : links[i][1];
}
function stop() {
  clearTimeout(timer);
  timer = undefined;
  trace.querySelector('span').textContent = 'Trace loop';
  trace.querySelector('path').setAttribute('d','M5 3L16 10L5 17Z');
}
units.forEach((unit,i) => {
  unit.insertAdjacentHTML('afterbegin',art[i]);
  unit.addEventListener('click', () => {
    stop();
    show(active === i ? -1 : i);
  });
});
trace.addEventListener('click', () => {
  if (timer) {
    stop();
    show(-1);
    return;
  }
  trace.querySelector('span').textContent = 'Stop trace';
  trace.querySelector('path').setAttribute('d','M4 4H16V16H4Z');
  function step(i) {
    if (i === units.length) {
      stop();
      show(-1);
      return;
    }
    show(i);
    timer = setTimeout(() => step(i+1),3000);
  }
  step(0);
});
function resetTrace() {
  if (timer) { stop(); show(-1); }
}
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) resetTrace();
}).observe(figure);
document.addEventListener('visibilitychange', () => { if (document.hidden) resetTrace(); });
plot.hidden = false;
trace.hidden = false;
layout();
new ResizeObserver(layout).observe(figure);
