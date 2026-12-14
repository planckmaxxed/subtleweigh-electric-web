// Section bar helpers: keep the highlighted chip in view on phones, and on the Industries page
// switch the bar between the "Applications" and "Projects" headings as the reader scrolls.
const route = document.querySelector('.company-route');
if (route) {
  const tabs = [...route.querySelectorAll('.about-tab[data-heading]')];
  const groups = [...route.querySelectorAll('.about-sections[data-group]')];
  let last = null;
  const update = () => {
    const active = route.querySelector('.about-sections a[aria-current=location]');
    if (groups.length) {
      const group = active ? active.closest('[data-group]').dataset.group : groups[0].dataset.group;
      groups.forEach(g => { const hide = g.dataset.group !== group; if (g.hidden !== hide) g.hidden = hide; });
      tabs.forEach(t => {
        const on = t.dataset.heading === group;
        if (on && !t.hasAttribute('aria-current')) t.setAttribute('aria-current', 'page');
        if (!on && t.hasAttribute('aria-current')) t.removeAttribute('aria-current');
      });
    }
    if (active && active !== last) {
      last = active;
      const bar = active.closest('.about-sections');
      bar.scrollTo({ left: active.offsetLeft - bar.offsetLeft - 16, behavior: 'smooth' });
    }
  };
  new MutationObserver(update).observe(route, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  update();
}
