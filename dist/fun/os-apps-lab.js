// A four-function desk calculator. Immediate execution matches the hardware.
export function calculator(body) {
  const keys=['AC','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='];
  const labels={'AC':'All clear','⌫':'Backspace','±':'Change sign','÷':'Divide','×':'Multiply','−':'Subtract','+':'Add','=':'Equals','%':'Percent','.':'Decimal point'};
  body.innerHTML=`<div class="oa-calc">
    <div class="oa-lcd"><div></div><output>0</output></div>
    ${keys.map(k=>`<button data-key="${k}" ${labels[k]?'aria-label="'+labels[k]+'"':''}>${k}</button>`).join('')}
    </div>`;
  const lcd=body.querySelector('.oa-lcd'),box=lcd.querySelector('output');
  const root=body.querySelector('.oa-calc');
  let number='0', prev, op='', replace=true, last='', value=0;
  function display(n) {
    return Number.isFinite(n)?String(Number(n.toPrecision(12))):'Error';
  }
  function apply(a,k,b) {
    switch(k) {
      case '+':return a+b;
      case '−':return a-b;
      case '÷':return a/b;
      case '×':return a*b;
    }
  }
  function press(key) {
    if(key==='AC'||number==='Error') {
      number='0'; prev=null;op='';replace=true;last='';value=0;
    }
    if(/^[0-9.]$/.test(key)) {
      if(replace) {number='0';replace=false;last='';}
      if(key==='.') {
        if(!number.includes('.')&&!number.includes('e')) number+='.';
      } else if(number==='0'||number==='-0') number=number.replace('0',key);
      else if(number.replace(/\D/g,'').length<12&&!number.includes('e')) number+=key;
    } else if(key==='⌫') {
      if(!replace&&!number.includes('e')) number=number.slice(0,-1).replace(/^-?$/,'0');
    } else if(key==='±') {
      if(replace&&op) number='0';
      number=number.startsWith('-')?number.slice(1):'-'+number;
      replace=false;
    } else if(key==='%') {
      number=display(Number(number)*(['+','−'].includes(op)?prev:1)/100);
      replace=false;
    } else if(key==='='&&(op||last)) {
      if(op) {last=op;value=Number(number);}
      number=display(apply(op?prev:Number(number),last,value));
      replace=true;
      op='';
    } else if(['+','−','×','÷'].includes(key)) {
      if(op&&!replace) number=display(apply(prev,op,Number(number)));
      prev=Number(number);op=key;replace=true;
    }
    box.textContent=number;
    box.style.fontSize=number.length>14?'17px':number.length>10?'21px':'30px';
    lcd.firstElementChild.textContent=number==='Error'?'Invalid operation':op?prev+' '+op:last&&replace?'=':'';
  }
  root.onclick=e=>{if(e.target.dataset.key) press(e.target.dataset.key);};
  const win=body.closest('.os-window')||body;
  function onKey(e) {
    if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing) return;
    if(e.key==='Enter'&&e.target.matches('button')) return;
    const key=({Enter:'=',Backspace:'⌫',Delete:'AC','-':'−','*':'×','/':'÷',',':'.',c:'AC',C:'AC'})[e.key]??e.key;
    if(keys.includes(key)) {
      e.preventDefault();
      if(root.contains(e.target)) win.focus({preventScroll:true});
      press(key);
      const target=root.querySelector('[data-key="'+key+'"]');
      if(!body.closest('.os-static')&&!matchMedia('(prefers-reduced-motion: reduce)').matches) target.animate([{transform:'translateY(2px)'},{transform:'none'}],110);
    }
  }
  win.addEventListener('keydown',onKey);
  return ()=>win.removeEventListener('keydown',onKey);
}

const palettes=[
  ['Lagoon',[0x0b123a,0x3858bc,0x28d1e8,0xfff9dc,0xff984a,0xe24481,0x571c6e,0x0b123a]],
  ['Sunset',[0x200e38,0x932d73,0xff7860,0xffffa4,0xf2973b,0x73125b,0x200e38]],
  ['Phosphor',[0x09192b,0x008464,0x5cffaa,0xfbff98,0x0fef94,0x13416e,0x09192b]]
];

export function fractals(body) {
  body.innerHTML=`<div class="oa-fractal">
    <div class="oa-scale"><strong>Mandelbrot set</strong><output>1×</output></div>
    <canvas width="504" height="296" tabindex="0" aria-label="Mandelbrot set. Select a point to zoom in. Arrow keys move the view, plus and minus zoom."></canvas>
    <div class="oa-zoom">
      <button data-op="out" aria-label="Zoom out">−</button><button data-op="in" aria-label="Zoom in">+</button>
      <button data-op="palette">Lagoon</button><button data-op="reset">Reset</button>
    </div>
    <div class="oa-tip">Tap a point to zoom in. Use the arrow keys to move.</div>
    </div>`;
  const canvas=body.querySelector('canvas');
  const w=canvas.width,h=canvas.height;
  const ctx=canvas.getContext('2d');
  const image=ctx.createImageData(w,h);
  const pixels=image.data;
  const output=body.querySelector('output');
  const colours=body.querySelector('[data-op=palette]');
  const limit=2**28;
  let cx=-.65,cy=0,zoom=1,palette=0,frame;
  function draw() {
    cancelAnimationFrame(frame);
    output.textContent=zoom.toLocaleString()+'×';
    body.querySelector('[data-op=out]').disabled=zoom===1;
    body.querySelector('[data-op=in]').disabled=zoom===limit;
    canvas.style.cursor=zoom===limit?'crosshair':'zoom-in';
    const [name,swatches]=palettes[palette];
    colours.textContent=name;
    colours.title='Change palette · '+name;
    const scale=3.6/(zoom*w),max=70+Math.log2(zoom)*10;
    const gradient=Array.from({length:max},(_,i)=>{
      const at=(i-1+28)%28/28*(swatches.length-1);
      const a=swatches[Math.floor(at)],b=swatches[Math.ceil(at)];
      return [16,8,0].map(shift=>{
        const channel=a>>shift&255;
        return channel+((b>>shift&255)-channel)*(at%1);
      });
    });
    gradient.push([6,7,25]);
    // Work one small strip at a time to keep the taskbar and zoom controls responsive.
    let row=0;
    function strip() {
      const start=performance.now(),first=row;
      do {
        const y=cy+(row-h/2)*scale;
        for(let x=0;x<w;x++) {
          const r=cx+(x-w/2)*scale;
          const q=(r-.25)**2+y*y;
          let n=0,re=0,im=0;
          // Points in the main cardioid or period-two bulb never escape.
          if(q*(q+r-.25)<=.25*y*y||(r+1)**2+y*y<=.0625) n=max;
          while(n<max&&re*re+im*im<=4) {
            const temp=re*re-im*im+r;
            im=2*re*im+y;re=temp;n++;
          }
          const i=(row*w+x)*4,col=gradient[n];
          pixels[i]=col[0];pixels[i+1]=col[1];pixels[i+2]=col[2];pixels[i+3]=255;
        }
        row++;
      } while(row<h&&performance.now()-start<7);
      ctx.putImageData(image,0,0,0,first,w,row-first);
      if(row<h) frame=requestAnimationFrame(strip);
    }
    frame=requestAnimationFrame(strip);
  }
  function move(op,x=0,y=0) {
    if(op==='reset') {cx=-.65;cy=0;zoom=1;}
    if(op==='palette') palette=(palette+1)%palettes.length;
    cx+=x*3.6/zoom;
    cy+=y*3.6/zoom;
    if(op==='in') zoom=Math.min(limit,zoom*2);
    if(op==='out') zoom=Math.max(1,zoom/2);
    draw();
  }
  canvas.onclick=event=>{
    const box=canvas.getBoundingClientRect();
    move('in',(event.clientX-box.left-box.width/2)/box.width,(event.clientY-box.top-box.height/2)/box.width);
    canvas.focus({preventScroll:true});
  };
  const win=body.closest('.os-window')||body;
  function onKey(e) {
    if(e.ctrlKey||e.metaKey||e.altKey||(e.key==='Enter'&&e.target!==canvas)) return;
    const args=({ArrowLeft:['pan',-.16,0],ArrowRight:['pan',.16,0],ArrowUp:['pan',0,-.16],ArrowDown:['pan',0,.16],'+':['in'],'=':['in'],'-':['out'],Enter:['in']})[e.key];
    if(args) {e.preventDefault();move(...args);}
  }
  win.addEventListener('keydown',onKey);
  body.querySelector('.oa-zoom').onclick=e=>{if(e.target.dataset.op) move(e.target.dataset.op);};
  draw();
  return ()=>{cancelAnimationFrame(frame);win.removeEventListener('keydown',onKey);};
}

export function prototypeGame(sheet) {
  sheet.innerHTML=`<div class="oa-scale"><strong>Ore Catcher · v0.1</strong><output>0 / 12</output></div>
    <canvas width="180" height="96" aria-label="Five lanes of falling ore" tabindex="0"></canvas>
    <div class="oa-zoom">
      <button data-dir="-1" aria-label="Move left">←</button>
      <button data-play>Start</button>
      <button data-dir="1" aria-label="Move right">→</button>
    </div>
    <div role="status">Tap a lane or use ← →. Three misses end play.</div>`;
  const canvas=sheet.querySelector('canvas'),ctx=canvas.getContext('2d');
  const button=sheet.querySelector('[data-play]');
  const status=sheet.querySelector('[role=status]');
  const score=sheet.querySelector('output');
  const win=sheet.closest('.os-window')||sheet;
  let hits=0,misses=0,lane=2,target=2,y=23,last=0,playing=false,frame;
  function draw() {
    ctx.fillStyle='#111627';ctx.fillRect(0,0,180,96);
    ctx.fillStyle='#f6ffec';
    const rect=(x,y,w,h)=>ctx.fillRect(x,y,w,h);
    for(let j=0;j<5;j++) {
      rect(j*36+6,0,24,4);rect(j*36+10,4,16,3);
      if(j>0) for(let i=12;i<72;i+=9) rect(j*36,i,1,3);
    }
    const x=lane*36+18;
    rect(x-14,75,28,3);rect(x-12,78,24,5);
    rect(x-10,84,5,4);rect(x+5,84,5,4);
    rect(0,89,180,1);
    for(let i=0;i<180;i+=8) rect(i,90,4,2);
    const ore=target*36+18;
    const top=Math.floor(y);
    rect(ore-3,top,6,10);rect(ore-5,top+2,10,6);
    ctx.fillStyle='#111627';
    rect(ore-2,top+2,3,2); rect(x-8,78,16,2);
  }
  const remaining=()=>misses===2?'1 miss left':(3-misses)+' misses left';
  function pause() {
    if(!playing) return;
    playing=false;cancelAnimationFrame(frame);
    button.textContent='Resume';status.textContent='Paused · '+remaining();
  }
  function tick(time) {
    if(document.hidden||win.hidden||win.dataset.active==='false') return pause();
    if(last) y+=Math.min(65,time-last)*(.038+hits*.003);
    last=time;
    if(y>=66) {
      if(lane===target) hits++; else misses++;
      score.textContent=hits+' / 12';
      if(hits===12||misses===3) {
        playing=false;
        status.textContent=hits===12?'Shift complete! All 12 caught.':'Shift over. You caught '+hits+' of 12.';
        button.textContent='Play again';
        return;
      }
      status.textContent=(lane===target?'Caught!':'Miss!')+' · '+remaining();
      y=6;
      target=(target+1+Math.floor(Math.random()*4))%5;
    }
    draw();
    frame=requestAnimationFrame(tick);
  }
  function start() {
    if(playing) return pause();
    if(misses===3||hits===12) {
      hits=misses=0;
      lane=target=2;y=8;
      score.textContent='0 / 12';
    }
    button.textContent='Pause';
    status.textContent=remaining();
    playing=true;
    last=0;frame=requestAnimationFrame(tick);
  }
  function move(dir) {
    lane=Math.max(0,Math.min(4,lane+dir));
    draw();
  }
  button.onclick=start;
  for(const control of sheet.querySelectorAll('[data-dir]')) control.onclick=()=>move(Number(control.dataset.dir));
  canvas.onpointerdown=event=>{
    const box=canvas.getBoundingClientRect();
    move(Math.floor(5*(event.clientX-box.left)/box.width)-lane);
  };
  const events=new AbortController(),{signal}=events;
  win.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight') {
      event.preventDefault();move(event.key==='ArrowLeft'?-1:1);
    }
    if(event.key===' '&&!event.target.matches('button')) {
      event.preventDefault();
      if(!event.repeat) start();
    }
  },{signal});
  window.addEventListener('blur',pause,{signal});
  document.addEventListener('visibilitychange',pause,{signal});
  draw();
  return ()=>{cancelAnimationFrame(frame);events.abort();};
}
