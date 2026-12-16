const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs');
const base=process.env.BASE || 'http://localhost:4197/';
const cases=fs.readdirSync('dist').filter(f=>f.endsWith('.html'));
(async()=>{
 const browser=await chromium.launch();
 const results=[],issues=[];
 try {
  await Promise.all([0,1,2].map(async()=>{
   const page=await browser.newPage({viewport:{width:1600,height:847}});
   page.on('pageerror', e=>issues.push([page.url(),e.message]));
   while (cases.length) {
    const file=cases.shift();
    if (file==='fun.html') {
      // Tour gestures belong to the embedded app. Check only its container.
      await page.route('**/fun/plant.html',r=>r.fulfill({body:'',contentType:'text/html'}));
    }
    await page.goto(base+file,{waitUntil:'load'});
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(310);
    const snap=await page.locator('.snap-dots,.x2').count();
    const name=file.replace('.html','');
    await page.mouse.move(1130,450);
    if (!snap) {
     const max=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
     if (max>1) {
      await page.mouse.wheel(0,100);
      await page.waitForFunction(()=>scrollY>0,null,{timeout:1500})
        .catch(()=>issues.push([name,'native scroll']));
     }
     results.push({name,mode:max>1?'ordinary page scroll':'single screen'});
     continue;
    }
    const measure=()=>page.evaluate(()=>{
     const head=document.querySelector('.route-nav').getBoundingClientRect().bottom;
     const blocks=[...document.querySelectorAll('main>section,main>.snap-screen,main>.x-close')].filter(s=>s.offsetHeight);
     const seq=blocks.flatMap((s,i)=>{
      const steps=[...s.querySelectorAll(':scope>.panel-content>[data-reading-step]')];
      const rect=s.getBoundingClientRect();
      const y=Math.max(0,rect.top+scrollY-head);
      if(steps.length)return steps.map((el,k)=>({y,k,i}));
      const end=rect.bottom+scrollY-innerHeight;
      if(end-y>parseFloat(getComputedStyle(s).paddingBottom)*parseFloat(getComputedStyle(document.documentElement).zoom)+4)return [{i,y},{i,y:end}];
      return [{i,y}];
     });
     return {seq,y:scrollY,ks:blocks.map(el=>Number(el.dataset.k))};
    });
    const start=await measure();
    let moves=0;
    for(const dir of [1,-1]){
     const order=dir>0?start.seq:[...start.seq].reverse();
     for(const expected of order.slice(1)){
      await page.mouse.wheel(0,dir*100);
      await page.waitForTimeout(415);
      const actual=await measure();
      if(Math.abs(actual.y-expected.y)>5 || (expected.k!=null && actual.ks[expected.i]!==expected.k)){
       issues.push([name,dir,expected,actual.y,actual.ks[expected.i]]);
       break;
      }
      moves++;
     }
    }
    results.push({name,mode:'section scroll',moves,expected:2*(start.seq.length-1)});
    console.log(name,moves,issues.length);
   }
  }));
 } finally {await browser.close()}
 fs.writeFileSync('review/scroll.json',JSON.stringify({results,issues},null,2));
 console.log(results.length,'pages',JSON.stringify(issues));if(issues.length)process.exitCode=1;
})();
