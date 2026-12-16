// The three display textures share the plant's simulation clock and camera.
window.swScreens = function (plant, texture) {
  const screens = Array.from({length:3},()=>{
    const canvas = document.createElement('canvas');
    canvas.width=1024;
    canvas.height=576;
    return canvas.getContext('2d',{alpha:false});
  });
  const textures = screens.map(ctx=>texture(ctx.canvas));
  const cyan='#69f7d6', gold='#ffc65b', white='#effeff', muted='#97bccc';
  const set = (ctx,fill,x,y,w,h) => {
    ctx.fillStyle=fill;
    ctx.fillRect(x,y,w,h);
  };
  function label(ctx,text,x,y,size,color=white,align='left',font='"IBM Plex Mono", monospace') {
    ctx.font='bold '+size+'px '+font;
    ctx.textAlign=align;
    ctx.fillStyle=color;
    ctx.fillText(text,x,y);
  }
  let theme, ready=false;
  const logo=new Image();
  logo.src='../assets/logo-mark.svg';
  logo.onload=()=>{theme=null;};
  document.fonts.ready.then(()=>{ready=true;theme=null;});
  function desktop(ctx) {
    const next=document.documentElement.dataset.theme;
    if(next===theme) return;
    theme=next;
    const contrast=theme==='contrast', light=theme==='light';
    const sky=ctx.createLinearGradient(0,0,0,576);
    sky.addColorStop(0,contrast?'#000':light?'#266da5':'#15132e');
    sky.addColorStop(1,contrast?'#000':light?'#a1e7ff':'#926ac2');
    set(ctx,sky,0,0,1024,576);
    for(let i=0;i<76;i++)set(ctx,'#ffffff85',(i*157)%1024,(i*97)%398,i%3?3:6,4);
    for(let i=0;i<42;i++){
      const x=i*26,y=458+Math.round(Math.sin(i/3)*31);
      set(ctx,'#1a2148',x,y,26,576-y);
      for(let j=0;j<4;j++)set(ctx,(i+j)%4?'#514971':gold,x+7,y+12+18*j,11,8);
    }
    const pixel='"Pixelify Sans",monospace';
    if(logo.complete&&logo.naturalWidth){
      ctx.save();
      ctx.filter='brightness(0) invert(1)';
      ctx.drawImage(logo,462,54,100,115);
      ctx.restore();
    }
    label(ctx,'SW-OS',512,277,ready?85:105,white,'center',ready?'"Press Start 2P",monospace':pixel);
    set(ctx,'#14112e',301,337,422,76);
    set(ctx,contrast?'yellow':gold,301,328,422,76);
    label(ctx,'OPEN DESKTOP',512,381,47,'#15152f','center',pixel);
    set(ctx,contrast?'yellow':cyan,0,524,1024,5);
    set(ctx,'#171630',0,529,1024,47);
    label(ctx,'SUBTLEWEIGH',24,562,26,white,'left',pixel);
    label(ctx,'OPERATOR 01',1000,562,26,white,'right',pixel);
    textures[1].needsUpdate=true;
  }
  function monitor(ctx,power) {
    const p=plant, accent=power?gold:cyan;
    set(ctx,'#081c2d',0,0,1024,576);
    label(ctx,power?'POWER MONITOR':'PLANT MONITOR',34,54,34);
    label(ctx,'● SIMULATION',990,51,22,accent,'right');
    const readings=power?
      [['OUTPUT',p.mw.toFixed(2),'MW'],['FREQUENCY',p.hz.toFixed(2),'Hz'],['VOLTAGE',p.kv.toFixed(2),'kV']]:
      [['BELT LOAD',p.load.toFixed(1),'kg/m'],['BELT SPEED',p.speed.toFixed(2),'m/s'],['FLOW',p.flow.toFixed(1),'t/h']];
    readings.forEach(([name,value,unit],i)=>{
      const x=34+i*322;
      set(ctx,'#123448',x,83,311,117);
      label(ctx,name,x+18,119,23,muted);
      label(ctx,value,x+16,177,52,accent);
      label(ctx,unit,x+285,177,27,white,'right');
    });
    const samples=power?p.powerSamples:p.samples;
    set(ctx,'#0c2a3d',34,217,955,230);
    label(ctx,power?'GENERATOR OUTPUT':'MATERIAL FLOW',55,255,23,accent);
    label(ctx,'LAST 16 s',965,255,21,muted,'right');
    for(let i=0;i<=16;i++)set(ctx,'#24465a',57+56*i,279,2,144);
    for(let i=0;i<5;i++)set(ctx,'#24465a',57,279+i*36,908,2);
    ctx.lineWidth=5;
    ctx.strokeStyle=accent;
    ctx.beginPath();
    samples.forEach((sample,index)=>{
      const value = power ? (sample-8)*44 : (sample[0]-p.target)*7;
      ctx.lineTo(57+index*908/(samples.length-1),351-Math.max(-70,Math.min(70,value)));
    });
    ctx.stroke();
    set(ctx,'#123448',34,464,955,82);
    label(ctx,power?(p.synced?'IN SYNC':'ISOLATED'):'AUTO',55,516,30,accent);
    label(ctx,power?'GRID   '+p.gridHz.toFixed(2)+' Hz    '+p.gridKv.toFixed(2)+' kV':'TARGET   '+p.target+' t/h',959,516,28,white,'right');
  }
  let prev=-Infinity;
  function update(dt,inspecting,now){
    desktop(screens[1]);
    if(now-prev<100) return;
    prev=now;
    monitor(screens[0],false);
    monitor(screens[2],true);
    textures[0].needsUpdate=textures[2].needsUpdate=true;
  }
  function reading(index) {
    const p=plant;
    return index===0 ? 'Plant · '+p.load.toFixed(1)+' kg/m · '+p.speed.toFixed(2)+' m/s · '+p.flow.toFixed(1)+' t/h'
      :'Power · '+p.mw.toFixed(2)+' MW · '+p.hz.toFixed(2)+' Hz · '+p.kv.toFixed(2)+' kV';
  }
  return {textures,update,reading};
};
