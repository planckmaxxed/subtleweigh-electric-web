const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),fs=require('fs');
(async()=>{
 const base=process.env.BASE||'http://localhost:4197/';
 const b=await chromium.launch({args:['--no-sandbox']});
 const files=fs.readdirSync('dist').filter(x=>x.endsWith('.html')).sort((a,b)=>(a=='fun.html')-(b=='fun.html'));
 const results=[], issues=[], logoChecks=[];
 const report=()=>fs.writeFileSync('review/checks.json',JSON.stringify({results,issues,logoChecks},null,1));
 try{
 await Promise.all([1,2,3].map(async()=>{
  const page=await b.newPage();page.setDefaultTimeout(6500);
  page.on('pageerror',err=>issues.push([page.url(),'js',err.message]));
  page.on('response',res=>{if(res.status()>=400)issues.push([page.url(),res.url(),res.status()])});
  while(files.length){
   const file=files.shift(),name=file.split('.')[0],tour=name==='fun';
   if (process.env.ONLY&&!process.env.ONLY.split(',').includes(name))continue;
   try{
    page.setDefaultTimeout(tour?50000:6500);
    // The heavy 3D tour is captured separately at full speed. Freeze its
    // inner rendering loop for host-page header and picker layout tests.
    if (tour) await page.addInitScript(()=>{if(window!==window.top)window.requestAnimationFrame=()=>0});
    await page.setViewportSize({width:1440,height:900});
    await page.goto(base+file+'?preview=dark',{waitUntil:'domcontentloaded'});
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(tour?1200:450);
    const local=await page.evaluate(()=>document.documentElement.dataset.logoDefault);
    for(const [width,height] of [[1440,900],[820,1040],[390,844]]){
     await page.setViewportSize({width,height});
     for(const mode of ['dark','light','contrast']){
      if(await page.evaluate(()=>document.documentElement.dataset.theme)!==mode){
       await page.locator('.site-theme-switch').click();
       await page.locator('#sw-palette [data-theme='+mode+']').click();
      }
      await page.waitForTimeout(285);
      const data=await page.evaluate(()=>{
       const q=sel=>document.querySelector(sel);
       const g=el=>el.getBoundingClientRect();
       const root=document.documentElement;
       const ctas=[...document.querySelectorAll('.sw-contact,.button.primary,.button.outline,.au-primary,.ak-primary,.j-primary,.wc-primary,.panel-enquire')].filter(el=>el.offsetWidth);
       return {theme:root.dataset.theme,logo:Number(q('.sw-browse span').textContent),overflow:root.scrollWidth-innerWidth,nav:Math.ceil(g(q('.sw-tools')).right-innerWidth),rounded:ctas.filter(el=>getComputedStyle(el).borderRadius!=='0px').length,broken:[...document.images].filter(el=>el.complete&&el.currentSrc&&!el.naturalWidth).map(el=>el.currentSrc),lightMismatch:[...document.images].filter(el=>el.src.includes('/assets/')&&el.src.includes('/assets/light/')!==root.classList.contains('light')).length};
      });
      results.push({name,width,mode,...data});
      if (data.theme!==mode||data.overflow>1||data.nav>1||data.rounded||data.broken.length||data.lightMismatch||data.logo!==+local) issues.push([name,width,mode,data]);
      if(!tour && (width===1440 || width===390))await page.screenshot({path:'review/images/'+name+'-'+mode+(width===390?'-mobile':'')+'.jpg',quality:84});
     }
    }
    await page.setViewportSize({width:1440,height:900});
    for(const id of [1,5,10,12,14,25]){
     const item=await page.evaluate(id=>{
       document.querySelector('.sw-browse').click();
       const grid=document.querySelector('.sw-choices');
       const active=grid.querySelector('button[data-logo="'+id+'"]');
       const ok=grid.children.length===6 && active.querySelector('svg').getBoundingClientRect().width>0;
       active.click();
       return ok&&Number(document.querySelector('.sw-browse span').textContent)===id&&!!document.querySelector('.sw-mark-slot svg');
     },id);
     if(!item)issues.push([name,id,'logo']);
     logoChecks.push({name,id,ok:item});
     await page.waitForTimeout(35);
    }
    report();console.log('Done',name,results.length,issues.length);
   }catch(e){console.log(file,e.message.slice(0,250));issues.push([name,e.message.slice(0,250)]); report()}
  }
 }));
 }finally{await b.close();report()}
 console.log('Issues',JSON.stringify(issues).slice(0,900))
})()
