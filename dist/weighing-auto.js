// Weighing panels: cabinet views advance every 2 s while on screen; clicking one pauses for 6 s.
(()=>{const btns=[...document.querySelectorAll('[data-cabinet]')],sec=document.getElementById('panels');if(!btns.length)return;let hold=0,vis=false;
const act=()=>Math.max(0,btns.findIndex(b=>b.getAttribute('aria-selected')==='true'));
const mark=()=>{btns.forEach(b=>b.classList.remove('auto-run'));const a=btns[act()];void a.offsetWidth;a.classList.add('auto-run')};
setInterval(()=>{if(vis&&Date.now()>=hold){btns[(act()+1)%btns.length].click();mark()}},2000);
btns.forEach(b=>b.addEventListener('pointerdown',()=>{hold=Date.now()+6000}));
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)mark()},{threshold:.5}).observe(sec);mark();
const img=document.getElementById('cabinet-image');new MutationObserver(()=>{img.classList.remove('fade-in');void img.offsetWidth;img.classList.add('fade-in')}).observe(img,{attributes:true,attributeFilter:['src']});})();
