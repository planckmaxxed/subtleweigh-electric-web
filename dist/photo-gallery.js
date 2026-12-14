import {createRotationGate} from './gallery-playback.js';

export function createPhotoGallery(figure,{pauseRegion=figure,captionPool=null}={}){
 const images=[...figure.querySelectorAll('.photo-gallery-image')];
 const caption=figure.querySelector('.photo-gallery-caption');
 const dots=figure.querySelector('.photo-dots');
 const count=figure.querySelector('.photo-count');
 const playback=figure.querySelector('.photo-playback');
 const error=figure.querySelector('.photo-gallery-error');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let slides=JSON.parse(figure.querySelector('.photo-gallery-data').textContent),index=0,front=0,revision=0,pendingAuto=false;
 const captionNodes=new Map();
 caption.replaceChildren();
 for(const text of new Set(captionPool||slides.map(s=>s.caption))){const span=document.createElement('span');span.textContent=text;span.setAttribute('aria-hidden','true');caption.append(span);captionNodes.set(text,span);}
 const initialCaption=captionNodes.get(slides[0].caption);initialCaption.classList.add('is-current');initialCaption.setAttribute('aria-hidden','false');
 function updatePlayback(state){
  if(!state.running&&pendingAuto){++revision;pendingAuto=false;}
  figure.dataset.rotationState=state.paused?'paused':state.running?'playing':'suspended';
  figure.dataset.rotationBlocks=state.blocked.join(' ');
  playback.setAttribute('aria-label',state.paused?'Play photo rotation':'Pause photo rotation');
  playback.querySelector('.playback-label').textContent=state.paused?'Play':'Pause';
  playback.querySelector('.playback-symbol').textContent=state.paused?'▶':'Ⅱ';
 }
 const rotation=createRotationGate({advance:()=>show((index+1)%slides.length),delay:Number(figure.dataset.photoDelay)||5000,paused:motion.matches,onChange:updatePlayback});
 rotation.setBlock('offscreen',true);
 rotation.setBlock('hidden',document.hidden);
 function reflectSelection(){
  for(const button of dots.querySelectorAll('button')){const active=Number(button.dataset.photoIndex)===index;if(active)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');}
  count.textContent=(index+1)+' / '+slides.length;figure.dataset.photoIndex=String(index);
 }
 async function show(next,{manual=false,instant=false}={}){
  pendingAuto=false;
  const token=++revision,slide=slides[next];
  if(manual)rotation.restart();
  pendingAuto=!manual&&!instant;
  const themedSource=window.siteThemeImage?.(slide.src) ?? slide.src;
  const preload=new Image();preload.src=themedSource;
  try{await preload.decode();}catch{
   if(token!==revision)return;error.textContent='This photograph could not be loaded. Choose another image.';error.hidden=false;rotation.setPaused(true);return;
  }
  if(token!==revision)return;
  pendingAuto=false;error.hidden=true;index=next;
  const previous=images[front],target=images[1-front];
  target.src=window.siteThemeImage?.(slide.src) ?? slide.src;target.alt=slide.alt;target.removeAttribute('aria-hidden');
  target.id=figure.dataset.photoGallery+'-image';previous.removeAttribute('id');previous.setAttribute('aria-hidden','true');previous.alt='';
  figure.classList.toggle('photo-change-instant',instant||motion.matches);
  target.classList.add('is-visible');previous.classList.remove('is-visible');front=1-front;
  caption.setAttribute('aria-live',manual?'polite':'off');
  for(const [text,node] of captionNodes){const active=text===slide.caption;node.classList.toggle('is-current',active);node.setAttribute('aria-hidden',String(!active));}
  reflectSelection();
 }
 function setSlides(next,{label=null,initialIndex=0}={}){
  ++revision;slides=next;index=Math.min(initialIndex,slides.length-1);
  figure.querySelector('.photo-gallery-controls').hidden=slides.length<2;
  if(label)figure.setAttribute('aria-label',label);
  const buttons=slides.map((slide,i)=>{const button=document.createElement('button');button.type='button';button.className='photo-dot';button.dataset.photoIndex=String(i);button.setAttribute('aria-label','Show photo '+(i+1)+': '+slide.caption);button.append(document.createElement('span'));return button;});
  dots.replaceChildren(...buttons);reflectSelection();rotation.setBlock('single',slides.length<2);rotation.restart();show(index,{instant:true});
 }
 dots.addEventListener('click',event=>{const button=event.target.closest('[data-photo-index]');if(button)show(Number(button.dataset.photoIndex),{manual:true});});
 dots.addEventListener('keydown',event=>{
  const button=event.target.closest('[data-photo-index]');if(!button)return;
  const current=Number(button.dataset.photoIndex);let next;
  if(event.key==='ArrowRight')next=(current+1)%slides.length;
  if(event.key==='ArrowLeft')next=(current+slides.length-1)%slides.length;
  if(event.key==='Home')next=0;if(event.key==='End')next=slides.length-1;
  if(next!==undefined){event.preventDefault();dots.querySelectorAll('button')[next].focus();show(next,{manual:true});}
 });
 playback.addEventListener('click',()=>rotation.setPaused(!rotation.getState().paused));
 pauseRegion.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'&&figure.dataset.photoHoverPause!=='false')rotation.setBlock('hover',true);});
 pauseRegion.addEventListener('pointerleave',()=>rotation.setBlock('hover',false));
 pauseRegion.addEventListener('keydown',()=>rotation.setBlock('keyboard',true));
 pauseRegion.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible'))rotation.setBlock('keyboard',true);});
 pauseRegion.addEventListener('focusout',event=>{if(!pauseRegion.contains(event.relatedTarget))rotation.setBlock('keyboard',false);});
 pauseRegion.addEventListener('pointerdown',event=>{rotation.setBlock('keyboard',false);if(event.pointerType==='touch')rotation.setBlock('touch',true);});
 for(const name of ['pointerup','pointercancel'])pauseRegion.addEventListener(name,()=>rotation.setBlock('touch',false));
 document.addEventListener('visibilitychange',()=>rotation.setBlock('hidden',document.hidden));
 addEventListener('pagehide',()=>rotation.setBlock('page',true));addEventListener('pageshow',()=>rotation.setBlock('page',false));
 motion.addEventListener('change',event=>{if(event.matches)rotation.setPaused(true);});
 const observer=new IntersectionObserver(entries=>{const entry=entries[0];rotation.setBlock('offscreen',!entry.isIntersecting||entry.intersectionRatio<.25);},{threshold:[0,.25]});observer.observe(figure);
 rotation.setBlock('hover',matchMedia('(hover: hover)').matches&&pauseRegion.matches(':hover'));
 setSlides(slides);
 return {setSlides,getIndex:()=>index};
}
