const builds = [
  {name:'Architect', role:'Systems & Product Engineering', art:'assets/careers/01-architect', color:'#48f1ed', stats:'332333123',
    question:'Which design decision changed the whole system?',
    mission:'Where should the mechanics end and the code begin? Set the architecture, bring the disciplines together and build the prototype that proves your call.',
    ai:'Change one part of the design and I’ll trace what else it affects, from the circuit to the interface.'},
  {name:'Artificer', role:'Electronics & Embedded Engineering', art:'assets/careers/02-engineer', color:'#ff994b', stats:'333221112',
    question:'What did you have to debug on real hardware?',
    mission:'Would you fix it with a line of code or a different circuit? You get to do both. Design the electronics, write the firmware and bring the hardware to life.',
    ai:'Give me two components. I’ll compare their specs and draft tests to run on your first board.'},
  {name:'Alchemist', role:'Algorithms, Controls & Intelligence', art:'assets/careers/03-programmer', color:'#83f789', stats:'322331213',
    question:'Where did the real world surprise your model?',
    mission:'Can you predict how a machine will behave before it exists? Model the physics, design the controls and put your maths to the test on real hardware.',
    ai:'I’ll run your model through thousands of simulations and show you the conditions that make it fail.'},
  {name:'Synthesist', role:'Software, Interfaces & AI Engineering', art:'assets/careers/06-synthesist', color:'#65aaff', stats:'321233012',
    question:'What can someone do now because of your software?',
    mission:'What should a machine decide for itself? Build the software, AI agents and interfaces that let people see what’s happening and take control.',
    ai:'I’ll simulate users and devices so you can test how your software responds when an AI agent gets it wrong.'},
  {name:'Inventor', role:'Mechanical & Industrial Design', art:'assets/careers/04-inventor', color:'#c18bff', stats:'101321312',
    question:'What did your first prototype teach you?',
    mission:'Can you make a sketch move? Design the mechanism, build it with your own hands and take it apart until you know exactly why it works.',
    ai:'Show me the part. I’ll compare materials and shapes to see where we can cut weight or cost without losing strength.'},
  {name:'Quartermaster', role:'Estimation & Procurement Engineering', art:'assets/careers/05-quartermaster', color:'#ffce4e', stats:'102220232',
    question:'How did you cut cost or lead time without losing quality?',
    mission:'We can build one. Can we build a thousand? Cost every part, find suppliers and work with the designers to rethink what’s too expensive or hard to source.',
    ai:'I’ll check supplier quotes against your bill of materials and flag missing parts, price changes and long lead times.'}
]
const skills = ['Programming','Firmware','Electronics','Mathematics','AI & agents','UI / UX','Mechanical','Commercial','Systems thinking']
const levels = ['Outside focus','Foundational','Proficient','Specialist']
const $ = s=>document.querySelector(s)
const list=$('#classes'), hero=$('#hero'), photo=$('#photo'), fire=$('#fire')
const modal=$('#comparison'), profile=$('#profile'), application=$('#application')
const sitePanel=$('#sw-panel')
const typeface=getComputedStyle(document.body).fontFamily
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let chosen=0, look='source', paused=reduce.matches, ascii=false, step=0, x=.5, y=.08, drag, tick, time=0, last=0
const scales=[1,1.5,2,3,4]
const file=(b,thumb=false,variant=look)=>b.art+'-'+variant+(thumb?'-thumb':'')+'.webp'
const number=i=>'0'+(i+1)
const diamonds=n=>`<span class="diamonds" role="img" title="${levels[n]}" aria-label="${levels[n]}">${[1,2,3].map(v=>'<i class="'+(v<=n?'lit':'')+'"></i>').join('')}</span>`
// Overlap the alternatives so the longest wrapping text determines each row's height.
function profileLines(id,field){
  const slot=$(id)
  return builds.map(build=>{
    const line=document.createElement('span')
    line.textContent=build[field]
    slot.append(line)
    return line
  })
}
const roles=profileLines('#role','role'), missions=profileLines('#mission','mission')
const buddy=$('#buddy'),speech=$('#speech')
function showCompanion(show){
  speech.hidden=!show
  buddy.setAttribute('aria-expanded',String(show))
}
buddy.onclick=()=>showCompanion(speech.hidden)
$('#quiet').onclick=()=>{
  showCompanion(false)
  buddy.focus({preventScroll:true})
}
document.addEventListener('pointerdown',e=>{
  if(!speech.hidden&&!e.target.closest('.companion,#classes'))showCompanion(false)
})

const choices=builds.map((b,i)=>{
  const btn=document.createElement('button')
  btn.className='item'
  btn.style.setProperty('--ink',b.color)
  btn.innerHTML=`<span class="thumb"><img alt=""><canvas aria-hidden="true"></canvas></span><span><small>CLASS ${number(i)}</small><b>${b.name}</b></span>`
  btn.querySelector('img').onload=()=>paintThumbnail(i)
  btn.onclick=()=>select(i)
  list.append(btn)
  return btn
})
function select(i){
  chosen=(i+builds.length)%builds.length
  const b=builds[chosen]
  document.documentElement.style.setProperty('--accent',b.color)
  for(const [index,btn] of choices.entries())btn.setAttribute('aria-pressed',index===chosen)
  $('#classIndex').textContent=number(chosen)
  const title=profile.querySelector('h1')
  title.classList.toggle('long',b.name.length>10)
  title.firstElementChild.textContent='The '+b.name
  roles.forEach((role,k)=>{
    role.classList.toggle('active',k===chosen)
    missions[k].classList.toggle('active',k===chosen)
  })
  $('#stats').innerHTML=skills.map((skill,k)=>
    `<div class="row">${skill}${diamonds(b.stats[k])}</div>`).join('')
  $('#speech strong').textContent=b.name+' / AI companion'
  $('#speech p').textContent=b.ai
  if(ascii)paintTitle()
  loadPortrait()
}
// The chosen appearance is local to each class, independent of application data.
const looks=$('#looks'), glyphs=Array.from(looks.querySelectorAll('button'))
const names=glyphs.map(button=>button.getAttribute('aria-label'))
const variants=['male','source','female']
const selections=[1,2,0,2,0,1]
let position=1, layers=[], sliding, movement
function setThumb(i){
  choices[i].querySelector('img').src=file(builds[i],true,variants[selections[i]])
}
function loadPortrait(){
  step=0;x=.5;y=.08;drag=null;sliding=null
  cancelAnimationFrame(movement)
  look=variants[selections[chosen]]
  layers=variants.map(()=>({img:new Image()}))
  for(const index of new Set([selections[chosen],0,1,2])){
    const img=layers[index].img
    img.fetchPriority=index===selections[chosen]?'high':'low'
    img.onload=requestPaint
    img.src=file(builds[chosen],false,variants[index])
  }
  indicate(selections[chosen])
  if(!paused)photo.animate([{opacity:.18},{opacity:1}],{duration:280})
  paint()
}
function indicate(value){
  position=value
  const current=Math.round(value)
  looks.style.setProperty('--pos',value*50+'%')
  glyphs.forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
  $('#avatarName').textContent=names[current]
  photo.setAttribute('aria-label','Zoom '+builds[chosen].name+' portrait, '+names[current])
}
function chooseAvatar(index){
  cancelAnimationFrame(movement)
  selections[chosen]=index
  look=variants[index]
  setThumb(chosen)
  const from=position, start=performance.now(), duration=180+340*Math.abs(index-from)
  function animate(now){
    const t=paused?1:clamp((now-start)/duration)
    indicate(t===1?index:from+(index-from)*t*t*(3-2*t))
    requestPaint()
    if(t<1)movement=requestAnimationFrame(animate)
  }
  animate(start)
}
function pointerValue(e){
  const r=looks.querySelector('.track').getBoundingClientRect()
  return 2*clamp((e.clientX-r.left)/r.width)
}
looks.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  cancelAnimationFrame(movement)
  sliding={id:e.pointerId,x:e.clientX,moved:false}
  looks.setPointerCapture(e.pointerId)
}
looks.onpointermove=e=>{
  if(!sliding||sliding.id!==e.pointerId)return
  if(Math.abs(sliding.x-e.clientX)>3)sliding.moved=true
  if(!sliding.moved)return
  const value=pointerValue(e)
  indicate(paused?Math.round(value):value)
  requestPaint()
}
looks.onpointerup=e=>{
  if(sliding?.id!==e.pointerId)return
  sliding=null
  chooseAvatar(Math.round(pointerValue(e)))
}
looks.onlostpointercapture=()=>{
  if(sliding){sliding=null;chooseAvatar(selections[chosen])}
}
glyphs.forEach((button,i)=>{
  // Pointer taps and drags are handled on the rail. Keyboard clicks have detail 0.
  button.onclick=e=>{if(e.detail===0)chooseAvatar(i)}
  button.onkeydown=e=>{
    const next={ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(2,i+1),Home:0,End:2}[e.key]
    if(next===undefined)return
    e.preventDefault()
    e.stopPropagation()
    glyphs[next].focus()
    chooseAvatar(next)
  }
})
function compare(){
  showCompanion(false)
  $('#table').innerHTML=`<table><thead><tr><th>Skill</th>${builds.map((b,i)=>`<th style="--ink:${b.color}" class="${chosen===i?'current':''}" scope="col"><button data-choice="${i}"><span class="thumb"></span>${b.name}</button></th>`).join('')}</tr></thead>
    <tbody>${skills.map((s,k)=>`<tr><th scope="row">${s}</th>${builds.map((b,i)=>`<td style="--ink:${b.color}" class="${chosen===i?'current':''}">${diamonds(b.stats[k])}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  $('#key').innerHTML=[1,2,3,0].map(n=>`<span class="legend">${diamonds(n)} ${levels[n]}</span>`).join('')
  // Share the already rendered thumbnails with the comparison view.
  document.querySelectorAll('th .thumb').forEach((holder,i)=>{
    const source=choices[i].querySelector(ascii?'canvas':'img')
    const copy=source.cloneNode()
    if(ascii)copy.getContext('2d').drawImage(source,0,0)
    holder.append(copy)
  })
  modal.showModal()
  const col=$('th.current')
  $('#table').scrollLeft=Math.max(0,col.offsetLeft-$('#table').clientWidth/2)
}
$('#table').onclick=e=>{
  const b=e.target.closest('button')
  if(b){modal.close();select(Number(b.dataset.choice))}
}
$('#show').onclick=compare
$('#hide').onclick=()=>modal.close()
modal.onclick=e=>{
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}
// Keep the draft in this tab only. Class-specific answers stay with their prompt.
const entry=$('#entry'), review=$('#review'), links=$('#links'), files=$('#files')
const answers=new Map(), attachments=[]
const artwork=$('.identity img')
artwork.onload=()=>{
  if(ascii)drawTextImage(artwork,$('.identity canvas'),400,500,3)
}
function openApplication(){
  showCompanion(false)
  const b=builds[chosen]
  $('#classTag').textContent='Class '+number(chosen)+' / Kolkata'
  $('#className').textContent='The '+b.name
  $('#discipline').textContent=b.role
  $('#question').textContent=b.question
  entry.elements.story.value=answers.get(chosen)||''
  artwork.src=file(b)
  application.showModal()
  showReview(false)
}
$('#apply').onclick=openApplication
$('#closeApplication').onclick=()=>application.close()
entry.elements.story.oninput=e=>answers.set(chosen,e.target.value)
function showReview(active){
  entry.hidden=active
  review.hidden=!active
  $('#applicationTitle span').textContent=active?'Review application':'Your application'
  application.scrollTop=0
  $('#applicationTitle').focus({preventScroll:true})
}
$('#edit').onclick=()=>showReview(false)
const clearError=()=>$('#workError').textContent=''
function removeButton(label,remove){
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-label','Remove '+label)
  button.textContent='×'
  button.onclick=remove
  return button
}
function addLink(){
  const row=document.createElement('div')
  const input=document.createElement('input')
  input.type='url'
  input.name='workLink'
  input.placeholder='GitHub, portfolio or video URL'
  input.setAttribute('aria-label','Work link')
  input.pattern='https?://.+'
  input.title='Use a link starting with https:// or http://'
  input.oninput=clearError
  const normalizeUrl=()=>{
    if(/^[\w-]+(?:\.[\w-]+)+(?:[/?#]|$)/.test(input.value))input.value='https://'+input.value
  }
  input.onblur=normalizeUrl
  input.onkeydown=e=>{if(e.key==='Enter')normalizeUrl()}
  row.append(input)
  if(links.childElementCount)row.append(removeButton('link',()=>{
    row.remove()
    $('#addLink').focus()
  }))
  links.append(row)
  return input
}
addLink()
$('#addLink').onclick=()=>addLink().focus()
const fileLabel=f=>f.name+' · '+(f.size>=1048576?(f.size/1048576).toFixed(1)+' MB':Math.ceil(f.size/1024)+' KB')
function attach(batch){
  for(const f of batch){
    if(attachments.some(a=>a.name===f.name&&a.size===f.size&&a.lastModified===f.lastModified))continue
    attachments.push(f)
    const item=document.createElement('li')
    item.textContent=fileLabel(f)
    item.append(removeButton(f.name,()=>{
      attachments.splice(attachments.indexOf(f),1)
      item.remove()
      files.focus()
    }))
    $('#attachments').append(item)
  }
  if(attachments.length)clearError()
}
files.onchange=()=>{attach(files.files);files.value=''}
const drop=$('.drop')
drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
drop.ondragleave=()=>drop.classList.remove('over')
drop.ondrop=e=>{
  e.preventDefault()
  drop.classList.remove('over')
  attach(e.dataTransfer.files)
}
entry.onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(entry)
  const urls=data.getAll('workLink').filter(Boolean)
  if(!urls.length&&!attachments.length){
    $('#workError').textContent='Add at least one link or file to review your application.'
    links.querySelector('input').focus()
    return
  }
  const list=review.querySelector('dl')
  list.replaceChildren()
  const details=[
    ['Full name',data.get('fullName').trim()],['Email',data.get('email')],
    ['Links',urls.join('\n')],['Files',attachments.map(fileLabel).join('\n')],
    [builds[chosen].question,data.get('story').trim()]
  ]
  for(const [label,value] of details){
    if(!value)continue
    const term=document.createElement('dt'),description=document.createElement('dd')
    term.textContent=label
    description.textContent=value
    list.append(term,description)
  }
  // The site's static email workflow can prefill text only. Never read local file contents.
  const b=builds[chosen]
  const subject='Application – '+b.name+' – '+b.role
  const body=details.filter(([,value])=>value).map(([key,value])=>key+'\n'+value).join('\n\n')
  $('#attachNote').hidden=!attachments.length
  $('#copyResult').textContent=''
  $('#draft').href='mailto:'+$('#recipient').textContent+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  $('#copyDraft').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(subject+'\n\n'+body)
      $('#copyResult').textContent='Application copied. Paste it into your email.'
    }catch{
      $('#copyResult').textContent='Select and copy the details above into your email.'
    }
  }
  showReview(true)
}
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||modal.open||application.open||!sitePanel.hidden)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    select(chosen+(e.key==='ArrowLeft'?-1:1))
    if(choices.includes(document.activeElement))choices[chosen].focus()
  }else if(/^[1-6]$/.test(e.key))select(+e.key-1)
  else if(e.key==='/'){
    e.preventDefault()
    if(!e.repeat)chooseAvatar((selections[chosen]+1)%3)
  }
  else if(e.key==='+'||e.key==='=')zoom(step+1)
  else if(e.key==='-')zoom(step-1)
  else if(e.key==='Escape'){
    if(speech.hidden)zoom(0)
    else{
      if(speech.contains(document.activeElement))buddy.focus({preventScroll:true})
      showCompanion(false)
    }
  }
})

const clamp=n=>Math.max(0,Math.min(1,n))
function zoom(n){
  step=Math.max(0,Math.min(scales.length-1,n))
  if(step===0){x=.5;y=.08}
  paint()
}
// Render the official mark as a small character grid, retaining its silhouette and colours.
const logo=$('.global-brand img')
function paintLogo(){
  if(!ascii||!logo.naturalWidth||$('.global-brand canvas'))return
  const cols=26,rows=23
  const mark=document.createElement('canvas')
  mark.setAttribute('aria-hidden','true')
  mark.width=cols*7
  mark.height=rows*9
  const pen=mark.getContext('2d')
  pen.drawImage(logo,0,0,cols,rows)
  const pixels=pen.getImageData(0,0,cols,rows).data
  pen.clearRect(0,0,mark.width,mark.height)
  pen.font='bold 12px '+typeface
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const offset=(j*cols+i)*4
    const [r,g,b,alpha]=pixels.subarray(offset,offset+4)
    if(alpha<38)continue
    pen.fillStyle=r>g*1.4?'#ff4940':'#f0f5ff'
    pen.fillText(alpha<130?'+':r>g*1.4?'#':'@',i*7,j*9+9)
  }
  logo.after(mark)
}
logo.addEventListener('load',paintLogo)
function setMode(value){
  ascii=value
  $('#render').setAttribute('aria-checked',ascii)
  document.documentElement.classList.toggle('ascii',ascii)
  if(ascii){
    paintLogo()
    paintTitle()
    choices.forEach((_,i)=>paintThumbnail(i))
  }
  paint()
}
$('#render').onclick=()=>setMode(!ascii)
photo.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){
    e.preventDefault()
    zoom(step?0:2)
  }
}
photo.onpointerdown=e=>{
  if(e.button!==0)return
  photo.setPointerCapture(e.pointerId)
  drag={u:e.clientX,v:e.clientY,x,y,moved:false}
}
photo.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag.u,dy=e.clientY-drag.v
  if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true
  if(!step)return
  x=clamp(drag.x-dx/photo.clientWidth/(scales[step]-1))
  y=clamp(drag.y-dy/photo.clientHeight/(scales[step]-1))
  requestPaint()
}
photo.onpointerup=e=>{
  if(drag&&!drag.moved){
    if(step)zoom(0)
    else{
      const box=photo.getBoundingClientRect()
      x=clamp(2*(e.clientX-box.left)/box.width-.5)
      y=clamp(2*(e.clientY-box.top)/box.height-.5)
      zoom(2)
    }
  }
  drag=null
}
photo.onpointercancel=()=>drag=null
let pending=false
function requestPaint(){
  if(pending)return
  pending=true
  requestAnimationFrame(()=>{pending=false;paint()})
}

const sample=document.createElement('canvas')
const ink=sample.getContext('2d',{willReadFrequently:true})
const flame=fire.getContext('2d')
const chars=' .:;!|i+xv=RXH#@'
function paintTitle(){
  const title=$('h1'), text=title.firstElementChild.textContent.toUpperCase()
  const canvas=title.querySelector('canvas'), brush=canvas.getContext('2d')
  // Rasterize the heading into a fine text grid. Keep the DOM title for screen readers.
  const columns=18*text.length
  sample.width=columns;sample.height=20
  ink.font='bold 28px '+typeface
  ink.fillStyle='white'
  ink.scale(columns/ink.measureText(text).width,1)
  ink.fillText(text,0,20)
  const mask=ink.getImageData(0,0,columns,20).data
  canvas.width=columns*7;canvas.height=20*10
  brush.font='bold 12px '+typeface
  brush.fillStyle='#efffff'
  for(let j=0;j<20;j++)for(let i=0;i<columns;i++){
    const v=mask[(j*columns+i)*4+3]
    if(v>40)brush.fillText(v>160?'#':'+',i*7,j*10+9)
  }
}
function paintThumbnail(i){
  if(!ascii)return
  const img=choices[i].querySelector('img'), canvas=choices[i].querySelector('canvas')
  if(!img.complete||!img.naturalWidth)return
  drawTextImage(img,canvas,112,140,2.05)
  const thumbnail=modal.querySelector('[data-choice="'+i+'"] canvas')
  if(thumbnail){
    thumbnail.width=canvas.width;thumbnail.height=canvas.height
    thumbnail.getContext('2d').drawImage(canvas,0,0)
  }
}
// Cache each cropped portrait while the rail moves, including its ASCII version.
function layerAt(index,w,h,scale){
  const layer=layers[index], img=layer.img
  if(!img.complete||!img.naturalWidth)return
  const key=[w,h,scale,x,y,ascii,hero.width].join('/')
  if(key===layer.key)return layer.canvas
  const canvas=layer.canvas??=document.createElement('canvas')
  if(ascii)drawTextImage(img,canvas,w,h,w<440?2.9:3.65,scale)
  else{
    canvas.width=hero.width;canvas.height=hero.height
    const ratio=Math.max(w/img.naturalWidth,h/img.naturalHeight)
    const sw=w/ratio,sh=h/ratio
    canvas.getContext('2d').drawImage(img,(img.naturalWidth-sw)*.5+sw*x*(1-1/scale),
      (img.naturalHeight-sh)*.08+sh*y*(1-1/scale),sw/scale,sh/scale,0,0,canvas.width,canvas.height)
  }
  layer.key=key
  return canvas
}
function paint(){
  const w=photo.clientWidth,h=photo.clientHeight,scale=scales[step]
  if(!w||!h||!layers.length)return
  photo.setAttribute('aria-pressed',step>0)
  photo.classList.toggle('zoom',step>0)
  const density=Math.min(2,devicePixelRatio)
  if(hero.width!==Math.round(w*density)||hero.height!==Math.round(h*density)){
    hero.width=Math.round(w*density);hero.height=Math.round(h*density)
  }
  const left=Math.floor(position),right=Math.ceil(position)
  const a=layerAt(left,w,h,scale),b=layerAt(right,w,h,scale)
  const ctx=hero.getContext('2d')
  ctx.setTransform(hero.width/w,0,0,hero.height/h,0,0)
  ctx.clearRect(0,0,w,h)
  if(a||b){
    ctx.drawImage(a||b,0,0,w,h)
    if(left!==right&&a&&b)reveal(ctx,b,w,h,position-left)
  }
  drawFire()
}
// A deterministic front of glyphs follows the finger in either direction.
function reveal(ctx,next,w,h,t){
  const edge=w*(1.5*t-.25),band=w*.12,cell=w<440?6:8
  const noise=n=>Math.abs(Math.sin(n*19.145)*731.76)%1
  const fragments=[]
  ctx.save()
  ctx.beginPath()
  for(let row=0,v=0;v<h;row++,v+=cell){
    const mid=edge+w*(.052*Math.sin(v*.021+t*4)+.029*Math.sin(v*.06)+.04*(noise(row)-.5))
    let u=Math.max(0,Math.floor((mid-band)/cell)*cell)
    if(u>0)ctx.rect(0,v,u+1,cell+1)
    for(;u<Math.min(w,mid+band);u+=cell){
      const n=noise(row*919+u)
      const strength=1-Math.abs((u-mid)/band)
      if(u<mid+band*(2*n-1))ctx.rect(u,v,cell+1,cell+1)
      if(n<strength*.85)fragments.push([u,v,n,strength])
    }
  }
  ctx.clip()
  ctx.drawImage(next,0,0,w,h)
  ctx.restore()
  ctx.save()
  ctx.font='bold '+(cell+2)+'px '+typeface
  for(const [u,v,n,strength] of fragments){
    ctx.fillStyle='#05090e'
    ctx.globalAlpha=.8*strength
    ctx.fillRect(u,v,cell,cell)
    ctx.fillStyle=n<.15?'#fff':builds[chosen].color
    ctx.globalAlpha=Math.max(0,strength)
    ctx.fillText('01+%{}*/#='[Math.floor(n*10)],u,v+cell)
  }
  ctx.restore()
}
function drawTextImage(source,dest,w,h,cell,scale=1){
    const screen=dest.getContext('2d')
    const ratio=Math.max(w/source.naturalWidth,h/source.naturalHeight)
    const dw=source.naturalWidth*ratio,dh=source.naturalHeight*ratio
    const startX=((dw-w)*.5+w*x*(1-1/scale))/ratio
    const startY=((dh-h)*.08+h*y*(1-1/scale))/ratio
    const cols=sample.width=Math.ceil(w/cell),rows=sample.height=Math.ceil(h/(cell*1.46))
    ink.drawImage(source,startX,startY,w/scale/ratio,h/scale/ratio,0,0,cols,rows)
    let pixels
    try{pixels=ink.getImageData(0,0,cols,rows).data}catch{
      setMode(false)
      $('#render').title='Use the standalone HTML file or open the hosted preview for ASCII mode'
      return
    }
    dest.width=w*2;dest.height=h*2
    screen.fillStyle='#070a0e';screen.fillRect(0,0,w*2,h*2)
    screen.font='bold '+cell*3.7+'px '+typeface
    screen.textBaseline='middle'
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const m=(j*cols+i)*4
      const r=pixels[m],g=pixels[m+1],b=pixels[m+2],light=.26*r+.6*g+.14*b
      if(Math.max(r,g,b)<30)continue
      const lum=Math.min(1,Math.pow(light/230,.72))
      screen.fillStyle='rgb('+[r,g,b].map(c=>Math.min(255,Math.round(c*1.28+12))).join(',')+')'
      screen.fillText(chars[Math.min(chars.length-1,Math.floor(lum*15+Math.sin(m)*1.2+1))],i*w*2/cols,(j+.55)*h*2/rows)
    }
}
function drawFire(){
  const w=fire.clientWidth,h=fire.clientHeight
  if(!w||!h)return
  if(fire.width!==w*2||fire.height!==h*2){fire.width=w*2;fire.height=h*2}
  flame.setTransform(2,0,0,2,0,0)
  flame.clearRect(0,0,w,h)
  const symbols='{}*+#%01/;:~^'
  const accent=builds[chosen].color
  const rng=i=>Math.abs(Math.sin(i*12.694)*12345)%1
  flame.fillStyle=accent
  for(let p=0;p<8;p++){
    const side=p%2?1:-1
    const level=Math.floor(p/2)
    const u=w*(.5+side*[.329,.357,.414,.391][level])
    const v=h*[.4,.56,.7,.82][level]
    const dist=h*(.125+.07*rng(p+2))
    flame.fillStyle=accent
    const g=flame.createRadialGradient(u,v,0,u,v,w*.11)
    g.addColorStop(0,accent+'4a');g.addColorStop(1,accent+'00')
    flame.globalAlpha=.72+.18*Math.sin(time*4+p)
    flame.fillStyle=g;flame.fillRect(u-w*.11,v-w*.11,w*.22,w*.22)
    flame.fillStyle=accent
    for(let n=0;n<116;n++){
      const k=n+p*122
      const a=(rng(k)+time*(.36+rng(k+5)*.38))%1
      const spread=(rng(k+3)-.5)*w*.068
      const tx=u+side*w*a*(.072+rng(p)*.02)+(1-a*.5)*spread+w*.016*Math.sin(8*a-time*3+p)+a*a*spread*1.8
      const ty=v-dist*a*(.88+rng(k+17)*.64)
      flame.globalAlpha=(1-a)*(.31+rng(k+12)*.66)*Math.min(1,a*12)
      flame.font=(n%7===0?'12':'8')+'px '+typeface
      flame.fillText(symbols[k%symbols.length],tx,ty)
    }
  }
  flame.globalAlpha=1
}
function loop(now){
  if(now-last>=40){
    time+=Math.min(.1,(now-last)/1000)
    last=now
    drawFire()
  }
  tick=requestAnimationFrame(loop)
}
function motion(v){
  paused=v
  cancelAnimationFrame(tick)
  if(!paused&&!document.hidden)tick=requestAnimationFrame(loop)
}
document.addEventListener('visibilitychange',()=>motion(paused))
reduce.addEventListener('change',e=>motion(e.matches))
new ResizeObserver(requestPaint).observe(photo)
document.fonts.ready.then(()=>{if(ascii)paintTitle()})
choices.forEach((_,i)=>setThumb(i))
select(0)
motion(paused)
