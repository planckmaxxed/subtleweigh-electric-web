import { icon, catPhoto } from './os-apps-art.js';
import { calculator, fractals, prototypeGame } from './os-apps-lab.js';
import { terminal } from './os-apps-terminal.js';

const styles=document.createElement('link');
styles.rel='stylesheet';
styles.href=new URL('os-apps.css',import.meta.url).href;
document.head.append(styles);

const fileChanges=new EventTarget();
const app=(name,id,art)=>({name,app:id,art});
const file=(name,content,art='file',award)=>({name,content,art,award});
const folder=(name,items,art='folder')=>({name,items,art});

// All directory entries are local game data shared by Explorer and the prompt.
function volumes(api) {
  const treasures=[
    file('resignation_final_FINAL.doc',`<h3>Letter of resignation</h3>
      <p>Dear Sir,</p><p>After eight loyal years, I resign with immediate effect. The tea machine has given me hot water for the third day in a row.</p>
      <p>Regards,<br>Operator #01</p>
      <hr><p><b>Update, 10:42 am</b><br>They fixed the tea machine. I withdraw my resignation. See you at 11.</p>`),
    file('cat_on_keyboard.bmp',()=>`<div class="oa-photo">${catPhoto()}</div><p>Control room camera 02 · 03:17 am<br>Last entry in the shift log — ssssssssssssssss</p>`,'cat','photo'),
    file('excuses_for_being_late.txt',`<h3>Excuses still available</h3>
      <ol><li>The cat slept on my alarm.</li><li>I got stuck behind the ore cart. Again.</li>
      <li>My watch was on night shift.</li><li>The senior engineer asked for a minute. It took 45.</li></ol>
      <p><s>Traffic</s> — Used on Tuesday. Twice.</p>`),
    file('forbidden_track.wav',()=>api.has('track')
      ? `<h3>Secret track unlocked</h3>${action('track','Open in Jukebox')}`
      : '<h3>Unlisted recording</h3><p>Someone recorded the sound of the plant at midnight. Restore this file to add the track to the Jukebox.</p>','music'),
    file('prototype_game.exe','', 'cart','prototype'),
    file('night_shift_log.txt',`<h3>Control room · Night shift</h3>
      <p>01:14 &nbsp; Monitor 3 turned itself on.</p>
      <p>01:17 &nbsp; A little blue face is watching me from the corner of the screen.</p>
      <p>01:18 &nbsp; I waved. It waved back.</p>
      <p>01:25 &nbsp; Moved ghost.sys to the bin.</p>
      <p>01:26 &nbsp; <b>It has moved my lunch.</b></p>`,'file','nightlog'),
    folder('definitely_not_secret',[folder('nothing_here',[folder('seriously_nothing',[
      {...folder('why_are_you_still_here',[]),award:'wallpaper',content:`<h3>All that digging paid off!</h3>
        <p>A secret wallpaper is now available in Settings.</p>${action('wallpaper','Open Settings')}`}
    ])])]),
    file('ghost.sys',`<h3>Resident process</h3><p>Occupies one monitor. Sometimes two.</p>
      ${action('ghost','Delete ghost.sys')}<p role="status"></p>`,'ghost','ghostfile')
  ];
  const restored=item=>api.profile.restored.includes(item.name);
  const saved=folder('Restored',treasures.filter(restored));
  const bin=folder('Recycle Bin',treasures.filter(t=>!restored(t)));
  const documents=folder('Documents',[
    folder('Notes',[
      file('handover.txt','<h3>Shift handover</h3><p>There are six gold symbols hidden around the plant. Collect the set to unlock Factory Blocks.</p><p>The cat moves after each sighting. Start at the weigh feeder.</p>'),
      file('shopping_list.txt','<h3>Break room supplies</h3><p>Tea leaves × 2</p><p>Ginger × 1</p><p>Biscuits × 4</p><p><s>Fish × 36</s> — who let the cat in? </p>','chai')
    ]),
    folder('Manuals',[
      file('terminal_guide.txt',`<h3>Command prompt</h3><p>Type HELP to list commands. DIR shows files here. CD NOTES opens a folder named Notes. CD .. goes up one level.</p>
        <p>On the back of this page, someone has scribbled “MEOW, CHAI, UFO”.</p>${action('terminal','Open Terminal')}`),
      file('desktop_guide.txt','<h3>Desktop handbook</h3><p>Open an app from the desktop. Use the taskbar to switch between open windows.</p><p>Restore a file in Recycle Bin, then find it again under Documents → Restored.</p>')
    ]),
    folder('Drawings',[
      file('cart_assembly.dwg',`<h3>Ore cart · Elevation</h3><div class="oa-plan">${icon('cart')}<span>← 1,200 mm →</span></div><p>Concept 03 · Wheels finally included.</p>`,'cart'),
      file('unidentified_object.dwg',`<h3>Roof camera · 02:42 am</h3><div class="oa-plan">${icon('ufo')}<span>← Scale unknown →</span></div><p>Seen above the plant. Try tapping the moon five times after dark.</p>`,'ufo')
    ]),
    saved,
    {...folder('Hidden files',[
      file('DO_NOT_OPEN.exe',`<div class="oa-prank">${icon('cat')}<h3>Installing 99 cats…</h3><div></div>
        <p>Installation cancelled. One cat already has administrator privileges.</p></div>`,'prank','prank'),
      file('command_hints.txt','<h3>Handwritten in the margin</h3><p>Ask the Terminal WHOAMI. Then try MATRIX, GHOST or RETRO.</p><p>Someone has underlined the number 42.</p>')
    ]),hidden:true}
  ]);
  const games=app('Games','games','cabinet');
  const radio=app('Jukebox','radio','radio');
  const info=file('System information',`<h3>Operator station 01</h3>
      <p>Subtleweigh Electric · Playground</p><p>Processor &nbsp; SW-486 DX<br>Memory &nbsp; 16 MB<br>Graphics &nbsp; 256 colours</p>
      <p>Simulated workstation. These drives and files live inside the game.</p>`,'engineer');
  const system=folder('C:',[documents,bin,games,radio,info],'drive');
  const archive=folder('D:',[...documents.items.slice(0,3),app('Fractals','fractals','blocks')],'drive');
  system.label='System (C:)'; system.free='128 MB free of 512 MB';system.used=75;
  archive.label='Archive (D:)'; archive.free='480 MB free of 640 MB';archive.used=25;
  const computer=folder('My Computer',[system,archive,documents,info]);
  return {computer,documents,bin,saved,treasures,restored};
}
const wrap=name=>name.replaceAll('_','_<wbr>');
const action=(name,text)=>`<button type="button" data-oa="${name}">${text}</button>`;

function explorer(id,body,api,params) {
  const {computer,documents,bin,saved,treasures,restored}=volumes(api);
  const home={computer,documents,bin}[id];
  let hidden=false,dispose;
  const stack=[home];
  if(params?.path) {
    for(const name of params.path) {
      const entry=stack.at(-1).items?.find(f=>f.name===name);
      if (!entry) break;
      stack.push(entry);
      if(entry.hidden) hidden=true;
    }
  }
  const root=document.createElement('div');
  root.className='oa-files';
  body.replaceChildren(root);
  function show(focus=false) {
    dispose?.(); dispose=null;
    const current=stack.at(-1);
    const treasure=stack.find(t=>treasures.includes(t));
    const entries=current.items?.filter(e=>!e.hidden||hidden)||[];
    const breadcrumb=stack.slice(0,-1).map(e=>e.name).join(' / ');
    const header=`<div class="oa-toolbar">
        ${stack.length>1?action('back','← Back'):''}
        <div>${breadcrumb?`<small>${breadcrumb}</small>`:''}<strong>${wrap(current.label||current.name)}</strong></div>
        ${current===documents?`<button data-oa="hidden" aria-pressed="${hidden}">${hidden?'Hide':'Show'} hidden</button>`:''}
        ${current===bin?action('saved',`Restored (${saved.items.length})`):''}
        ${current===treasure?action('restore',restored(current)?'Move to Bin':'Restore'):''}
      </div>`;
    if (current.content!=null) {
      root.innerHTML=header+`<div class="oa-sheet">${typeof current.content==='function'?current.content():current.content}</div>`;
      const sheet=root.querySelector('.oa-sheet');
      if(current.award==='prototype') {
        sheet.className='oa-proto';
        dispose=prototypeGame(sheet);
      } else if(current.art!=='file'&&current.art!=='cat'&&!sheet.querySelector('svg')) {
        sheet.insertAdjacentHTML('afterbegin',icon(current.art));
      }
    } else {
      const shortcuts=entries.map((e,i)=>`<div class="oa-row">
        <button type="button" data-entry="${i}">${icon(e.art)}<span>${wrap(e.label||e.name)}${e.free?`<small>${e.free}</small><i class="oa-space" style="--used:${e.used}%"></i>`:''}</span></button>
        ${current===bin?`<button type="button" data-restore="${i}" aria-label="Restore ${e.name}">Restore</button>`:''}
      </div>`).join('');
      const message=current===saved?'Restore files from the Recycle Bin to see them here.':'All files have been restored.';
      root.innerHTML=header+`<div class="oa-list ${[bin,saved].includes(current)?'oa-list-bin':''}">${shortcuts||`<p>${message}</p>`}</div>`;
    }
    if(current.award) api.unlock(current.award);
    body.scrollTop=0;
    if(focus) root.querySelector('button')?.focus({preventScroll:true});
    function restore(entry) {
      const wasRestored=restored(entry);
      const [from,to]=wasRestored?[saved,bin]:[bin,saved];
      from.items.splice(from.items.indexOf(entry),1);
      to.items.push(entry);
      api.profile.restored=saved.items.map(e=>e.name);
      api.save();
      if(entry.art==='music') api.unlock('track');
      if(current===entry) stack.pop();
      if(entry.art==='music'&&!wasRestored) {
        stack.splice(1,stack.length,saved,entry);
      }
      show(true);
      api.notify(wasRestored?'Moved to Recycle Bin':entry.art==='music'?'Secret track unlocked!':'Restored to Documents → Restored');
      fileChanges.dispatchEvent(new CustomEvent('restore',{detail:{id,name:entry.name}}));
    }
    root.onclick=event=>{
      const button=event.target.closest('button');
      if(!button) return;
      const {entry,oa,restore:index}=button.dataset;
      if(entry!=null) {
        const item=entries[entry];
        if(item.app) return api.launch(item.app);
        stack.push(item);
      } else if(index!=null) return restore(entries[index]);
      else if(oa==='back') stack.pop();
      else if(oa==='saved') stack.push(saved);
      else if(oa==='restore') return restore(current);
      else if(oa==='hidden') hidden=!hidden;
      else if(oa==='terminal') return api.launch('terminal');
      else if(oa==='track') return api.launch('radio',{track:6});
      else if(oa==='wallpaper') return api.launch('settings');
      else if(oa==='ghost') {
        root.querySelector('[role=status]').textContent='Cannot delete ghost.sys. File is currently using YOU.';
        api.ghost();
        return;
      } else return;
      show(true);
      if(oa==='hidden') root.querySelector('[data-oa=hidden]').focus();
      if(oa==='back') {
        const index=stack.at(-1).items.findIndex(f=>f===current);
        const target=index===-1?root.querySelector('[data-oa=saved]'):root.querySelector('[data-entry="'+index+'"]');
        target?.focus();
      }
    };
  }
  // Keep a second file window in sync without interrupting an unrelated preview.
  function sync({detail}) {
    if(detail.id===id) return;
    bin.items=treasures.filter(t=>!restored(t));
    saved.items=treasures.filter(restored);
    const index=stack.findIndex(t=>t.name===detail.name);
    if(index!==-1) stack.length=index;
    if([bin,saved].includes(stack.at(-1))) show();
  }
  root.onkeydown=event=>{
    if(stack.length>1&&(event.key==='Backspace'||event.altKey&&event.key==='ArrowLeft')) {
      event.preventDefault();
      if(!event.repeat) root.querySelector('[data-oa=back]').click();
    }
  };
  fileChanges.addEventListener('restore',sync);
  show();
  return ()=>{fileChanges.removeEventListener('restore',sync);dispose?.();};
}

export function mount(id,body,api,params) {
  if(id==='calculator') return calculator(body);
  if(id==='fractals') return fractals(body);
  if(id==='terminal') return terminal(body,api,()=>volumes(api).computer);
  return explorer(id,body,api,params);
}
