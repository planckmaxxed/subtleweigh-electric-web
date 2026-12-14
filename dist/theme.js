(() => {
  const root = document.documentElement;
  const preference = 'sw-theme';
  const assetRoot = new URL('assets/', document.currentScript.src);
  const lightRoot = new URL('light/', assetRoot);
  const imageExtension = /\.(?:svg|png|jpe?g|webp|gif|avif|ico)$/i;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const imageElements = 'img[src], img[srcset], picture source[srcset]';
  let button;
  let transition;
  let fallbackTimer;

  function lightEnabled() {
    return root.classList.contains('light');
  }

  function readPreference() {
    try {
      return localStorage.getItem(preference) === 'light';
    } catch {
      return false;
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

  function reflectButton(light) {
    if (!button) return;
    button.setAttribute('aria-pressed', String(light));
    button.querySelector('.site-theme-action').textContent = light ? 'Dark' : 'Light';
    button.title = light ? 'Switch to dark theme' : 'Switch to light theme';
  }

  function applyTheme(light) {
    const changed = lightEnabled() !== light;
    root.classList.toggle('light', light);
    reflectButton(light);
    refreshImages();
    if (changed) window.dispatchEvent(new Event('site-theme-change'));
  }

  function switchTheme(light) {
    const change = () => {
      applyTheme(light);
      try {
        localStorage.setItem(preference, light ? 'light' : 'dark');
      } catch {
        // A user can still switch themes for this page when storage is blocked.
      }
    };

    if (reduceMotion.matches) {
      change();
    } else if (document.startViewTransition && document.visibilityState === 'visible') {
      transition?.skipTransition();
      const current = document.startViewTransition(change);
      transition = current;
      current.ready.catch(() => {});
      current.finished.then(() => {
        if (transition === current) transition = undefined;
      }).catch(() => {});
    } else {
      root.classList.add('site-theme-fading');
      change();
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(() => root.classList.remove('site-theme-fading'), 240);
    }
  }

  root.classList.toggle('light', readPreference());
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
    reflectButton(lightEnabled());
    button.hidden = false;
    button.addEventListener('keydown', event => {
      if (event.key === ' ') event.stopPropagation();
    });
    button.addEventListener('click', () => {
      if (!transition) switchTheme(!lightEnabled());
    });
  });

  window.addEventListener('storage', event => {
    if (event.key === preference) applyTheme(readPreference());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyTheme(readPreference());
  });
})();
