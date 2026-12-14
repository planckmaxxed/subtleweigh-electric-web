// Industries (desktop): the application filter buttons jump to that industry's screen instead of hiding the others.
(()=>{if(innerWidth<761)return;const btns=[...document.querySelectorAll('[data-industry-filter]')];
document.addEventListener('click',e=>{const b=e.target.closest('[data-industry-filter]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
 btns.forEach(i=>i.setAttribute('aria-pressed',String(i===b)));const key=b.dataset.industryFilter;
 const card=document.querySelector(key==='all'?'[data-industry]':'[data-industry="'+key+'"]');const sec=card&&card.closest('section');if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'})},true);})();
