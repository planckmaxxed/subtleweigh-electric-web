import {GestureGate, chapterPositions, nextStop} from './panel-navigation.js';

// Use viewport pixels for both the header and the section. The CSS --snap-top
// value is in unscaled layout pixels and differs when the site fits to height.
export function headerBottom() {
  return Math.max(0,...[...document.querySelectorAll('.sw-header,.route-nav')]
    .filter(el=>/fixed|sticky/.test(getComputedStyle(el).position))
    .map(el=>el.getBoundingClientRect().bottom));
}

const controls = 'dialog,.sw-panel,[data-nav-view],#sw-palette,input,textarea,select,[contenteditable=true],[role=slider]';
function localScroll(target, direction) {
  for (let el=target;el && el!==document.body && el!==document.documentElement;el=el.parentElement) {
    if (el.scrollHeight<=el.clientHeight+1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (direction<0 ? el.scrollTop>1 : el.scrollTop+el.clientHeight<el.scrollHeight-1) return true;
  }
  return false;
}

export function sectionScroll(sections, enabled, withinSection) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gate = new GestureGate({threshold:4,quiet:115});
  let destination = null, frame;
  function cancel() {
    cancelAnimationFrame(frame);
    destination=null;
  }
  function move(top, smooth=true) {
    cancel();
    const from=scrollY;
    const to=Math.min(Math.max(0,top),document.documentElement.scrollHeight-innerHeight);
    if (!smooth || reduced.matches || Math.abs(to-from)<4) {
      scrollTo({top:to,behavior:'instant'});
      return;
    }
    destination=to;
    const start=performance.now();
    function tick(now) {
      const t=Math.min(1,Math.max(0,(now-start)/320));
      scrollTo({top:from+(to-from)*(1-(1-t)**3),behavior:'instant'});
      if (t<1) frame=requestAnimationFrame(tick);
      else destination=null;
    }
    frame=requestAnimationFrame(tick);
  }
  function go(section,smooth=true) {
    move(section.getBoundingClientRect().top+scrollY-headerBottom(),smooth);
  }

  function advance(direction) {
    const header=headerBottom();
    const available=innerHeight-header;
    const max=document.documentElement.scrollHeight-innerHeight;
    const zoom=parseFloat(getComputedStyle(document.documentElement).zoom)||1;
    const stops=[];
    for (const section of sections) {
      const box=section.getBoundingClientRect();
      if (!box.height) continue;
      const top=scrollY+box.top;
      const padding=parseFloat(getComputedStyle(section).paddingBottom)*zoom;
      // Extra space below the last line must not cost a whole gesture.
      // Keep overlapping reading positions for tall tables and diagrams.
      const end=box.height-available<=padding+4 ? top+available : top+box.height;
      for (const y of chapterPositions(top,end,header,innerHeight)) {
        stops.push({y:Math.min(y,max),section});
      }
    }
    // A new gesture may arrive before the previous animation settles.
    const position=destination ?? scrollY;
    const here=stops.find(stop=>Math.abs(stop.y-position)<=4);
    if (here && withinSection?.(here.section,direction)) return true;
    if (!stops.length) return false;
    const next=nextStop(stops,position,direction);
    if ((next.y-position)*direction<=3) return false;
    move(next.y);
    return true;
  }
  addEventListener('wheel',event=>{
    if (!enabled() || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        event.shiftKey || !event.deltaY || Math.abs(event.deltaX)>Math.abs(event.deltaY) ||
        event.target.closest(controls) || localScroll(event.target,Math.sign(event.deltaY))) return;
    const scale=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;
    const direction=gate.input(event.deltaY*scale,performance.now(),false);
    if (direction && !advance(direction)) {
      // At the page edge let the browser scroll through the footer.
      gate.reset();
      return;
    }
    event.preventDefault();
  },{passive:false});
  addEventListener('keydown',event=>{
    if (!enabled() || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey ||
        event.target.closest(controls+', [role=tablist], [role=listbox]')) return;
    const direction=({PageDown:1,ArrowDown:1,PageUp:-1,ArrowUp:-1})[event.key];
    if (direction && !localScroll(event.target,direction) && advance(direction)) event.preventDefault();
    else if (['Home','End','Tab',' '].includes(event.key)) cancel();
  });
  for (const type of ['resize','pointerdown','touchstart','hashchange','site-navigation-open']) {
    addEventListener(type,cancel,{passive:true});
  }
  return go;
}
