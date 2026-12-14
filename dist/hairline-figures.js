// Mounts Hairline figures on [data-hairline] elements. Figures in hidden menus mount the first time they become visible.
import * as hairline from './vendor/hairline/index.js';
const pending = new Set(document.querySelectorAll('[data-hairline]'));
function mountVisible() {
  for (const el of pending) {
    if (!el.offsetWidth) continue;
    const make = hairline[el.dataset.hairline];
    if (make) make(el, { theme: 'dark', intensity: 0.6, play: el.dataset.play !== 'false', label: el.getAttribute('aria-label') || undefined });
    pending.delete(el);
  }
  if (!pending.size) observer.disconnect();
}
const observer = new MutationObserver(mountVisible);
observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'open'] });
mountVisible();
