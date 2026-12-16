import { controlArt } from '../engineering/instruments.js';
import { tween, tval, tset, tdone, setReducedMotion } from '../power/geometry.js';
const section = document.getElementById('architecture');
// Four original instruments using Hairline's isometric projection and lift tween.
const $ = (s) => section.querySelector(s),
  units = [...section.querySelectorAll('.unit')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
setReducedMotion(reduce.matches);
reduce.addEventListener('change', (e) => setReducedMotion(e.matches));
// Use the original prototype's camera framing with the same instrument
// drawings shared by Engineering & Delivery.
function draw(unit, i) {
  const svg = unit.querySelector('svg');
  const equipment = controlArt([0, 4, 2, 3][i]);
  const paths = equipment.slice(equipment.indexOf('>') + 1, equipment.lastIndexOf('</svg>'));
  let markup = '';
  if (i < 3)
    markup +=
      '<g class="links"><path class="wire" d="M224 162H376"/><path pathLength="1" class="hot" d="M224 162H376" stroke-dasharray="1" stroke-dashoffset="1"/><path class="accent arrow" d="M296 157l6 5-6 5"/><circle class="glint" cy="162" cx="224" r="3.5" opacity="0"/></g>';
  svg.innerHTML =
    markup +
    '<g class="floating"><g transform="translate(150 166) scale(1.14) translate(-120 -178)">' +
    paths +
    '</g></g>';
  return {
    group: svg.querySelector('.floating'),
    wire: svg.querySelector('.hot'),
    dot: svg.querySelector('.glint'),
    lift: tween(0, 480),
    progress: tween(0, 530),
  };
}
const nodes = units.map(draw);
const notes = [
  ['01 · Measure', 'The flowmeter converts measured flow into an electrical signal.'],
  ['02 · Connect', 'Field wiring carries the signal to the input module.'],
  ['03 · Control', 'The controller checks the flow against the operator’s target.'],
  ['04 · Operate', 'The operator sees the flow trend and can set a new target.'],
  ['Return path', 'The controller adjusts the valve. The flowmeter measures the result.'],
];
let playing = false,
  timer,
  raf,
  current = -1;
function render(now) {
  let moving = false;
  nodes.forEach((n) => {
    n.group.style.setProperty(
      '--face',
      'color-mix(in srgb, var(--wash) ' + Math.round(90 * tval(n.lift, now)) + '%, var(--rest))',
    );
    n.group.setAttribute('transform', 'translate(0 ' + -11 * tval(n.lift, now) + ')');
    if (n.wire) {
      const p = tval(n.progress, now);
      n.wire.setAttribute('stroke-dashoffset', 1 - p);
      n.dot.setAttribute('cx', 224 + p * 152);
      n.dot.setAttribute('opacity', p > 0 && p < 1 ? 1 : 0);
    }
    moving ||= !tdone(n.lift, now) || !tdone(n.progress, now);
  });
  if (moving) raf = requestAnimationFrame(render);
}
function show(k) {
  const now = performance.now(),
    back = k === 4;
  current = k;
  if (playing && k >= 0 && k < 4 && matchMedia('(max-width:900px)').matches) {
    const header = document.querySelector('.route-nav').getBoundingClientRect().bottom;
    const box = units[k].getBoundingClientRect(),
      bottom = $('.traceline').getBoundingClientRect().top;
    if (box.top < header || box.bottom > bottom)
      window.scrollBy({
        top: box.top < header ? box.top - header - 8 : box.bottom - bottom + 4,
        behavior: reduce.matches ? 'instant' : 'smooth',
      });
  }
  nodes.forEach((n, i) => {
    const active = i === k || (back && (i === 0 || i === 2));
    if (n.wire)
      units[i].querySelector('.arrow').setAttribute('d', back ? 'M304 157l-6 5 6 5' : 'M296 157l6 5-6 5');
    units[i].setAttribute('aria-pressed', i === k);
    tset(n.lift, active ? 1 : 0, now, back && i === 0 ? 550 : 0);
    tset(n.progress, i < k && !back ? 1 : 0, now, back ? (2 - i) * 190 : i * 50);
  });
  section.querySelectorAll('.steps i').forEach((e, i) => e.classList.toggle('lit', i <= k));
  const [title, body] =
    k === -1 ? ['Explore the loop', 'Select a stage or trace the signal through all four.'] : notes[k];
  $('#readout').innerHTML = '<strong>' + title + '</strong> ' + body;
  cancelAnimationFrame(raf);
  render(now);
}
function stop() {
  playing = false;
  clearTimeout(timer);
  $('#trace span').textContent = 'Trace signal';
  $('#trace path').setAttribute('d', 'M5 3L16 10L5 17Z');
}
function trace() {
  if (playing) {
    stop();
    return;
  }
  playing = true;
  $('#trace span').textContent = 'Stop trace';
  $('#trace path').setAttribute('d', 'M5 5H15V15H5Z');
  function run(k) {
    show(k);
    if (k === 4) {
      stop();
      return;
    }
    timer = setTimeout(() => run(k + 1), 2400);
  }
  run(0);
}
units.forEach((el, i) => {
  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && !playing && current !== i) show(i);
  });
  el.onclick = () => {
    stop();
    show(i);
  };
  el.onfocus = () => {
    if (el.matches(':focus-visible')) {
      stop();
      show(i);
    }
  };
  el.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      units[(i + (['ArrowLeft', 'ArrowUp'].includes(e.key) ? 3 : 1)) % 4].focus();
    }
  };
});
$('#trace').onclick = trace;

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) stop();
}).observe(section);
show(-1);
