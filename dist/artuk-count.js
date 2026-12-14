// ArTu K page: ratings, verification figures and busbar ranges count up when they come into view.
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const wrapNums=el=>{for(const n of [...el.childNodes]){if(n.nodeType===3&&/\d/.test(n.textContent)){const s=document.createElement('span');s.innerHTML=n.textContent.replace(/\d+(?:\.\d+)?/g,m=>'<b class="cnt" data-to="'+m+'">'+m+'</b>');n.replaceWith(s)}}};
document.querySelectorAll('.busbar-cards h3').forEach(wrapNums);
document.querySelectorAll('.rating-band .ratings p>span').forEach(s=>{s.classList.add('cnt');s.dataset.to=s.textContent});
document.querySelectorAll('.verification-grid h3 strong').forEach(s=>{if(s.textContent!=='61439'){s.classList.add('cnt');s.dataset.to=s.textContent}});
const run=el=>{const to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length,t0=performance.now();
 const f=t=>{const k=Math.min(1,(t-t0)/900),v=to*(1-Math.pow(1-k,3));el.textContent=dec?v.toFixed(dec):Math.round(v);if(k<1)requestAnimationFrame(f)};el.textContent=dec?(0).toFixed(dec):'0';requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.cnt').forEach(run);io.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll('.rating-band,.verification-grid,.busbar-cards').forEach(b=>io.observe(b));})();
