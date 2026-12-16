import {GestureGate, nextStop, chapterPositions, easeStep} from './panel-navigation.js';

const root = document.documentElement;
const body = document.body;
const stories = [...document.querySelectorAll('.panel-story')];
const chapters = [...document.querySelectorAll('[data-reading-step]')];
const links = [...document.querySelectorAll('[data-panel-link]')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width:760px)');
const gesture = new GestureGate({threshold:4, quiet:115});
let stops = [], header = 80, readingTop = 80;
let animation = null, frame = 0, renderFrame = 0;
let touch = null;

addEventListener('site-navigation-open', () => { cancelMove(); touch = null; });

root.classList.add('panel-controller');
body.dataset.scrollState = 'idle';

function measure() {
  header = parseFloat(getComputedStyle(body).getPropertyValue('--panel-header')) || 80;
  const picture = compact.matches ? stories[0].querySelector('.panel-artwork, .panel-image').getBoundingClientRect().height : 0;
  readingTop = header + picture;
  const max = Math.max(0, root.scrollHeight - innerHeight);
  const measured = [];
  for (const chapter of chapters) {
    const rect = chapter.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(chapter).paddingBottom);
    const fits = rect.height - padding <= innerHeight - readingTop + 4;
    const bottom = fits ? rect.top + innerHeight - readingTop : rect.bottom;
    for (const y of chapterPositions(rect.top + scrollY, bottom + scrollY, readingTop, innerHeight)) {
      measured.push({y: Math.min(max, y), element: chapter});
    }
  }
  for (const element of document.querySelectorAll('#busbars, .panel-shared, #contact, footer')) {
    const rect = element.getBoundingClientRect();
    for (const y of chapterPositions(rect.top + scrollY, rect.bottom + scrollY, header, innerHeight)) {
      measured.push({y: Math.min(max, y), element});
    }
  }
  stops = measured.sort((a, b) => a.y - b.y).filter((stop, i, all) => !i || stop.y - all[i - 1].y > 3);
  scheduleRender();
}

function render() {
  renderFrame = 0;
  const marker = header + (innerHeight - header) * .5;
  let active = null;
  for (const story of stories) {
    const rect = story.getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) active = story;
    const items = [...story.querySelectorAll('[data-reading-step]')];
    let current = items[0];
    for (const item of items) {
      if (item.getBoundingClientRect().top <= readingTop + (innerHeight - readingTop) * .4) current = item;
    }
    story.querySelectorAll('[data-step]').forEach(link => {
      if (link.dataset.step === current.dataset.readingStep) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    const progress = items.indexOf(current) / Math.max(1, items.length - 1);
    story.style.setProperty('--panel-progress', progress);
    if (story === active) body.dataset.readingStep = current.dataset.readingStep;
  }
  const busbars = document.getElementById('busbars');
  const barId = busbars?.getBoundingClientRect().top <= marker ? 'busbars' : active?.id || stories[0]?.id;
  body.dataset.currentPanel = barId || 'contact';
  links.forEach(link => {
    if (link.dataset.panelLink === barId) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleRender() {
  if (!renderFrame) renderFrame = requestAnimationFrame(render);
}

function cancelMove() {
  cancelAnimationFrame(frame);
  animation = null;
  body.dataset.scrollState = 'idle';
}
function moveTo(stop, {immediate = false, focus = false} = {}) {
  if (!stop) return;
  cancelMove();
  const from = scrollY;
  const to = Math.max(0, Math.min(root.scrollHeight - innerHeight, stop.y));
  const duration = immediate || reducedMotion.matches || Math.abs(to - from) < 2 ? 0 : 320;
  const finish = () => {
    scrollTo({top: to, behavior: 'instant'});
    animation = null;
    body.dataset.scrollState = 'idle';
    if (focus && stop.element) {
      if (!stop.element.hasAttribute('tabindex')) stop.element.setAttribute('tabindex', '-1');
      stop.element.focus({preventScroll: true});
    }
    scheduleRender();
  };
  if (!duration) { finish(); return; }
  animation = {stop};
  body.dataset.scrollState = 'moving';
  let started;
  const tick = now => {
    started ??= now;
    const progress = Math.min(1, (now - started) / duration);
    scrollTo({top: from + (to - from) * easeStep(progress), behavior: 'instant'});
    if (progress < 1) frame = requestAnimationFrame(tick);
    else finish();
  };
  frame = requestAnimationFrame(tick);
}
function advance(direction) {
  const start = animation?.stop.y ?? scrollY;
  const next = nextStop(stops, start, direction);
  if (next && Math.abs(next.y-start)>3) moveTo(next);
}
function editable(target) {
  return target instanceof Element && target.closest('dialog, #sw-palette, input, textarea, select, [contenteditable="true"], [role="slider"], [data-site-navigation], [data-nav-backdrop], .mobile-nav:not([hidden]), .site-mobile-nav:not([hidden]), .solutions-menu[open], .catalogue-access details[open]');
}

addEventListener('wheel', event => {
  // Preserve zoom, horizontal gestures, controls and the expanded mobile menu.
  if (event.ctrlKey || event.metaKey || event.shiftKey || editable(event.target) || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  event.preventDefault();
  const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  const direction = gesture.input(event.deltaY * scale, performance.now(), false);
  if (direction) advance(direction);
}, {passive: false});

addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || editable(event.target)) { touch = null; return; }
  const first = event.touches[0];
  touch = {x: first.clientX, y: first.clientY, used: false};
}, {passive: true});
addEventListener('touchmove', event => {
  if (!touch || event.touches.length !== 1) return;
  const dx = touch.x - event.touches[0].clientX;
  const dy = touch.y - event.touches[0].clientY;
  if (Math.abs(dx) > Math.abs(dy)) return;
  if (event.cancelable) event.preventDefault();
  if (touch.used || Math.abs(dy) < 32) return;
  touch.used = true;
  advance(Math.sign(dy));
}, {passive: false});
for (const name of ['touchend', 'touchcancel']) addEventListener(name, () => { touch = null; }, {passive: true});

addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || editable(event.target)) return;
  if (event.key === 'Tab' || event.key === 'Escape') { cancelMove(); return; }
  if (event.key === ' ' && event.target.closest('button')) return;
  const direction = ['ArrowDown', 'PageDown'].includes(event.key) || event.key === ' ' && !event.shiftKey ? 1
    : ['ArrowUp', 'PageUp'].includes(event.key) || event.key === ' ' && event.shiftKey ? -1 : 0;
  if (!direction && !['Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  if (event.repeat) return;
  if (event.key === 'Home') moveTo(stops[0]);
  else if (event.key === 'End') moveTo(stops.at(-1));
  else advance(direction);
});

function hashStop(hash) {
  let id;
  try { id = decodeURIComponent(hash.replace(/^#/, '')); } catch { return null; }
  if (!id || id === 'top' || id === 'main') return stops[0];
  const element = document.getElementById(id);
  if (!element) return null;
  const chapter = element.matches('.panel-story') ? element.querySelector('[data-reading-step]')
    : element.closest('[data-reading-step]') || element;
  return stops.find(stop => stop.element === chapter) || {y: chapter.getBoundingClientRect().top + scrollY - header, element: chapter};
}
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  measure();
  const stop = hashStop(anchor.hash);
  if (!stop) return;
  event.preventDefault();
  if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
  // Direct product selections may jump across several products; reading steps
  // and adjacent panel changes always use the same bounded animation.
  moveTo(stop, {immediate: Math.abs(stop.y - scrollY) > innerHeight * 2.5, focus: event.detail === 0});
});
addEventListener('hashchange', () => moveTo(hashStop(location.hash), {immediate: true}));
// Scrollbar dragging and keyboard focus remain real document navigation.
addEventListener('pointerdown', event => {
  if (event.clientX >= root.clientWidth) cancelMove();
});
addEventListener('scroll', scheduleRender, {passive: true});
let resizeFrame;
addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    const previous = animation?.stop || stops.find(stop => Math.abs(stop.y - scrollY) < 4);
    cancelMove();
    measure();
    if (previous) moveTo(stops.find(stop => stop.element === previous.element), {immediate: true});
  });
});
reducedMotion.addEventListener('change', () => {
  if (animation) moveTo(animation.stop, {immediate: true});
});
measure();
// The module may finish loading after the browser has already followed a
// fragment. Align it under the pinned photo once the fonts have settled.
async function alignInitialChapter() {
  await document.fonts.ready;
  measure();
  if (location.hash) moveTo(hashStop(location.hash), {immediate: true});
}
if (document.readyState === 'complete') alignInitialChapter();
else addEventListener('load', alignInitialChapter, {once:true});

// The catalogue index changes the positions of all reading chapters.
document.querySelector('#catalogue-access details')?.addEventListener('toggle', measure);
