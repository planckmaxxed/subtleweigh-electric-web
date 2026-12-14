// Home page sections: side dots (current one highlighted, click to jump) and, on desktop, one section per wheel turn or key press.
const wide=matchMedia('(min-width:761px) and (min-height:560px)');
const sections=[...document.querySelectorAll('.home-page main>section')];
const names=['The power of integration','Our solutions','Giridhan · ABB MOM','Our clients','Kolkata works','Busbar engineering','Discuss a project'];
// Size the Solutions picture so heading, picture, buttons and the three columns fill exactly one screen.
function fitSolutions(){const root=document.documentElement,box=document.querySelector('.home-page .solution-interaction');root.style.setProperty('--doc-w',root.clientWidth+'px');if(box){const stg=box.querySelector('.solution-stage');let shift=parseFloat(getComputedStyle(root).getPropertyValue('--stage-shift'))||0;shift-=stg.getBoundingClientRect().left;root.style.setProperty('--stage-shift',shift+'px')}const s=document.querySelector('.home-page .solutions');if(!s||!wide.matches)return;
 const header=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||80,stage=s.querySelector('.solution-stage');
 const other=s.querySelector('.section-heading').offsetHeight+parseFloat(getComputedStyle(s).paddingTop)+48;
 const Z=parseFloat(getComputedStyle(document.documentElement).zoom)||1;let h=Math.max(130,innerHeight/Z-header-other-s.querySelector('.solution-grid').offsetHeight);document.documentElement.style.setProperty('--solution-stage-h',h+'px');
 // second pass: correct for exact spacing so screen one ends where the columns begin
 h=Math.max(130,h+(innerHeight/Z-header-s.getBoundingClientRect().height/Z));document.documentElement.style.setProperty('--solution-stage-h',h+'px')}
fitSolutions();addEventListener('resize',fitSolutions);
const nav=document.createElement('nav');nav.className='snap-dots';nav.setAttribute('aria-label','Page sections');
sections.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',names[i]||'Section '+(i+1));b.innerHTML='<span>'+(names[i]||'')+'</span>';b.onclick=()=>go(i);nav.append(b)});
document.body.append(nav);
const dots=[...nav.children];
let current=0,busy=false;
function mark(){const line=innerHeight*.45;let k=0;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)k=i});current=k;dots.forEach((d,i)=>d.classList.toggle('on',i===k))}
function go(i){i=Math.max(0,Math.min(sections.length-1,i));busy=true;sections[i].scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>busy=false,900)}
addEventListener('scroll',mark,{passive:true});mark();
if(wide.matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 addEventListener('wheel',e=>{const s=sections[current],r=s.getBoundingClientRect();
  // let tall sections scroll normally until their edge is reached
  if(e.deltaY>0&&r.bottom>innerHeight+4)return; if(e.deltaY<0&&r.top<(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||80)-4)return;
  if(current===sections.length-1&&e.deltaY>0)return;
  e.preventDefault();if(!busy&&Math.abs(e.deltaY)>4)go(current+(e.deltaY>0?1:-1))},{passive:false});
 addEventListener('keydown',e=>{if(e.key===' '&&e.target.closest?.('#solutions [data-light]'))return;if(['PageDown','ArrowDown',' '].includes(e.key)){e.preventDefault();go(current+1)}if(['PageUp','ArrowUp'].includes(e.key)){e.preventDefault();go(current-1)}});
}


// Kolkata works and busbar galleries: ‹ › arrows to step through the photos (they use the gallery's own photo buttons).
document.querySelectorAll('.home-page .manufacturing-showcase [data-photo-gallery], .home-page .busbar-feature [data-photo-gallery]').forEach(fig=>{
 const svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 const make=(dir,label,d)=>{const b=document.createElement('button');b.type='button';b.className='gallery-arrow gallery-arrow-'+dir;b.setAttribute('aria-label',label);b.innerHTML=svg(d);
  b.addEventListener('click',()=>{const dots=[...fig.querySelectorAll('.photo-dots [data-photo-index]')];if(!dots.length)return;
   const i=Number(fig.dataset.photoIndex)||0,n=dots.length;dots[(i+(dir==='next'?1:n-1))%n].click()});return b};
 const frame=fig.querySelector('.photo-gallery-frame')||fig;
 frame.append(make('prev','Previous photo','M15 5l-7 7 7 7'),make('next','Next photo','M9 5l7 7-7 7'));});

// Our clients figures count up once when they come into view.
(()=>{const items=[...document.querySelectorAll('.client-stats [data-count-to]')];if(!items.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const run=()=>items.forEach(el=>{const to=+el.dataset.countTo,suf=el.dataset.countSuffix||'',t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/600),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString('en-IN')+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){run();io.disconnect()}},{threshold:.5});io.observe(items[0].closest('.client-stats'));})();
