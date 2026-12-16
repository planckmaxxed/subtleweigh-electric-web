import { open } from '../power/geometry.js';
import { drawing, label, beltDrawing, dosingDrawing, acquisitionDrawing } from './drawings.js';
import { cycle, hopperWeight, fillHeight, beltSpeed, response } from './model.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const q = (node, selector) => node.querySelector(selector);
const all = (node, selector) => [...node.querySelectorAll(selector)];
const set = (el, attributes) => {
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
};
const path = (el, points) => el.setAttribute('d', open(points));
const buttons = (labels) =>
  `<div class="wf-steps">${labels.map((s, i) => `<button type="button"><small>0${i + 1}</small>${s}</button>`).join('')}</div>`;
function mark(list, index) {
  list.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
}

// The original static HTML remains usable without modules. Move the supplied
// photos and links into the enhanced view so theme switching keeps working.
function mount(id, title, intro, controls, art, caption) {
  const section = document.getElementById(id),
    acq = id === 'acquisition';
  const el = document.createElement('div');
  el.className = 'wf';
  const copy = q(section, '.w-product-copy');
  const name = acq ? 'Signal acquisition' : copy.firstElementChild.textContent;
  const viewSwitch = acq
    ? ''
    : `<div class="wf-switch" role="group" aria-label="${name} view"><button type="button" aria-pressed="true">Interactive</button><button type="button" aria-pressed="false">Product photo</button></div>`;
  el.innerHTML = `<div class="wf-copy">
 <p class="wf-kicker">${name}</p>
 <h2>${title}</h2><p class="wf-intro">${intro}</p>
 <div class="wf-controls">${controls}</div></div>
 <div class="wf-stage"><div class="wf-toolbar">
 <span>${caption}</span>
 ${viewSwitch}
 </div><div class="wf-visual"><div class="wf-plot">${art}</div>${acq ? '' : '<div class="wf-original" hidden></div>'}</div>
 <div class="wf-key"></div></div>`;
  const plot = q(el, '.wf-plot'),
    photo = q(el, '.wf-original'),
    bar = all(el, '.wf-switch button');
  const key = q(el, '.wf-key');
  if (!acq) {
    const stage = q(section, '.w-equipment-stage');
    photo.append(stage);
    if (id === 'equipment') el.id = 'control-loop';
    const link = q(copy, ':scope > a');
    if (link) q(el, '.wf-copy').append(link);
    const extra = q(section, '.w-three,.w-related');
    if (extra) {
      extra.className = 'wf-extra';
      el.append(extra);
    }
  }
  bar.forEach(
    (b, i) =>
      (b.onclick = () => {
        mark(bar, i);
        plot.hidden = !!i;
        photo.hidden = !i;
        key.style.visibility = i ? 'hidden' : '';
        el.dispatchEvent(new Event('stop-demo'));
      }),
  );
  if (!acq) {
    const showPlot = () => {
      if (plot.hidden) bar[0].click();
    };
    const controls = q(el, '.wf-controls');
    controls.addEventListener('input', showPlot);
    controls.addEventListener('click', showPlot, true);
  }
  el.addEventListener('keydown', (e) => {
    if (
      e.target.matches('input,button') &&
      ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)
    )
      e.stopPropagation();
  });
  section.classList.add('wf-ready');
  section.append(el);
  if (!acq) q(section, ':scope > .wrap').remove();
  return el;
}

function playback(el, advance) {
  const button = q(el, '.wf-play');
  let frame = 0,
    previous = 0;
  function tick(now) {
    const dt = previous ? Math.min(100, now - previous) / 1000 : 0;
    previous = now;
    if (advance(dt)) stop();
    else frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    previous = frame = 0;
    button.textContent = button.dataset.start;
    el.classList.remove('wf-running');
  }
  button.onclick = () => {
    if (frame) return stop();
    button.textContent = 'Pause';
    el.classList.add('wf-running');
    frame = requestAnimationFrame(tick);
  };
  el.addEventListener('stop-demo', stop);
  new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) stop();
  }).observe(el);
  stop();
  return stop;
}
function belt() {
  const el = mount(
    'equipment',
    'Measure the load.<br> Regulate the rate.',
    'Follow the signals that keep material moving at the requested feed rate.',
    buttons(['Load cell', 'Belt speed', 'Controller', 'Drive']) +
      '<p class="wf-explain" aria-live="polite"></p><button type="button" class="wf-play" data-start="Trace the loop"></button>',
    beltDrawing(),
    'Feeding loop',
  );
  q(el, '.wf-key').innerHTML = '<span>Mass flow</span> = belt load × belt speed';
  const notes = [
    'The load cell senses the load on the weigh bridge. The controller converts it to material weight per metre of belt.',
    'The tachometer measures belt speed. Together, belt speed and load per metre give the actual feed rate.',
    'The SWC-64 compares measured flow with the set point and sends a speed reference to the drive.',
    'The drive adjusts motor speed. Load and speed measurements return to the controller, closing the loop.',
  ];
  const steps = all(el, '.wf-steps button'),
    signals = all(el, '.wf-signal');
  let current = 0,
    elapsed = 0;
  function select(i) {
    current = i;
    elapsed = 0;
    mark(steps, i);
    signals.forEach((s, j) => s.classList.toggle('active', i === j));
    q(el, '.wf-explain').textContent = notes[i];
  }
  const stop = playback(el, (dt) => {
    elapsed += dt;
    if (elapsed >= 4.5) {
      select((current + 1) % 4);
      return current === 0;
    }
  });
  steps.forEach(
    (b, i) =>
      (b.onclick = () => {
        stop();
        select(i);
      }),
  );
  select(0);
}
function dosing() {
  const el = mount(
    'equipment-dosing',
    'Dosing, measured<br> by weight change.',
    'As material leaves the hopper, its weight falls. The slope of the falling line gives the discharge rate.',
    buttons(['Discharge', 'Refill', 'Resume']) +
      `<input type="range" min="0" max="1000" aria-label="Dosing cycle position"><p class="wf-explain"></p><button type="button" class="wf-play" data-start="Play cycle"></button>`,
    dosingDrawing(),
    'Dosing cycle',
  );
  q(el, '.wf-key').innerHTML = '<span>Illustrative cycle</span> · Accelerated time';
  const steps = all(el, '.wf-steps button'),
    range = q(el, 'input');
  const graph = ([t, w]) => [411 + t * 331, 340 - w * 208];
  path(q(el, '.wf-history'), cycle.map(graph));
  let t;
  let phase = -1;
  function draw(value) {
    t = value;
    const weight = hopperWeight(t),
      [x, y] = graph([t, weight]);
    const i = t < 0.45 ? 0 : t < 0.6 ? 1 : 2;
    range.value = Math.round(t * 1000);
    range.setAttribute(
      'aria-valuetext',
      steps[i].lastChild.textContent + ', ' + Math.round(t * 100) + '% through cycle',
    );
    if (phase !== i) {
      phase = i;
      mark(steps, i);
      q(el, '.wf-explain').textContent = [
        'The feeder meters material out. A steeper decline means a higher discharge rate.',
        'Fresh material enters the hopper. Weight rises, so the slope no longer represents discharge alone.',
        'Refill ends. The falling weight once again shows how quickly material leaves the hopper.',
      ][i];
    }
    set(q(el, '.wf-fill'), { transform: 'translate(0 ' + (286 - 210 * fillHeight(weight)) + ')' });
    path(q(el, '.wf-progress'), [...cycle.filter(([time]) => time < t).map(graph), [x, y]]);
    path(q(el, '.wf-pointer'), [
      [x, y],
      [x, 340],
    ]);
    set(q(el, '.wf-point'), { cx: x, cy: y });
  }
  const stop = playback(el, (dt) => {
    draw(t >= 1 ? 0 : Math.min(1, t + dt / 14));
    return t === 1;
  });
  range.oninput = () => {
    stop();
    draw(range.value / 1000);
  };
  steps.forEach(
    (b, i) =>
      (b.onclick = () => {
        stop();
        draw([0.21, 0.525, 0.83][i]);
      }),
  );
  draw(0.21);
}

function controller() {
  const grid = [0, 20, 40, 60, 80]
    .map(
      (v) =>
        label(73, 369 - 3.6 * v, v, 'end') + `<path d="M90 ${362 - 3.6 * v} H744" stroke="var(--rule)"/>`,
    )
    .join('');
  const art = drawing(
    'Illustrative feed-rate trend. The dotted line is the set point and the solid line is measured flow.',
    grid +
      label(90, 39, 'Feed rate · t/h', 'start', 'wf-bold') +
      label(744, 413, 'Time →', 'end') +
      `<path d="M90 74 V362 H744" stroke="var(--rim)" fill="none"/>
 <path class="wf-target" stroke="var(--cu)" fill="none" stroke-width="2.4" stroke-dasharray="8 6"/>
 <path class="wf-response" stroke="var(--accent)" fill="none" stroke-width="3.4"/>
 <circle class="wf-now" r="7" fill="var(--accent)" stroke="var(--face)" stroke-width="2"/>`,
    440,
  );
  const el = mount(
    'swc64',
    'The operator’s view<br> of the process.',
    'Change the set point to see how belt speed adjusts the feed rate at a constant belt load.',
    `<label for="wf-set">Set point <output for="wf-set"></output></label><input id="wf-set" type="range" value="50" min="10" max="70" step="1">
 <dl class="wf-values">${['Flow rate', 'Linear weight', 'Belt speed'].map((v) => `<div><dt>${v}</dt><dd></dd></div>`).join('')}</dl>`,
    art,
    'Simulated response',
  );
  q(el, '.wf-key').innerHTML =
    '<span class="wf-dash">Set point</span><span class="wf-solid">Measured flow</span>';
  const slider = q(el, 'input'),
    values = all(el, 'dd');
  const load = 10;
  // Retain the preceding samples when the operator changes the target mid-response.
  const samples = 200,
    step = 0.045;
  let history = Array.from({ length: samples }, (_, i) => [
    i < 60 ? 24 : 50,
    i < 60 ? 24 : response(24, 50, (i - 60) * step),
  ]);
  let frame, start, initial, target;
  function plot() {
    const x = (i) => 90 + (654 * i) / (samples - 1),
      y = (v) => 362 - v * 3.6;
    const [requested, actual] = history.at(-1);
    q(el, 'output').textContent = requested + ' t/h';
    slider.setAttribute('aria-valuetext', requested + ' tonnes per hour');
    values[0].textContent = actual.toFixed(1) + ' t/h';
    values[1].textContent = load + ' kg/m';
    values[2].textContent = beltSpeed(actual, load).toFixed(2) + ' m/s';
    path(
      q(el, '.wf-target'),
      history.map(([v], i) => [x(i), y(v)]),
    );
    path(
      q(el, '.wf-response'),
      history.map(([, v], i) => [x(i), y(v)]),
    );
    set(q(el, '.wf-now'), { cx: 744, cy: y(actual) });
  }
  function tick(now) {
    const n = reduced.matches ? 120 : Math.min(120, Math.round((now - start) / 1000 / step));
    if (n > 0) {
      history = history.slice(n);
      for (let i = 1; i <= n; i++) history.push([target, response(initial, target, i * step)]);
      initial = history.at(-1)[1];
      start += n * step * 1000;
      plot();
    }
    if (Math.abs(initial - target) > 0.025) frame = requestAnimationFrame(tick);
  }
  slider.oninput = () => {
    cancelAnimationFrame(frame);
    start = performance.now();
    target = Number(slider.value);
    initial = history.at(-1)[1];
    history.push([target, initial]);
    history.shift();
    plot();
    frame = requestAnimationFrame(tick);
  };
  plot();
}
function acquisition() {
  const section = document.getElementById('acquisition');
  const el = mount(
    'acquisition',
    'Two layouts.<br> One control platform.',
    'Compare how the signals reach the SWC-64-ETH when the DAS-32 is in the panel or beside the feeder.',
    '',
    '',
    'Signal routing',
  );
  const controls = q(el, '.wf-controls'),
    tabs = q(section, '.w-switch');
  const panels = all(section, '.w-architecture');
  tabs.className = 'wf-steps';
  controls.append(tabs);
  for (const panel of panels) {
    panel.className = 'wf-note';
    q(panel, '.w-architecture-map').remove();
    q(panel, '.w-architecture-notes').removeAttribute('class');
    controls.append(panel);
  }
  q(section, ':scope > .wrap').remove();
  q(el, '.wf-key').innerHTML =
    '<span class="wf-copper">Sensor &amp; I/O wiring</span><span class="wf-solid">Digital link</span>';
  const fieldTab = q(el, '#tab-field');
  function change() {
    q(el, '.wf-plot').innerHTML = acquisitionDrawing(fieldTab.getAttribute('aria-selected') === 'true');
  }
  new MutationObserver(change).observe(fieldTab, { attributes: true, attributeFilter: ['aria-selected'] });
  change();
}
belt();
dosing();
controller();
acquisition();
