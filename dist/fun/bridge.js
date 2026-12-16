// This script runs before the standalone plant initializes its first WebGL scene.
(() => {
  const root = document.documentElement;
  let host = window;
  try {
    if (parent.location.origin === location.origin) host = parent;
  } catch { /* Cross-origin embeds keep the standalone appearance. */ }
  function syncTheme() {
    const detail = host.document.documentElement.dataset.theme || 'light';
    root.dataset.theme = detail;
    window.dispatchEvent(new CustomEvent('sw-theme', {detail}));
  }
  syncTheme();
  host.addEventListener('site-theme-change', syncTheme);
  addEventListener('pagehide', event => {
    if (!event.persisted) host.removeEventListener('site-theme-change', syncTheme);
  });
  window.swSoundEnabled = () => window.swTour?.sound() || false;
  window.swBusy = () => !!(window.swTruck?.active || window.swRooftop?.active ||
    document.querySelector('dialog[open]'));
  // Stop drawing the campus under overlays. Keep the original render loop
  // available for driving and rooftop views, which share the scene.
  let last = 0, wakeUntil = 0;
  function wake() { wakeUntil = performance.now() + 550; }
  for (const type of ['pointerdown','keydown','resize','wheel','sw-theme','sw-retro','close','visibilitychange']) {
    addEventListener(type, wake, {capture:true, passive:true});
  }
  window.swSleep = time => {
    if (!last) { last = time; return false; }
    if (window.frameElement?.inert || document.hidden || document.querySelector('dialog[open]')) return true;
    if (time > wakeUntil && time - last < 500 && !window.swTruck?.active &&
        !window.swRooftop?.active && window.swTour?.resting()) return true;
    last = time;
    return false;
  };
})();
