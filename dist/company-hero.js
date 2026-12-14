// Replays the company hero animation every time the hero scrolls back into view.
const hero = document.querySelector('.company-hero');
if (hero) {
  const play = () => { hero.classList.remove('is-playing'); void hero.offsetWidth; hero.classList.add('is-playing'); };
  const check = () => {
    const r = hero.getBoundingClientRect();
    const visible = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (visible <= 0) hero.classList.remove('is-playing');
    else if (visible >= Math.min(r.height, innerHeight) * 0.35 && !hero.classList.contains('is-playing')) play();
  };
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', check);
  check();
}
