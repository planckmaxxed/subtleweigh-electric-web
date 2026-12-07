const buildData={
structure:{images:[['artuk-assembly.png','ABB exploded assembly diagram with ten numbered components']],kicker:'A MODULAR FOUNDATION',title:'Built from a<br>coordinated kit.',copy:'Top and base, uprights and three-way corner joints form the main structure. The functional frame, covers and mounting plates complete an assembly designed around its equipment.',caption:'ArTu K assembly · enhanced reference illustration'},
separation:{images:[['artuk-functional-frame.png','ABB illustration of the functional frame'],['artuk-segregated.png','ABB photograph of segregated ArTu K construction']],kicker:'DEFINED INTERNAL SPACES',title:'A frame for<br>every function.',copy:'Functional frames support non-segregated or segregated construction. The selected compartment arrangement defines the separation of busbars, equipment and connections.',caption:'Functional frame and segregated construction · ABB references'},
devices:{images:[['artuk-acb-kit.png','ABB air circuit-breaker mounting kit illustration'],['artuk-mccb-kit.png','ABB moulded-case circuit-breaker mounting kit illustration']],kicker:'APPARATUS AND STRUCTURE',title:'Designed to<br>fit together.',copy:'Dedicated ACB and MCCB mounting kits position the apparatus within the structure. Mounting plates and compartment fronts are coordinated with the selected breaker arrangement.',caption:'ACB and MCCB mounting kits · ABB reference illustrations'},
doors:{images:[['artuk-blind-door.png','ABB blind front door illustration'],['artuk-glazed-door.png','ABB glazed front door illustration']],kicker:'THE PANEL FRONT',title:'Access, protection<br>and visibility.',copy:'Blind or glazed front doors, compartment doors, metering apertures and DIN-rail openings bring the operating interface to the front of the switchboard.',caption:'Blind and glazed front door options · ABB references'}
};
const buildButtons=[...document.querySelectorAll('[data-build]')];
function selectBuild(button){
 const data=buildData[button.dataset.build];
 buildButtons.forEach(b=>{const active=b===button;b.setAttribute('aria-pressed',String(active));b.querySelector('.build-symbol').textContent=active?'−':'+'});
 const figure=document.querySelector('#build-figure'),caption=document.createElement('figcaption');caption.id='build-caption';caption.textContent=data.caption;
 const images=data.images.map(([file,alt])=>{const img=document.createElement('img');img.src='assets/'+file;img.alt=alt;return img});
 if(button.dataset.build==='structure'){figure.replaceChildren(document.querySelector('#assembly-annotation-template').content.cloneNode(true),caption)}else if(images.length>1){const pair=document.createElement('div');pair.className='build-image-pair';pair.append(...images);figure.replaceChildren(pair,caption)}else figure.replaceChildren(...images,caption);
 document.querySelector('#build-count').textContent=String(buildButtons.indexOf(button)+1).padStart(2,'0')+' / 04';
 const copy=document.querySelector('#build-copy');copy.querySelector('.eyebrow').textContent=data.kicker;copy.querySelector('h3').innerHTML=data.title;copy.querySelector('p:last-child').textContent=data.copy;
}
buildButtons.forEach(b=>b.addEventListener('click',()=>selectBuild(b)));
const formButtons=[...document.querySelectorAll('button[data-form]')];
const formData={
 '2a':{file:'artuk-form-2a-sharp.png',kind:'illustration',subtitle:'The separation component.',copy:'An enlarged view of the sheet-metal component shown in ABB’s Form 2a MCCB arrangement.',source:'Enhanced ABB reference illustration'},
 '3a':{file:'artuk-form-3a-sharp.png',kind:'illustration',subtitle:'A folded separation assembly.',copy:'The folded plate and perforated shelf shown in ABB’s Form 3a MCCB arrangement, presented in detail.',source:'Enhanced ABB reference illustration'},
 '3b':{file:'artuk-form-3b.png',kind:'photo',subtitle:'Inside the assembly.',copy:'A full-height view of the internal construction shown for ABB’s Form 3b MCCB arrangement.',source:'ABB reference photograph'},
 '4b':{file:'artuk-form-4b.png',kind:'photo',subtitle:'Defined compartments.',copy:'A closer look at the compartment fronts and internal partitions in ABB’s Form 4b MCCB arrangement.',source:'ABB reference photograph'}
};
formButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 const form=button.dataset.form,data=formData[form];
 formButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const img=document.querySelector('#form-image'),figure=document.querySelector('.form-figure');
 img.src='assets/'+data.file;img.alt='Form '+form+' MCCB segregation — '+data.source;
 figure.dataset.kind=data.kind;figure.dataset.form=form;
 document.querySelector('#form-caption').textContent='Form '+form+' · MCCB segregation';
 document.querySelector('#form-source').textContent=data.source;
 document.querySelector('#form-index').textContent=String(index+1).padStart(2,'0')+' / 04';
 const title=document.querySelector('#form-title'),subtitle=document.createElement('span');subtitle.textContent=data.subtitle;title.replaceChildren('Form '+form,subtitle);
 document.querySelector('#form-description').textContent=data.copy;
}));
const routes={"a": {"name": "Top main busbar", "description": "The main horizontal busbar sits in the top compartment, with cable entry from below.", "family": "MAIN DISTRIBUTION", "meta": "Top compartment", "title": "Power across the top."}, "b": {"name": "Bottom main busbar", "description": "The main horizontal busbar sits in the bottom compartment, with cable entry from above.", "family": "MAIN DISTRIBUTION", "meta": "Bottom compartment", "title": "Power along the base."}, "c": {"name": "Incoming connection", "description": "The main busbar connects to the incoming circuit-breaker. Its compartment can sit at a suitable height within the middle of the panel.", "family": "INCOMING CIRCUIT-BREAKER", "meta": "Height to suit the layout", "title": "Meet the incoming breaker."}, "d": {"name": "Top cubicle link", "description": "The top horizontal busbar links two side-by-side cubicles and feeds the distribution busbar. The presentation shows an 800 mm busbar length.", "family": "HORIZONTAL CONNECTION", "meta": "800 mm reference length", "title": "Connect across the top."}, "e": {"name": "Bottom cubicle link", "description": "The bottom horizontal busbar links two side-by-side cubicles and feeds the distribution busbar. The presentation shows an 800 mm busbar length.", "family": "HORIZONTAL CONNECTION", "meta": "800 mm reference length", "title": "Connect along the base."}, "f": {"name": "Vertical distribution", "description": "The distribution busbar runs down the left side of the cubicle to feed the outgoing circuit-breakers. The presentation shows a 2000 mm busbar length.", "family": "VERTICAL DISTRIBUTION", "meta": "2000 mm reference length", "title": "Distribute down the column."}};
const routeButtons=[...document.querySelectorAll('[data-route]')];
routeButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 const key=button.dataset.route,data=routes[key];
 routeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const image=document.querySelector('#route-image');image.src='assets/artuk-routes/'+key+'.svg';image.alt='Simplified '+data.name.toLowerCase()+' schematic';
 document.querySelector('#route-family').textContent=data.family;
 document.querySelector('#route-index').textContent=String(index+1).padStart(2,'0')+' / 06';
 document.querySelector('#route-meta').textContent=data.meta;
 document.querySelector('#route-title').textContent=data.title;
 document.querySelector('#route-description').textContent=data.description;
}));
[buildButtons,formButtons,routeButtons].forEach(group=>group.forEach((button,i)=>button.addEventListener('keydown',event=>{let next;if(['ArrowRight','ArrowDown'].includes(event.key))next=(i+1)%group.length;if(['ArrowLeft','ArrowUp'].includes(event.key))next=(i+group.length-1)%group.length;if(event.key==='Home')next=0;if(event.key==='End')next=group.length-1;if(next!==undefined){event.preventDefault();group[next].focus();group[next].click()}})));
