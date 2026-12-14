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
// scroll so a screen starts exactly under the fixed header and section bar
const topOf=el=>{const bars=[...document.querySelectorAll('.global-header,.route-nav,.site-header')].filter(b=>/fixed|sticky/.test(getComputedStyle(b).position));const h=bars.reduce((m,b)=>Math.max(m,b.getBoundingClientRect().bottom),0);return el.getBoundingClientRect().top+scrollY-h};
const jump=(el,smooth)=>scrollTo({top:topOf(el),behavior:smooth?'smooth':'auto'});
let busy=false;const cur=()=>{let k=0;screens.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.45)k=i});return k};
addEventListener('scroll',markBar,{passive:true});addEventListener('resize',markBar);markBar();
const go=i=>{i=Math.max(0,Math.min(screens.length-1,i));busy=true;jump(screens[i],true);setTimeout(()=>busy=false,900)};
addEventListener('wheel',e=>{if(e.target.closest('[data-nav-view],dialog'))return;const i=cur(),s=screens[i];if(i===screens.length-1&&e.deltaY>0)return;e.preventDefault();if(busy||Math.abs(e.deltaY)<5)return;busy=true;setTimeout(()=>busy=false,700);
 if(s.classList.contains('panel-story')){const k=+s.dataset.k,n=s.querySelectorAll('[data-reading-step]').length;
  if(e.deltaY>0&&k<n-1)return show(s,k+1);if(e.deltaY<0&&k>0)return show(s,k-1)}
 go(i+(e.deltaY>0?1:-1))},{passive:false});
 addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;const d=['PageDown','ArrowDown'].includes(e.key)?1:['PageUp','ArrowUp'].includes(e.key)?-1:0;if(!d)return;e.preventDefault();
  const i=cur(),s=screens[i];if(s.classList.contains('panel-story')){const k=+s.dataset.k,n=s.querySelectorAll('[data-reading-step]').length;if(d>0&&k<n-1)return show(s,k+1);if(d<0&&k>0)return show(s,k-1)}go(i+d)});
 // links to a step (e.g. #pcc-details) open that step on its panel screen
 function fromHash(){const el=location.hash&&document.getElementById(location.hash.slice(1));if(!el)return;const st=el.closest('.panel-story');if(!st)return;
  const step=el.closest('[data-reading-step]');if(step)show(st,[...st.querySelectorAll('[data-reading-step]')].indexOf(step));setTimeout(()=>jump(st,false),0)}
 addEventListener('hashchange',fromHash);fromHash();})();
