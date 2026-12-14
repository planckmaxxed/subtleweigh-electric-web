// Product pages: each main section fills one screen; side dots, and on desktop one section per wheel turn or key press.
const wide=matchMedia('(min-width:761px) and (min-height:560px)'),root=document.documentElement;
const sections=[...document.querySelectorAll('main>section,main>.snap-screen')];
root.classList.add('page-snap');
function setTop(){const bars=[...document.querySelectorAll('.global-header,.route-nav')].filter(b=>getComputedStyle(b).position==='fixed'||getComputedStyle(b).position==='sticky');const h=bars.reduce((m,b)=>Math.max(m,b.getBoundingClientRect().bottom),0)||134;const z=parseFloat(getComputedStyle(root).zoom)||1;root.style.setProperty('--snap-top',Math.round(h/z)+'px')}
setTop();addEventListener('resize',setTop);
const name=s=>(s.querySelector("h1,h2")||{}).textContent?.trim().replace(/\s+/g,' ').slice(0,48)||'Section';
const nav=document.createElement('nav');nav.className='snap-dots';nav.setAttribute('aria-label','Page sections');
sections.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',name(s));b.innerHTML='<span>'+name(s)+'</span>';b.onclick=()=>go(i);nav.append(b)});
document.body.append(nav);
const dots=[...nav.children];let current=0,busy=false;
const off=()=>parseFloat(getComputedStyle(root).getPropertyValue('--snap-top'))||134;
function mark(){const line=innerHeight*.45;let k=0;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)k=i});current=k;dots.forEach((d,i)=>d.classList.toggle('on',i===k))}
function go(i){i=Math.max(0,Math.min(sections.length-1,i));busy=true;sections[i].scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>busy=false,900)}
addEventListener('scroll',mark,{passive:true});mark();
if(wide.matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 addEventListener('wheel',e=>{if(e.target.closest('dialog,.sw-panel,[data-nav-view]'))return;const r=sections[current].getBoundingClientRect();
  if(e.deltaY>0&&r.bottom>innerHeight+4)return;if(e.deltaY<0&&r.top<off()-4)return;
  if(current===sections.length-1&&e.deltaY>0)return;
  e.preventDefault();if(!busy&&Math.abs(e.deltaY)>4)go(current+(e.deltaY>0?1:-1))},{passive:false});
 addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(['PageDown','ArrowDown'].includes(e.key)){e.preventDefault();go(current+1)}if(['PageUp','ArrowUp'].includes(e.key)){e.preventDefault();go(current-1)}});
}
