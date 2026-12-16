import {sectionScroll} from './section-scroll.js';
// Panels page, desktop: each panel is one screen; wheel or the step links swap Introduction / Specifications / Operation in place.
(()=>{if(innerWidth<761)return;document.body.classList.add('x2');
const stories=[...document.querySelectorAll('.panel-story')];
const screens=[...document.querySelectorAll('main>section,main>.x-close')].filter(s=>s.offsetHeight>0&&s.id!=='top');
const barLinks=[...document.querySelectorAll('.panel-route-nav [data-panel-link]')];
function markBar(){const active=screens.slice(0,cur()+1).reverse().find(s=>barLinks.some(link=>link.dataset.panelLink===s.id));barLinks.forEach(link=>{if(link.dataset.panelLink===active?.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}
function show(st,k){const steps=[...st.querySelectorAll('[data-reading-step]')];k=Math.max(0,Math.min(steps.length-1,k));st.dataset.k=k;
 steps.forEach((s,i)=>s.classList.toggle('on',i===k));st.querySelectorAll('.scene-steps a').forEach((a,i)=>a.toggleAttribute('aria-current',i===k));
 const bar=st.querySelector('.scene-progress i');if(bar)bar.style.width=((k+1)/steps.length*100)+'%'}
stories.forEach(st=>{show(st,0);st.querySelectorAll('.scene-steps a').forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(st,i)});
 st.querySelectorAll('a[href$="-details"]').forEach(a=>{if(!a.closest('.scene-steps'))a.onclick=e=>{e.preventDefault();show(st,1)}})});
const cur=()=>{let k=0;screens.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.45)k=i});return k};
addEventListener('scroll',markBar,{passive:true});addEventListener('resize',markBar);markBar();
const jump=sectionScroll(screens,()=>innerWidth>=761,(screen,direction)=>{
  if(!screen.classList.contains('panel-story')) return false;
  const next=Number(screen.dataset.k)+direction;
  if(next<0 || next>=screen.querySelectorAll('[data-reading-step]').length) return false;
  show(screen,next);
  return true;
});
 // links to a step (e.g. #pcc-details) open that step on its panel screen
 function fromHash(){const el=location.hash&&document.getElementById(location.hash.slice(1));if(!el)return;const st=el.closest('.panel-story');if(!st)return;
  const step=el.closest('[data-reading-step]');if(step)show(st,[...st.querySelectorAll('[data-reading-step]')].indexOf(step));setTimeout(()=>jump(st,false),0)}
 addEventListener('hashchange',fromHash);fromHash();})();
