// Kolkata works gallery: ‹ › arrows to step through the photos (they use the gallery's own photo buttons).
document.querySelectorAll('.home-page .manufacturing-showcase [data-photo-gallery]').forEach(fig=>{
 const svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 const make=(dir,label,d)=>{const b=document.createElement('button');b.type='button';b.className='gallery-arrow gallery-arrow-'+dir;b.setAttribute('aria-label',label);b.innerHTML=svg(d);
  b.addEventListener('click',()=>{const dots=[...fig.querySelectorAll('.photo-dots [data-photo-index]')];if(!dots.length)return;
   const i=Number(fig.dataset.photoIndex)||0,n=dots.length;dots[(i+(dir==='next'?1:n-1))%n].click()});return b};
 const frame=fig.querySelector('.photo-gallery-frame')||fig;
 frame.append(make('prev','Previous photo','M15 5l-7 7 7 7'),make('next','Next photo','M9 5l7 7-7 7'));});

// Our clients figures count up once when they come into view.
(()=>{const items=[...document.querySelectorAll('.client-stats [data-count-to]')];if(!items.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const run=()=>items.forEach(el=>{const to=+el.dataset.countTo,suf=el.dataset.countSuffix||'',t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/600),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString('en-IN')+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){run();io.disconnect()}},{threshold:.5});io.observe(items[0].closest('.client-stats'));})();

// The four exposures share a fixed camera. A preview never locks the scene.
function initStudio(studio) {
  if (!studio) return;
  const images = [...studio.querySelectorAll('[data-pass]')];
  const labels = [...studio.querySelectorAll('.studio-nav [data-zone]')];
  const map = studio.querySelector('.studio-inspector svg');
  const models = [...studio.querySelectorAll('.studio-inspector path')];
  const tip = studio.querySelector('.studio-tooltip');
  let timer;
  let requested = 'all';
  let currentModel;
  function showName(model) {
    if (!tip) return;
    currentModel = model;
    tip.hidden = !model;
    if (!model) return;
    tip.textContent = model.getAttribute('aria-label');
    // Work in local CSS pixels so browser and site zoom cannot move the pointer.
    const bounds = model.getBBox();
    const box = map.viewBox.baseVal;
    const width = tip.parentElement.clientWidth;
    const x = (bounds.x + bounds.width / 2) * width / box.width;
    const edge = tip.offsetWidth / 2 + 6;
    const centre = Math.max(edge, Math.min(width - edge, x));
    tip.style.left = centre + 'px';
    tip.style.top = (bounds.y * width / box.width - 9) + 'px';
    tip.style.setProperty('--tip-x', (tip.offsetWidth / 2 + x - centre) + 'px');
    tip.style.setProperty('--tip-color', getComputedStyle(model).getPropertyValue('--glow') || 'var(--violet)');
  }
  if (map) {
    new ResizeObserver(() => { if (currentModel) showName(currentModel); }).observe(map);
    // One Tab stop for the whole display. Arrow keys move across the models.
    map.addEventListener('keydown', event => {
      const i = models.indexOf(event.target);
      if (i < 0) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        light(models[i].dataset.zone, models[i]);
        return;
      }
      const next = {ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:models.length-1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      models[i].setAttribute('tabindex', '-1');
      const target = models[(next + models.length) % models.length];
      target.setAttribute('tabindex', '0');
      target.focus({preventScroll:true});
    });
  }
  function light(key, model) {
    clearTimeout(timer);
    showName(model);
    requested = key;
    paint();
  }
  function paint() {
    const key = requested;
    const target = images.find(img => img.dataset.pass === key);
    const active = target?.complete && target.naturalWidth && target.currentSrc === target.src ? key : 'all';
    if (studio.dataset.lit === active) return;
    studio.dataset.lit = active;
    for (const img of images) img.classList.toggle('is-lit', img.dataset.pass === active);
    for (const label of labels) label.classList.toggle('is-lit', label.dataset.zone === active);
  }
  for (const img of images) img.addEventListener('load', paint);
  window.addEventListener('site-theme-change', () => {
    // Never crossfade an old hover exposure over the new base.
    paint();
    for (const img of images) {
      for (const animation of img.getAnimations()) {
        if (animation.transitionProperty === 'opacity') animation.finish();
      }
    }
    if (currentModel) showName(currentModel);
  });
  const reset = () => light('all');
  const pause = () => { clearTimeout(timer); timer = setTimeout(reset, 55); };
  for (const zone of studio.querySelectorAll('[data-zone]')) {
    const preview = () => light(zone.dataset.zone, zone.matches('.studio-inspector path') ? zone : null);
    zone.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') preview();
    });
    zone.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'touch') pause();
    });
    zone.addEventListener('focusin', e => {
      if (e.target.matches(':focus-visible')) preview();
    });
    zone.addEventListener('focusout', reset);
    // A short tap substitutes for hover on touchscreens. Links still navigate.
    zone.addEventListener('click', e => {
      if (e.target.closest('a') || e.pointerType === 'mouse') return;
      preview();
      if (e.detail !== 0) timer = setTimeout(reset, 1650);
    });
  }
  document.addEventListener('keydown', e => {if (e.key === 'Escape') reset();});
  document.addEventListener('visibilitychange', () => {if (document.hidden) reset();});
  window.addEventListener('pagehide', reset);
}
initStudio(document.querySelector('.studio'));

const selectors = document.querySelectorAll('.product-select button');
for (const selector of selectors) {
  selector.addEventListener('click', () => {
    for (const other of selectors) {
      other.setAttribute('aria-pressed', String(selector === other));
      document.getElementById(other.getAttribute('aria-controls')).hidden = selector !== other;
    }
  });
}
