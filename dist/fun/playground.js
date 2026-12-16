import { games, badges, secrets, zones, readProfile, storeProfile } from './profile.js';
import { sprite } from './sprites.js';
import { installSecrets } from './secrets.js';

setup(window.swTour);
function setup(tour) {
  const flat = !tour;
  if (flat) {
    // Canvas 2D games still work when graphics acceleration is unavailable.
    const loading = document.getElementById('loading');
    const main = document.querySelector('main');
    main.replaceChildren(loading);
    loading.classList.add('sw-offline');
    const open=document.createElement('button');
    open.className='pill';
    open.textContent='Open arcade';
    open.onclick=()=>openHub();
    const sound=document.createElement('button');
    sound.id='sound';
    sound.className='pill';
    let enabled=false;
    function updateSound() {
      sound.title=sound.textContent=enabled?'Mute sound':'Enable sound';
    }
    updateSound();
    sound.onclick=()=>{enabled=!enabled;updateSound();};
    window.swSoundEnabled=()=>enabled;
    loading.append(open,sound);
    window.swOpen2D=()=>openHub();
  }
  const $ = id => document.getElementById(id);
  const profile = readProfile({getItem:key=>localStorage.getItem(key)});
  const has = id => id==='champion'?profile.awards.length===maxBadges:profile.awards.includes(id);
  const save = () => storeProfile(profile);
  const emit = (name,detail) => window.dispatchEvent(new CustomEvent(name,{detail}));
  const dialog = document.createElement('dialog');
  dialog.id='sw-hub';
  dialog.setAttribute('aria-labelledby','sw-title');
  document.body.append(dialog);
  const alert = document.createElement('div');
  alert.id='sw-toast';
  alert.setAttribute('role','status');
  document.body.append(alert);
  let timer, current=null, module, over, retro=false, crt=false, music, playing=false, track=0;
  const maxBadges = Object.keys(badges).length;
  function toast(message) {
    if(os?.root.open) return os.notify(message);
    clearTimeout(timer);
    alert.textContent=message;
    alert.classList.add('show');
    timer=setTimeout(()=>alert.classList.remove('show'),2600);
  }
  function award(id, silent=false) {
    if (!Object.hasOwn(badges,id)||has(id)) return;
    profile.awards.push(id);
    save();
    const complete=profile.awards.length===maxBadges;
    if (complete) document.documentElement.classList.add('sw-champion');
    if(os?.root.open) {
      os.sync();
      os.refresh('records');
      if(id==='track') os.refresh('radio');
    }
    if (!silent) {
      toast(complete?'★ Golden desktop unlocked':'★ '+badges[id][0]);
      tour?.chime(740);
      setTimeout(()=>tour?.chime(990),100);
    }
  }
  if (profile.awards.length===maxBadges) document.documentElement.classList.add('sw-champion');
  function visit(n) {
    if (!profile.visits.includes(n)) {
      profile.visits.push(n);
      save();
      if (n>0) award('start',true);
      if (profile.visits.length===10) award('tour');
    }
  }
  let os, effects, desktopPromise, pendingApp, afterExit, bonusRound=false;
  window.swVolume=profile.volume;
  const sound=()=>window.swSoundEnabled();
  function setSound(on) {
    if (on!==sound()) $('sound').click();
    if (os?.root.open) tour.quiet();
  }
  function setRetro(on) {
    if(on) award('retro');
    retro=on;
    emit('sw-retro',on);
    emit('sw-crt',on && crt);
    if (os?.root.open) os.refresh('records');
    os?.sync();
  }
  function leaveFor(callback) {
    afterExit=callback;
    os.exit();
  }
  function onExit() {
    effects.stop();
    tour.leavePC();
    const resume=afterExit;
    afterExit=null;
    if(resume) resume();
    else {
      // Returning the camera to the desk rebuilds the monitor buttons.
      const desk=$('desk');
      const focusDesk=new MutationObserver(()=>{
        if(!desk.hidden) requestAnimationFrame(()=>{
          if(document.activeElement===document.body || document.activeElement===$('world') || os.root.contains(document.activeElement))
            desk.querySelector('button:nth-child(3)')?.focus({preventScroll:true});
        });
        if(!desk.hidden || tour.stopIndex()!==8) focusDesk.disconnect();
      });
      focusDesk.observe(desk,{attributes:true,attributeFilter:['hidden']});
      setTimeout(()=>focusDesk.disconnect(),2000);
    }
  }
  async function loadDesktop() {
    const [{createOS},apps,{desktopEffects}]=await Promise.all([
      import('./os.js'),import('./os-apps.js'),import('./desktop-effects.js')
    ]);
    os=await createOS({
      profile,save,has,unlock:award,onExit,sound,setSound,retro:()=>retro,setRetro,
      volume:()=>profile.volume,
      setVolume:value=>{
        window.swVolume=profile.volume=value;
        music?.setVolume(value);
        save();
      },
      crt:()=>crt,setCRT:value=>{crt=value;emit('sw-crt',retro && crt);},
      startSaver:()=>effects.startSaver(),
      mount(id,body,api,params) {
        if (['games','records','radio'].includes(id)) return mountProgram(id,body,params);
        return apps.mount(id,body,{...api,profile,save,unlock:award,has,sound,setRetro,
          ghost:()=>effects.show('ghost'),cat:()=>effects.show('cat'),chai:()=>effects.show('chai')},params);
      }
    });
    effects=desktopEffects(os,award);
    return os;
  }
  addEventListener('sw-computer',async()=>{
    try {
      tour.quiet();
      desktopPromise ||= loadDesktop();
      const pc=await desktopPromise;
      if (!tour.atPC()) return;
      pc.open(pendingApp);
      effects.start();
    } catch(error) {
      console.error(error);
      desktopPromise=null;
      tour.leavePC();
      toast('Computer unavailable. Please reload and try again.');
    } finally { pendingApp=null; }
  });
  function openRadio() {
    pendingApp='radio';
    tour.jump(8);
  }
  function atStop(index) {
    if (!pendingApp) return;
    if (index===8) requestAnimationFrame(()=>tour.openPC());
    else pendingApp=null;
  }
  const header = title => `<div class="sw-head"><h2 id="sw-title">${title}</h2><button aria-label="Close" data-act="exit">×</button></div>`;
  function display(content,focus) {
    dialog.innerHTML=content;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(focus||'button')?.focus({preventScroll:true});
  }
  function gameList() {
    return '<div class="sw-games">'+Object.entries(games).map(([id,[title,desc,art]])=>{
      if (flat && (id==='truck'||id==='blocks'&&!has('gold'))) return '';
      const locked = id==='blocks'&&!has('gold'), best=profile.scores[id];
      return `<button data-act="${locked?'Secrets':'play-'+id}" class="sw-tile">
        ${sprite(art)}<span><strong>${title}</strong><small>${locked?'Find all six golden symbols to unlock.':desc}</small>
        <b>${locked?'LOCKED '+profile.gold.length+'/6':best?'BEST '+best.name+' '+best.score:'PLAY ▶'}</b></span></button>`;
    }).join('')+'</div>';
  }
  function logbook() {
    const count = Object.keys(secrets).filter(has).length;
    return `<div class="sw-row"><strong>Discoveries ${count} / 12</strong>
      <button data-act="code">${has('retro')?'Retro vision '+(retro?'on':'off'):'Arrow code'}</button></div>
      <div class="sw-log">${Object.entries(secrets).map(([id,[name,hint,stop]])=>{
        const action = id==='cat'?'stop-'+catStop():id==='retro'?'code':id==='radio'&&has(id)?'Radio':stop!=null?'stop-'+stop:'gold';
        const clue = id==='cat'&&profile.cats?'Cat sightings '+profile.cats+'/5 · Next at '+zones[catStop()]:hint;
        return `<button data-act="${action}" data-done="${has(id)}"><strong>${has(id)?'★':'?'} ${name}</strong><small>${clue}</small></button>`;
      }).join('')}</div><h3 id="sw-gold">Golden symbols · ${profile.gold.length} / 6</h3>
      <div class="sw-coins">${Object.entries(zones).map(([n,name])=>`<button data-act="stop-${n}">${profile.gold.includes(+n)?'★':'◇'} ${name}</button>`).join('')}</div>`;
  }
  function records(tab) {
    const scores=`<div class="sw-scores">${Object.entries(games).map(([id,[title]])=>{
      if (flat && (id==='truck'||id==='blocks'&&!has('gold'))) return '';
      const item=profile.scores[id];
      return `<div>${title}<b>${item?item.name+' '+item.score:'—'}</b></div>`;
    }).join('')}</div>`;
    if(flat) return scores;
    const pages={achievements:'Badges',secrets:'Secrets',scores:'Scores'};
    const list=`<h3>Achievements · ${profile.awards.length} / ${maxBadges}</h3>
      <div class="sw-log">${Object.entries(badges).map(([id,[title,hint]])=>`<div data-done="${has(id)}"><strong>${has(id)?'★':'◇'} ${title}</strong><small>${hint}</small></div>`).join('')}</div>`;
    return `<div class="sw-tabs">${Object.entries(pages).map(([id,label])=>
      `<button aria-pressed="${tab===id}" data-act="tab-${id}">${label}</button>`).join('')}</div>`
      +(tab==='scores'?scores:tab==='secrets'?logbook():list);
  }
  function openHub(page='Games') {
    display(header('Subtleweigh Playground')+`<div class="sw-tabs">${['Games','Records'].map(name=>
      `<button aria-pressed="${name===page}" data-act="${name}">${name}</button>`).join('')}</div>
      <div class="sw-scroll">${page==='Games'?gameList():records()}</div>`, '[aria-pressed="true"]');
  }
  function mountProgram(id,body,{tab='achievements',track:requested}={}) {
    const pane=document.createElement('div');
    pane.className='sw-program';
    body.append(pane);
    const render=(focus)=>{
      pane.innerHTML=id==='games'?gameList()+(has('cabinet')?
        '<button class="sw-bonus" data-act="night">★ Night Run · Faster Kiln Runner</button>':''):
        id==='records'?records(tab):radio();
      if(focus) pane.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
    };
    if(id==='radio') {
      if (requested===6 && has('track')) { stopSong();track=6; }
      pane.textContent='Loading tracks…';
      import('./jukebox.js').then(m=>{music=m;if(pane.isConnected) render();});
    } else render();
    pane.onclick=e=>{
      const action=e.target.closest('[data-act]')?.dataset.act;
      if(!action) return;
      if (action.startsWith('play-')) {
        const game=action.slice(5);
        if(game==='truck') leaveFor(()=>play('truck'));
        else play(game);
      } else if (action==='night') play('kiln',true);
      else if (action==='Secrets') os.launch('records',{tab:'secrets'});
      else if (action.startsWith('tab-')) {
        os.launch('records',{tab:action.slice(4)});
        body.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true});
      }
      else if (action==='Radio') os.launch('radio');
      else if (action==='code') showCode();
      else if (action.startsWith('stop-')) leaveFor(()=>tour.jump(+action.slice(5)));
      else if (action==='gold') pane.querySelector('.sw-coins button').focus();
      else {
        if(action==='music') playing?stopSong():setSong(track);
        else if(action==='prev'||action==='next') setSong(track+(action==='next'?1:-1));
        else if(action.startsWith('song-')) setSong(+action.slice(5));
        render(action);
      }
    };
  }
  let code = '';
  const sequence='↑→↓←↑↑';
  function showCode() {
    code='';
    display(header('Retro vision')+`<div class="sw-centre">
      ${has('retro')?`<button data-act="toggle-retro">Turn retro vision ${retro?'off':'on'}</button>
        ${retro?'<button data-act="crt" aria-pressed="'+crt+'">CRT scanlines '+(crt?'on':'off')+'</button>':''}`:
      `<p>Match the code using the arrows.</p><strong class="sw-sequence">${sequence}</strong>
      <output id="sw-entry">_ _ _ _ _ _</output><div class="sw-code">${[...'←↑↓→'].map(a=>`<button data-act="${a}">${a}</button>`).join('')}</div>`}
      <button data-act="Secrets">Back to secrets</button></div>`);
  }
  function toggleRetro() {
    setRetro(!retro);
    dialog.close();
    toast('Retro vision '+(retro?'on':'off'));
    os?.screen.querySelector('[data-act=code]')?.focus({preventScroll:true});
  }
  function input(a) {
    code+=a;
    if (code===sequence) { toggleRetro(); return; }
    if (!sequence.startsWith(code)) code=a==='↑'?a:'';
    $('sw-entry').textContent=code.padEnd(6,'_').split('').join(' ');
  }
  dialog.addEventListener('keydown',event=>{
    const a={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'}[event.key];
    if (a && $('sw-entry')) { event.preventDefault(); if(!event.repeat) input(a); }
  });

  function radio() {
    return `<div class="sw-centre sw-radio">${sprite('radio')}
      <h3>${music.titles[track]}</h3>
      <div class="sw-bars" data-on="${playing}">${Array.from({length:18},(_,i)=>`<i style="animation-delay:-${i*73}ms"></i>`).join('')}</div>
      <div class="sw-code"><button data-act="prev" aria-label="Previous track">◀</button>
      <button data-act="music">${playing?'Pause':'Play'}</button><button data-act="next" aria-label="Next track">▶</button></div></div>
      <div class="sw-playlist">${music.titles.map((name,i)=>i===6&&!has('track')?'<button disabled>07 · Lost recording</button>':`<button data-act="song-${i}" aria-pressed="${i===track}">0${i+1} · ${name}</button>`).join('')}</div>`;
  }
  function setSong(i) {
    const count=has('track')?7:6;
    track=(i+count)%count;
    if (!profile.volume) {window.swVolume=profile.volume=.6;save();}
    setSound(true);
    os.sync();
    music.play(track);
    playing=true;
    if (!profile.tracks.includes(track)) {
      profile.tracks.push(track); save();
      if ([0,1,2,3,4,5].every(i=>profile.tracks.includes(i))) award('tracks');
      if (profile.tracks.length===7) award('midnight');
    }
  }
  function stopSong(){music?.stop();playing=false;}
  $('sound').addEventListener('click',()=>{
    if (sound() && !profile.volume) {window.swVolume=profile.volume=.6;save();}
    if (playing && !sound()) { stopSong();os?.refresh('radio'); }
  });
  addEventListener('pagehide',stopSong);

  async function play(id,bonus=false) {
    bonusRound=bonus;
    if (!Object.hasOwn(games,id)||id==='blocks'&&!has('gold')) return;
    tour?.stop();
    dialog.close();
    over=null;
    current=id;
    try {
      if (id==='truck') {
        window.swTruck.start();
        award('truck',true);
      } else {
        module ||= await import('./games.js');
        if (current!==id) return;
        module.start(id,{screen:os?.root.open?os.screen:null,bonus});
      }
      award('play-'+id,true);
    } catch (error) {
      console.error(error);
      current=null;
      toast('Game unavailable. Please reload and try again.');
    }
  }
  function gameClosed() {
    const id=current;
    current=null;
    if(os?.root.open) {
      os.refresh('games');
      os.refresh('records');
      effects.start();
      requestAnimationFrame(()=>{
        if(!current && os.root.open && !dialog.open)
          os.screen.querySelector('[data-act="play-'+id+'"]')?.focus({preventScroll:true});
      });
    } else if(flat && !over) openHub();
  }
  addEventListener('sw-truck-exit',gameClosed);
  addEventListener('sw-game-exit',gameClosed);
  function endRound() {
    if (!over) return;
    if (over.record) {
      const name=$('sw-name').value.toUpperCase().replace(/[^A-Z0-9]/g,'').padEnd(3,'A').slice(0,3);
      profile.name=name;
      profile.scores[over.id]={name,score:over.score};
      save();
    }
    if (over.id==='truck') window.swTruck.close();
    else { module?.close();gameClosed(); }
    over=null;
    current=null;
  }
  addEventListener('sw-game-over',({detail:{id,score}})=>{
    if (over||!Object.hasOwn(games,id)) return;
    score=Math.max(0,Math.round(Number(score)||0));
    const best=profile.scores[id]?.score;
    over={id,score,record:best==null||score>best};
    if (best!=null && score>best) award('best',true);
    display(header('Game over')+`<form class="sw-centre">
      ${sprite(games[id][2])}<h3>${bonusRound&&id==='kiln'?'Night Run':games[id][0]}</h3><strong class="sw-points">${score}</strong>
      ${over.record?`<label>New high score · Initials <input type="text" id="sw-name" maxlength="3" autocomplete="off" spellcheck="false" value="${profile.name}"></label>`:`<p>Best · ${profile.scores[id].name} ${best}</p>`}
      <div class="sw-code"><button type="submit">Play again</button><button type="button" data-act="Games">${flat?'Games':id==='truck'?'Back to plant':'Back to Games'}</button></div>
      </form>`,'[type="submit"]');
    const initials=$('sw-name');
    if (initials) {
      initials.onfocus=()=>initials.select();
      initials.oninput=()=>initials.value=initials.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
    }
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();endRound();play(id,bonusRound);};
  });
  dialog.oncancel=()=>endRound();
  dialog.onclick=e=>{
    const action=e.target.closest('[data-act]')?.dataset.act;
    if (!action) return;
    tour?.chime(510);
    if (over) endRound();
    if (action==='exit'||action==='Games'&&!flat) dialog.close();
    else if (action==='Secrets') {dialog.close();os.launch('records',{tab:'secrets'});}
    else if (flat && ['Games','Records'].includes(action)) openHub(action);
    else if (action.startsWith('play-')) play(action.slice(5));
    else if (action==='toggle-retro') toggleRetro();
    else if (action==='crt') { crt=!crt;emit('sw-crt',crt);showCode();dialog.querySelector('[data-act=crt]').focus(); }
    else if ('←↑↓→'.includes(action)) input(action);
  };
  const catStop=()=>[2,4,6,1,7][profile.cats%5];
  if (!flat) installSecrets({profile,save,has,award,visit,catStop,toast,play,openRadio,atStop,emit,tour});
}
