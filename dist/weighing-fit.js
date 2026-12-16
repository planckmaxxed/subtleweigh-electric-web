// Weighing page: shrink each studio equipment picture's box to the picture itself, so the soft edge fade
// (set in weighing-screens.css) lands on the picture's real edges instead of an empty letterbox.
(() => {
  const imgs = [...document.querySelectorAll('.weighing-page .w-equipment-stage img')];
  const fit = () => {
    if (innerWidth < 761 || document.documentElement.classList.contains('light'))
      return imgs.forEach((i) => {
        i.style.width = i.style.height = i.style.marginInline = '';
      });
    imgs.forEach((i) => {
      if (!i.naturalWidth) return;
      i.style.width = i.style.height = '';
      const b = i.getBoundingClientRect();
      if (!b.width || !b.height) return;
      const r = i.naturalWidth / i.naturalHeight;
      let w = b.width,
        h = w / r;
      if (h > b.height) {
        h = b.height;
        w = h * r;
      }
      i.style.setProperty('width', Math.round(w) + 'px', 'important');
      i.style.setProperty('height', Math.round(h) + 'px', 'important');
      i.style.setProperty('margin-inline', 'auto', 'important');
    });
  };
  imgs.forEach((i) => (i.complete ? 0 : i.addEventListener('load', fit)));
  addEventListener('load', fit);
  addEventListener('resize', fit);
  addEventListener('site-theme-change', fit);
  new MutationObserver(fit).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['src'],
  });
})();
