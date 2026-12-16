import { icon, wallpapers, paint } from './os-art.js';

const apps = {
  computer:['My Computer',540,424],
  documents:['My Documents',540,424],
  games:['Games',710,548],
  radio:['Jukebox',510,528],
  records:['Achievements',710,552],
  terminal:['Terminal',620,432],
  calculator:['Calculator',348,480],
  fractals:['Fractals',620,542],
  settings:['Settings',532,480],
  bin:['Recycle Bin',606,538]
};
const appList = Object.keys(apps);
const clamp = (n,low,high) => Math.min(high,Math.max(low,n));
const glyphs = {
  expand:'M1 1h6v2H3v4H1zM15 1H9v2h4v4h2zM1 15h6v-2H3V9H1zM15 15H9v-2h4V9h2z',
  shrink:'M5 1h2v6H1V5h4zM11 1H9v6h6V5h-4zM5 15h2V9H1v2h4zM11 15H9V9h6v2h-4z',
  exit:'M1 7h3V5h2V3h2v3H6v1h9v2H6v1h2v3H6v-2H4V9H1z',
  sound:'M0 6h3V5h2V3h2V2h1v12H7v-1H5v-2H3v-1H0zM10 5h1v1h1v4h-1v1h-1zM12 2h1v1h1v1h1v8h-1v1h-1v1h-1v-2h1V4h-1z',
  mute:'M0 6h3V5h2V3h2V2h1v12H7v-1H5v-2H3v-1H0zM10 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2z',
  power:'M7 0h2v8H7zM4 2h2v2H4v2H3v5h2v2h6v-2h2V6h-1V4h-2V2h2v1h2v2h1v7h-2v2h-2v1H5v-1H3v-2H1V5h1V3h2z',
  min:'M2 11h12v2H2z',
  max:'M2 2h12v12H2zM4 6v6h8V6z',
  restore:'M5 1h10v10h-3v4H1V4h4zM3 8v5h7V8zM7 3v1h5v5h1V3z',
  close:'M2 2h3v2h2v2h2V4h2V2h3v3h-2v2h-2v2h2v2h2v3h-3v-2H9v-2H7v2H5v2H2v-3h2V9h2V7H4V5H2z'
};
const glyph = id => `<svg class="os-glyph" aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" fill-rule="evenodd" d="${glyphs[id]}"/></svg>`;
const compactNames = {computer:'Computer',documents:'Documents',records:'Badges'};
function launcher(id,shortcut) {
  const name = apps[id][0], small = shortcut && compactNames[id];
  return `<button type="button" data-launch="${id}" class="${shortcut?'os-shortcut':'os-entry'}">${icon(id)}<span>${name}</span>${small?'<span class="os-mini-name">'+small+'</span>':''}</button>`;
}
const label = (el, text) => {
  el.title = text;
  el.setAttribute('aria-label',text);
};
const focus = el => el?.focus({preventScroll:true});

function loadStyle() {
  return new Promise((resolve,reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./os.css',import.meta.url);
    link.onload = resolve;
    link.onerror = reject;
    document.head.append(link);
  });
}

export async function createOS(options) {
  await loadStyle();
  const { profile } = options;
  const root = document.createElement('dialog');
  root.id = 'sw-os';
  root.setAttribute('aria-label','SW-OS desktop');
  root.innerHTML = `
    <div class="os-bezel">
      <strong><i class="os-led"></i>SW-OS</strong><i class="os-vents"></i>
      <button class="os-expand"></button>
      <button class="os-exit">${glyph('exit')} Exit to desk</button>
    </div>
    <div class="os-screen">
      <div class="os-desktop">
        <canvas class="os-wall" aria-hidden="true"></canvas>
        <div class="os-icons" role="group" aria-label="Desktop applications">
          ${appList.map(id=>launcher(id,true)).join('')}
        </div>
      </div>
      <div class="os-taskbar">
        <button class="os-start" aria-controls="os-menu" aria-expanded="false"><i class="os-mark"></i>Start</button>
        <div class="os-tasks" role="group" aria-label="Open applications"></div>
        <div class="os-tray"><button class="os-speaker"></button><time></time></div>
      </div>
      <div id="os-menu" hidden>
        <div class="os-menu-brand" aria-hidden="true">Subtleweigh</div>
        <div class="os-menu-list">
          ${appList.map(id=>launcher(id,false)).join('')}
          <button class="os-entry os-power">${glyph('power')}Shut down</button>
        </div>
      </div>
      <div class="os-toast" role="status"></div>
      <button class="os-boot" hidden><i class="os-mark"></i><b>SW-OS</b><span></span><i class="os-progress"></i><small>Skip</small></button>
    </div>`;
  document.body.append(root);
  const $ = selector => root.querySelector(selector);
  const screen = $('.os-screen'), desktop = $('.os-desktop'), wallpaper = $('.os-wall');
  const shortcuts = $('.os-icons'), icons = [...shortcuts.children];
  const expand = $('.os-expand'), boot = $('.os-boot');
  const bar = $('.os-taskbar'), tasks = $('.os-tasks'), start = $('.os-start');
  const menu = $('#os-menu'), speaker = $('.os-speaker'), clock = $('.os-tray time');
  const toast = $('.os-toast');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => profile.reducedMotion || motion.matches;
  const windows = new Map();
  const api = {root,screen,desktop,open,launch,close,refresh,exit,notify,sync};
  let tick, timer, notice, shuttingDown=false, session=false, selection, wallKey;

  const locked = name => name==='orbit' && !options.has('wallpaper') || name==='gold' && !options.has('champion');
  function draw() {
    if (!root.open || !desktop.clientHeight || !desktop.clientWidth) return;
    const chosen = profile.wallpaper;
    const name = Object.hasOwn(wallpapers,chosen) && !locked(chosen) ? chosen : 'shift';
    const ratio = clamp(desktop.clientWidth/desktop.clientHeight,.25,6);
    if (wallKey === name+ratio) return;
    paint(wallpaper,name,ratio);
    wallKey = name+ratio;
  }
  function updateClock() {
    const now = new Date();
    clock.textContent = now.toTimeString().slice(0,5);
    clock.dateTime = now.toISOString();
    clock.title = now.toLocaleDateString(undefined,{dateStyle:'full'});
    tick = setTimeout(updateClock,60000 - now.getSeconds()*1000 - now.getMilliseconds());
  }
  function notify(message) {
    clearTimeout(notice);
    toast.textContent = message;
    notice = setTimeout(()=>toast.textContent='',3100);
  }
  function sync() {
    root.classList.toggle('os-champion',options.has('champion'));
    root.classList.toggle('os-static',!!reduced());
    root.classList.toggle('os-crt',options.retro() && options.crt());
    const audible = options.sound() && options.volume()>0;
    label(speaker,audible ? 'Mute sound':'Enable sound');
    speaker.innerHTML = glyph(audible ? 'sound':'mute');
    windows.get('settings')?.update();
    draw();
  }
  function toggleSound() {
    if (!options.volume()) { options.setVolume(.6); options.setSound(true); }
    else options.setSound(!options.sound());
    sync();
  }
  speaker.onclick = toggleSound;
  function zoom(expanded) {
    root.classList.toggle('os-expanded',expanded);
    expand.innerHTML = glyph(expanded ? 'shrink':'expand') + `<span>${expanded?'Restore':'Expand'}</span>`;
    label(expand,expanded ? 'Restore monitor':'Expand monitor');
  }
  expand.onclick = () => zoom(!root.classList.contains('os-expanded'));
  $('.os-exit').onclick = exit;

  function settings(win) {
    const {body} = win;
    body.innerHTML = `<div class="os-settings">
      <fieldset><legend>Wallpaper</legend>
        <div class="os-swatches">${Object.entries(wallpapers).map(([name,text])=>`
          <button data-wall="${name}"><canvas aria-hidden="true"></canvas><span>${text}</span></button>`).join('')}
        </div>
      </fieldset>
      <fieldset><legend>Sound</legend>
        <div class="os-audio"><button></button><input type="range" aria-label="Volume" min="0" max="100"><output></output></div>
      </fieldset>
      <fieldset><legend>Display</legend>
        <div class="os-toggles">
          <button class="os-retro-lock">Unlock retro vision</button>
          <label><input type="checkbox" name="retro">Retro vision</label>
          <label><input type="checkbox" name="crt">CRT scanlines</label>
          <label><input type="checkbox" name="motion">Reduce motion</label>
        </div>
      </fieldset>
      <div class="os-links"><button class="os-saver">Test screensaver</button><button class="os-awards">Achievements</button></div>
    </div>`;
    const one = selector=>body.querySelector(selector);
    const swatches = [...body.querySelectorAll('[data-wall]')];
    for (const btn of swatches) {
      paint(btn.querySelector('canvas'),btn.dataset.wall,1.7);
      btn.onclick = () => {
        profile.wallpaper = btn.dataset.wall;
        options.save();
        sync();
      };
    }
    const mute = one('.os-audio button'), range = one('input[type=range]');
    const retro = one('[name=retro]'), crt = one('[name=crt]'), reduce = one('[name=motion]');
    mute.onclick = toggleSound;
    range.oninput = () => {
      options.setVolume(+range.value/100);
      options.setSound(+range.value>0);
      sync();
    };
    const unlock = one('.os-retro-lock');
    unlock.onclick = ()=>launch('records',{tab:'secrets'});
    retro.onchange = ()=>{options.setRetro(retro.checked);sync();};
    crt.onchange = ()=>{options.setCRT(crt.checked);sync();};
    reduce.onchange = ()=>{profile.reducedMotion=reduce.checked;options.save();sync();};
    one('.os-saver').onclick = ()=>options.startSaver();
    one('.os-awards').onclick = ()=>launch('records',{tab:'achievements'});
    win.update = () => {
      for (const btn of swatches) {
        const name = btn.dataset.wall;
        btn.hidden = name==='gold' && locked(name);
        btn.disabled = locked(name);
        btn.querySelector('span').textContent = btn.disabled ? 'Locked':wallpapers[name];
        btn.setAttribute('aria-pressed',String((profile.wallpaper || 'shift')===name));
      }
      mute.textContent = options.sound() && options.volume()>0 ? 'Mute':'Enable';
      range.value = Math.round(100*options.volume());
      one('output').textContent = range.value+'%';
      unlock.hidden = options.has('retro');
      retro.parentElement.hidden = !unlock.hidden;
      retro.checked = options.retro();
      crt.disabled = !retro.checked;
      crt.checked = !crt.disabled && options.crt();
      reduce.checked = reduced();
      reduce.disabled = motion.matches;
    };
    win.update();
  }
  motion.addEventListener('change',sync);

  // Keep each app's normal bounds while it is maximised or on a narrow screen.
  const compact = () => desktop.clientWidth < 580 || desktop.clientHeight < 324;
  function place(win) {
    const {frame} = win;
    frame.classList.toggle('os-full',win.max || compact());
    frame.querySelector('.os-max').hidden = compact();
    const w = Math.min(desktop.clientWidth,win.w), h = Math.min(desktop.clientHeight,win.h);
    Object.assign(frame.style, {
      width:w+'px',height:h+'px',
      left:clamp(win.x,0,desktop.clientWidth-w)+'px',
      top:clamp(win.y,0,desktop.clientHeight-h)+'px'
    });
  }
  function draggable(win,handle,resizing) {
    const frame = win.frame;
    handle.onpointerdown = e => {
      if (e.button!==0 || !e.isPrimary || e.target.closest('button') || win.max || compact()) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      const x=frame.offsetLeft, y=frame.offsetTop, w=frame.offsetWidth, h=frame.offsetHeight;
      handle.onpointermove = move => {
        if (move.pointerId!==e.pointerId) return;
        const dx=move.clientX-e.clientX, dy=move.clientY-e.clientY;
        if (resizing) {
          win.w=clamp(w+dx,290,desktop.clientWidth-x);
          win.h=clamp(h+dy,288,desktop.clientHeight-y);
        } else {
          win.x=clamp(x+dx,0,desktop.clientWidth-w);
          win.y=clamp(y+dy,0,desktop.clientHeight-h);
        }
        place(win);
      };
      handle.onlostpointercapture = ()=>handle.onpointermove=null;
    };
  }
  function active() {
    return [...windows.values()].reverse().find(win=>!win.frame.hidden);
  }
  function stack() {
    const current = active();
    const covered = current && (compact() || current.max);
    shortcuts.inert = !!covered;
    let z=0;
    for (const win of windows.values()) {
      win.frame.inert = !!covered && win!==current;
      win.frame.style.zIndex = ++z;
      win.frame.dataset.active = String(win===current);
      win.task.setAttribute('aria-pressed',String(win===current));
    }
  }
  function raise(win,moveFocus=true) {
    windows.delete(win.id);
    windows.set(win.id,win);
    win.frame.hidden=false;
    stack();
    if (moveFocus && !win.frame.contains(document.activeElement)) focus(win.frame);
    win.task.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function hide(win,remove) {
    const foreground = win===active();
    win.frame.hidden = true;
    if (remove) {
      windows.delete(win.id);
      win.cleanup?.();
      win.frame.remove();
      win.task.remove();
    }
    stack();
    if (foreground) focus(active()?.frame || shortcuts.querySelector('[data-launch="'+win.id+'"]'));
  }
  function close(id) {
    const win = windows.get(id);
    if (win) hide(win,true);
  }
  function refresh(id) {
    const win = windows.get(id);
    if (!win) return;
    const scroll = win.body.scrollTop;
    const hadFocus = win.body.contains(document.activeElement);
    win.cleanup?.();
    win.body.replaceChildren();
    if (id==='settings') settings(win);
    else win.cleanup = options.mount(id,win.body,api,win.params);
    win.body.scrollTop = scroll;
    if (hadFocus && document.activeElement===document.body) focus(win.frame);
  }
  function launch(id,params) {
    if (!Object.hasOwn(apps,id) || shuttingDown) return;
    if (!root.open) return open(id,params);
    if (!boot.hidden) finishBoot();
    toggleMenu(false);
    select(null);
    const existing = windows.get(id);
    if (existing) {
      raise(existing);
      if (params!==undefined) {
        existing.params=params;
        refresh(id);
      }
      return;
    }
    const [name,w,h] = apps[id];
    const frame = document.createElement('section');
    frame.className='os-window';
    frame.dataset.app=id;
    frame.setAttribute('aria-label',name);
    frame.tabIndex=-1;
    frame.innerHTML = `
      <div class="os-title">${icon(id)}<span>${name}</span>
        <button class="os-min" title="Minimise" aria-label="Minimise ${name}">${glyph('min')}</button>
        <button class="os-max" title="Maximise" aria-label="Maximise ${name}">${glyph('max')}</button>
        <button class="os-close" title="Close" aria-label="Close ${name}">${glyph('close')}</button>
      </div>
      <div class="os-body"></div>
      <i class="os-grip" aria-hidden="true"></i>`;
    desktop.append(frame);
    const task = document.createElement('button');
    task.className = 'os-task';
    task.innerHTML = icon(id)+'<span>'+name+'</span>';
    label(task,name);
    tasks.append(task);
    const step = windows.size%5*19;
    const x = Math.round(Math.max(0,(desktop.clientWidth-w)/2))+step;
    const y = Math.round(Math.max(0,(desktop.clientHeight-h)*.38))+step;
    const win = {frame,task,id,w,h,x,y,params,body:frame.querySelector('.os-body')};
    const title = frame.querySelector('.os-title'), max = frame.querySelector('.os-max');
    frame.querySelector('.os-min').onclick = ()=>hide(win,false);
    frame.querySelector('.os-close').onclick = ()=>close(id);
    max.onclick = () => {
      win.max=!win.max;
      max.innerHTML=glyph(win.max?'restore':'max');
      label(max,(win.max?'Restore ':'Maximise ')+name);
      place(win);
      stack();
    };
    title.ondblclick = e=>{if (!e.target.closest('button') && !compact()) max.click();};
    task.onclick = ()=>win===active() ? hide(win,false) : raise(win);
    frame.addEventListener('pointerdown',()=>{if (active()!==win) raise(win);},{capture:true});
    frame.addEventListener('focusin',()=>{if (active()!==win) raise(win,false);});
    draggable(win,title,false);
    draggable(win,frame.querySelector('.os-grip'),true);
    place(win);
    raise(win);
    refresh(id);
  }

  function toggleMenu(show) {
    menu.hidden=!show;
    start.setAttribute('aria-expanded',String(show));
    if (show) {
      $('.os-menu-list').scrollTop=0;
      focus(menu.querySelector('button'));
    }
  }
  start.onclick = ()=>toggleMenu(menu.hidden);
  menu.onclick = e => {
    const btn = e.target.closest('[data-launch]');
    if (btn) launch(btn.dataset.launch);
  };
  function select(btn) {
    selection?.classList.remove('os-selected');
    selection = btn;
    btn?.classList.add('os-selected');
  }
  for (const btn of icons) {
    const name = apps[btn.dataset.launch][0];
    label(btn,btn.dataset.launch==='records' ? 'Achievements and badges':name);
    btn.title = 'Double-click to open '+name;
    btn.onclick = e => {
      // Keyboard and assistive technology emit clicks with a zero detail.
      if (!e.detail || e.detail>1 || e.pointerType==='touch' || e.pointerType==='pen' ||
          matchMedia('(pointer:coarse)').matches) launch(btn.dataset.launch);
      else select(btn);
    };
    btn.ondblclick = ()=>{if (selection===btn) launch(btn.dataset.launch);};
  }
  root.addEventListener('pointerdown',e=>{
    if (!e.target.closest('.os-shortcut')) select(null);
    if (!menu.hidden && !e.target.closest('#os-menu,.os-start')) toggleMenu(false);
  },{capture:true});
  root.addEventListener('focusin',e=>{
    if (!menu.hidden && !e.target.closest('#os-menu,.os-start')) toggleMenu(false);
  });
  root.addEventListener('keydown',e=>{
    e.stopPropagation();
    if (e.defaultPrevented) return;
    if (e.key==='Escape') {
      e.preventDefault();
      if (e.repeat) return;
      if (!menu.hidden) { toggleMenu(false); focus(start); }
      else if (!boot.hidden) finishBoot();
      else if (active()) close(active().id);
      else exit();
      return;
    }
    if (e.target===start && e.key==='ArrowUp') { e.preventDefault(); toggleMenu(true); return; }
    if (!e.target.closest('.os-icons,#os-menu')) return;
    const list = menu.hidden ? icons : [...menu.querySelectorAll('button')];
    const current = list.indexOf(e.target);
    const rows = menu.hidden ? icons.filter(btn=>btn.offsetLeft===icons[0].offsetLeft).length : 1;
    const offsets = {ArrowUp:-1,ArrowDown:1,ArrowLeft:-rows,ArrowRight:rows,Home:-current,End:list.length-current-1};
    if (!Object.hasOwn(offsets,e.key)) return;
    e.preventDefault();
    list[(current+offsets[e.key]+list.length)%list.length]?.focus();
  });
  for (const type of ['keyup','wheel','touchmove']) {
    root.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  }
  const fit = new ResizeObserver(()=>{
    if (!root.open) return;
    draw();
    for (const win of windows.values()) place(win);
    stack();
  });
  function finishBoot() {
    clearTimeout(timer);
    boot.hidden=true;
    bar.inert=desktop.inert=false;
    if (shuttingDown) exit();
    else focus(icons[0]);
  }
  function startBoot(powerOff) {
    clearTimeout(timer);
    shuttingDown=powerOff;
    desktop.inert=bar.inert=true;
    boot.querySelector('span').textContent=powerOff?'Shutting down…':'Starting desktop…';
    boot.hidden=false;
    focus(boot);
    timer=setTimeout(finishBoot,powerOff ? 700 : 1050);
  }
  boot.onclick = finishBoot;
  $('.os-power').onclick = () => {
    toggleMenu(false);
    if (reduced()) exit();
    else startBoot(true);
  };
  function open(id,params) {
    if (!root.open) {
      session=true;
      shuttingDown=false;
      zoom(false);
      root.showModal();
      fit.observe(desktop);
      updateClock();
      sync();
      if (!id && !reduced()) startBoot(false);
      else finishBoot();
    }
    if (id) launch(id,params);
  }
  function exit() {
    if (!session) return;
    session=false;
    clearTimeout(tick);
    clearTimeout(timer);
    clearTimeout(notice);
    toggleMenu(false);
    select(null);
    fit.disconnect();
    toast.textContent='';
    boot.hidden=true;
    root.close();
    for (const win of windows.values()) {
      win.cleanup?.();
      win.frame.remove();
      win.task.remove();
    }
    windows.clear();
    desktop.inert=shortcuts.inert=bar.inert=false;
    options.onExit();
  }
  root.addEventListener('close',()=>{if (!root.open) exit();});
  root.oncancel = e=>{e.preventDefault();exit();};
  return api;
}
