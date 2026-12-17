import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {receive,collect} from '../netlify/lib/intake.mjs'

const base='https://subtleweighelectric.com'
const applicant={kind:'application',name:'Integration test',email:'test@example.com',role:'Engineering',category:'Architect',question:'How?',story:'Sample'}
const enquiry={kind:'enquiry',name:'Integration test',email:'test@example.com',area:'Power',organisation:'=unexpected()',requirements:'Quotation'}
function submit(values,store,authorization=true){
  const body=new FormData()
  body.set('requestId','61444d9f-423a-4396-8c0f-ec3fc09ca8db')
  for(const [key,value] of Object.entries(values))body.append(key,value)
  return receive(new Request(base+'/.netlify/functions/submit',{method:'POST',body,headers:{origin:authorization?base:'https://example.org','x-site-form':'1'}}),store)
}
const pdf=new File(['%PDF-1.4\n%%EOF'],'resume.pdf',{type:'application/pdf'})
function mockStore(){
 const map=new Map()
 return {map,async get(k){return map.get(k)},async set(k,v){map.set(k,v)},async setJSON(k,v){if(!map.has(k))map.set(k,v)},
 async delete(k){map.delete(k)},async list({prefix}){return {blobs:[...map.keys()].filter(k=>k.startsWith(prefix)).map(key=>({key}))}}}
}
test('accept only valid website submissions',async()=>{
 const store=mockStore()
 assert.equal((await submit(enquiry,store,false)).status,403)
 for(const v of [applicant,{...enquiry,website_url:'spam'},{...enquiry,email:'a@b.com,c@d.com'},{...applicant,workLink:'javascript:alert(1)'},
 {...enquiry,requirements:'   '},{...applicant,attachment:new File(['fake'],'fake.pdf')},{...applicant,attachment:new File([new Uint8Array(4000001)],'big.pdf')}]){
  assert.equal((await submit(v,store)).status,400)
 }
 assert.equal(store.map.size,0)
})
test('submit both forms and retry, restrict access, acknowledge and clear private files',async()=>{
 const store=mockStore()
 const key='a'.repeat(64), hash=createHash('sha256').update(key).digest('hex')
 const pull=(action,id,token=key)=>collect(new Request(base,{method:'POST',headers:{authorization:'Bearer '+token},body:JSON.stringify({action,id})}),store,hash)
 for(const v of [enquiry,{...applicant,attachment:pdf},{...applicant,workLink:'https://example.org'}]){
  const r=await submit(v,store)
  assert.equal(r.status,202)
  const {reference:id}=await r.json()
  assert.equal((await (await submit(v,store)).json()).reference,id)
  assert.equal((await pull('list',id,'b'.repeat(64))).status,403)
  assert.equal((await pull('get',id,'bad')).status,403)
  assert.deepEqual((await (await pull('list')).json()).ids,[id])
  const p=await (await pull('get',id)).json()
  assert.equal(p.email,v.email)
  if(v.attachment)assert.equal(Buffer.from(p.files[0].data,'base64').toString(),await pdf.text())
  await pull('ack',id)
  await submit(v,store)
  assert.deepEqual((await (await pull('list')).json()).ids,[])
  assert.equal(store.map.get('pending/'+id),undefined)
 }
})
test('Google worker routes correctly, saves uploads, escapes formulas, deduplicates, summarizes and escalates',async()=>{
 const notifications=[],saved=[],books={},props=new Map()
 const ctx={
  PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v)})},
  Utilities:{formatDate:()=> '2026-12-17',newBlob:(bytes,type,name)=>({bytes,type,name}),base64Decode:x=>Buffer.from(x,'base64')},
  SpreadsheetApp:{flush(){},WrapStrategy:{CLIP:1},openById(id){
   const rows=books[id]??=[[]]
   return {getUrl:()=>id,getSheetByName(){return {
    getLastRow:()=>rows.length,getMaxRows:()=>1000,
    getRange(r,c,n){return {
     createTextFinder(ref){const j=rows.findIndex(row=>row[9]===ref);return {matchEntireCell(){return this},findNext(){return j<0?null:{getRow:()=>j+1}}}},
     getValue:()=>rows[r-1]?.[c-1],setValue:v=>rows[r-1][c-1]=v,setNumberFormat(){return this},
     setValues(v){rows[r-1]=v[0];return this},setWrapStrategy(){},getDisplayValues:()=>rows.slice(r-1,r-1+n)
    }}
   }}}
  }},
  LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
  MailApp:{sendEmail:(to,subject,body)=>notifications.push(typeof to==='string'?{to,subject,body}:to)},
  DriveApp:{getFolderById:()=>({getFoldersByName:()=>({hasNext:()=>false}),createFolder:()=>({
   getUrl:()=>'restricted',getFilesByName:()=>({hasNext:()=>false}),createFile:f=>saved.push(f)
  })})}
 }
 vm.runInNewContext(readFileSync(new URL('../integrations/WebsiteInbox.gs',import.meta.url),'utf8').replace('OWNER_EMAIL','owner@example.org'),ctx)
 const store=mockStore()
 for(const form of [enquiry,{...applicant,attachment:pdf},{...enquiry,requirements:'Urgent breakdown'}]){
  const {reference}=await (await submit(form,store)).json()
  const p=store.map.get('pending/'+reference)
  ctx.deliver_(p)
  ctx.deliver_(p)
 }
 assert.equal(books.ENQUIRY_SHEET_ID[1][2],"'=unexpected()")
 assert.equal(books.APPLICATION_SHEET_ID[1][8],'restricted')
 assert.equal(saved.length,1)
 assert.equal(notifications[1].attachments[0].name,'1-resume.pdf')
 assert.deepEqual(notifications.map(m=>m.to),[...['info','jobs','info'].map(x=>x+'@subtleweighelectric.com'),'owner@example.org'])
 ctx.dailySummary()
 assert.match(notifications.at(-1).body,/Enquiries — 2/)
 assert.match(notifications.at(-1).body,/Applications — 1/)
 ctx.dailySummary()
 assert.match(notifications.at(-1).body,/Enquiries — 0/)
})
