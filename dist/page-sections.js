import {headerBottom,sectionScroll} from './section-scroll.js';
// Product pages: each main section fills one screen; side dots, and on desktop one section per wheel turn or key press.
const wide=matchMedia('(min-width:761px) and (min-height:560px)'),root=document.documentElement;
const sections=[...document.querySelectorAll('main>section,main>.snap-screen')];
root.classList.add('page-snap');
function setTop(){
  const zoom=parseFloat(getComputedStyle(root).zoom)||1;
  root.style.setProperty('--snap-top',Math.round(headerBottom()/zoom)+'px');
}
setTop();addEventListener('resize',setTop);
const name=s=>(s.querySelector("h1,h2")||{}).textContent?.trim().replace(/\s+/g,' ').slice(0,48)||'Section';
const nav=document.createElement('nav');nav.className='snap-dots';nav.setAttribute('aria-label','Page sections');
sections.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',name(s));b.innerHTML='<span>'+name(s)+'</span>';b.onclick=()=>go(s);nav.append(b)});
document.body.append(nav);
const dots=[...nav.children];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const go=sectionScroll(sections,()=>wide.matches && !reduced.matches);
function mark(){
  const line=innerHeight*.45;
  let current=0;
  sections.forEach((section,i)=>{
    if(section.offsetHeight && section.getBoundingClientRect().top<=line) current=i;
  });
  dots.forEach((dot,i)=>dot.classList.toggle('on',i===current));
}
addEventListener('scroll',mark,{passive:true});
addEventListener('resize',mark);
mark();
