const navButton=document.querySelector('.site-menu-button');
const mobileNav=document.querySelector('.site-mobile-nav');
function closeNav(restore=false){if(!navButton)return;mobileNav.hidden=true;navButton.setAttribute('aria-expanded','false');navButton.setAttribute('aria-label','Open navigation');if(restore)navButton.focus()}
navButton?.addEventListener('click',()=>{const open=navButton.getAttribute('aria-expanded')!=='true';mobileNav.hidden=!open;navButton.setAttribute('aria-expanded',String(open));navButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeNav()));
const solutionsMenu=document.querySelector('.solutions-menu');
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(mobileNav&&!mobileNav.hidden)closeNav(true);if(solutionsMenu?.open){solutionsMenu.open=false;solutionsMenu.querySelector('summary').focus()}}});
document.addEventListener('click',e=>{if(solutionsMenu?.open&&!solutionsMenu.contains(e.target))solutionsMenu.open=false});
matchMedia('(min-width:1051px)').addEventListener('change',e=>{if(e.matches)closeNav()});
// This aid explains application questions; it does not size or rate equipment.
const materialSelect=document.querySelector('#material-behaviour');
const guidance={free:{title:'Start with a controlled inlet.',body:'For free-flowing granular material, discuss the T hopper family. Confirm bulk density, particle size, minimum and maximum feed rates, and upstream head pressure. T1 and T2 are shown in the supplied model sheet; T3 requires application review.'},sticky:{title:'Make material flow part of the design.',body:'For moist or sticky granular feed, discuss the V hopper family. Share moisture range, tendency to bridge, adhesion and the cleaning duty. V1 and V2 are shown in the supplied model sheet; V3 requires application review.'},powder:{title:'Review flow control before selecting a model.',body:'Pulverised materials need application-specific inlet and flow-control review. S1/S2 are special-application configurations. Share aeration, dust, flooding and containment requirements.'},unknown:{title:'Begin with the material and the process.',body:'Share a material description or test data, bulk density, particle-size range, temperature and the required feed-rate window. Engineering can then review hopper, belt width and installation constraints together.'}};
materialSelect?.addEventListener('change',()=>{const g=guidance[materialSelect.value];document.querySelector('#selection-title').textContent=g.title;document.querySelector('#selection-copy').textContent=g.body;const link=document.querySelector('#selection-enquiry');link.href='contact.html?area=Weighing&product=WS-400&material='+encodeURIComponent(materialSelect.selectedOptions[0].textContent)});
// Keep the original industrial scene and change only lighting on deliberate input.
const lightButtons=[...document.querySelectorAll('[data-light]')];
const lightImages=[...document.querySelectorAll('[data-light-image]')];
let selectedLight='all';
const descriptions={all:'Integrated weighing, process automation and electrical power systems',weighing:'Weighing equipment illuminated on the left of the integrated system',automation:'Process automation equipment illuminated at the centre of the integrated system',power:'Electrical power equipment illuminated on the right of the integrated system'};
function showLight(key){lightImages.forEach(img=>img.classList.toggle('is-active',img.dataset.lightImage===key));lightButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.light===key)));document.querySelectorAll('.solution-grid article').forEach(a=>a.classList.toggle('is-highlighted',a.id===key));document.querySelector('#solution-visual')?.setAttribute('aria-label',descriptions[key])}
lightButtons.forEach(b=>{b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')showLight(b.dataset.light)});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')showLight(selectedLight)});b.addEventListener('focus',()=>showLight(b.dataset.light));b.addEventListener('blur',()=>showLight(selectedLight));b.addEventListener('click',()=>{selectedLight=selectedLight===b.dataset.light?'all':b.dataset.light;showLight(selectedLight)})});
const industryButtons=[...document.querySelectorAll('[data-industry-filter]')];
industryButtons.forEach(b=>b.addEventListener('click',()=>{industryButtons.forEach(i=>i.setAttribute('aria-pressed',String(i===b)));const key=b.dataset.industryFilter;document.querySelectorAll('[data-industry]').forEach(a=>a.hidden=key!=='all'&&a.dataset.industry!==key);document.querySelector('#industry-count').textContent=key==='all'?'All five application groups are shown.':b.textContent+' applications are shown.'}));
const form=document.querySelector('#project-enquiry');
if(form){
 const params=new URLSearchParams(location.search),area=form.elements.area;
 if([...area.options].some(o=>o.value===params.get('area')))area.value=params.get('area');
 const product=params.get('product'),material=params.get('material');
 if(product)form.elements.requirements.value='Equipment / system: '+product+'\n'+(material?'Material behaviour: '+material+'\n':'');
 const hint=document.querySelector('#enquiry-hint');
 function updateHint(){hint.textContent={Power:'Useful starting points: single-line diagram, load schedule, motor list, voltage and fault level.',Weighing:'Useful starting points: material, bulk density, feed-rate range, temperature and installation space.',Automation:'Useful starting points: process description, I/O list, PLC/DCS platform, sequences and communication interfaces.','Complete project':'Useful starting points: process overview, scope boundaries, existing equipment, project location and target schedule.'}[area.value]}
 area.addEventListener('change',updateHint);updateHint();
 let brief='';
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);brief='PROJECT ENQUIRY — SUBTLEWEIGH ELECTRIC\n\nArea: '+d.get('area')+'\nName: '+d.get('name')+'\nOrganisation: '+d.get('organisation')+'\nEmail: '+d.get('email')+'\nPhone: '+(d.get('phone')||'Not provided')+'\nLocation: '+(d.get('location')||'To be confirmed')+'\n\nRequirements\n'+d.get('requirements')+'\n\nDocuments to attach separately: '+(d.get('documents')||'None listed')+'\n';document.querySelector('#brief-text').textContent=brief;const review=document.querySelector('#brief-review');review.hidden=false;document.querySelector('#open-email').href='mailto:info@subtleweighelectric.com?subject='+encodeURIComponent(d.get('area')+' project enquiry — '+d.get('organisation'))+'&body='+encodeURIComponent(brief);review.scrollIntoView({block:'start',behavior:'instant'});review.focus({preventScroll:true})});
 document.querySelector('#download-brief').addEventListener('click',()=>{if(!brief)return;const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='subtleweigh-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#brief-status').textContent='Download prepared. Nothing has been sent.'});
 document.querySelector('#edit-brief').addEventListener('click',()=>{document.querySelector('#brief-review').hidden=true;form.elements.requirements.focus()});
 form.addEventListener('input',()=>{document.querySelector('#brief-review').hidden=true});
}

// Mark the visible information section without changing the scroll position.
const sectionLinks=[...document.querySelectorAll('.route-nav:not(.panel-route-nav) a[href^="#"]:not(.route-parent)')];
if(sectionLinks.length){
 const main=document.querySelector('main');
 const targets=sectionLinks.map(link=>{
  const target=document.getElementById(link.hash.slice(1));
  if(!target)return null;
  let screen=target;
  while(screen.parentElement&&screen.parentElement!==main)screen=screen.parentElement;
  return {link,target,screen};
 }).filter(Boolean);
 const counts=new Map();
 targets.forEach(item=>counts.set(item.screen,(counts.get(item.screen)||0)+1));
 targets.forEach(item=>item.activation=counts.get(item.screen)===1?item.screen:item.target);
 let queued=false;
 function markSection(){
  queued=false;
  const bar=document.querySelector('.route-nav');
  const top=bar?.getBoundingClientRect().bottom||0;
  const line=top+(innerHeight-top)*.42;
  let current=targets[0]||null;
  for(const item of targets){if(item.activation.getBoundingClientRect().top<=line)current=item;}
  for(const item of targets){
   if(item===current)item.link.setAttribute('aria-current','location');
   else item.link.removeAttribute('aria-current');
  }
 }
 function queueMark(){if(!queued){queued=true;requestAnimationFrame(markSection)}}
 addEventListener('scroll',queueMark,{passive:true});
 addEventListener('resize',queueMark);
 addEventListener('hashchange',queueMark);
 addEventListener('pageshow',queueMark);
 addEventListener('load',queueMark);
 markSection();
}

// Photo rotation stays inside the selected manufacturing category.
import('./photo-gallery.js?v=20261214-themes').then(({createPhotoGallery})=>{
 document.querySelectorAll('[data-manufacturing-showcase]').forEach(showcase=>{
  const data=JSON.parse(showcase.querySelector('.manufacturing-data').textContent);
  const tabs=[...showcase.querySelectorAll('[data-manufacturing-tab]')];
  const panel=showcase.querySelector('[role="tabpanel"]');
  const gallery=createPhotoGallery(showcase.querySelector('[data-photo-gallery]'),{pauseRegion:showcase,captionPool:data.flatMap(item=>item.slides.map(slide=>slide.caption))});
  const remembered=new Map();let current=data[0].id;
  function selectManufacturing(tab){
   const selected=data.find(item=>item.id===tab.dataset.manufacturingTab);
   if(selected.id!==current){remembered.set(current,gallery.getIndex());current=selected.id;gallery.setSlides(selected.slides,{label:selected.label+' photographs',initialIndex:remembered.get(current)||0});}
   tabs.forEach(button=>{const active=button===tab;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
   panel.setAttribute('aria-labelledby',tab.id);
   showcase.querySelector('#manufacturing-area').textContent=selected.area;
   showcase.querySelector('#manufacturing-area-label').textContent=selected.areaLabel;
   showcase.querySelector('#manufacturing-capability').textContent=selected.title;
   showcase.querySelector('#manufacturing-copy').textContent=selected.copy;
  }
  tabs.forEach((tab,index)=>{
   tab.addEventListener('click',()=>selectManufacturing(tab));
   tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();tabs[next].focus();selectManufacturing(tabs[next]);}});
  });
 });
 document.querySelectorAll('[data-photo-gallery="busbar"]').forEach(figure=>createPhotoGallery(figure));
}).catch(error=>console.error('Photo galleries could not be started:',error));
