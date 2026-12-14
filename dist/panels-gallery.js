// Panels page busbar gallery: ‹ › arrows (same as the home page), using the gallery's own photo buttons.
document.querySelectorAll('.panels-page .busbar-feature [data-photo-gallery]').forEach(fig=>{
 const svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 const make=(dir,label,d)=>{const b=document.createElement('button');b.type='button';b.className='gallery-arrow gallery-arrow-'+dir;b.setAttribute('aria-label',label);b.innerHTML=svg(d);
  b.addEventListener('click',()=>{const dots=[...fig.querySelectorAll('.photo-dots [data-photo-index]')];if(!dots.length)return;
   const i=Number(fig.dataset.photoIndex)||0,n=dots.length;dots[(i+(dir==='next'?1:n-1))%n].click()});return b};
 (fig.querySelector('.photo-gallery-frame')||fig).append(make('prev','Previous photo','M15 5l-7 7 7 7'),make('next','Next photo','M9 5l7 7-7 7'));});
