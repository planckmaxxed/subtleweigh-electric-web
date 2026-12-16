import { sprite } from './sprites.js';

const help=`DIR          List this folder
CD folder    Change folder
CD ..        Up one level
OPEN name    Open a file or folder
CLS          Clear screen
TIME / DATE  Local time or date
PLAY         Open games
JUKEBOX      Open the music player
EXIT         Close this window

↑ and ↓ recall commands.
Hint from Operator #01 — try WHOAMI.`;
const credits=`SUBTLEWEIGH ELECTRIC

PLAYGROUND

Shift supervisor
The Senior Engineer

Music and rhythm
The Conveyor Section

Quality control
One very sleepy cat

Night shift
ghost.sys

Powered by
Two sugars and a lot of chai

Operator of the year
YOU

Thanks for clocking in!`;

function rain(panel,animate) {
  const canvas=document.createElement('canvas');
  canvas.width=480; canvas.height=192;
  canvas.setAttribute('aria-label','Green characters falling across the screen');
  panel.append(canvas);
  const context=canvas.getContext('2d');
  context.font='bold 12px monospace';
  const columns=Array.from({length:48},()=>Math.random()*24);
  function draw() {
    context.fillStyle='#031319'; context.fillRect(0,0,480,192);
    columns.forEach((v,x)=>{
      columns[x]=v+(x%3+1)/3;
      for(let k=0;k<10;k++) {
        const y=12*(Math.floor(v)%24-k);
        context.fillStyle=k===0?'#ddfffe':`hsl(147 100% ${55-5*k}%)`;
        context.fillText('0101SW+/-*'[Math.floor(v+x+k)%10],x*10,y);
      }
    });
  }
  draw();
  if(animate) {
    const id=setInterval(draw,90);
    return ()=>clearInterval(id);
  }
}

export function terminal(body,api,getVolumes) {
  const root=document.createElement('div');
  root.className='oa-terminal';
  root.innerHTML=`<div class="oa-log" role="log" tabindex="0" aria-label="Command history"></div>
    <form autocomplete="off"><label><span></span><input type="text" aria-label="Command" maxlength="128" autocomplete="off" spellcheck="false" autocorrect="off" autocapitalize="off" enterkeyhint="go"></label>
    <button type="submit">Run</button></form>`;
  body.replaceChildren(root);
  const log=root.querySelector('.oa-log');
  const input=root.querySelector('input');
  const prompt=root.querySelector('label span');
  const history=[];
  let cursor=0, path=['C:'], draft='', cancel;
  function print(message,art,kind='') {
    const row=document.createElement('div');
    row.className=kind;
    if(art) row.innerHTML=sprite(art);
    row.append(document.createTextNode(message));
    log.append(row);
    while(log.childElementCount>80) log.firstChild.remove();
    log.scrollTop=log.scrollHeight;
    return row;
  }
  function update() {
    const current=path.length===1?path[0]+'\\':path.join('\\');
    prompt.textContent=(current.length>16?'…\\'+path.at(-1).slice(0,12):current)+'>';
    prompt.title=current;
  }
  function visit(name,open=false) {
    const inputPath=name.replace(/^"(.*)"$/,'$1').replaceAll('/','\\');
    let next=path.slice();
    if(/^[A-Za-z]:/.test(inputPath)) next=[];
    else if(inputPath.startsWith('\\')) next=path.slice(0,1);
    for (const segment of inputPath.replace(/^([a-z]:)(?!\\)/i,'$1\\').split('\\')) {
      if(!segment||segment==='.') continue;
      if(segment==='..') {
        if(next.length>1) next.pop();
      } else next.push(segment);
    }
    let item=getVolumes();
    for(let i=0;i<next.length;i++) {
      const alias=next[i].toUpperCase();
      const key=alias==='BIN'?'RECYCLE BIN':alias;
      item=item.items?.find(e=>e.name.toUpperCase()===key);
      if(!item) {
        print('Path unavailable. Type DIR for the folder list.');
        return;
      }
      next[i]=item.name;
    }
    if(open) {
      if(item.app) api.launch(item.app);
      else api.launch('computer',{path:next});
      return;
    }
    if(!item.items) {
      print('Use OPEN for files.');
      return;
    }
    path=next;
    update();
    return item;
  }
  function effect(kind) {
    const reduced=api.profile.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
    const panel=print('',null,'oa-fx');
    let stop, finish;
    if(kind==='MATRIX') {
      stop=rain(panel,!reduced);
      api.unlock('matrix');
    } else if(kind==='CREDITS') {
      panel.innerHTML='<div class="oa-credits">'+credits+'</div>';
      api.unlock('credits');
    } else {
      panel.className='oa-response';
      const answer=kind==='GHOST'?'ghost.sys> Stop typing. I am trying to sleep.':'Formatting C: [##########] 100%\nC: now stands for Chai.\nJust kidding. Your files are safe.';
      if(kind==='GHOST') api.ghost();
      else api.unlock('format');
      finish=()=>{panel.textContent=answer;log.scrollTop=log.scrollHeight;};
      if(reduced) finish();
      else {
        let pos=0;
        const id=setInterval(()=>{
          panel.textContent=answer.slice(0,++pos);
          log.scrollTop=log.scrollHeight;
          if(pos===answer.length) clearInterval(id);
        },32);
        stop=()=>clearInterval(id);
      }
    }
    log.scrollTop=log.scrollHeight;
    const timeout=setTimeout(()=>cancel?.(),kind==='CREDITS'?13000:5400);
    cancel=()=>{
      clearTimeout(timeout);
      stop?.();
      finish?.();
      if(kind==='CREDITS') {
        panel.replaceChildren(document.createTextNode(credits));
        panel.classList.add('oa-end');
      }
      cancel=null;
    };
  }
  function run(line) {
    const cmd=line.toUpperCase().replace(/\s+/g,' ');
    const arg=line.slice(line.indexOf(' ')+1).trim();
    if(cmd==='CLS') log.replaceChildren();
    else if(cmd==='HELP'||cmd==='?') print(help);
    else if(cmd==='DIR'||cmd==='DIR /A') {
      const files=visit('')?.items.filter(e=>!e.hidden||cmd==='DIR /A');
      if(files) print(path.join('\\')+'\\\n'+(files.map(f=>(f.items?'[DIR] ':'      ')+f.name).join('\n')||'Empty folder.'));
    }
    else if(cmd==='CD') print(prompt.title);
    else if(cmd.startsWith('CD ')) visit(arg);
    else if(cmd==='CD..'||cmd==='CD\\') visit(cmd.slice(2));
    else if(/^[A-Z]:$/.test(cmd)) visit(cmd);
    else if(cmd.startsWith('OPEN ')) visit(arg,true);
    else if(cmd==='TIME') print(new Date().toLocaleTimeString());
    else if(cmd==='DATE') print(new Date().toLocaleDateString(undefined,{dateStyle:'full'}));
    else if(cmd==='PLAY') api.launch('games');
    else if(cmd==='JUKEBOX') api.launch('radio');
    else if(cmd==='EXIT') api.close('terminal');
    else {
      if(cmd==='WHOAMI') print('Operator #01\nCurrently avoiding work.','engineer');
      else if(cmd==='RETRO') { api.setRetro(true);print('Retro vision enabled.'); }
      else if(['MATRIX','GHOST','FORMAT C:','CREDITS'].includes(cmd)) effect(cmd);
      else if(cmd==='MEOW') { print('Meow. You may use my keyboard now.','cat');api.cat(); }
      else if(cmd==='CHAI') { print('One cutting chai. Mind the steam.','chai');api.chai(); }
      else if(cmd==='UFO') {
        print('TRANSMISSION 07  ·  42 MHz\nPlease stop pointing at us. We are here for the tea.','ufo');
        api.unlock('transmission');
      }
      else if(cmd==='SUDO'||cmd.startsWith('SUDO ')) print('Permission denied. Ask the senior engineer.');
      else if(cmd==='42') print('The answer to life, the universe and the correct number of biscuits per shift.');
      else { print('Unknown command. Type HELP to see the list.');return; }
      api.unlock('terminal');
    }
  }
  root.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    const line=input.value.trim();
    if(!line) return;
    cancel?.();
    print(prompt.title+'> '+line,null,'oa-echo');
    if(history.at(-1)!==line) history.push(line);
    if(history.length>60) history.shift();
    cursor=history.length;
    input.value=draft='';
    input.focus({preventScroll:true});
    run(line);
  };
  input.onkeydown=event=>{
    if(event.isComposing) return;
    if(event.key==='Escape'&&cancel) {event.preventDefault();cancel();return;}
    if(event.key!=='ArrowUp'&&event.key!=='ArrowDown') return;
    event.preventDefault();
    if(cursor===history.length) draft=input.value;
    cursor=Math.max(0,Math.min(history.length,cursor+(event.key==='ArrowUp'?-1:1)));
    input.value=history[cursor]??draft;
    input.setSelectionRange(input.value.length,input.value.length);
  };
  log.onclick=()=>{if(!window.getSelection()?.toString()) input.focus({preventScroll:true});};
  update();
  print('SUBTLEWEIGH  /  OPERATOR 01','shift','oa-boot');
  print('Simulated terminal · Type HELP\nTry DIR to explore the station.');
  const win=body.closest('.os-window')||body;
  function onKey(e) {
    if(e.target!==win||e.altKey||e.metaKey||e.ctrlKey||e.key.length!==1) return;
    input.focus({preventScroll:true});
  }
  win.addEventListener('keydown',onKey);
  input.focus({preventScroll:true});
  return ()=>{win.removeEventListener('keydown',onKey);cancel?.();};
}
