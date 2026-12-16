// Deliberate selection only: no timed image changes or scroll capture.
function tabs(buttons, select, vertical=false) {
 buttons.forEach((button,index)=>{
  button.addEventListener('click',()=>select(button,index));
  button.addEventListener('keydown',event=>{
   let next;
   if(event.key===(vertical?'ArrowDown':'ArrowRight'))next=(index+1)%buttons.length;
   if(event.key===(vertical?'ArrowUp':'ArrowLeft'))next=(index+buttons.length-1)%buttons.length;
   if(event.key==='Home')next=0;
   if(event.key==='End')next=buttons.length-1;
   if(next!==undefined){event.stopPropagation();event.preventDefault();buttons[next].focus();select(buttons[next],next);}
  });
 });
}
function mark(buttons,current){buttons.forEach(button=>{button.setAttribute('aria-selected',String(button===current));button.tabIndex=button===current?0:-1;});}
const architectures=[...document.querySelectorAll('[data-architecture]')];
tabs(architectures,button=>{mark(architectures,button);architectures.forEach(item=>document.getElementById(item.getAttribute('aria-controls')).hidden=item!==button);});
const cabinets=[...document.querySelectorAll('[data-cabinet]')];
const views=[
 ['cabinet-open','Open weighing cabinet showing controller display, ABB drive and terminal wiring','Inside the cabinet · representative assembly'],
 ['cabinet-front','Weighing control bay with glazed front access and controller display','Front access · representative assembly'],
 ['cabinet-detail','Front view of weighing cabinet with control equipment and wiring','Assembly detail · representative assembly'],
 ['operator-panel','Operator panel with numerical indicators, selector switches and push buttons','Operator panel · representative arrangement']
];
tabs(cabinets,(button,index)=>{mark(cabinets,button);const [file,alt,caption]=views[index];const img=document.getElementById('cabinet-image');img.src=`assets/weighing/${file}.webp`;img.alt=alt;img.dataset.view=file;document.getElementById('cabinet-caption').textContent=caption;document.getElementById('cab-view').setAttribute('aria-labelledby',button.id);},true);

for (const chooser of document.querySelectorAll('.chooser')) {
  const buttons = [...chooser.querySelectorAll('.pick-tabs button')];
  const select = button => {
    mark(buttons, button);
    buttons.forEach(tab => document.getElementById(tab.getAttribute('aria-controls')).hidden = tab !== button);
  };
  tabs(buttons,select,true);
  const requested = new URLSearchParams(location.search).get('product');
  const initial = buttons.find(tab => tab.id === 'pick-' + requested);
  if (initial) select(initial);
  const sync = () => {
    if (location.hash === '#equipment-dosing' && buttons[1].id==='pick-liw') select(buttons[1]);
    if (location.hash === '#control-loop' && buttons[0].id==='pick-ws400') select(buttons[0]);
  };
  sync();
  window.addEventListener('hashchange',sync);
}
