// Search and Documents share one local index. Load the PDF and ZIP engines only on demand.
(() => {
  const {entries,docs} = window.siteLibrary;
  const $ = s => document.querySelector(s);
  const page = location.pathname.split('/').pop() || 'index.html';
  const input = $('#sw-search-input'), files = $('#doc-input');
  const results = $('#search-results'), cards = $('#doc-results');
  const panel = $('#sw-panel');
  const button = (label,fn) => {
    const b = el('button',label);
    b.type = 'button'; b.addEventListener('click',fn); return b;
  };
  function el(tag,text='',cls='') {
    const e=document.createElement(tag);
    e.textContent=text;
    if (cls) e.className=cls;
    return e;
  }
  function link(text,href) {
    const a=el('a',text); a.href=href; return a;
  }
  function read(key) {
    try { return JSON.parse(sessionStorage.getItem(key)) || []; } catch { return []; }
  }
  function save(key,list) {
    try { sessionStorage.setItem(key,JSON.stringify(list)); } catch {}
  }
  const pack = new Set(read('sw-pack').filter(id=>docs.some(d=>d.id===id)));
  let recent=read('sw-recent');
  function remember(id) {
    recent=[id,...recent.filter(i=>i!==id)].slice(0,5);
    save('sw-recent',recent);
  }
  function norm(s) {
    return s.toLowerCase().replace(/(\bws|\bswc|\bdas)[ -]+(?=\d)/g,'$1')
      .replace(/artu[ -]*k/g,'artuk').replace(/i[ /]o\b/g,'io').replace(/weigh[ -]feeder/g,'weighfeeder')
      .replace(/synchroniz/g,'synchronis').replace(/authoriz/g,'authoris').replace(/center/g,'centre')
      .replace(/\b(?:weiging|weighingg|weighin|weighng)\b/g,'weighing')
      .replace(/\b(?:jobs?|vacancies)\b/g,'careers').replace(/\b(?:datasheets?)\b/g,'specifications')
      .replace(/catalog\b/g,'catalogue').replace(/bus[ -]bar/g,'busbar').replace(/pelletiz/g,'pelletis')
      .replace(/[^a-z0-9]+/g,' ').trim();
  }
  function nearby(a,b) {
    if (a.length<5 || Math.abs(a.length-b.length)>1 || /\d/.test(a)) return false;
    let i=0;
    while (a[i]===b[i] && i<a.length) i++;
    if (a.length!==b.length) return a.length>b.length ? a.slice(i+1)===b.slice(i) : a.slice(i)===b.slice(i+1);
    return a.slice(i+1)===b.slice(i+1) ||
      (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
  }
  const source = [...entries, ...docs.map(d=>({doc:d,title:d.title,desc:d.area+' · '+d.format,
    terms:d.terms+' download '+Object.values(d.topics).join(' '),group:'Documents'}))];
  source.forEach(row=>{
    row.key=norm(row.title);
    row.words=norm([row.title,row.terms,row.desc,row.group].join(' '));
    row.pages=row.doc?.text.map((t,i)=>norm((row.doc.topics[i+1]||'')+' '+t)) || [];
  });
  function match(row,q) {
    if (!q) return {...row,score:0};
    const tokens=q.split(' ');
    let rank=0;
    const missing=[];
    for (const token of tokens) {
      const has=(text)=>token.length>3 ? text.includes(token) : (' '+text+' ').includes(' '+token+' ');
      if (has(row.key)) rank+=15;
      else if (has(row.words)) rank+=5;
      else missing.push(token);
    }
    let number=1;
    if (row.doc) {
      const relevant=tokens.filter(w=>!['download','pdf','catalogue','documents','brochure','pptx'].includes(w));
      let best=0;
      row.pages.forEach((text,i)=>{
        if (!missing.every(w=>(' '+text+' ').includes(' '+w+' '))) return;
        const topic=norm(row.doc.topics[i+1]||'');
        const weight=relevant.reduce((s,w)=>s+(topic.includes(w)?4:text.includes(w)?1:0),0);
        if (weight>best) { best=weight;number=i+1; }
      });
      if (missing.length && !best) return null;
      if (!missing.length && (!row.doc.topics[number] || row.key===q)) number=1;
      rank+=Math.min(best,4);
    } else if (missing.length) {
      if (!missing.every(t=>row.words.split(' ').some(w=>nearby(t,w)))) return null;
      rank-=4;
    }
    if (row.key===q || row.href===q+'.html') rank+=50;
    if (row.words.includes(q)) rank+=4;
    if (row.key.startsWith(q)) rank+=14;
    if (row.group==='Products') rank+=3;
    return {...row,score:rank,number};
  }
  function filters(root,values,render) {
    let current='All';
    for (const value of values) {
      const b=button(value,()=>{
        current=value;
        for (const item of root.children) item.setAttribute('aria-pressed',String(item===b));
        render();
      });
      b.setAttribute('aria-pressed',String(value===current)); root.append(b);
    }
    return ()=>current;
  }
  const category=filters($('#search-filters'),['All','Products','Technical','Applications','Documents','Projects','Company','Contact'],search);
  const discipline=filters($('#doc-filters'),['All','Company','Power','Weighing','Certificates','Recent','Project pack'],documents);
  const popular=['ws400.html','artuk.html','industries.html#water','panels.html','profile','lt','contact.html','careers.html'];
  function search() {
    const q=norm(input.value),group=category();
    const usePopular=!q && group==='All';
    const rows=source.filter(r=>group==='All'||r.group===group).map(r=>match(r,q)).filter(Boolean);
    const ordered=usePopular ? popular.map(key=>rows.find(r=>r.href===key||r.doc?.id===key)).filter(Boolean)
                             : rows.sort((a,b)=>b.score-a.score);
    results.replaceChildren();
    $('#search-status').textContent=usePopular?'Popular destinations':ordered.length+' result'+(ordered.length===1?'':'s');
    if (!ordered.length) {
      results.append(el('p','Try a model number or a shorter search.'),link('Ask our engineering team','contact.html'));
    }
    for (const row of ordered) {
      const {doc,number}=row;
      const item=doc?button('',()=>preview(doc,number)):link('',row.href);
      item.className='lib-hit';
      const topic=doc?.topics[number];
      item.append(el('small',row.group+(row.href===page?' · Here':'')),el('strong',row.title),
        el('span',doc ? row.desc+(number>1?' · p. '+number+(topic?' · '+topic:''):'') : row.desc));
      results.append(item);
    }
  }
  input.addEventListener('input',search);
  $('#sw-search').addEventListener('keydown',e=>{
    const items=[...results.querySelectorAll('.lib-hit')];
    if (!items.length || (e.target!==input && !items.includes(e.target))) return;
    if (e.key==='Enter' && e.target===input) {e.preventDefault();items[0].click();}
    if (e.key==='ArrowDown'||e.key==='ArrowUp') {
      e.preventDefault(); e.stopPropagation();
      const i=items.indexOf(e.target);
      const next=e.key==='ArrowDown'?items[i+1]:i===-1?items.at(-1):items[i-1];
      (next||input).focus();
    }
  });
  function size(bytes) {
    return bytes<1048576?Math.round(bytes/1024)+' KB':(bytes/1048576).toFixed(1)+' MB';
  }
  function metadata(d) {
    const parts=[d.format,size(d.size)];
    if (d.pages) parts.push(d.pages+(d.format==='PPTX'?' slides':d.pages===1?' page':' pages'));
    if (d.id==='lt') parts.push('2026');
    if (d.dates) {
      const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'});
      const dates=d.dates.map(s=>new Date(s+'T12:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}));
      parts.push((today>d.dates[1]?'Expired · ':today<d.dates[0]?'Upcoming · ':'')+dates.join(' – '));
    }
    return parts.join(' · ');
  }
  function contextual(d) {
    if (d.related.split('#')[0]===page) return 10;
    if (['panels.html','power.html','artuk.html'].includes(page)&&d.area==='Power') return 9;
    if (page==='weighing.html' && d.area==='Weighing') return 8;
    if (page==='ws400.html' && ['components','models','slides'].includes(d.id)) return 7;
    return 0;
  }
  function download(d) {
    const a=link('Download',d.url);
    a.download=''; a.addEventListener('click',()=>remember(d.id)); return a;
  }
  function share(d,n) {
    const b=button('Copy link',async()=>{
      const url=new URL('resources.html',location.href);
      url.searchParams.set('doc',d.id);
      if (n()>1) url.searchParams.set('page',n());
      try { await navigator.clipboard.writeText(url.href); b.textContent='Copied'; setTimeout(()=>b.textContent='Copy link',1800); }
      catch { window.prompt('Copy document link',url.href); }
    });
    return b;
  }
  function documents() {
    const q=norm(files.value),format=$('#doc-format').value,area=discipline();
    const rows=source.filter(({doc:d})=>d && (!format||format===d.format) &&
      (area==='All'||area===d.area||(area==='Recent'&&recent.includes(d.id))||(area==='Project pack'&&pack.has(d.id))))
      .map(r=>match(r,q)).filter(Boolean);
    rows.sort((a,b)=>b.score-a.score || (area==='Recent'?recent.indexOf(a.doc.id)-recent.indexOf(b.doc.id):contextual(b.doc)-contextual(a.doc)));
    cards.replaceChildren();
    if (!rows.length) cards.append(el('p',area==='Recent'&&!recent.length?'Files you preview or download will appear here.':
      area==='Project pack'&&!pack.size?'Select files under All to build a project pack.':'No files match. Try another topic or format.'));
    for (const {doc:d,number=1} of rows) {
      const card=el('div','','lib-card');
      const check=el('input'); check.type='checkbox';check.checked=pack.has(d.id);
      check.setAttribute('aria-label','Include '+d.title+' in project pack');
      check.addEventListener('change',()=>{
        if (check.checked) pack.add(d.id); else pack.delete(d.id);
        save('sw-pack',[...pack]);
        if(area==='Project pack') documents(); else updatePack();
      });
      const box=el('div','','doc-info'),actions=el('div','','doc-actions');
      const open=button(d.title,()=>preview(d,number));open.className='doc-name';
      box.append(el('small',d.area),open,el('p',metadata(d)));
      if (number>1) box.append(el('p','Page '+number+(d.topics[number]?' · '+d.topics[number]:'')));
      actions.append(button('Preview',()=>preview(d,number)),download(d),share(d,()=>number),link('Related page',d.related));
      box.append(actions);card.append(check,box);
      if (['profile','lt'].includes(d.id)) {
        const img=el('img');img.alt='';img.src='assets/site/profile/'+(d.id==='lt'?'lt-panel-catalogue':'company-profile')+'.jpg';
        card.append(img);
      }
      cards.append(card);
    }
    updatePack();
  }
  const exportPack=$('#export-pack'),clear=$('#clear-pack');
  function updatePack() {
    const total=docs.filter(d=>pack.has(d.id)).reduce((sum,d)=>sum+d.size,0);
    const count=cards.querySelectorAll('.lib-card').length;
    $('#doc-status').textContent=count+' file'+(count===1?'':'s')+(pack.size?' · '+pack.size+' selected · '+size(total):' · Select files for a ZIP');
    exportPack.disabled=!pack.size||busy;
    clear.hidden=!pack.size;
  }
  let busy=false;
  clear.onclick=()=>{pack.clear();save('sw-pack',[]);documents();};
  exportPack.onclick=async()=>{
    const selected=docs.filter(d=>pack.has(d.id));
    busy=true;updatePack();exportPack.textContent='Preparing…';
    try {
      await import('./vendor/library/jszip.min.js');
      const zip=new window.JSZip();
      // Keep the selected originals byte-for-byte intact, including signed files.
      const contents=selected.map(d=>{
        const name=d.url.split('/').pop();
        const row=el('li'),a=link(d.title,name);
        row.append(a,el('small',d.format+' · '+size(d.size)+' · '+name));
        return row.outerHTML;
      }).join('');
      zip.file('00-Contents.html',`<!doctype html><html lang="en"><meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1"><title>Subtleweigh Electric | Project pack</title>
        <style>body{background:#090c16;color:white;font:16px/1.6 Arial,sans-serif;max-width:48rem;margin:5vh auto;padding:4vw}
        header{color:#a3c7ff;border-left:4px solid #ff4075;padding-left:1em;letter-spacing:.15em}
        h1{font-weight:400;font-size:2.6rem}ol{padding:0;list-style:none}li{border-top:1px solid #566480;padding:1em 0}
        a{color:inherit;font-size:1.2rem;text-underline-offset:4px}small{display:block;color:#a3c7ff;overflow-wrap:anywhere}
        @media print{body,header,small{background:white;color:#102345}li{break-inside:avoid}}</style>
        <header>SUBTLEWEIGH ELECTRIC</header><h1>Project pack</h1><ol>${contents}</ol></html>`);
      for (const d of selected) {
        const response=await fetch(d.url);
        if (!response.ok) throw Error('File unavailable');
        zip.file(d.url.split('/').pop(),await response.arrayBuffer());
      }
      const url=URL.createObjectURL(await zip.generateAsync({type:'blob',streamFiles:true}));
      const a=link('',url);a.download='Subtleweigh-project-pack.zip';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      selected.forEach(d=>remember(d.id));
    } catch { $('#doc-status').textContent='Could not build the ZIP. Download individual files or retry.'; }
    finally { busy=false;exportPack.disabled=!pack.size;exportPack.textContent='Download pack'; }
  };
  files.addEventListener('input',documents);
  $('#doc-format').addEventListener('change',documents);
  window.openLibrary=key=>{
    if (key==='search') { search();input.focus(); }
    else { documents(); files.focus(); }
    panel.scrollTop=0;
  };
  function show(dialog) {
    dialog.showModal();dialog.scrollTop=0;
    dialog.onclick=e=>{if(e.target===dialog||e.target.closest('[data-dismiss]')) dialog.close();};
  }
  document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>show($('#guide-'+b.dataset.guide)));
  async function preview(d,start=1) {
    remember(d.id);
    const dialog=el('dialog','','lib-dialog reader');
    dialog.setAttribute('aria-label',d.title);
    const bar=el('div','','lib-bar'),tools=el('div','','lib-controls'),body=el('div','','lib-page');
    const status=el('span');status.setAttribute('role','status');
    let pdf,task,renderTask,number=Math.max(1,Math.min(d.pages,Number.parseInt(start,10)||1)),zoom=1,revision=0;
    bar.append(el('strong',d.title),button('Close ×',()=>dialog.close()));
    const previous=button('Previous',()=>{number--;render();});
    const next=button('Next',()=>{number++;render();});
    const position=el('select');position.setAttribute('aria-label','Go to page');
    for(let i=1;i<=d.pages;i++) position.add(new Option('',i));
    position.onchange=()=>{number=Number(position.value);render();};
    previous.setAttribute('aria-label','Previous');next.setAttribute('aria-label','Next');
    if(d.pages>1) tools.append(previous,position,next);
    let fit=d.format==='PPTX'?'page':'width';
    const adjust=delta=>{zoom=Math.max(.25,Math.min(4,zoom+delta));fit='custom';render(true);};
    const out=button('−',()=>adjust(-.25)),into=button('+',()=>adjust(.25));
    const scaleLabel=el('output','','reader-scale');
    const fitButton=button('Fit page',()=>{fit=fit==='width'?'page':'width';render();});
    const expand=button('Expand',()=>{
      const wide=dialog.classList.toggle('expanded');
      expand.textContent=wide?'Restore':'Expand';
      expand.setAttribute('aria-pressed',String(wide));
      render(true);
    });
    bar.insertBefore(expand,bar.lastChild);
    body.tabIndex=0;
    body.setAttribute('aria-label','Document page');
    body.addEventListener('dblclick',event=>{
      if(!event.target.matches('canvas,img'))return;
      const bounds=event.target.getBoundingClientRect();
      const point=[(event.clientX-bounds.left)/bounds.width,(event.clientY-bounds.top)/bounds.height];
      fit=zoom>1?'width':'custom';zoom=2;render(true,point);
    });
    out.setAttribute('aria-label','Zoom out'); into.setAttribute('aria-label','Zoom in');
    const original=link('Open file',d.url);original.target='_blank';original.rel='noopener';
    tools.append(out,scaleLabel,into,fitButton);
    const actions=el('div','','lib-controls reader-actions');
    actions.append(download(d),share(d,()=>number),original,status);
    dialog.append(bar,tools,body,actions); document.body.append(dialog);show(dialog);
    const compact=matchMedia('(max-width:650px), (max-height:510px)');
    function labelPages() {
      [...position.options].forEach((o,i)=>{
        const topic=d.topics[i+1];
        o.title=topic||'';
        o.text=(i+1)+' / '+d.pages+(topic&&!compact.matches?' · '+topic:'');
      });
    }
    labelPages();
    let resizeTimer;
    const resize=()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{labelPages();render();},150);};
    window.addEventListener('resize',resize);
    dialog.onclose=()=>{
      clearTimeout(resizeTimer);window.removeEventListener('resize',resize);
      revision++;renderTask?.cancel();task?.destroy();dialog.remove();
      if (new URLSearchParams(location.search).get('doc')===d.id) {
        const url=new URL(location.href);url.searchParams.delete('doc');url.searchParams.delete('page');history.replaceState(null,'',url);
      }
    };
    async function render(hold=false,point) {
      const seq=++revision;
      const center=point||[(body.scrollLeft+body.clientWidth/2)/body.scrollWidth,
                    (body.scrollTop+body.clientHeight/2)/body.scrollHeight];
      renderTask?.cancel();
      position.value=number;
      if(d.format==='PDF') original.href=d.url+'#page='+number;
      previous.disabled=number<=1;next.disabled=number>=d.pages;
      if(d.pages&&!pdf){status.textContent='Loading…';return;}
      try {
        let image,page;
        if(d.pages) page=await pdf.getPage(number);
        else {
          image=new Image();image.alt=d.title;image.src=d.url;
          await image.decode();
        }
        if(seq!==revision)return;
        const native=page?page.getViewport({scale:1}):{width:image.naturalWidth,height:image.naturalHeight};
        const inset=2*parseFloat(getComputedStyle(body).paddingLeft);
        const space=body.clientWidth-inset;
        if(fit==='page')zoom=Math.min(1,(body.clientHeight-inset)*native.width/native.height/space);
        if(fit==='width')zoom=1;
        const width=Math.floor(space*zoom);
        const scale=width/native.width;
        scaleLabel.textContent=Math.round(zoom*100)+'%';
        fitButton.textContent=fit==='width'?'Fit page':'Fit width';
        out.disabled=zoom<=.25;into.disabled=zoom>=4;
        const display=item=>{
          item.style.width=width+'px';
          body.replaceChildren(item);
          body.scrollLeft=hold?center[0]*body.scrollWidth-body.clientWidth/2:0;
          body.scrollTop=hold?center[1]*body.scrollHeight-body.clientHeight/2:0;
          status.textContent=d.format==='PPTX'?'Static preview':'';
        };
        if(image){display(image);return;}
        const density=Math.min(2,devicePixelRatio,Math.sqrt(15000000*native.width/native.height)/width);
        const viewport=page.getViewport({scale:scale*density});
        const canvas=el('canvas');canvas.width=viewport.width;canvas.height=viewport.height;
        canvas.style.width=width+'px';canvas.setAttribute('aria-label',d.title+', page '+number);

        renderTask=page.render({canvasContext:canvas.getContext('2d'),viewport});
        await renderTask.promise;
        if(seq===revision) display(canvas);
      } catch { if(seq===revision){body.replaceChildren();status.textContent='Preview unavailable. Open the original file.';} }
    }
    render();
    if(!d.pages)return;
    try {
      const engine=await import('./vendor/library/pdf.min.mjs');
      if(!dialog.open)return;
      engine.GlobalWorkerOptions.workerSrc=new URL('vendor/library/pdf.worker.min.mjs',document.baseURI).href;
      task=engine.getDocument({url:d.preview,isEvalSupported:false,useSystemFonts:true});
      pdf=await task.promise;
      if(dialog.open) render();
    } catch { status.textContent='Preview unavailable. Open the original file.'; }
  }
  const params=new URLSearchParams(location.search),requested=docs.find(d=>d.id===params.get('doc'));
  if(requested) preview(requested,params.get('page'));
})();
