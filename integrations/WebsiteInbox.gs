// Install as a private, standalone Google Apps Script under the Drive owner's account.
// Replace the owner email and three file identifiers in this private copy. No web app deployment is needed.
const ENQUIRIES = 'ENQUIRY_SHEET_ID'
const APPLICATIONS = 'APPLICATION_SHEET_ID'
const RESUMES = 'RESUME_FOLDER_ID'
const OWNER = 'OWNER_EMAIL'
const SITE = 'https://subtleweigh-electric-web.netlify.app'
const ZONE = 'Asia/Kolkata'
const props = PropertiesService.getScriptProperties()

function setup() {
  if (Session.getEffectiveUser().getEmail().toLowerCase() !== OWNER) throw Error('Use the company Drive owner account.')
  for (const [id, name] of [[ENQUIRIES,'Enquiries'],[APPLICATIONS,'Applications']]) {
    const book=SpreadsheetApp.openById(id)
    const tab=book.getSheetByName(name)
    if(!tab || tab.getRange('J1').getValue()!=='Reference')throw Error('Check '+name+' columns')
    book.setSpreadsheetTimeZone(ZONE)
    tab.setFrozenRows(1)
  }
  DriveApp.getFolderById(RESUMES).getName()
  if(!props.getProperty('key'))props.setProperty('key',(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,''))
  const hash=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,props.getProperty('key'))
  console.log('SW_INBOX_SHA256 '+hash.map(n=>(n&255).toString(16).padStart(2,'0')).join(''))
}

function connect() {
  request_('list')
  const installed=ScriptApp.getProjectTriggers().map(t=>t.getHandlerFunction())
  if(!installed.includes('collectForms'))ScriptApp.newTrigger('collectForms').timeBased().everyMinutes(5).create()
  if(!installed.includes('dailySummary'))ScriptApp.newTrigger('dailySummary').timeBased().atHour(18).nearMinute(0).everyDays(1).inTimezone(ZONE).create()
  if(!props.getProperty('since'))props.setProperty('since','1,1')
  collectForms()
}

function request_(action,id){
  const r=UrlFetchApp.fetch(SITE+'/.netlify/functions/collect',{
    method:'post',contentType:'application/json',followRedirects:false,muteHttpExceptions:true,
    headers:{Authorization:'Bearer '+props.getProperty('key')},payload:JSON.stringify({action,id})
  })
  if(r.getResponseCode()!==200)throw Error('Inbox '+action+' failed, HTTP '+r.getResponseCode())
  return JSON.parse(r.getContentText())
}

function collectForms(){
  const lock=LockService.getScriptLock()
  if(!lock.tryLock(1000))return
  try{
    const start=Date.now()
    const {ids}=request_('list')
    let errors=0
    for(const id of ids){
      if(Date.now()-start>225000)break
      try{
        const item=request_('get',id)
        if(!item)continue
        if(item.id!==id)throw Error('Reference mismatch')
        deliver_(item)
        request_('ack',id)
      }catch(e){errors++; console.warn('Delivery incomplete '+id)}
    }
    if(errors)throw Error('One or more items need another attempt.')
    props.deleteProperty('problem')
  }catch(e){
    const since=Number(props.getProperty('problem')||0)
    if(!since)props.setProperty('problem',String(Date.now()))
    else if(Date.now()-since>=12*60000 && Date.now()-Number(props.getProperty('alerted')||0)>6*3600000){
      MailApp.sendEmail(OWNER,'Urgent — website delivery delayed','Website submissions need attention. Check the Website Inbox Apps Script execution log and Netlify service status. Pending submissions will retry.')
      props.setProperty('alerted',String(Date.now()))
    }
    console.warn('Website inbox will retry.')
  }finally{lock.releaseLock()}
}

function deliver_(p){
  const job=p.kind==='application'
  if(!job&&p.kind!=='enquiry')throw Error('Unknown type')
  const book=SpreadsheetApp.openById(job?APPLICATIONS:ENQUIRIES)
  const tab=book.getSheetByName(job?'Applications':'Enquiries')
  const previous=tab.getRange(1,10,tab.getLastRow(),1).createTextFinder(p.id).matchEntireCell(true).findNext()
  const row=previous?previous.getRow():tab.getLastRow()+1
  if(row>tab.getMaxRows())tab.insertRowsAfter(tab.getMaxRows(),100)
  const state=tab.getRange(row,11)
  if(state.getValue()==='Sent')return
  const files=[]
  let folderLink=''
  if(job && p.files.length){
    const root=DriveApp.getFolderById(RESUMES)
    const folders=root.getFoldersByName(p.id)
    const dir=folders.hasNext()?folders.next():root.createFolder(p.id)
    folderLink=dir.getUrl()
    p.files.forEach((f,i)=>{
      const filename=(i+1)+'-'+f.name
      const blob=Utilities.newBlob(Utilities.base64Decode(f.data),f.type,filename)
      if(!dir.getFilesByName(filename).hasNext())dir.createFile(blob)
      files.push(blob)
    })
  }
  const time=Utilities.formatDate(new Date(p.received),ZONE,'yyyy-MM-dd HH:mm:ss')
  const fields=job?[p.name,p.email,p.role,p.category,p.links.join('\n'),p.question,p.story,folderLink]:
    [p.name,p.organisation,p.email,p.phone,p.area,p.location,p.requirements,p.documents]
  if(!previous){
    const values=[time,...fields,p.id,'Pending'].map(s=>/^[\s]*[=+@-]/.test(s)?"'"+s:s)
    tab.getRange(row,1,1,11).setNumberFormat('@').setValues([values]).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP)
    SpreadsheetApp.flush()
  }
  const subject=(job?'Job application — '+p.role:'Project enquiry — '+p.area)+' ['+p.id.slice(0,12)+']'
  const labels=job?['Name','Email','Role','Class','Links','Question','Response','Drive folder']:
    ['Name','Organisation','Email','Phone','Area','Location','Requirements','Documents listed']
  const body=labels.map((label,i)=>fields[i]?label+'\n'+fields[i]+'\n':'').filter(Boolean).join('\n')+'\nReceived '+time+' IST\nReference '+p.id
  const urgent=!job && /\b(urgent|emergency|plant (?:is )?down|production (?:is )?(?:down|stopped)|breakdown|safety hazard|immediate attention)\b/i.test(p.requirements)
  if(state.getValue()!=='Team notified'){
    MailApp.sendEmail({to:job?'jobs@subtleweighelectric.com':'info@subtleweighelectric.com',
      subject:subject.replace(/[\r\n]/g,' '),body,replyTo:p.email,name:'Subtleweigh Electric website',...(files.length?{attachments:files}:{})})
    state.setValue(urgent?'Team notified':'Sent')
    SpreadsheetApp.flush()
  }
  if(urgent){
    MailApp.sendEmail(OWNER,'Urgent — '+subject,body+'\n\n'+book.getUrl())
    state.setValue('Sent')
    SpreadsheetApp.flush()
  }
}

function dailySummary(){
  const lock=LockService.getScriptLock()
  lock.waitLock(60000)
  try{
    const previous=(props.getProperty('since')||'1,1').split(',').map(Number)
    const end=[]
    const sections=[ENQUIRIES,APPLICATIONS].map((id,i)=>{
      const book=SpreadsheetApp.openById(id)
      const tab=book.getSheetByName(i?'Applications':'Enquiries')
      const last=tab.getLastRow()
      end.push(last)
      const count=Math.max(0,last-previous[i])
      const rows=count?tab.getRange(previous[i]+1,1,count,11).getDisplayValues():[]
      const details=rows.slice(0,40).map(r=>[r[1],i?r[3]:r[2],i?r[4]:r[5],r[10]].join(' · ').replace(/[\r\n]/g,' '))
      return [(i?'Applications':'Enquiries')+' — '+count,...details,book.getUrl()].join('\n')
    })
    MailApp.sendEmail(OWNER,'Website summary — '+Utilities.formatDate(new Date(),ZONE,'d MMM yyyy'),sections.join('\n\n'))
    props.setProperty('since',end.join(','))
  }finally{lock.releaseLock()}
}
