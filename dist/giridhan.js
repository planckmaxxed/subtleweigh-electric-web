(() => {
  const list = document.querySelector('.mom-tabs');
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  function select(tab) {
    tabs.forEach(button => {
      const active = button === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' ? (i+1)%tabs.length : event.key === 'ArrowLeft' ? (i+tabs.length-1)%tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 : null;
      if (next === null) return;
      event.preventDefault(); select(tabs[next]); tabs[next].focus();
    });
  });
  const dialog = document.querySelector('.mom-lightbox');
  let opener;
  document.querySelectorAll('[data-enlarge]').forEach(button => button.addEventListener('click', () => {
    opener = button;
    const image = document.querySelector('#mom-lightbox-image');
    image.src = button.dataset.enlarge; image.alt = button.dataset.imageLabel;
    document.querySelector('#mom-original').href = button.dataset.enlarge;
    document.querySelector('#mom-lightbox-title').textContent = button.dataset.imageLabel;
    dialog.showModal();
  }));
  dialog.querySelector('[data-close-screen]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
})();
