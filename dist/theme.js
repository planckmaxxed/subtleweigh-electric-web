(() => {
  const root = document.documentElement;
  const preference = 'sw-theme';
  const assetRoot = new URL('assets/', document.currentScript.src);
  const lightRoot = new URL('light/', assetRoot);
  const imageExtension = /\.(?:svg|png|jpe?g|webp|gif|avif|ico)$/i;
  const names = {dark:'Dark', light:'Light', contrast:'High Contrast'};
  const valid = name => Object.hasOwn(names, name);
  const preview = new URLSearchParams(location.search).get('preview');
  let active = valid(preview) ? preview : readPreference();
  let menu;
  const imageElements = 'img[src], img[srcset], picture source[srcset]';
  let button;
  let pendingTheme = 0;
  let preparedScene;

  function lightEnabled() {
    return root.classList.contains('light');
  }

  function readPreference() {
    try {
      const value = localStorage.getItem(preference);
      return valid(value) ? value : 'dark';
    } catch {
      return 'dark';
    }
  }

  function imageURL(source, light = lightEnabled()) {
    let url;
    try {
      url = new URL(source, document.baseURI);
    } catch {
      return source;
    }
    if (url.origin !== assetRoot.origin ||
        !url.pathname.startsWith(assetRoot.pathname) ||
        !imageExtension.test(url.pathname)) return source;
    const currentLight = url.pathname.startsWith(lightRoot.pathname);
    if (currentLight === light) return source;
    const from = currentLight ? lightRoot : assetRoot;
    const to = light ? lightRoot : assetRoot;
    url.pathname = to.pathname + url.pathname.slice(from.pathname.length);
    return url.href;
  }

  function updateImage(element) {
    for (const attr of ['src', 'srcset']) {
      const source = element.getAttribute(attr);
      if (!source || source.startsWith('data:')) continue;
      const target = attr === 'src' ? imageURL(source) : source.split(',').map(candidate => {
        const [url, ...descriptors] = candidate.trim().split(/\s+/);
        return [imageURL(url), ...descriptors].join(' ');
      }).join(', ');
      if (target !== source) element.setAttribute(attr, target);
    }
  }

  function refreshImages() {
    document.querySelectorAll(imageElements).forEach(updateImage);
  }

  // Night exposures include a black backdrop. Decode the matching base
  // before switching its blend mode, even when another tab changes theme.
  function prepareScene(light) {
    const base = document.querySelector('.studio-scene img[data-pass="all"]');
    if (!base) return;
    const src = imageURL(base.src, light);
    if (preparedScene?.src === src) return preparedScene.ready;
    const image = new Image();
    image.fetchPriority = 'high';
    image.src = src;
    const ready = image.decode().catch(() => {
      if (preparedScene?.image === image) preparedScene = undefined;
    });
    preparedScene = {src, image, ready};
    return ready;
  }

  async function switchTheme(name) {
    const change = ++pendingTheme;
    const light = name === 'light';
    if (light !== lightEnabled()) {
      const ready = prepareScene(light);
      if (ready) await ready;
    }
    if (change === pendingTheme) applyTheme(name);
  }

  function applyTheme(name) {
    const changed = active !== name;
    active = name;
    root.classList.toggle('light', name === 'light');
    root.classList.toggle('contrast', name === 'contrast');
    root.dataset.theme = name;
    if (button) {
      button.title = 'Colour theme · ' + names[name];
      button.setAttribute('aria-label', button.title);
      for (const item of menu.children) {
        item.setAttribute('aria-checked', String(item.dataset.theme === name));
        item.tabIndex = item.dataset.theme === name ? 0 : -1;
      }
    }
    refreshImages();
    if (changed) window.dispatchEvent(new Event('site-theme-change'));
  }

  function closeMenu(restore = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    button.setAttribute('aria-expanded','false');
    if (restore) button.focus({preventScroll:true});
  }
  function openMenu() {
    prepareScene(!lightEnabled());
    const box = button.getBoundingClientRect();
    // The desktop presentation scales its page with CSS zoom. Convert
    // viewport coordinates back into the menu's CSS pixels.
    const scale = box.width / button.offsetWidth || 1;
    menu.style.right = Math.max(8, Math.min(innerWidth/scale - 232, (innerWidth-box.right)/scale))+'px';
    menu.style.top = (box.bottom/scale+8)+'px';
    menu.hidden = false;
    button.setAttribute('aria-expanded','true');
    menu.querySelector('[aria-checked=true]').focus({preventScroll:true});
  }
  function choose(name) {
    closeMenu(true);
    switchTheme(name);
    const url = new URL(location.href);
    if (url.searchParams.has('preview')) {
      url.searchParams.delete('preview');
      history.replaceState(history.state,'',url);
    }
    try { localStorage.setItem(preference,name); } catch {}
  }

  applyTheme(active);
  window.siteThemeImage = imageURL;

  // Follow the gallery and diagram components when they insert or swap artwork.
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') {
        if (record.target.matches(imageElements)) updateImage(record.target);
        continue;
      }
      for (const added of record.addedNodes) {
        if (added.nodeType !== Node.ELEMENT_NODE) continue;
        if (added.matches(imageElements)) updateImage(added);
        added.querySelectorAll(imageElements).forEach(updateImage);
      }
    }
  });
  observer.observe(root, {subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'srcset']});

  document.addEventListener('DOMContentLoaded', () => {
    refreshImages();
    button = document.querySelector('.site-theme-switch');
    if (!button) return;
    button.removeAttribute('aria-pressed');
    button.setAttribute('aria-haspopup','menu');
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-controls','sw-palette');
    button.innerHTML = '<i class="sw-swatch" aria-hidden="true"></i><span class="site-theme-action">Theme</span>';
    menu = document.createElement('div');
    menu.id = 'sw-palette';
    menu.hidden = true;
    menu.setAttribute('role','menu');
    menu.setAttribute('aria-label','Colour theme');
    for (const [key, name] of Object.entries(names)) {
      const item = document.createElement('button');
      item.type = 'button';
      item.setAttribute('role','menuitemradio');
      item.dataset.theme = key;
      item.innerHTML = '<i class="sw-swatch" aria-hidden="true"></i>' + name;
      item.onclick = () => choose(key);
      menu.append(item);
    }
    document.body.append(menu);
    applyTheme(active);
    button.hidden = false;
    button.onclick = () => menu.hidden ? openMenu() : closeMenu();
    button.onkeydown = event => {
      event.stopPropagation();
      if (['ArrowDown','ArrowUp'].includes(event.key)) {
        event.preventDefault();
        openMenu();
      }
    };
    menu.onkeydown = event => {
      event.stopPropagation();
      const key = event.key;
      if (key === 'Escape' || key === 'Tab') return closeMenu(true);
      const items = [...menu.children];
      const index = items.indexOf(document.activeElement);
      const pos = {ArrowDown:index+1, ArrowUp:index-1, Home:0, End:items.length-1}[key];
      if (pos !== undefined) {
        event.preventDefault();
        items[(pos+items.length)%items.length].focus({preventScroll:true});
      }
    };
    const outside = e => { if (!menu.contains(e.target) && !button.contains(e.target)) closeMenu(); };
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    window.addEventListener('resize', () => closeMenu());
  });

  window.addEventListener('storage', event => {
    if (event.key === preference) switchTheme(readPreference());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) switchTheme(readPreference());
  });
})();
