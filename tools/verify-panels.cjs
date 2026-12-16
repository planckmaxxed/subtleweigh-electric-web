// Exercise the actual screen transitions. A decoded image can still be covered
// by the full-width text wrapper above it, even with no layout overflow.
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  const base = process.env.BASE || 'http://localhost:4197/';
  let checked = 0;
  try {
    for (const [width,height] of [[1600,847],[1440,900],[820,1040],[390,844]]) {
      const page = await browser.newPage({viewport:{width,height}});
      await page.goto(base+'panels.html?preview=dark');
      await page.evaluate(()=>document.fonts.ready);
      for (const theme of ['dark','light','contrast']) {
        if (theme!=='dark') {
          await page.locator('.site-theme-switch').click();
          await page.locator('#sw-palette [data-theme='+theme+']').click();
        }
        await page.waitForTimeout(350);
        if (process.env.CAPTURE && [1440,390].includes(width)) {
          await page.screenshot({path:'review/images/panels-'+theme+(width===390?'-mobile':'')+'.jpg',quality:84});
        }
        for (const id of ['pcc','mcc','apfc','vfd']) {
          const panel = page.locator('#'+id);
          await panel.locator('.panel-image').evaluate(async img=>{img.loading='eager';await img.decode()});
          for (const step of ['intro','details','operation']) {
            const result = await panel.evaluate((el,step)=>{
              if (innerWidth>760) el.querySelector('[data-step="'+step+'"]').click();
              const img = el.querySelector('.panel-image');
              const copy = getComputedStyle(el.querySelector('.panel-content'));
              const active = el.querySelector('[data-reading-step="'+step+'"]');
              return {
                theme:document.documentElement.dataset.theme,
                decoded:img.naturalWidth>0 && img.offsetWidth>0 && img.offsetHeight>0,
                visible:active.offsetHeight>0,
                filter:getComputedStyle(img).filter, mask:getComputedStyle(img).maskImage,
                clip:getComputedStyle(img).clipPath,
                bg:copy.backgroundColor, overlay:copy.backgroundImage, fit:getComputedStyle(img).objectFit
              };
            },step);
            const context = [width,theme,id,step].join(' ');
            assert.equal(result.theme,theme,context);
            assert.ok(result.decoded && result.visible,context);
            assert.equal(result.bg,'rgba(0, 0, 0, 0)',context);
            assert.equal(result.overlay,'none',context);
            assert.equal(result.filter,'none',context);
            assert.equal(result.fit,'contain',context);
            if (theme==='light') {
              assert.equal(result.mask,'none',context);
              assert.ok(result.clip.includes('#'+id+'-outline'),context);
            } else {
              // These themes retain the photographed rim light and floor reflection.
              assert.equal(result.clip,'none',context);
              assert.equal(result.mask.match(/linear-gradient/g)?.length,2,context);
            }
            checked++;
          }
        }
        // Return the review captures to the opening view.
        if (width>760) await page.locator('#pcc [data-step=intro]').evaluate(a=>a.click());
      }
      await page.close();
    }
    console.log(checked+' panel views passed');
  } finally { await browser.close(); }
})();
