import { createHash, timingSafeEqual } from 'node:crypto'

const digest = value => createHash('sha256').update(value).digest('hex')
const json = (data, status=200) => Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const invalid = message => {throw new RangeError(message)}
const types = {
  pdf:['application/pdf','255044462d'],
  docx:['application/vnd.openxmlformats-officedocument.wordprocessingml.document','504b0304'],
  png:['image/png','89504e470d0a1a0a'], jpg:['image/jpeg','ffd8ff'], jpeg:['image/jpeg','ffd8ff']
}
function parseForm(form){
  const field = (key,max,required=false)=>{
    const raw=form.get(key)??''
    if(typeof raw!=='string'||raw.length>max||raw.includes('\0')||(required&&!raw.trim())) invalid('Please check '+key+'.')
    return raw.trim()
  }
  const kind=field('kind',16,true)
  const email=field('email',200,true)
  if(!/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) invalid('Please check your email address.')
  const name=field('name',150,true)
  if(/[\r\n]/.test(name)) invalid('Please check your name.')
  if(kind==='enquiry'){
    const area=field('area',32,true)
    if(!['Power','Weighing','Automation','Complete project'].includes(area))invalid('Select an enquiry area.')
    return {kind,name,email,area,organisation:field('organisation',200,true),phone:field('phone',50),
      location:field('location',200),requirements:field('requirements',6000,true),documents:field('documents',1000)}
  }
  if(kind!=='application')invalid('Unknown form.')
  const links=form.getAll('workLink').filter(Boolean)
  if(links.length>8||links.some(link=>{
    if(typeof link!=='string'||link.length>1500||!URL.canParse(link))return true
    const url=new URL(link)
    return !['https:','http:'].includes(url.protocol)||!!(url.username||url.password)
  }))invalid('Use up to eight valid HTTP or HTTPS links.')
  const files=form.getAll('attachment')
  if(!links.length&&!files.length)invalid('Include a file or a link.')
  if(files.length>5||files.reduce((n,file)=>n+file.size,0)>4000000)invalid('Use up to five files totalling 4 MB or less.')
  return {kind,name,email,links,files,role:field('role',120,true),category:field('category',40,true),
    question:field('question',300,true),story:field('story',5000)}
}
async function encode(file){
  if(!file.name||file.name.length>180||!file.size)invalid('Check the file name and size.')
  const name=file.name.replace(/[\x00-\x1f/\\]/g,'_')
  const ext=name.split('.').pop().toLowerCase()
  const bytes=Buffer.from(await file.arrayBuffer())
  if(!Object.hasOwn(types,ext)||!bytes.toString('hex',0,8).startsWith(types[ext][1]))invalid('Use PDF, DOCX, PNG or JPEG files.')
  return {name,type:types[ext][0],data:bytes.toString('base64')}
}
export async function receive(req,store){
  if(req.method!=='POST')return json({},405)
  const origin=req.headers.get('origin')
  if(!origin||origin!==new URL(req.url).origin||req.headers.get('x-site-form')!=='1')return json({},403)
  if(Number(req.headers.get('content-length'))>4100000)return json({error:'Keep files under 4 MB total.'},413)
  if(!req.headers.get('content-type')?.startsWith('multipart/form-data'))return json({},415)
  let form
  try{form=await req.formData()}catch{return json({},400)}
  if(form.get('website_url'))return json({},400)
  const requestId=form.get('requestId')
  if(typeof requestId!=='string'||!/^([a-f0-9-]{36})$/i.test(requestId))return json({},400)
  let payload
  try{
    payload=parseForm(form)
    if(payload.files)payload.files=await Promise.all(payload.files.map(encode))
  }catch(error){
    if(error instanceof RangeError)return json({error:error.message},400)
    throw error
  }
  const id=digest(requestId+'\n'+JSON.stringify(payload)).slice(0,32)
  if(!await store.get('done/'+id)){
    await store.setJSON('pending/'+id,{...payload,id,received:new Date().toISOString()},{onlyIfNew:true})
  }
  return json({reference:id},202)
}
export async function collect(req,store,fingerprint){
  const token=req.headers.get('authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1]
  if(!token||!/^[0-9a-f]{64}$/.test(fingerprint)||!timingSafeEqual(Buffer.from(digest(token)),Buffer.from(fingerprint)))return json({},403)
  if(req.method!=='POST')return json({},405)
  const {action,id}=await req.json()
  if(action==='list'){
    const {blobs}=await store.list({prefix:'pending/'})
    return json({ids:blobs.map(b=>b.key.slice(8)).slice(0,50)})
  }
  if(!/^[0-9a-f]{32}$/.test(id))return json({},400)
  if(action==='get')return json(await store.get('pending/'+id,{type:'json'}))
  if(action==='ack'){
    await store.set('done/'+id,'1')
    await store.delete('pending/'+id)
    return json({ok:true})
  }
  return json({},400)
}
