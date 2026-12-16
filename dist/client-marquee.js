// Continuous client strip with previous/next arrows. One set of cards is duplicated for a seamless loop.
for (const root of document.querySelectorAll('[data-client-carousel]')) {
  const viewport = root.querySelector('.client-marquee');
  const track = root.querySelector('.client-track');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = 40;                       // px per second
  let offset = 0, target = null, hovering = false, last = performance.now();
  // Measure between matching cards so the wrap includes the gap between sets.
  const loop = () => track.children[track.children.length / 2].offsetLeft - track.firstElementChild.offsetLeft;
  const step = () => { const c = track.querySelector('.client-card'); return c.offsetWidth + parseFloat(getComputedStyle(track).gap || 0); };
  const wrap = v => { const L = loop(); return ((v % L) + L) % L; };
  function frame(now) {
    const dt = Math.min(now - last, 64) / 1000; last = now;
    if (target !== null) {
      const d = target - offset;
      offset += d * Math.min(1, dt * 9);
      if (Math.abs(d) < 0.5) { offset = target; target = null; }
    } else if (!hovering && !reduce.matches) offset += speed * dt;
    const L = loop();
    if (offset >= L || offset < 0) { const w = wrap(offset); if (target !== null) target += w - offset; offset = w; }
    track.style.transform = `translateX(${-offset}px)`;
    requestAnimationFrame(frame);
  }
  root.querySelector('[data-dir="prev"]').addEventListener('click', () => { target = (target ?? offset) - step(); });
  root.querySelector('[data-dir="next"]').addEventListener('click', () => { target = (target ?? offset) + step(); });
  viewport.addEventListener('pointerenter', () => hovering = true);
  viewport.addEventListener('pointerleave', () => hovering = false);
  viewport.addEventListener('focusin', () => hovering = true);
  viewport.addEventListener('focusout', () => hovering = false);
  requestAnimationFrame(frame);
}
