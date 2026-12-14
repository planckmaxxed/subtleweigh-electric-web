// ArTu K explorers advance by themselves every 2 s while on screen; the matching item highlights and the picture fades in.
// Clicking an item pauses the auto-advance for 6 s.
function autoAdvance(buttonSel, sectionId, figureSel){
 const btns=[...document.querySelectorAll(buttonSel)],sec=document.getElementById(sectionId);if(!btns.length||!sec)return;
 let hold=0,visible=false;const D=2000;
 const active=()=>Math.max(0,btns.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 setInterval(()=>{if(visible&&Date.now()>=hold)btns[(active()+1)%btns.length].click()},D);
 btns.forEach(b=>b.addEventListener('pointerdown',()=>{hold=Date.now()+6000}));
 new IntersectionObserver(es=>{visible=es[0].isIntersecting},{threshold:.5}).observe(sec);
 const fig=document.querySelector(figureSel);
 if(fig)new MutationObserver(()=>{fig.classList.remove('fade-in');void fig.offsetWidth;fig.classList.add('fade-in')}).observe(fig,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
}
autoAdvance('[data-build]','system','#build-figure');
autoAdvance('button[data-form]','separation','#separation .form-stage');
autoAdvance('[data-route]','power-path','#route-figure');
