import { secrets, zones } from './profile.js';
import { sprite } from './sprites.js';

// Local points in the six existing plant areas. Projecting with the tour
// camera keeps finds attached to the same equipment while the visitor orbits.
const coins = {1:[5,2,2],2:[-4,2,2],4:[4,2,3],5:[-4,2,2],6:[3.5,1,1],7:[-3,1,2]};
const goodies = {
  3:[['chai',[5,1.9,2.4]]],
  4:[['rooftop',[-2,1.3,4]]],
  5:[['shift',[4.1,1,2.9]]],
  6:[['cabinet',[-3.3,1.45,1.4]]],
  7:[['engineer',[1.9,.55,2.6]],['radio',[3.65,2.3,0]]]
};
const cats = {1:[-3.2,.5,4],2:[.4,.55,4],4:[1,.7,4],6:[0,.5,2],7:[-1,.7,3]};
export function installSecrets({profile,save,has,award,visit,catStop,toast,play,openRadio,atStop,emit,tour}) {
  const layer=document.createElement('div');
  layer.id='sw-secrets';
  document.querySelector('main').append(layer);
  let stage='', stop=-1, taps=0, ghostTimer, nodes=[], idle=false;
  const night=()=>document.documentElement.dataset.theme!=='light';
  const spriteButton=(id,label,point)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='sw-find sw-'+id;
    button.dataset.find=id;
    button.setAttribute('aria-label',label);
    button.title=label;
    button.innerHTML=sprite(id==='ufo'?'moon':id);
    button.onclick=()=>discover(id,button);
    if(point) nodes.push({button,point});
    layer.append(button);
    return button;
  };
  function discover(id,button) {
    tour.stop();
    if (id==='gold') {
      if (profile.gold.includes(stop)) return;
      profile.gold.push(stop);
      save();
      button.remove();
      tour.chime(920);
      toast('Golden symbol · '+profile.gold.length+' / 6');
      if(profile.gold.length===3) award('trio');
      if(profile.gold.length===6) { award('gold');toast('★ Factory Blocks unlocked'); }
      return;
    }
    if(id==='ufo') {
      tour.chime(300+ ++taps*65);
      if(taps<5) {button.style.scale=String(1+taps*.06);return;}
      taps=0;
      button.style.scale='';
      const ship=document.createElement('div');
      ship.className='sw-ship';
      ship.innerHTML=sprite('ufo');
      layer.append(ship);
      setTimeout(()=>ship.remove(),4800);
    }
    const repeated=has(id);
    award(id);
    if(repeated) tour.chime(550);
    if(id==='truck') play('truck');
    if(id==='radio') openRadio();
    if(id==='cabinet') toast('★ Night Run unlocked on the operator PC');
    if(id==='rooftop') emit('sw-rooftop');
    if(id==='cat') {
      profile.cats=Math.min(5,profile.cats+1); save();
      button.remove();
      toast('Factory cat · '+profile.cats+' / 5');
      if(profile.cats===5) award('cats');
    }
    if(id==='ghost') { button.remove();idle=false; }
    if(button) {
      button.classList.add('found');
      if (id==='engineer') button.innerHTML=sprite('awake');
      setTimeout(()=>{
        button.classList.remove('found');
        if (id==='engineer') button.innerHTML=sprite('engineer');
      },2200);
    }
  }
  addEventListener('sw-discovery',e=>{if(e.detail==='truck')discover('truck');});
  function resetGhost() {
    clearTimeout(ghostTimer);
    if (stop!==8 || layer.hidden || idle) return;
    ghostTimer=setTimeout(()=>{
      if (document.hidden || window.swBusy() || layer.hidden || stop!==8 || !document.getElementById('route').hidden) return;
      idle=true;
      const ghost=spriteButton('ghost','Catch the ghost');
      ghost.onpointerenter=e=>{if(e.pointerType==='mouse') discover('ghost',ghost);};
    },30000);
  }
  for(const type of ['keydown','pointermove','pointerdown','visibilitychange','close']) {
    document.addEventListener(type,resetGhost,{passive:true,capture:true});
  }
  function arrange() {
    nodes=[];taps=0;idle=false;
    layer.replaceChildren();
    visit(stop);
    if((stop===0||stop===9)&&night()) spriteButton('ufo','Moon');
    if(coins[stop]&&!profile.gold.includes(stop)) spriteButton('gold','Collect golden symbol',coins[stop]);
    for(const [id,point] of goodies[stop]||[]) {
      if(id!=='shift'||night()) spriteButton(id,secrets[id][0],point);
    }
    if(stop===catStop()) spriteButton('cat','Factory cat',cats[stop]);
    atStop(stop);
    resetGhost();
  }
  const zoneNumbers=Object.keys(zones).map(Number);
  window.swFrame=(n,moving,project)=>{
    if(moving || window.swTruck?.active || window.swRooftop?.active) {
      if (!layer.hidden) {layer.hidden=true;stage='';clearTimeout(ghostTimer);}
      return;
    }
    const key=n+'-'+night();
    if(stage!==key) {
      stop=n;stage=key;layer.hidden=false;
      arrange();
    }
    const area=n===3?1:zoneNumbers.indexOf(n);
    for(const obj of nodes) {
      const [x,y]=project(area,obj.point).map(Math.round);
      if (obj.x===x && obj.y===y) continue;
      obj.x=x; obj.y=y;
      obj.button.style.left=x+'px';
      obj.button.style.top=y+'px';
      obj.button.hidden=x<12 || x>innerWidth-12 || y<12 || y>innerHeight-12;
    }
  };
}
