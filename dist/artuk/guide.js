import { exterior, zones, separation, route, lineup, arrangements, plan, profile } from './drawings.js';

const find = (s) => document.querySelector(s);
const art = (name) => find(`[data-art="${name}"]`);
function choices(selector, render, initial = 0) {
  const group = find(selector);
  const buttons = [...group.querySelectorAll('button')];
  // Keep the diagram and all its choices together on small screens.
  const compact = group.matches('.ak-choices');
  if (compact) {
    for (const [index, button] of buttons.entries()) {
      const description = button.querySelector('small');
      description.id = group.closest('section').id + '-detail-' + index;
      button.setAttribute('aria-describedby', description.id);
      const name = button.querySelector('strong');
      button.setAttribute('aria-label', button.firstElementChild.textContent + ' ' + name.textContent);
    }
  }
  function select(index) {
    for (const [i, button] of buttons.entries()) button.setAttribute('aria-pressed', String(i === index));
    render(index);
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', (event) => {
      const next = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        ArrowUp: index - 1,
        ArrowDown: index + 1,
        Home: 0,
        End: buttons.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      event.stopPropagation();
      const i = (next + buttons.length) % buttons.length;
      buttons[i].focus({ preventScroll: true });
      select(i);
    });
  });
  select(initial);
}

art('closing').innerHTML = exterior(3);
const zoneMap = art('zones');
choices('#system .ak-stages', (i) => (zoneMap.innerHTML = zones(i)));
zoneMap.addEventListener('click', (event) => {
  const area = event.target.closest('[data-zone]');
  if (area) find('#system .ak-stages').children[Number(area.dataset.zone)].click();
});
const formButtons = [...document.querySelectorAll('.ak-forms button')];
for (const button of formButtons) {
  const form = button.dataset.form;
  button.setAttribute('aria-controls', 'form-' + form);
  button.setAttribute('aria-label', 'Form ' + form);
  button.insertAdjacentHTML('beforeend', separation(form));
}
choices('.ak-forms', (i) => {
  for (const [index, button] of formButtons.entries()) {
    find('#form-' + button.dataset.form).hidden = index !== i;
  }
  // Narrow screens show one large diagram under the selector.
  art('separation').replaceChildren(formButtons[i].querySelector('svg').cloneNode(true));
});
choices('#power-path .ak-choices', (i) => (art('route').innerHTML = route(i)));
choices('#footprint .ak-choices', (i) => (art('plan').innerHTML = plan(i)), 2);
choices('#enclosure .ak-options', (i) => (art('finish').innerHTML = exterior(2, !!i, true)));
for (const el of document.querySelectorAll('.ak-ranges .ak-art')) el.innerHTML = profile(el.dataset.art);

const play = find('[data-trace]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running = [];
function stop() {
  for (const animation of running) animation.cancel();
  running = [];
  play.textContent = 'Trace power';
}
choices('#layouts .ak-layouts', (i) => {
  stop();
  art('lineup').innerHTML = lineup(i);
  find('.ak-caption p').textContent = arrangements[i].caption;
});
play.addEventListener('click', () => {
  if (running.length) {
    stop();
    return;
  }
  const paths = [...art('lineup').querySelectorAll('.ak-flow')];
  play.textContent = 'Stop trace';
  running = paths.map((path) => {
    const step = Number(path.style.getPropertyValue('--step'));
    return path.animate(
      reduced ? [{ opacity: 0.2 }, { opacity: 1 }] : [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      {
        duration: reduced ? 220 : 840,
        delay: step * (reduced ? 220 : 840),
        fill: 'both',
        easing: 'ease-in-out',
      },
    );
  });
  const thisRun = running;
  Promise.allSettled(running.map((a) => a.finished)).then(() => {
    if (running === thisRun) {
      stop();
      play.textContent = 'Trace again';
    }
  });
});
reduced.addEventListener('change', stop);

// Approximate previews for the 23 labelled finishes on slide 8.
const colours = [
  [7032, 'b9b59d'],
  [7001, '899399'],
  [7031, '5b686e'],
  [7030, '928e85'],
  [7035, 'c5c7c4'],
  [7012, '555d61'],
  [9010, 'f2efe3'],
  [9001, 'ebe4d4'],
  [9002, 'dedfd3'],
  [2002, 'c94023'],
  [2004, 'ed640e'],
  [3000, 'ac3225'],
  [1013, 'e9dfc9'],
  [1015, 'e6d2b5'],
  [1014, 'dfc797'],
  [6027, '7ebabe'],
  [6019, 'bad4b1'],
  [6021, '8ca481'],
  [6011, '68825d'],
  [5012, '3385b1'],
  [5015, '2375ad'],
  [5010, '164883'],
  [5009, '205969'],
];
find('.ak-palette').innerHTML = colours
  .map(
    ([code, value]) =>
      `<button title="RAL ${code}" aria-label="RAL ${code}" style="--swatch:#${value}">${code}</button>`,
  )
  .join('');
choices(
  '.ak-palette',
  (i) => {
    const [code, value] = colours[i];
    find('[data-colour]').textContent = 'RAL ' + code + (code === 7035 ? ' · Standard' : '');
    art('finish').style.setProperty('--finish', '#' + value);
  },
  4,
);

const preview = find('#certification dialog');
find('.ak-preview').addEventListener('click', () => preview.showModal());
preview.addEventListener('click', (e) => {
  if (e.target === preview) preview.close();
});
preview.addEventListener('keydown', (e) => e.stopPropagation());

// Expand the compact source rows to a semantic matrix. Plain HTML retains its key without JS.
for (const table of document.querySelectorAll('.ak-matrix table')) {
  const methods = { T: 'Test', C: 'Compare', A: 'Assess' };
  table.createTHead().innerHTML =
    '<tr><th scope="col">Characteristic</th>' +
    Object.values(methods)
      .map((m) => `<th scope="col">${m}</th>`)
      .join('') +
    '</tr>';
  for (const row of table.tBodies[0].rows) {
    const flags = row.cells[1].textContent;
    row.deleteCell(1);
    for (const id in methods) {
      const cell = row.insertCell();
      const valid = flags.includes(id);
      cell.textContent = valid ? '✓' : '—';
      cell.setAttribute('aria-label', valid ? 'Available' : 'Not listed');
      if (valid) cell.className = 'ak-yes';
    }
  }
}
find('.ak-matrix .ak-note').textContent =
  'Compare = comparison with a reference design. A dash means the method is not listed for that check.';

// The catalogue's two verification paths share a reference bay and a finished board.
const topics = find('.ak-topics');
const views = [...topics.children].map((button) => document.getElementById(button.getAttribute('aria-controls')));
for (const figure of document.querySelectorAll('.ak-flowchart')) {
  const [sample, board] = figure.querySelectorAll('[data-art]');
  sample.innerHTML = exterior(1);
  board.innerHTML = exterior(3);
}
choices('.ak-topics', (index) => {
  views.forEach((view, i) => {
    view.hidden = i !== index;
  });
});
topics.hidden = false;
