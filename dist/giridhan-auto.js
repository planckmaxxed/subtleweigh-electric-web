// Giridhan operating screens: tabs advance every 2 s while on screen (desktop); clicking pauses for 6 s.
if(innerWidth>760)(()=>{const b=[...document.querySelectorAll('#operating-record [role=tab]')],s=document.getElementById('operating-record');let hold=0,vis=false;
const a=()=>Math.max(0,b.findIndex(x=>x.getAttribute('aria-selected')==='true'));
setInterval(()=>{if(vis&&Date.now()>=hold){b[(a()+1)%b.length].click()}},2000);b.forEach(x=>x.addEventListener('pointerdown',()=>hold=Date.now()+6000));
new IntersectionObserver(e=>vis=e[0].isIntersecting,{threshold:.3}).observe(s)})()
