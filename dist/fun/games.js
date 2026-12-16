// Self-contained arcade cabinets. All coordinates are in low-resolution art pixels.
const sheet = document.createElement('link');
sheet.rel = 'stylesheet';
sheet.href = new URL('./games.css', import.meta.url).href;
document.head.append(sheet);

const games = {
  ore: {
    title: 'Ore Catcher', make: oreCatcher, size: [304, 232],
    help: 'Drag the cart or use the arrows. Dodge marked rocks. Catch crystals for triple points.',
    controls: [['left','←','Left'], ['right','→','Right']],
    keys: { ArrowLeft:'left', a:'left', ArrowRight:'right', d:'right' },
  },
  kiln: {
    title: 'Kiln Runner', make: kilnRunner, size: [352, 208],
    help: 'Jump over hot slag. Hold Slide under gates. Collect stars for bonus points.',
    controls: [['jump','↑','Jump'], ['slide','↓','Slide']],
    keys: { ArrowUp:'jump', w:'jump', ' ':'jump', ArrowDown:'slide', s:'slide' },
  },
  conveyor: {
    title: 'Conveyor Chaos', make: conveyorChaos, size: [304, 232],
    help: 'Sort the outlined item before it falls. Tap the matching bin or press 1, 2 or 3.',
    controls: [['1','1','Gold'], ['2','2','Crystal'], ['3','3','Iron']],
    keys: { '1':'1','2':'2','3':'3',ArrowLeft:'1', ArrowDown:'2', ArrowRight:'3' },
  },
  circuit: {
    title: 'Circuit Rush', make: circuitRush, size: [260, 224],
    help: 'Light the lamp on the right. Tap tiles to turn them or use the arrows and Space.',
    controls: [['left','←','Left'],['up','↑','Up'],['down','↓','Down'],['right','→','Right'],['turn','⟳','Turn']],
    keys: { ArrowLeft:'left', ArrowUp:'up', ArrowDown:'down', ArrowRight:'right', ' ':'turn', Enter:'turn' },
  },
  blocks: {
    title: 'Factory Blocks', make: factoryBlocks, size: [224, 244],
    help: 'Join four matching crates or fill a row to clear it. Press Space to drop the pair.',
    controls: [['left','←','Left'], ['right','→','Right'], ['turn','↑','Turn'], ['down','↓','Lower'], ['drop','␣','Drop']],
    keys: { ArrowLeft:'left', ArrowRight:'right', ArrowDown:'down', ArrowUp:'turn', ' ':'drop' },
  },
};

let session, synth;
function note(hz, end = hz * 1.5, duration = .07, type = 'square') {
  if (!window.swSoundEnabled?.() || !window.AudioContext) return;
  try {
    synth ??= new AudioContext();
    if (synth.state === 'suspended') synth.resume().catch(() => {});
    const tone = synth.createOscillator(), gain = synth.createGain(), t = synth.currentTime;
    tone.type = type;
    tone.frequency.setValueAtTime(hz, t);
    tone.frequency.exponentialRampToValueAtTime(end, t + duration);
    gain.gain.setValueAtTime(.033*(window.swVolume??1), t);
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    tone.connect(gain).connect(synth.destination);
    tone.start(t);
    tone.stop(t + duration);
  } catch { /* Play silently when audio is unavailable. */ }
}

export function close() {
  session?.dispose();
  session = null;
}

export function start(id,{screen:monitor,bonus=false}={}) {
  if (!Object.hasOwn(games, id)) return;
  close();
  const spec = games[id], [w,h] = spec.size;
  const dialog = document.createElement('dialog');
  dialog.id = 'sw-games';
  dialog.dataset.game = id;
  dialog.setAttribute('aria-labelledby', 'sw-game-title');
  dialog.setAttribute('aria-describedby', 'sw-game-help');
  dialog.innerHTML = `
    <div class="g-cabinet">
      <div class="g-head">
        <h2 id="sw-game-title">${bonus?'Night Run':spec.title}</h2>
        <div class="g-actions">
          <button data-action="pause" title="Pause or resume (P or Escape)">Pause</button>
          <button data-action="restart" title="Restart (R)">Restart</button>
          ${monitor?'<button data-action="expand" aria-pressed="false">Expand</button>':''}
          <button data-action="exit">Exit</button>
        </div>
      </div>
      <div class="g-hud">
        <div><small>Score</small><b>000000</b></div>
        <div><small></small><b></b></div>
        <div><small></small><b></b></div>
      </div>
      <div class="g-screen">
        <div class="g-glass">
          <canvas width="${w}" height="${h}" tabindex="0" role="application" aria-label="${spec.title} playfield" aria-describedby="sw-game-help"></canvas>
          <div class="g-curtain"><button data-action="play" autofocus>Start</button></div>
        </div>
      </div>
      <p id="sw-game-help">${spec.help}</p>
      <div class="g-controls">${spec.controls.map(([action,key,label]) =>
        `<button data-key="${action}"><kbd aria-hidden="true">${key}</kbd>${label}</button>`).join('')}</div>
      <div class="g-status" role="status" aria-atomic="true"></div>
    </div>`;
  document.body.append(dialog);
  const get = selector => dialog.querySelector(selector);
  const canvas = get('canvas'), screen = get('.g-screen'), glass = get('.g-glass');
  const curtain = get('.g-curtain'), play = get('[data-action="play"]'), pause = get('[data-action="pause"]');
  const stats = [...dialog.querySelectorAll('.g-hud div')], status = get('.g-status');
  const ctx = canvas.getContext('2d', {alpha:false});
  ctx.imageSmoothingEnabled = false;
  const resize = new ResizeObserver(() => {
    const scale = Math.min(screen.clientWidth / w, screen.clientHeight / h);
    glass.style.width = Math.floor(w * scale) + 'px';
    glass.style.height = Math.floor(h * scale) + 'px';
  });
  resize.observe(screen);

  let mode = 'ready', score = 0, game, last = 0, frame;
  const inputs = new Map(), effects = [];
  const held = key => [...inputs.values()].includes(key);
  const tip = message => { status.textContent = message; };
  const hud = (label1, value1, label2, value2) => {
    [['Score', String(score).padStart(6,'0')],[label1,value1],[label2,value2]].forEach(([label,value],i) => {
      const el = stats[i];
      if (el.firstChild.textContent !== label) el.firstChild.textContent = label;
      if (el.lastChild.textContent !== String(value)) {
        el.lastChild.textContent = value;
        if (label === 'Lives') {
          el.setAttribute('role','img');
          el.setAttribute('aria-label', 'Lives remaining '+(value.split('♥').length-1));
        }
      }
    });
  };
  const flash = (x,y,color,text='') => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i=0;i<9;i++) effects.push({x,y,color,vx:random(-58,58),vy:random(-65,18),ttl:.36});
    }
    if (text) effects.push({x:clamp(x,23,w-23),y:Math.max(30,y),color,text,vx:0,vy:-26,ttl:.6});
  };
  function paint(dt=0) {
    game.draw();
    for (let i=effects.length-1;i>=0;i--) {
      const p = effects[i];
      if ((p.ttl-=dt) < 0) { effects.splice(i,1); continue; }
      p.x += p.vx*dt;
      p.y += p.vy*dt;
      if (p.text) label(ctx,p.text,p.x,p.y,p.color);
      else { p.vy += 170*dt; rect(ctx,p.x,p.y,2,2,p.color); }
    }
  }
  function tick(now) {
    if (mode !== 'live') return;
    const dt = last ? Math.max(0,Math.min(.05,(now-last)/1000)) : 0;
    last = now;
    game.update(bonus ? dt*1.22 : dt);
    if (mode !== 'live') return;
    paint(dt);
    frame = requestAnimationFrame(tick);
  }
  function reset() {
    score = 0;
    effects.length = 0;
    game = spec.make({ctx,w,h,bonus,hud,held,flash,tip,over,add:points => { score += points; }});
    paint();
  }
  function release(token) {
    const key = inputs.get(token);
    inputs.delete(token);
    if (key && !held(key)) get(`[data-key="${key}"]`)?.classList.remove('is-held');
  }
  function stop(next) {
    mode = next;
    for (const token of inputs.keys()) release(token);
    cancelAnimationFrame(frame);
  }
  function resume() {
    if (mode === 'ended' || mode === 'live') return;
    mode = 'live';
    curtain.hidden = true;
    pause.textContent = 'Pause';
    pause.disabled = false;
    canvas.focus({preventScroll:true});
    last = 0;
    note(440,880,.14);
    frame = requestAnimationFrame(tick);
  }
  function suspend() {
    if (mode !== 'live') return;
    stop('paused');
    play.textContent = 'Resume';
    curtain.hidden = false;
    pause.textContent = 'Resume';
    play.focus({preventScroll:true});
  }
  function over() {
    if (mode !== 'live') return;
    stop('ended');
    note(244,54,.34);
    window.dispatchEvent(new CustomEvent('sw-game-over',{detail:{id,score}}));
  }
  const controller = new AbortController();
  let expanded=false;
  function fitMonitor() {
    if (!monitor) return;
    dialog.classList.toggle('in-monitor',!expanded);
    if (expanded) {
      for (const prop of ['left','top','width','height']) dialog.style.removeProperty(prop);
      return;
    }
    const rect=monitor.getBoundingClientRect();
    for (const prop of ['left','top','width','height']) dialog.style[prop]=rect[prop]+'px';
  }
  const fit=new ResizeObserver(fitMonitor);
  if (monitor) {
    fit.observe(monitor);
    fitMonitor();
    window.addEventListener('resize',fitMonitor,{signal:controller.signal});
  }
  function action(name) {
    if (name==='expand') {
      expanded=!expanded;
      const button=get('[data-action="expand"]');
      button.setAttribute('aria-pressed',String(expanded));
      button.textContent=expanded?'Shrink':'Expand';
      fitMonitor();
      return;
    }
    if (mode === 'ended') return;
    if (name === 'exit') {
      close();
      window.dispatchEvent(new CustomEvent('sw-game-exit',{detail:{id}}));
    } else if (name === 'restart') {
      stop('ready'); reset(); resume();
    } else if (name === 'pause' && mode === 'live') suspend();
    else resume();
  }
  function press(token,key) {
    if (mode === 'ready') resume();
    if (mode !== 'live' || inputs.has(token)) return;
    inputs.set(token,key);
    get(`[data-key="${key}"]`)?.classList.add('is-held');
    game.press?.(key);
  }
  const on = (el,type,fn,capture=false) => el.addEventListener(type,fn,{capture,signal:controller.signal});
  on(dialog,'cancel',e=>{e.preventDefault();suspend();});
  on(dialog,'click',e => {
    const button = e.target.closest('button');
    if (button?.dataset.action) action(button.dataset.action);
    if (button?.dataset.key && e.detail === 0) {
      press('assist',button.dataset.key);
      release('assist');
    }
  });
  on(dialog,'pointerdown',e => {
    if (e.button !== 0) return;
    const button = e.target.closest('[data-key]');
    if (button) {
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      press(e.pointerId, button.dataset.key);
    }
  });
  for (const event of ['pointerup','pointercancel','lostpointercapture']) on(dialog,event,e=>release(e.pointerId));
  function point(e) {
    if (mode !== 'live') return;
    const box = canvas.getBoundingClientRect();
    game.point?.((e.clientX-box.left)*w/box.width,(e.clientY-box.top)*h/box.height,e.type);
  }
  on(canvas,'pointerdown',e=>{
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    point(e);
  });
  on(canvas,'pointermove',e=>{if (canvas.hasPointerCapture(e.pointerId)) point(e);});
  for (const type of ['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','click','wheel','contextmenu']) {
    on(dialog,type,e=>{ e.stopPropagation(); if (type==='contextmenu') e.preventDefault(); });
  }
  on(window,'keydown',e=>{
    if (mode==='ended' || !dialog.contains(e.target)) return;
    e.stopImmediatePropagation();
    if (e.altKey || e.ctrlKey || e.metaKey || e.key === 'Tab') return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (e.target.closest('button') && ['Enter',' '].includes(k) && !e.repeat) return;
    e.preventDefault();
    if (e.repeat) return;
    if (k === 'Escape' || k === 'p') {
      if (mode === 'ready' && k==='Escape') action('exit');
      else action('pause');
    } else if (k === 'r') action('restart');
    else if (Object.hasOwn(spec.keys,k)) press(e.code||k,spec.keys[k]);
    else if (['Enter',' '].includes(k)) resume();
  },true);
  on(window,'keyup',e=>{
    if (mode==='ended' || !dialog.contains(e.target)) return;
    e.stopImmediatePropagation();
    release(e.code||e.key);
  },true);
  on(window,'blur',suspend);
  on(document,'visibilitychange',()=>{if (document.hidden) suspend();});
  session = {dispose() {
    stop('ended');
    controller.abort();
    resize.disconnect();
    fit.disconnect();
    dialog.close();
    dialog.remove();
  }};
  pause.disabled = true;
  dialog.showModal();
  reset();
}

const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
const random = (min,max) => min+Math.random()*(max-min);
const pick = items => items[Math.floor(Math.random()*items.length)];
const ink = '#0c1024', white = '#fffee1', yellow = '#ffda4b', mint = '#6dffcf', red = '#ff675f';
function rect(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function label(c,text,x,y,color=white,size=11) {
  c.font = 'bold '+size+'px monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = ink;
  c.fillText(text,Math.round(x)+1,Math.round(y)+1);
  c.fillStyle = color;
  c.fillText(text,Math.round(x),Math.round(y));
}
function panel(c,x,y,w,h,base,top,side=ink) {
  rect(c,x,y,w,h,side);
  rect(c,x+1,y+1,w-2,h-3,top);
  rect(c,x+2,y+3,w-3,h-5,base);
}
function mural(w,h,draw) {
  const plane=document.createElement('canvas');
  plane.width=w;
  plane.height=h;
  draw(plane.getContext('2d'));
  return plane;
}
function sprite(c,rows,palette,x,y,scale=1) {
  rows.forEach((row,i)=>{
    for(let j=0;j<row.length;j++) {
      const col=palette[row[j]];
      if(col) rect(c,x+j*scale,y+i*scale,scale,scale,col);
    }
  });
}
function sparkle(c,x,y,color=white) {
  rect(c,x-2,y,5,1,color);
  rect(c,x,y-2,1,5,color);
}
function stripes(c,x,y,w,color=yellow) {
  rect(c,x,y,w,6,ink);
  for(let i=0;i<w-9;i+=10) for(let j=0;j<6;j++) rect(c,x+i+5-j,y+j,5,1,color);
}
function hearts(n) { return '♥'.repeat(n)+'♡'.repeat(3-n); }

const rocks = [
  ['   00000   ','  0111110  ',' 012122240 ','01212222440','01222224440','02222244440','02444444430',' 043333330 ','  0000000  '],
  ['    010    ','   01120   ','  0111220  ',' 011122220 ','01112222220',' 012222240 ','  0222440  ','   02440   ','    040    '],
  ['   0000000 ','  011111110',' 0122222200','01111111040','01222222040','01222222040','0122222200 ','033333330  ',' 0000000   '],
  ['   00000   ','  0111110  ',' 011212240 ','01112124440','01222224440','02222444440','02444444430',' 043333330 ','  0000000  '],
];
const ores = [
  [ink,'#fff9bf',yellow,'#a24925','#f59022'],
  [ink,white,'#62f7f7','#15538a','#2198e1'],
  [ink,white,'#bfccf1','#525581','#6d7aab'],
  [ink,'#b48199','#6e465e','#301b41','#56314e'],
];
function ore(c,i,x,y,s=2) {
  sprite(c,rocks[i],ores[i],x-5.5*s,y-4.5*s,s);
  if(i===3) {
    for(let j=-4;j<=4;j++) {
      rect(c,x+j-1,y+j-1,3,3,red);
      rect(c,x+j-1,y-j-1,3,3,red);
    }
  }
}

// Copper mine at dusk. The rail and the wagon share the same collision line.
function oreCatcher({ctx:c,w,h,held,hud,add,flash,tip,over}) {
  const mine = mural(w,h,g=>{
    rect(g,0,0,w,h,'#182441');
    for (let i=0;i<26;i++) {
      const x = random(0,w), depth = random(20,129);
      rect(g,x,0,random(4,16),depth,'#1c3050');
      rect(g,x,depth-2,3,9,'#1c3050');
    }
    for (const [ground,col] of [[175,'#234564'],[193,'#325274'],[206,'#1a263f']]) {
      for(let x=0;x<w;) {
        const dx=Math.round(random(9,34)),top=ground-random(1,38);
        rect(g,x,top,dx+1,h-top,col);
        rect(g,x-4,top+7,dx+8,h-top-7,col);
        x+=dx;
      }
    }
    for(let i=0;i<145;i++) rect(g,random(0,w),random(16,190),random(1,4),1,'#456481');
    for(let i=0;i<6;i++) {
      const x=i*60;
      rect(g,x,146,4,54,'#151e38');
      for(let j=0;j<11;j++)rect(g,x+j*5,156+j*4,7,5,'#151e38');
    }
    rect(g,0,146,w,4,'#151e38');
    for(let i=0;i<w;i+=9)rect(g,i,144,5,2,'#151e38');
    for(let side=0;side<2;side++) {
      g.save();
      if(side) {g.translate(w,0);g.scale(-1,1);}
      for(let j=0;j<15;j++) panel(g,-6,14*j,random(14,26),15,'#333254','#474268','#21233f');
      for(let j=0;j<8;j++) rect(g,j*5,54-j*5,10,9,'#634448');
      panel(g,7,0,11,210,'#764a3b','#ad6a45');
      for(let j=0;j<6;j++)panel(g,5,j*34,15,7,'#455075','#8992a3');
      for(let j=0;j<4;j++) ore(g,1,j*9+20,185+Math.sin(j)*5,1);
      for(let j=0;j<3;j++) {
        const x=32+j*42;
        rect(g,x,5,2,18,ink);
        panel(g,x-4,21,10,12,'#ca7638','#ffb349');
        rect(g,x-2,24,6,6,'#fff5a4');
        rect(g,x-7,30,16,3,'#ffe89440');
      }
      g.restore();
    }
    panel(g,-2,-2,w+4,13,'#704638','#ba7850');
    for(let i=8;i<w;i+=19) rect(g,i,3,3,3,'#232038');
    rect(g,0,206,w,26,'#242039');
    for(let j=0;j<w;j+=23) panel(g,j,209,14,14,'#774236','#b36b46');
    panel(g,-2,207,w+4,7,'#666281','#b6bfce');
    for(let i=0;i<70;i++)rect(g,random(0,w),random(221,h),random(1,6),2,'#3b3450');
  });
  const wagon = [
    '0000000000000000000000000','0111111111111111111111110','0333333333333333333333330',
    ' 02222222222222222222220 ','  051115555555555511150  ','  052255060006000522250  ',
    '  051155600060006511150  ','   0525600060006052250   ','   0525000600060052250   ',
    '   0333333333333333330   ','   0000000000000000000   ','    04440       04440    ',
    '    04140       04140    ','    04440       04440    ','     000         000     ',
  ];
  let x=w/2, target=null, lives=3, streak=0, t=0, next=1.1, inv=0;
  const drops = [{x:164,y:34,i:0},{x:62,y:101,i:1},{x:250,y:70,i:3}];
  const combo=()=>Math.min(6,1+Math.floor(streak/4));
  return {
    point(px) { target=px; },
    press(key) { target=null; x=clamp(x+(key==='left'?-7:7),25,w-25); },
    update(dt) {
      t+=dt; next-=dt; inv-=dt;
      let dx=Number(held('right'))-Number(held('left'));
      if(dx) target=null;
      x=clamp(x+clamp(target===null?dx*w:target-x,-230*dt,230*dt),25,w-25);
      if(next<=0) {
        const kind=Math.random();
        drops.push({x:random(27,w-27),y:8,i:kind<.27?3:kind<.43?1:0});
        next=Math.max(.44,1.12-t*.009);
      }
      for(let j=drops.length-1;j>=0;j--) {
        const item=drops[j];
        item.y+=dt*Math.min(170,67+t*1.05);
        if(item.y<173) continue;
        const caught=item.y<192 && Math.abs(x-item.x)<28;
        if(!caught && item.y<210) continue;
        drops.splice(j,1);
        if(item.i===3 && caught && inv<=0) {
          streak=0; lives--; inv=1.3;
          note(155,44,.21);
          tip('Hit a rock. '+lives+' lives remaining.');
          flash(x,178,red,'-1');
          if(!lives) return over();
        } else if(item.i!==3 && caught) {
          const points=(item.i===1?30:10)*combo();
          add(points); streak++;
          note(530+combo()*70,item.i===1?1700:1180,.1);
          flash(x,172,item.i===1?mint:yellow,'+'+points);
        } else if(item.i!==3) streak=0;
      }
    },
    draw() {
      c.drawImage(mine,0,0);
      for(const d of drops) {
        ore(c,d.i,d.x,d.y);
        if(d.i!==3) sparkle(c,d.x+8,d.y-8);
      }
      if(inv<=0 || Math.floor(inv*8)%2) sprite(c,wagon,[ink,'#ffe5a4','#e78438','#945143','#9eb0c2','#ba5434',yellow],x-25,178,2);
      hud('Combo','×'+combo(),'Lives',hearts(lives));
    }
  };
}

// The kiln hall scrolls in three layers. Hit boxes sit inside the visible obstacles.
function kilnRunner({ctx:c,w,h,bonus,held,hud,add,flash,tip,over}) {
  const horizon = mural(w,h,g=>{
    const sky=bonus?['#101338','#201f54','#333081','#4f539c','#9873aa','#f08d9d','#ffce72']:['#341f50','#542061','#912c66','#c23a61','#fb7051','#fe9c50','#fabe5d'];
    sky.forEach((color,i)=>{
      rect(g,0,26*i,w,27,color);
      for(let j=0;j<30;j++)rect(g,random(0,w),26*i+random(-2,2),random(1,16),1,color);
    });
    for(let y=-35;y<=35;y++) {
      const radius=Math.round(Math.sqrt(35*35-y*y));
      if(bonus) {
        rect(g,255-radius,88+y,radius*2,1,'#c8f9ff');
        if(y<-8 && y>-23) rect(g,256,88+y,12,1,'#a7d7f5');
        if(y>1 && y<12) rect(g,236,88+y,8,1,'#a7d7f5');
      } else if(y<10 || y%6>1)rect(g,255-radius,88+y,radius*2,1,y<0?'#fff3b0':'#ffce72');
    }
    for(let i=0;i<(bonus?110:30);i++)rect(g,random(0,w),random(0,62),1,1,bonus?'#b5cffa':'#ffac94');
  });
  const skyline = mural(w,h,g=>{
    for(let i=0;i<w;i+=16) {
      const top=random(99,132);
      rect(g,i,top,17,h-top,bonus?'#413371':'#80335a');
      for(let j=0;j<3;j++)rect(g,i+3,top+j*8+6,7,2,bonus?'#78eaff':'#e97061');
    }
    for(let i=0;i<4;i++) {
      const x=i*88+18, top=random(48,89);
      for(let j=0;j<6;j++) {
        rect(g,x+4+j*4,top-7-j*4,12+j*2,7,bonus?'#443f7b':'#643055');
        rect(g,x+j*4+3,top-5-j*4,10,3,bonus?'#565d9c':'#8e3963');
      }
      panel(g,x,top,16,h-top,bonus?'#18163d':'#452452',bonus?'#41538c':'#83435d','#371e46');
      rect(g,x-2,top,20,4,'#412246');
      for(let j=0;j<3;j++)rect(g,x+1,top+8+j*10,14,4,bonus?'#41619d':'#cc564b');
    }
    rect(g,0,135,w,40,bonus?'#1b1844':'#43224c');
    for(let x=0;x<w;x+=44) {
      for(let j=0;j<11;j++)rect(g,x+4*j,135-j*2,4,22,bonus?'#1b1844':'#43224c');
      for(let j=0;j<4;j++)rect(g,x+4+9*j,139,6,7,bonus?'#fec871':'#e96452');
    }
  });
  const deck=mural(w,h,g=>{
    rect(g,0,154,w,5,'#201735');
    for(let x=0;x<w;x+=22) {
      rect(g,x,148,3,24,'#201735');
      rect(g,x+1,168,16,3,'#f7cc68');
      panel(g,x,171,23,9,'#493257','#a1686b');
      panel(g,x,180,23,23,'#291c38','#54334d');
      rect(g,x+3,186,16,7,'#cb473e');
      rect(g,x+3,188,16,3,yellow);
      for(let j=0;j<3;j++)rect(g,x+5+j*6,186,2,7,ink);
      rect(g,x,203,22,5,'#372341');
    }
    rect(g,0,147,w,2,'#201735');
    rect(g,0,160,w,8,'#241634');
  });
  const suit=[
    '    000000   ','   01112220  ','  0112222220 ','  02222222220','   033044440 ',
    '   033044550 ','  000333330  ',' 063666670   ',' 06362276600 ',' 03362270660 ',
    '  006666700  ','   0333330   ',
  ];
  const boots=[
    ['   033330    ','  03300330   ','  080  0880  ','   00   000  '],
    ['    03330    ','    0330     ','    08880    ','    00000    '],
    ['   0330330   ','003330 0330  ','0880    0880 ','0000    0000 ']
  ];
  const outfit=[ink,'#fffcb3',yellow,'#474574',white,'#3cdad3','#fc782e','#ab394a','#b6b8cb'];
  let y=0,vy=0,slide=false,t=0,dist=0,next=188,lives=3,inv=0,buffer=0,duck=0;
  const hurdles=[{x:254,gate:false},{x:433,gate:true}];
  let stars=[{x:140,y:137},{x:254,y:104}];
  function star(x,y) {
    sprite(c,['   0   ','  010  ','0011100','0122210',' 01210 ',' 01010 ',' 0   0 '],[ink,yellow,white],x-7,y-7,2);
  }
  return {
    press(key){
      if(key==='jump') buffer=.14;
      if(key==='slide') duck=.32;
    },
    update(dt) {
      t+=dt; inv-=dt;
      const dx=dt*Math.min(212,104+t*1.2);
      add(Math.floor((dist+dx)*.2)-Math.floor(dist*.2));
      dist+=dx;
      if(buffer>0 && y<=0) {
        vy=283; buffer=0;
        note(300,800,.19,'triangle');
      }
      buffer-=dt;
      duck-=dt;
      slide=(held('slide') || duck>0) && y<=0 && vy<=0;
      if(y>0 || vy>0) {
        y+=vy*dt;
        vy-=690*dt;
        if(y<0) { y=0;vy=0; }
      }
      for(const a of hurdles) {
        a.x-=dx;
        if(!a.hit && inv<=0 && a.x>=42 && a.x<=70 && (a.gate?!slide:y<21)) {
          a.hit=true; inv=1.2; lives--;
          note(140,39,.19);
          flash(59,131,red,'-1');
          tip((a.gate?'Slide under gates. ':'Jump over slag. ')+lives+' lives remaining.');
          if(!lives) return over();
        }
      }
      if(hurdles[0]?.x< -25) hurdles.shift();
      stars=stars.filter(s=>{
        s.x-=dx;
        if(Math.abs(s.x-56)<15 && Math.abs(s.y-(152-y+(slide?8:0)))<20){
          add(50);flash(s.x,s.y,yellow,'+50');note(880,1450);return false;
        }
        return s.x>-10;
      });
      next-=dx;
      if(next<=0) {
        const gate=Math.random()<.46;
        const x=420;
        hurdles.push({x,gate});
        stars.push({x,y:gate?161:105});
        next=random(166,246)+Math.min(48,t);
      }
    },
    draw() {
      c.drawImage(horizon,0,0);
      for(const [image,rate] of [[skyline,.26],[deck,1]]) {
        const x=Math.floor((dist*rate)%w);
        c.drawImage(image,-x,0);c.drawImage(image,w-x,0);
      }
      for(const a of hurdles) {
        if(a.gate) {
          panel(c,a.x-7,-4,14,137,'#3f354f','#66517a');
          for(let j=0;j<9;j++)rect(c,a.x-4,j*14,8,5,'#271e39');
          panel(c,a.x-16,112,32,34,'#ad4248','#ef7445');
          stripes(c,a.x-15,138,30);
          for(let j=0;j<8;j++)rect(c,a.x-9+j,119+j,18-j*2,2,white);
        } else {
          panel(c,a.x-14,150,28,19,'#db3c33','#ffd140');
          for(let j=0;j<5;j++) {
            const heat=7+Math.sin(t*13+j*3)*5;
            rect(c,a.x-12+j*5,151-heat,4,heat+3,'#ff7633');
            rect(c,a.x-10+j*5,155-heat,3,heat+2,'#ffe461');
          }
          stripes(c,a.x-13,161,26);
        }
      }
      for(const s of stars) star(s.x,s.y);
      if(inv<=0 || Math.floor(inv*8)%2) {
        if(slide) {
          sprite(c,suit,outfit,44,149,1.5);
          panel(c,55,161,20,7,'#5e5278','#aaa3c1');
        } else {
          sprite(c,suit,outfit,43,136-y,2);
          sprite(c,boots[y>0?2:Math.floor(t*11)%3],outfit,43,160-y,2);
        }
      }
      hud('Speed','×'+(Math.min(2,1+t/88)*(bonus?1.22:1)).toFixed(1),'Lives',hearts(lives));
    },
  };
}

// The leading parcel always takes priority, even while a previous one is in flight.
function conveyorChaos({ctx:c,w,h,hud,add,flash,tip,over}) {
  const workshop=mural(w,h,g=>{
    rect(g,0,0,w,h,'#18384a');
    for(let i=0;i<7;i++) {
      const x=i*46-9;
      panel(g,x,0,47,84,'#375364','#547185');
      panel(g,x+4,22,39,43,'#68c8bb','#285168');
      for(let j=0;j<7;j++) {
        rect(g,x+6+5*j,46+random(-9,3),4,13,'#469198');
        rect(g,x+5+5*j,57,6,5,'#2c6d7f');
      }
      rect(g,x+21,22,3,41,'#26394c');
      rect(g,x+4,42,39,3,'#26394c');
      panel(g,x+39,-8,9,94,'#256378','#52a39e');
      panel(g,x+5,68,32,10,'#1a4258','#254d62');
      for(let j=0;j<4;j++)rect(g,x+8+j*7,71,4,4,'#467a87');
    }
    panel(g,-4,2,w+8,13,'#237778','#5bc2ad');
    for(let x=0;x<w;x+=55) {
      panel(g,x,0,11,17,'#446577','#9abcc4');
      rect(g,x+12,16,41,4,'#2a4254');
      rect(g,x+18,17,30,3,'#ebffe6');
    }
    for(let i=0;i<4;i++) {
      panel(g,2+i*94,112,14,115,'#316172','#568193');
      for(let j=0;j<12;j++) rect(g,i*94+22+j*5,173-j*4,7,5,'#11293c');
    }
    panel(g,0,218,w,14,'#47536e','#7d93ab');
    for(let j=0;j<11;j++) rect(g,j*31,221,2,11,'#202b44');
    panel(g,-6,106,303,22,'#445069','#7487a2');
    stripes(g,0,126,295);
  });
  const bins=[['#a8651e',yellow],['#1674a6','#67eff5'],['#515a89','#c9d5ff']];
  let lives=3, streak=0, count=0, belt=0, hit=-1, flights=[];
  const line=Array.from({length:7},()=>pick([0,1,2]));
  let front=220;
  const names=['Gold','Crystal','Iron'];
  function callout() { return names[line[0]]+', bin '+(line[0]+1)+'.'; }
  tip(callout());
  function sort(i) {
    const kind=line.shift(), good=i===kind;
    line.push(pick([0,1,2]));
    flights.push({x:front,kind,bin:i,t:0,good});
    front=Math.max(132,front-52);
    if(good){
      count++; streak++;
      tip('Streak '+streak+'. '+callout());
      const points=15+5*Math.min(10,streak);
      add(points);
      flash(front+52,66,mint,'+'+points);
      note(580+Math.min(streak,12)*36,1180,.1);
    } else {
      streak=0; lives--; hit=.4; note(166,49,.2);
      tip((i===-1?'Parcel missed. ':'Wrong bin. ')+lives+' lives remaining. '+callout());
      if(!lives) return over();
    }
  }
  return {
    point(x,y,type) {
      if(type==='pointerdown' && y>=146) sort(clamp(Math.floor(x/102),0,2));
    },
    press(k) { sort(Number(k)-1); },
    update(dt) {
      hit-=dt;
      const speed=Math.min(107,19+count*1.35);
      const dx=dt*(front<207?speed+142:speed);
      belt+=dx; front+=dx;
      if(front>=292) sort(-1);
      flights=flights.filter(item=>{
        item.t+=dt*3.7;
        if(item.t<1) return true;
        flash(item.bin<0?289:item.bin*102+50,165,item.good?mint:red,item.good?'':'-1');
        return false;
      });
    },
    draw() {
      c.drawImage(workshop,0,0);
      for(let x=7;x<293;x+=18) {
        const phase=2*Math.PI*belt/47;
        panel(c,x-5,109,13,14,'#21354c','#93a7be');
        rect(c,x+4*Math.sin(phase),114-4*Math.cos(phase),3,3,'#c5dce7');
      }
      for(let i=0;i<3;i++){
        const [base,accent]=bins[i], x=6+i*102;
        panel(c,x,160,88,56,base,accent);
        panel(c,x-3,153,94,14,base,accent);
        rect(c,x+3,157,82,5,ink);
        for(let j=0;j<4;j++) {
          rect(c,x+6+5*j,171,2,38,accent);
          rect(c,x+62+5*j,171,2,38,accent);
        }
        panel(c,x+26,169,36,37,'#172b42','#263f5b');
        ore(c,i,x+44,184);
        label(c,String(i+1),x+44,198,white,10);
      }
      for(let i=1;i<line.length;i++) ore(c,line[i],front-i*52,96);
      const color=hit>0?red:white;
      panel(c,front-21,65,42,42,'#17253d',color,color);
      rect(c,front-19,67,38,38,'#182439');
      for(let j=0;j<7;j++)rect(c,front-7+j,55+j,14-j*2,1,yellow);
      ore(c,line[0],front,86,3);
      rect(c,294,67,3,39,red);
      for(const f of flights) {
        const dest=f.bin<0?304:f.bin*102+50;
        ore(c,f.kind,f.x+(dest-f.x)*f.t,86+76*f.t-Math.sin(f.t*Math.PI)*52);
      }
      hud('Streak',streak,'Lives',hearts(lives));
    },
  };
}

// Each track is a four-bit port mask, clockwise from north. Build a guaranteed
// route first, then turn the pieces and fill spare cells with disconnected tracks.
const rotatePorts = mask => ((mask<<1)&15)|(mask>>3);
const dirs = [[0,-1],[1,0],[0,1],[-1,0]];
function circuitRush({ctx:c,w,h,hud,add,flash,tip,over}) {
  let level=0, n, cell, source, sink, tiles, live, cursor, seconds, delay=0;
  const left=34, top=16;
  const pcb=mural(w,h,g=>{
    rect(g,0,0,w,h,'#0b3438');
    for(let j=0;j<35;j++){
      const x=random(0,w), y=random(0,h);
      rect(g,x,y,random(8,78),2,'#185054');
      rect(g,x,y,2,random(10,45),'#185054');
      rect(g,x-1,y-1,4,4,'#337069');
    }
    for(const x of [6,w-12]) for(const y of [6,h-12]) {
      panel(g,x,y,7,7,'#aed3bf','#619191');
      rect(g,x+1,y+3,5,1,ink);
    }
    panel(g,28,10,204,204,'#102339','#43847e');
    for(let i=0;i<20;i++) {
      rect(g,40+i*9,3,5,6,'#3f7164');
      rect(g,40+i*9,h-9,5,6,'#3f7164');
    }
  });
  function neighbour(i,d) {
    const [dx,dy]=dirs[d], x=i%n+dx, y=Math.floor(i/n)+dy;
    return x<0||x>=n||y<0||y>=n ? -1 : y*n+x;
  }
  function trace() {
    live=new Set();
    const queue=[];
    if(tiles[source]&8) queue.push(source);
    while(queue.length) {
      const i=queue.pop();
      if(live.has(i)) continue;
      live.add(i);
      for(let d=0;d<4;d++) {
        const j=neighbour(i,d);
        if((tiles[i]&(1<<d)) && (tiles[j]&(1<<((d+2)%4)))) queue.push(j);
      }
    }
    return live.has(sink) && (tiles[sink]&2);
  }
  function puzzle() {
    level++;
    n=Math.min(6,4+Math.floor((level-1)/3));
    cell=Math.floor(192/n);
    seconds=Math.max(18,46+6*(n-4)-level*2);
    source=n*Math.floor(Math.random()*n);
    sink=n*(1+Math.floor(Math.random()*n))-1;
    cursor=source;
    tiles=Array(n*n).fill(0);
    let i=source;
    tiles[i]=8;
    // Visit every column exactly once, walking vertically to the next junction.
    for(let col=0;col<n;col++) {
      const nextRow=col===n-1?Math.floor(sink/n):Math.floor(random(0,n));
      while(Math.floor(i/n)!==nextRow) {
        const down=Math.floor(i/n)<nextRow;
        tiles[i]|=down?4:1;
        i+=down?n:-n;
        tiles[i]|=down?1:4;
      }
      tiles[i]|=2;
      if(col<n-1) tiles[++i]|=8;
    }
    tiles=tiles.map(t=>{
      if(!t) t=pick([3,5,6,9,10,12]);
      for(let k=Math.floor(random(0,4));k>0;k--) t=rotatePorts(t);
      return t;
    });
    while(trace()) tiles[source]=rotatePorts(tiles[source]);
    describe();
  }
  function describe() {
    const ports=['up','right','down','left'].filter((_,d)=>tiles[cursor]&(1<<d));
    tip('Row '+(Math.floor(cursor/n)+1)+', column '+(cursor%n+1)+'. '+ports.join(' and ')+'. '+
      (live.has(cursor)?'Powered. ':'Unpowered. ')+'Supply row '+(Math.floor(source/n)+1)+', lamp row '+(Math.floor(sink/n)+1)+'.');
  }
  function turn() {
    tiles[cursor]=rotatePorts(tiles[cursor]);
    if(trace()) {
      const reward=100+Math.ceil(seconds)*5+level*20;
      add(reward);
      flash(w/2,h/2,yellow,'+'+reward);
      delay=.85;
      note(390,1560,.4);
    } else { note(380,520,.05); describe(); }
  }
  puzzle();
  return {
    press(key) {
      if(delay>0) return;
      if(key==='turn') return turn();
      const d=['up','right','down','left'].indexOf(key);
      const j=neighbour(cursor,d);
      if(j>=0) {cursor=j; describe();}
    },
    point(x,y,type) {
      if(type!=='pointerdown' || delay>0) return;
      const col=Math.floor((x-left)/cell), row=Math.floor((y-top)/cell);
      if(col>=0&&row>=0&&col<n&&row<n) {cursor=row*n+col; turn();}
    },
    update(dt) {
      if(delay>0) {
        delay-=dt;
        if(delay<=0) puzzle();
      } else if((seconds-=dt)<=0) over();
    },
    draw() {
      c.drawImage(pcb,0,0);
      const yIn=top+(Math.floor(source/n)+.5)*cell, yOut=top+(Math.floor(sink/n)+.5)*cell;
      rect(c,14,yIn-4,20,8,mint);
      panel(c,4,yIn-13,21,27,'#25b990',mint);
      for(let i=0;i<6;i++) rect(c,10+i,yIn-6+i,3,13-i*2,white);
      rect(c,left+n*cell,yOut-4,18,8,delay>0?yellow:'#7c9ca2');
      panel(c,w-25,yOut-11,21,21,delay>0?yellow:'#506071',white);
      panel(c,w-21,yOut+9,13,7,'#86949c','#bbcdbb');
      rect(c,w-17,yOut-4,5,9,delay>0?white:'#263e46');
      rect(c,w-20,yOut-1,11,3,delay>0?white:'#263e46');
      for(let i=0;i<tiles.length;i++) {
        const x=left+(i%n)*cell, y=top+Math.floor(i/n)*cell, mid=cell/2;
        const col=live.has(i)?mint:'#8fa8bd', center=live.has(i)?white:'#506783';
        panel(c,x+1,y+1,cell-2,cell-2,'#172a42','#354c61');
        const thickness=Math.floor(cell/5);
        for(let d=0;d<4;d++) if(tiles[i]&(1<<d)) {
          const [dx,dy]=dirs[d];
          rect(c,x+(dx<0?0:dx>0?mid:mid-thickness/2),y+(dy<0?0:dy>0?mid:mid-thickness/2),
            dx?mid:thickness,dy?mid:thickness,col);
          if(live.has(i))rect(c,x+(dx<0?0:dx>0?mid:mid-1),y+(dy<0?0:dy>0?mid:mid-1),dx?mid:2,dy?mid:2,white);
        }
        rect(c,x+mid-6,y+mid-6,12,12,col);
        rect(c,x+mid-3,y+mid-3,6,6,center);
        if(i===cursor) for(let sx=0;sx<2;sx++) for(let sy=0;sy<2;sy++) {
          rect(c,x+sx*(cell-11),y+sy*(cell-3),11,3,yellow);
          rect(c,x+sx*(cell-3),y+sy*(cell-11),3,11,yellow);
        }
      }
      hud('Circuit',level,'Time',Math.max(0,Math.ceil(seconds))+' s');
    }
  };
}

// Pairs of cargo crates separate on landing. A filled shelf or a group of four
// alike clears, then the remaining columns settle and can trigger another clear.
function factoryBlocks({ctx:c,w,h,held,hud,add,flash,tip,over}) {
  const cols=7, rows=12, cell=18, left=14, top=14;
  const colors=[null,['#e59328','#ffdb57'],['#239aa0','#64f4df'],['#cf5576','#ff9eb1'],['#6c63cf','#b4aaff']];
  const marks=[null,
    ['  *  ',' *** ','*****',' *** ','  *  '],
    ['*   *',' * * ','  *  ',' * * ','*   *'],
    [' *** ','*   *','*   *','*   *',' *** '],
    ['  *  ','  *  ','*****','  *  ','  *  ']
  ];
  function crate(x,y,type,ghost=false) {
    const [face,edge]=colors[type];
    if(ghost) {
      for(let i=1;i<17;i+=4) {
        rect(c,x+i,y+1,3,1,edge);rect(c,x+i,y+16,3,1,edge);
        rect(c,x+1,y+i,1,3,edge);rect(c,x+16,y+i,1,3,edge);
      }
    } else {
      panel(c,x,y,18,18,face,edge);
      rect(c,x+2,y+14,14,2,'#14162645');
      rect(c,x+2,y+2,14,1,white);
      sprite(c,marks[type],{'*':ink},x+4,y+4,2);
    }
  }
  const tower=mural(w,h,g=>{
    rect(g,0,0,w,h,'#27304b');
    for(let y=0;y<h;y+=22) {
      panel(g,145,y,84,23,'#373c60','#4b5573');
      rect(g,148,y+4,3,3,'#848ba9');
      rect(g,w-6,y+4,3,3,'#848ba9');
    }
    for(let x=0;x<w;x+=52) {
      panel(g,x,0,8,h,'#4e5275','#7980a4');
      for(let y=9;y<h;y+=36)rect(g,x+3,y,2,4,'#272949');
    }
    panel(g,7,6,140,232,'#374065','#979cb5');
    stripes(g,14,8,126);
    stripes(g,14,230,126);
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const x=left+cell*i, y=top+cell*j;
      rect(g,x,y,18,18,'#0d1429');
      rect(g,x+1,y+1,17,17,'#151d37');
      rect(g,x+2,y+2,1,1,'#36435e');
    }
    panel(g,153,12,64,70,'#171b32','#6d7ca4');
    label(g,'NEXT',185,28,white);
    panel(g,153,88,64,49,'#171b32','#6d7ca4');
    label(g,'CHAIN',185,102,white);
    panel(g,153,142,64,90,'#171b32','#6d7ca4');
    label(g,'LINK',185,156,white);
    label(g,'4+',185,173,yellow,15);
    for(let i=0;i<4;i++) {
      const x=171+(i%2)*14,y=190+Math.floor(i/2)*14;
      panel(g,x,y,14,14,colors[2][0],colors[2][1]);
      sprite(g,marks[2],{'*':ink},x+5,y+4);
    }
  });
  let grid=Array(rows*cols).fill(0), piece, next, repeat=0, fall=0, settled=0;
  let clearing=new Set(), delay=0, chain=0, total=0;
  grid.splice((rows-1)*cols,cols,1,1,2,0,4,4,3);
  const level=()=>1+Math.floor(total/18);
  const pair=()=>[pick([1,2,3,4]),pick([1,2,3,4])];
  const cells=p=>[[p.x,p.y,p.kinds[0]],[p.x+dirs[p.dir][0],p.y+dirs[p.dir][1],p.kinds[1]]];
  const fits=p=>cells(p).every(([x,y])=>x>=0&&x<cols&&y>=0&&y<rows&&!grid[y*cols+x]);
  function shift(dx,dy) {
    const candidate={...piece,x:piece.x+dx,y:piece.y+dy};
    if(!fits(candidate)) return false;
    piece=candidate;
    return true;
  }
  function describe() {
    if(!piece) return;
    const marks=['','diamond','cross','ring','plus'];
    const items=cells(piece).map(([x,y,type])=>marks[type]+' in column '+(x+1)+', row '+(y+1));
    tip(items.join('. ')+'. Next '+marks[next[0]]+' and '+marks[next[1]]+'.');
  }
  function spawn() {
    piece={x:3,y:0,dir:1,kinds:next||pair()};
    next=pair();
    fall=0; repeat=0; chain=0;
    if(!fits(piece)) over(); else describe();
  }
  function resolve() {
    for(let x=0;x<cols;x++) {
      let dest=rows-1;
      for(let y=rows-1;y>=0;y--) {
        const i=y*cols+x;
        if(grid[i]) {
          const tile=grid[i];
          grid[i]=0;
          grid[dest*cols+x]=tile;
          dest--;
        }
      }
    }
    for(let y=0;y<rows;y++) {
      if(grid.slice(y*cols,(y+1)*cols).every(Boolean)) {
        for(let x=0;x<cols;x++) clearing.add(y*cols+x);
      }
    }
    const seen=new Set();
    grid.forEach((tile,i)=>{
      if(!tile||seen.has(i))return;
      const group=[i];
      seen.add(i);
      for(const j of group) for(const [dx,dy] of dirs) {
        const x=j%cols+dx,y=Math.floor(j/cols)+dy, k=y*cols+x;
        if(x>=0&&x<cols&&grid[k]===tile&&!seen.has(k)) {
          group.push(k); seen.add(k);
        }
      }
      if(group.length>=4)group.forEach(j=>clearing.add(j));
    });
    if(!clearing.size) return spawn();
    delay=.27; chain++;
    total+=clearing.size;
    const reward=clearing.size*20*chain;
    add(reward);
    flash(78,113,yellow,'+'+reward);
    note(480*chain,1030,.17);
    tip(clearing.size+' crates cleared. Chain '+chain+'.');
  }
  function lock() {
    for(const [x,y,type] of cells(piece)) grid[y*cols+x]=type;
    piece=null;settled=0;
    note(149,69,.07);
    resolve();
  }
  function steer(key) {
    if(!piece) return;
    if(key==='drop') {
      while(shift(0,1)) add(1);
      lock();
    } else if(key==='turn') {
      for(const [dx,dy] of [[0,0],[-1,0],[1,0],[0,-1],[0,1]]) {
        const turned={...piece,x:piece.x+dx,y:piece.y+dy,dir:(piece.dir+1)%4};
        if(fits(turned)) { piece=turned; note(362,582,.05); break; }
      }
    } else if(key==='down') {
      if(shift(0,1)) { add(1); fall=0; }
    } else shift(key==='left'?-1:1,0);
  }
  spawn();
  return {
    press(key) { steer(key); describe(); repeat=.2; },
    update(dt) {
      if(clearing.size) {
        if((delay-=dt)<=0) {
          clearing.forEach(i=>{ grid[i]=0; });
          clearing.clear();
          resolve();
        }
        return;
      }
      repeat-=dt;
      if(repeat<=0) {
        const key=['left','right','down'].find(held);
        if(key) { steer(key); repeat=.09; }
      }
      if(fits({...piece,y:piece.y+1})) {
        settled=0;
        fall+=dt;
        if(fall>=Math.max(.13,.78-.058*level())) { fall=0; shift(0,1); }
      } else if((settled+=dt)>(held('down') ? .07 : .34)) lock();
    },
    draw() {
      c.drawImage(tower,0,0);
      crate(166,44,next[0]); crate(186,44,next[1]);
      label(c,'×'+chain,185,121,mint,14);
      grid.forEach((tile,i)=>{
        if(!tile) return;
        const x=left+cell*(i%cols),y=top+cell*Math.floor(i/cols);
        if(clearing.has(i)) rect(c,x+1,y+1,16,16,white);
        else crate(x,y,tile);
      });
      if(piece){
        const ghost={...piece};
        while(fits({...ghost,y:ghost.y+1}))ghost.y++;
        for(const [x,y,tile] of cells(ghost))crate(left+cell*x,top+cell*y,tile,true);
        for(const [x,y,tile] of cells(piece))crate(left+cell*x,top+cell*y,tile);
      }
      hud('Level',level(),'Cleared',total);
    }
  };
}
