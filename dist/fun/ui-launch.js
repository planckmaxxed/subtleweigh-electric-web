import { monogram, panorama } from './ui-intro-art.js';

const $ = id => document.getElementById(id);
const root = document.documentElement, header = document.querySelector('.sw-header');
const game = $('launch'), frame = $('campus'), start = $('start-plant'), status = $('ready-status');
const sound = $('launch-sound'), motion = $('launch-motion'), hint = $('arcade-tip');
const sky = $('plant-sky'), mark = $('sw-pixels'), title = $('sw-play');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const tips = [hint.textContent, 'Find six golden symbols to unlock a game.', 'Find the cat near the weigh feeder.', 'Tap a truck on the campus road.', 'Look for a ladder at the power plant.', 'Try tapping the moon at night.'];
let flat = false, ready = false, queued = false, failed = false, entered = false;
let audio, drawLogo, drawSky, paused, last, tick, elapsed = 0, clue = 0;
title.replaceChildren(...Array.from(title.textContent, (letter, index) => {
  const glyph = document.createElement('b');
  glyph.textContent = glyph.dataset.letter = letter;
  glyph.style.setProperty('--i',index);
  return glyph;
}));

if (!window.AudioContext) sound.hidden = true;
sound.onclick = () => {
  const enabled = sound.getAttribute('aria-pressed') !== 'true';
  sound.setAttribute('aria-pressed',String(enabled));
  sound.title = enabled ? 'Mute sound' : 'Enable sound';
  if (enabled) {
    try {
      audio ||= new AudioContext();
      audio.resume().catch(()=>{});
    } catch {
      sound.hidden = true;
      sound.setAttribute('aria-pressed','false');
    }
  } else audio?.suspend();
};
function startChime() {
  if (!frame.contentWindow.swSoundEnabled?.()) frame.contentDocument.getElementById('sound')?.click();
  if (!audio) return;
  [523,659,784,1047].forEach((hz,index) => {
    const tone=audio.createOscillator(), level=audio.createGain();
    const t=audio.currentTime + index*.075;
    tone.type='square';
    tone.frequency.value=hz;
    level.gain.setValueAtTime(.025,t);
    level.gain.exponentialRampToValueAtTime(.0001,t+.16);
    tone.connect(level).connect(audio.destination);
    tone.start(t);
    tone.stop(t+.16);
  });
  setTimeout(()=>audio.close(),600);
}
window.toggleSiteNav = () => {
  header.inert = root.classList.toggle('in-plant');
  if (!header.inert) header.querySelector('a').focus({preventScroll:true});
  return !header.inert;
};

function redraw() {
  if (entered) return;
  drawSky = panorama(sky,root.dataset.theme,hint.offsetHeight);
  drawSky(elapsed);
}
function play(now) {
  if (paused || entered) return;
  tick=requestAnimationFrame(play);
  if (now-last<1000/24) return;
  elapsed += Math.min(.18,(now-last)/1000);
  if (elapsed>=.35 && !game.classList.contains('assembled')) game.classList.add('assembled');
  last=now;
  drawSky(elapsed);
  drawLogo?.(elapsed);
  const next = Math.floor(elapsed/6) % tips.length;
  if (!flat && !failed && next !== clue) {
    clue=next;
    hint.textContent=tips[clue];
  }
}
function pause(value) {
  paused=value;
  motion.title=paused?'Play animation':'Pause animation';
  motion.setAttribute('aria-label',motion.title);
  game.classList.toggle('still',paused);
  cancelAnimationFrame(tick);
  last=performance.now();
  if (paused) {
    game.classList.add('settled','assembled');
    drawLogo?.(1);
  }
  else tick=requestAnimationFrame(play);
}
motion.onclick=()=>pause(!paused);
const changeMotion=()=>pause(reduced.matches);
const resize=new ResizeObserver(redraw), observer=new MutationObserver(redraw);
resize.observe(sky);
resize.observe(hint);
observer.observe(root,{attributes:true,attributeFilter:['data-theme']});
redraw();
changeMotion();
reduced.addEventListener('change',changeMotion);
monogram(mark).then(draw=>{
  drawLogo=draw;
  drawLogo(paused?1:elapsed);
}).catch(()=>{ mark.hidden=true; });

// Sweep from the centre out, clearing tiles to reveal the real tour underneath.
function reveal() {
  if (paused || flat) { game.hidden=true; return; }
  game.classList.add('leaving');
  const ctx=sky.getContext('2d'), began=performance.now();
  const tiles=[];
  for (let y=0;y<sky.height;y+=8) for (let x=0;x<sky.width;x+=8) {
    const d=Math.hypot(x/sky.width-.5,y/sky.height-.5);
    tiles.push({x,y,at:440*d+120*Math.random()});
  }
  function step(now) {
    const time=now-began;
    for (const tile of tiles) {
      if (time>=tile.at) ctx.clearRect(tile.x,tile.y,8,8);
      else if (time>tile.at-65) {
        ctx.fillStyle='#18142e';
        ctx.fillRect(tile.x,tile.y,8,8);
      }
    }
    if (time<455) requestAnimationFrame(step);
    else game.hidden=true;
  }
  requestAnimationFrame(step);
}
function enter(event) {
  if (entered) return;
  if (failed) return location.reload();
  if (!ready) {
    queued = !queued;
    start.textContent = queued ? 'Cancel' : 'Skip intro';
    status.textContent = queued ? 'Starting when ready…' : 'Loading plant…';
    return;
  }
  entered=true;
  cancelAnimationFrame(tick);
  observer.disconnect();
  resize.disconnect();
  reduced.removeEventListener('change',changeMotion);
  removeEventListener('keydown',shortcut);
  frame.inert = false;
  if (sound.getAttribute('aria-pressed') === 'true') {
    try { startChime(); } catch { /* The tour remains available without audio. */ }
  } else audio?.close();
  reveal();
  if (flat) frame.contentWindow.swOpen2D();
  else {
    window.toggleSiteNav();
    if (event?.detail) frame.contentWindow.focus();
    else frame.contentDocument.getElementById('world').focus({preventScroll:true});
  }
}
start.onclick = enter;
function shortcut(event) {
  if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
      game.closest('[inert]') || event.target!==document.body) return;
  if (event.key==='Enter' || event.key===' ') {
    event.preventDefault();
    enter(event);
  }
}
addEventListener('keydown',shortcut);

function checkPlant() {
  const loading = frame.contentDocument?.getElementById('loading');
  flat = !!frame.contentWindow.swOpen2D;
  ready = flat || !!loading?.hidden;
  failed = !ready;
  game.dataset.stage = flat ? 'flat' : ready ? 'ready' : 'error';
  status.textContent = flat ? '3D unavailable · 2D mode' : ready ? 'Plant ready!' : 'Plant unavailable';
  start.textContent = flat ? 'Open arcade' : ready ? 'Press start' : 'Retry';
  if (flat) hint.textContent = 'Enable WebGL 2 for the 3D tour.';
  if (ready && queued && !game.closest('[inert]')) enter();
}
frame.addEventListener('load', checkPlant, {once:true});
if (frame.contentDocument?.readyState === 'complete' && frame.contentDocument.getElementById('loading')) checkPlant();
setTimeout(() => {
  if (!ready && !failed) {
    failed = true;
    game.dataset.stage='error';
    status.textContent = 'Still loading…';
    start.textContent = 'Retry';
  }
}, 30000);
// First skyline paint, then the scene document, then a verified render or fallback.
function checkProgress() {
  if (ready || failed) return;
  if (frame.contentDocument?.getElementById('world')) game.dataset.stage = 'scene';
  else requestAnimationFrame(checkProgress);
}
checkProgress();
