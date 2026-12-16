import { plant } from './plant.js';
import { controlArt } from './instruments.js';
import { equipment } from '../power/equipment.js';

const scene = plant();
document.querySelectorAll('.plant-model').forEach((node) => (node.innerHTML = scene));
const steps = [...document.querySelectorAll('.journey-steps button')];
const intro = document.querySelector('#delivery');
function preview(index) {
  const current = steps[index];
  intro.dataset.stage = current.dataset.stage;
  steps.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === current)));
  const caption = intro.querySelector('figcaption');
  caption.querySelector('strong').textContent =
    '0' + (index + 1) + ' / ' + current.querySelector('strong').textContent;
  caption.querySelector('span').textContent = current.dataset.description;
}
steps.forEach((button, i) => (button.onclick = () => preview(i)));
preview(4);

function choices(id, details) {
  const section = document.getElementById(id);
  const buttons = [...section.querySelectorAll('.j-choice button')];
  function select(i) {
    section.dataset.focus = details[i][0];
    section.querySelector('figcaption').textContent = details[i][1];
    buttons.forEach((button, j) => {
      button.setAttribute('aria-expanded', String(j === i));
      button.setAttribute('aria-disabled', String(j === i));
      document.getElementById(button.getAttribute('aria-controls')).hidden = i !== j;
    });
  }
  buttons.forEach((button, i) => (button.onclick = () => select(i)));
  select(0);
}
choices('requirements', [
  ['power', 'Power distribution · Drive and feeder motor'],
  ['weigh', 'Measurement · Material load and belt speed'],
  ['control', 'Automation · Controller and operator station'],
]);
choices('commissioning', [
  ['site', 'Site integration · Power and signal connections'],
  ['run', 'Commissioning · Material flow and equipment response'],
  ['docs', 'Handover · Final drawings and test records'],
  ['control', 'Support · Equipment, operator screens and software'],
]);
const handover = document.querySelector('#commissioning .plant-model');
handover.insertAdjacentHTML('beforeend', '<a class="j-drawings" href="#design">Review the drawings ↑</a>');
handover.querySelector('a').onclick = () => document.querySelectorAll('#design .de-pages button')[1].click();
const buildArt = [equipment('pcc'), controlArt(2), controlArt(3)];
document.querySelectorAll('.j-art').forEach((el, i) => (el.innerHTML = buildArt[i]));

const cases = [
  {
    labels: ['Motor running', 'Run request', 'Run indication'],
    sequence: [2, 1, 0, 1, 2],
    result: 'Running feedback confirmed',
    note: 'The operator requests a start. The controller sends the command and the drive returns its running status.',
  },
  {
    labels: ['Trip simulated', 'Fault received', 'Alarm displayed'],
    sequence: [0, 1, 2],
    result: 'Fault visible to the operator',
    note: 'A simulated drive trip reaches the controller. The operator screen identifies the affected motor and shows its alarm.',
  },
  {
    labels: ['Test signal', 'Value mapped', 'Value displayed'],
    sequence: [0, 1, 2],
    result: 'Measurement checked end to end',
    note: 'We compare a known test signal with the controller value and the operator display to check the mapping, units and scaling.',
  },
];
const test = document.getElementById('testing');
const controls = [...test.querySelectorAll('.j-controls button')];
const chain = test.querySelector('.j-test');
const replay = test.querySelector('.j-replay');
const outcome = test.querySelector('.j-outcome');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let active = 0,
  timer;
function simulate(index, play = true) {
  clearTimeout(timer);
  active = index;
  const sample = cases[index];
  test.dataset.scenario = index;
  controls.forEach((b, i) => b.setAttribute('aria-pressed', String(index === i)));
  chain.innerHTML = [index === 2 ? controlArt(0) : equipment('motor'), controlArt(2), controlArt(3)]
    .map(
      (drawing, i) =>
        '<figure>' +
        drawing +
        '<figcaption><strong>' +
        [index === 2 ? 'Field instrument' : 'Drive &amp; motor', 'PLC &amp; I/O', 'HMI / SCADA'][i] +
        '</strong><span>' +
        sample.labels[i] +
        '</span></figcaption></figure>',
    )
    .join('<div class="j-wire" aria-hidden="true"></div>');
  const devices = chain.querySelectorAll('figure');
  const wires = chain.querySelectorAll('.j-wire');
  const title = outcome.querySelector('h3');
  outcome.querySelector('p').textContent = sample.note;
  function step(n) {
    const done = n === sample.sequence.length || !play || reduce.matches;
    const from = sample.sequence[n],
      to = sample.sequence[n + 1];
    devices.forEach((device, i) => {
      device.classList.toggle('is-lit', done || i === from);
      device.querySelector('span').textContent = done
        ? sample.labels[i]
        : i === from
          ? index === 0 && n === 0
            ? 'Start selected'
            : index === 0 && n === 3
              ? 'Feedback received'
              : sample.labels[i]
          : '—';
    });
    wires.forEach(
      (wire, i) =>
        (wire.className = done
          ? 'j-wire complete'
          : i === Math.min(from, to)
            ? 'j-wire tracing' + (to < from ? ' reverse' : '')
            : 'j-wire'),
    );
    title.textContent = done ? sample.result : 'Tracing the signal…';
    replay.textContent = done ? 'Replay test ↻' : 'Finish test →';
    replay.onclick = () => {
      clearTimeout(timer);
      if (done) simulate(active);
      else step(sample.sequence.length);
    };
    if (!done) timer = setTimeout(() => step(n + 1), 630);
  }
  step(0);
}
controls.forEach((b, i) => (b.onclick = () => simulate(i)));
simulate(0, false);
