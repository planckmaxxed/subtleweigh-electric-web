import { sprite } from './sprites.js';

export function desktopEffects({root,screen},unlock) {
  let ghostTimer,idleTimer,frame,saver;
  const still=()=>root.classList.contains('os-static');
  const busy=()=>!root.open||document.hidden||saver||document.querySelector('dialog[open]:not(#sw-os),.os-window[data-active=true] .oa-proto canvas');
  function show(type) {
    const item=document.createElement('div');
    item.className='sw-effect '+type;
    item.setAttribute('aria-hidden','true');
    item.innerHTML=sprite(type);
    screen.append(item);
    setTimeout(()=>item.remove(),3500);
  }
  function clearTimers() {
    clearTimeout(ghostTimer);
    clearTimeout(idleTimer);
  }
  function reset() {
    clearTimers();
    if(busy()) return;
    ghostTimer=setTimeout(()=>{
      if(!busy()) {show('ghost');unlock('ghost');}
    },30000);
    idleTimer=setTimeout(()=>{if(!busy()) startSaver();},60000);
  }
  function wake() {
    cancelAnimationFrame(frame);
    saver?.remove();
    saver=null;
    reset();
  }
  function startSaver() {
    if(busy()) return;
    clearTimers();
    unlock('saver');
    const prev=document.activeElement;
    saver=document.createElement('button');
    saver.className='sw-saver';
    saver.setAttribute('aria-label','Return to desktop');
    saver.innerHTML='<img src="../assets/logo-mark.svg" alt=""><span></span>';
    screen.append(saver);
    saver.focus();
    saver.onkeydown=saver.onclick=e=>{
      e.preventDefault();
      e.stopPropagation();
      wake();
      prev?.focus({preventScroll:true});
    };
    const logo=saver.firstChild,label=saver.lastChild;
    // Two horizontal and three vertical crossings meet at a corner every 18 seconds.
    const start=performance.now();
    let corner=0;
    const triangle=x=>1-Math.abs(x%2-1);
    function bounce(now) {
      const t=(now-start)/18000+.125;
      if (Math.floor(t)>corner) {
        corner=Math.floor(t);
        unlock('corner');
        label.textContent='★ PERFECT BOUNCE ★';
        if (!still()) {
          for(let i=0;i<22;i++) {
            const ray=document.createElement('i');
            ray.style.cssText='position:absolute;left:0;width:9px;height:9px;background:'+['#ffce39','#ff7185','#6ce7ff'][i%3]+(corner%2?';bottom:0':';top:0');
            saver.append(ray);
            const a=Math.random()*Math.PI/2,d=80+Math.random()*240;
            ray.animate([{transform:'translate(0,0)'},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d*(corner%2?-1:1)+'px)',opacity:0}],1200).onfinish=()=>ray.remove();
          }
        }
      } else if(t%1>.14) label.textContent='';
      const x=still() ? .5 : triangle(t*2),y=still() ? .25 : triangle(t*3);
      logo.style.transform='translate('+Math.round(x*(saver.clientWidth-logo.offsetWidth))+'px,'+Math.round(y*(saver.clientHeight-logo.offsetHeight))+'px)';
      frame=requestAnimationFrame(bounce);
    }
    bounce(start);
  }
  for(const type of ['pointerdown','pointermove','keydown','wheel','close','visibilitychange']) {
    document.addEventListener(type,reset,{capture:true,passive:true});
  }
  return {start:reset,startSaver,show,stop(){
    wake();
    screen.querySelectorAll('.sw-effect').forEach(node=>node.remove());
  }};
}
