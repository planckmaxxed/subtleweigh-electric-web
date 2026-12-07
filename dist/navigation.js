// A single menu layer. The fixed bar remains reachable when page scrolling is locked.
(() => {
  const shell = document.querySelector('[data-site-navigation]');
  if (!shell) return;
  const panel = shell.querySelector('#sw-panel');
  const backdrop = document.querySelector('[data-nav-backdrop]');
  const triggers = [...shell.querySelectorAll('[data-nav-open]')];
  const views = [...shell.querySelectorAll('[data-nav-view]')];
  const input = shell.querySelector('#sw-search-input');
  const results = shell.querySelector('.sw-search-results');
  const status = shell.querySelector('.sw-search-status');
  const entries = JSON.parse(document.querySelector('#sw-search-index').textContent);
  const index = entries.filter((entry, i) => entries.findIndex(other => other.href === entry.href && other.title === entry.title) === i);
  let open = null, opener = null, previousOverflow = '';
  const inertBefore = new Map();

  function close(restore = true) {
    if (!open) return;
    panel.hidden = true;
    shell.removeAttribute('role');
    shell.removeAttribute('aria-modal');
    shell.removeAttribute('aria-label');
    backdrop.hidden = true;
    triggers.forEach(button => button.setAttribute('aria-expanded', 'false'));
    shell.querySelector('.sw-menu-toggle').setAttribute('aria-label', 'Open menu');
    document.documentElement.style.overflow = previousOverflow;
    inertBefore.forEach((value, element) => { element.inert = value; });
    inertBefore.clear();
    open = null;
    if (restore && opener?.getClientRects().length) opener.focus({preventScroll: true});
  }

  function search() {
    const query = input.value.trim().toLowerCase();
    const words = query.split(/\s+/);
    const matches = query ? index.filter(item => words.every(word => `${item.title} ${item.description} ${item.context}`.toLowerCase().includes(word))).slice(0, 16) : index.filter(item => ['Giridhan case study', 'WS-400 belt weighfeeder', 'ABB ArTu K', 'Company profile'].includes(item.title));
    const found = matches.filter((entry, i) => matches.findIndex(other => other.href === entry.href) === i);
    results.replaceChildren();
    found.forEach(item => {
      const li = document.createElement('li'), a = document.createElement('a'), small = document.createElement('small');
      a.href = item.href; a.textContent = item.title;
      small.textContent = item.context; a.append(small); li.append(a); results.append(li);
    });
    status.textContent = query ? (found.length ? `${found.length} matching destination${found.length === 1 ? '' : 's'}` : 'No matches. Try a product name, application or document.') : 'Popular destinations';
  }

  function show(button) {
    const key = button.dataset.navOpen;
    if (open === key) { close(); return; }
    if (!open) {
      dispatchEvent(new Event('site-navigation-open'));
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.querySelectorAll('main, .global-footer, body > .route-nav').forEach(element => { inertBefore.set(element, element.inert); element.inert = true; });
    }
    open = key; opener = button;
    views.forEach(view => { view.hidden = view.dataset.navView !== key; });
    triggers.forEach(trigger => trigger.setAttribute('aria-expanded', String(trigger === button)));
    shell.querySelector('.sw-menu-toggle').setAttribute('aria-label', key === 'mobile' ? 'Close menu' : 'Open menu');
    panel.hidden = false; backdrop.hidden = false;
    const title = key === 'mobile' ? 'Explore Subtleweigh' : key === 'search' ? 'Search the site' : key === 'documents' ? 'Product information' : button.textContent.trim();
    shell.querySelector('#sw-panel-label').textContent = title;
    panel.setAttribute('aria-label', title);
    shell.setAttribute('role', 'dialog');
    shell.setAttribute('aria-modal', 'true');
    shell.setAttribute('aria-label', title);
    panel.scrollTop = 0;
    if (key === 'search') { search(); input.focus(); }
    else if (key.startsWith('category')) shell.querySelector(`[data-nav-view="${key}"] [role="tab"][aria-selected="true"]`).focus();
    else shell.querySelector('[data-nav-close]').focus();
  }

  triggers.forEach(button => button.addEventListener('click', () => show(button)));
  shell.querySelector('[data-nav-close]').addEventListener('click', () => close());
  backdrop.addEventListener('click', () => close());
  shell.addEventListener('click', event => { if (event.target.closest('a')) close(false); });
  input.addEventListener('input', search);
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    const visible = [...shell.querySelectorAll('a[href], button, input, summary')].filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length);
    const first = visible[0], last = visible[visible.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  shell.querySelectorAll('[role="tablist"]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    function select(tab) {
      tabs.forEach(button => {
        const selected = button === tab;
        button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1;
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      });
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        const next = event.key === 'ArrowDown' ? (i+1)%tabs.length : event.key === 'ArrowUp' ? (i+tabs.length-1)%tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 : null;
        if (next === null) return;
        event.preventDefault(); select(tabs[next]); tabs[next].focus();
      });
    });
  });
  // Mobile uses two levels with named groups, rather than three nested screens.
  shell.querySelectorAll('.sw-mobile-category').forEach(details => details.addEventListener('toggle', () => {
    if (details.open) shell.querySelectorAll('.sw-mobile-category').forEach(other => { if (other !== details) other.open = false; });
  }));
  matchMedia('(max-width: 1050px)').addEventListener('change', () => close(false));
  addEventListener('pageshow', () => close(false));
  const updateBar = () => shell.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', updateBar, {passive: true}); updateBar();
  const filename = location.pathname.split('/').pop() || 'index.html';
  shell.querySelectorAll('a[href]').forEach(a => { if (a.getAttribute('href') === filename) a.setAttribute('aria-current', 'page'); });
  function revealIndustry() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id ? document.getElementById(id) : null;
    if (target?.matches('[data-industry]') && target.hidden) {
      document.querySelector('[data-industry-filter="all"]')?.click();
      target.scrollIntoView({block: 'start'});
    }
  }
  addEventListener('hashchange', revealIndustry); revealIndustry();
})();
