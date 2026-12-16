// Small integer coordinates keep the scenery crisp at every screen density.
function painter(c) {
  return (x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x),Math.round(y),w,h);
  };
}
function layer(w,h) {
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  return canvas.getContext('2d');
}
function disk(r,x,y,radius,color) {
  for(let i=-radius;i<=radius;i++) {
    const n=Math.round(Math.sqrt(radius*radius-i*i));
    r(x-n,y+i,2*n+1,1,color);
  }
}

// Sample the supplied two-colour mark instead of tracing a second logo.
export async function monogram(canvas) {
  const img=new Image();
  img.src='assets/logo-mark.svg';
  await img.decode();
  const c=canvas.getContext('2d'), r=painter(c), pixels=[];
  // Move neighbouring source pixels together in small, discrete tiles.
  const tiles=Array.from({length:21*24},()=>({
    dx:(Math.random()-.5)*260,dy:(Math.random()-.5)*114,lag:Math.random()*.28
  }));
  c.drawImage(img,0,0,84,96);
  const data=c.getImageData(0,0,84,96).data;
  for(let i=0;i<data.length;i+=4) {
    if(data[i+3]<120) continue;
    const x=(i/4)%84+118, y=Math.floor(i/336)+16;
    const red=data[i]>data[i+1]+40;
    const color=red ? (y<55?'#ff6755':'#f43033') : (y<58?'#fff8ed':'#becde9');
    const tile=Math.floor((y-16)/4)*21+Math.floor((x-118)/4);
    pixels.push({x,y,color,...tiles[tile]});
  }
  let complete=false;
  return time=>{
    if(complete) return;
    c.clearRect(0,0,320,128);
    complete=time>=.66;
    if(complete) for(const p of pixels) r(p.x-2,p.y-2,5,6,'#12102d');
    for(const p of pixels) {
      const t=Math.max(0,1-(time-p.lag)/.38);
      if(t<1) r(p.x+p.dx*t*t,p.y+p.dy*t*t,1,1,p.color);
    }
  };
}

export function panorama(canvas, theme, footerHeight) {
  const scale=Math.max(1.5,Math.min(canvas.clientWidth/162,canvas.clientHeight/198));
  const w=canvas.width=Math.round(canvas.clientWidth/scale), h=canvas.height=Math.round(canvas.clientHeight/scale);
  const ctx=canvas.getContext('2d'), sky=layer(w,h), plant=layer(w,h);
  const day=theme==='light', hc=theme==='contrast';
  let seed=923;
  const rand=n=>(seed=seed*16807%2147483647)%n;
  const narrow=w/h<1.32;
  const road=Math.min(Math.round(h*.86),h-15-Math.ceil(footerHeight/scale));
  const ink=hc?'#000':day?'#172749':'#110f2b', mid=hc?'#00798c':day?'#467495':'#393563';
  const steel=hc?'#fff':day?'#b1d7dd':'#696495', light=hc?'#ff0':day?'#fff5be':'#ffb24d';
  const trim=hc?'#0ff':day?'#f45831':'#e95649', halo=hc?'#0ff':'#fff6da';
  let r=painter(sky);
  const grad=sky.createLinearGradient(0,0,0,road);
  const colors=hc?['#000','#000']:day?['#368ce1','#62c3fb','#95e7f2','#fff3bd']:['#090e30','#25235f','#63438d','#dd668e','#ffad64'];
  colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col));
  r(0,0,w,h,grad);
  const moonX=Math.round(w*(narrow?.15:.16)), moonY=Math.round(h*(narrow?.145:.22));
  const radius=Math.min(12,Math.floor(w*.053));
  if(!hc) for(let i=3;i>=1;i--) disk(r,moonX,moonY,radius+i*4,'#fff8bc10');
  disk(r,moonX,moonY,radius,day?'#fff9d3':hc?'#ff0':'#fff0b2');
  if(!day&&!hc) {
    for(const [a,b,n] of [[-4,4,2],[-6,-2,1],[4,-5,2],[3,6,1]])
      disk(r,moonX+a,moonY+b,n,'#fcd893');
  }
  const stars=[];
  if(!day) for(let i=0;i<w*h/500;i++) {
    const x=rand(w), y=rand(Math.round(road*.82));
    if(Math.hypot(x-moonX,y-moonY)>radius+4) stars.push([x,y]);
  }
  const clouds=[];
  for(let i=0;i<w/45;i++) clouds.push([rand(w),rand(Math.round(road*.57))+10]);
  r=painter(plant);
  if(!hc) for(let j=0;j<2;j++) for(let x=0;x<w;x+=2) {
    const y=road-35+j*10+Math.sin(x*.044+j)*6+Math.sin(x*.104)*3+rand(2);
    r(x,y,2,50,day?['#80bbca','#5895b3'][j]:['#855584','#573e72'][j]);
  }
  // Lattice pylons and catenaries behind the factory.
  function tower(x,y,span) {
    const wire=hc?'#0ff':day?'#44608b':'#352951';
    for(let j=0;j<road-y;j++) {
      const a=Math.floor(1+j*.14);
      r(x-a,y+j,1,1,wire); r(x+a,y+j,1,1,wire);
      if(j%6===0) r(x-a,y+j,2*a,1,wire);
      r(x+Math.round((j%6-3)*a/3),y+j,1,1,wire);
    }
    for(let j=0;j<3;j++) {
      const a=5+j*2;
      r(x-a,y+3+j*6,a*2+1,1,wire);
      r(x-a,y+4+j*6,1,2,wire); r(x+a,y+4+j*6,1,2,wire);
    }
    r(x,y-2,1,2,trim);
    for(let i=0;i<span;i++) {
      const dy=Math.round(Math.sin(i/span*Math.PI)*7);
      r(x+i,y+4+dy,1,1,wire); r(x+i,y+10+dy,1,1,wire);
    }
  }
  if(w>285) {
    tower(85,road-49,52); tower(137,road-49,0);
    if(w>420) tower(w-106,road-58,55);
  } else if(narrow) tower(56,road-41,0);
  // Distant structures and pipe bridges.
  for(let x=-8;x<w;x+=9+rand(11)) {
    const y=road-8-rand(14);
    r(x,y,20,road-y,mid);
    r(x+2,y-3,11,3,mid);
    if(rand(3)===1) r(x+4,y-17,2,16,mid);
    for(let j=0;j<4;j++) r(x+2+j*4,y+2,2,2,rand(4)?ink:light);
  }
  for(let x=0;x<w;x+=18) {
    r(x,road-13,19,2,ink);
    r(x,road-19,1,19,ink);
    r(x,road-17,19,1,ink);
  }
  // Stepped industrial chimneys, each with a beacon and a drifting plume.
  const stacks=[], wheels=[];
  function stack(x,top) {
    stacks.push([x,top]);
    r(x-1,top,10,road-top,ink);
    for(let j=0;j<5;j++) {
      const a=j%2;
      r(x,top+j*6,8,6,a?trim:steel);
      r(x+5,top+j*6,3,6,a?'#9c3055':mid);
      r(x+1,top+j*6,1,6,'#ffffff5c');
    }
    r(x-2,top-1,12,3,ink);
    r(x-2,top-1,12,1,steel);
    r(x-2,top+27,12,2,ink);
    r(x-2,top+27,12,1,light);
    r(x,top+30,8,Math.max(0,road-top-30),mid);
  }
  function silo(x,y) {
    r(x-2,y+3,24,road-y,ink); r(x+1,y,18,4,ink);
    r(x,y+4,20,road-y-4,mid); r(x+1,y+3,12,road-y-4,steel);
    r(x+3,y+3,3,road-y-4,halo); r(x+17,y+4,2,road-y-4,ink);
    for(let i=0;i<3;i++) r(x-1,y+8+i*9,22,2,ink);
    r(x-1,y+9,22,2,trim);
  }
  function shed(x,y,n) {
    r(x,y,n,road-y,ink); r(x-1,y-2,n+2,2,steel); r(x-1,y-1,n+2,1,ink);
    r(x+1,y,n-2,road-y-2,mid);
    for(let a=x+3;a<x+n-4;a+=5) {
      r(a-1,y+2,5,7,ink); r(a,y+3,3,4,day?'#93e2ff':light); r(a,y+3,3,1,halo);
      r(a,y+11,1,Math.max(0,road-y-12),ink);
    }
    r(x,y+10,n,1,ink);
    if(hc) {
      r(x,y,1,road-y,halo); r(x+n-1,y,1,road-y,halo); r(x,y+10,n,1,halo);
    }
  }
  const rise=Math.round(Math.min(93,h*(narrow?.28:.445)));
  stack(5,road-rise); stack(19,road-rise+17);
  stack(w-18,road-rise+5);
  if(!narrow) {
    stack(w-32,road-rise+18); silo(30,road-43); silo(w-59,road-48);
  }
  // Inclined conveyor on trestles.
  for(let i=0;i<40;i++) {
    const x=w-70+i, y=road-14-Math.floor(i*.6);
    if(i%8===0) r(x,y,2,road-y,ink);
    r(x,y,1,6,ink); r(x,y+1,1,1,steel);
    r(x,y+3,1,1,i%4?mid:light);
  }
  silo(w-32,road-45);
  shed(-3,road-27,33); shed(w-24,road-21,28);
  shed(28,road-17,34); shed(w-51,road-14,32);
  if(w>275) {
    shed(61,road-19,38); shed(w-102,road-19,32);
    for(const x of [68,w-93]) {
      for(let y=0;y<19;y+=2) r(x+y,road-28+y/2,2,10-y/2,ink);
    }
  }
  for(const x of [12,w-15]) {
    const y=road-10;
    disk(r,x,y,9,ink); disk(r,x,y,7,steel); disk(r,x,y,6,ink);
    wheels.push([x,y]);
  }
  r(0,road,w,h-road,ink); r(0,road,w,1,steel);
  r(0,road+3,w,9,mid); r(0,road+13,w,1,steel);
  // Safety rail and banks of turf along the near edge on tall displays.
  if(h-road>30) {
    r(0,road+15,w,12,day?'#46827b':'#30284e');
    for(let i=0;i<w;i+=4) {
      disk(r,i,road+23,rand(6)+2,ink);
      if(i%24===0) r(i,road+12,2,12,ink);
    }
    r(0,road+14,w,1,ink);
  }
  for(let x=0;x<w;x+=16) r(x,road+7,8,1,steel);

  r=painter(ctx);
  function truck(x,y,reverse) {
    ctx.save();
    ctx.translate(Math.round(x),y);
    if(reverse) ctx.scale(-1,1);
    const paint=reverse?trim:light;
    r(-13,-9,27,8,ink); r(-14,-10,18,3,ink);
    r(-13,-9,16,2,paint); r(-11,-7,14,4,paint);
    for(let j=-10;j<3;j+=4) r(j,-7,1,4,ink);
    r(5,-11,7,8,ink); r(5,-10,6,7,paint); r(8,-9,3,3,'#77eaff');
    r(12,-6,3,3,paint); r(14,-5,2,2,'#fff'); r(-13,-4,2,1,trim);
    if(!day&&!hc) for(let j=0;j<3;j++) r(16+j*3,-5,3,2+j,'#ffed911f');
    for(const a of [-9,-3,9]) {
      r(a-2,-4,5,5,ink); r(a-1,-3,3,3,steel); r(a,-2,1,1,ink);
    }
    ctx.restore();
  }
  return time=>{
    ctx.drawImage(sky.canvas,0,0);
    if(day) {
      for(const [a,y] of clouds) {
        const x=(a+time*3)%(w+60)-57;
        for(const [b,c,n,m] of [[0,0,47,2],[7,-3,32,4],[11,-7,11,8],[15,-9,5,3],[25,-5,8,4]])
          r(x+b,y+c,n,m,'#ffffffc9');
      }
      for(let i=0;i<4;i++) {
        const x=w-((time*8+i*8+w*.14)%(w+40)-20), y=Math.round(h*.22)+Math.abs(i-2)*3;
        const dy=Math.sin(time*7+i)<0?-1:1;
        r(x,y,1,1,ink); r(x-2,y+dy,2,1,ink); r(x+1,y+dy,2,1,ink);
      }
    } else {
      stars.forEach(([x,y],i)=>{
        ctx.globalAlpha=.7+.3*Math.sin(i+time*2);
        r(x,y,1,1,halo);
        if(i%9===0) { r(x-1,y,3,1,halo); r(x,y-1,1,3,halo); }
      });
      const t=time%6;
      if(t<1.5) for(let j=0;j<18;j++) {
        ctx.globalAlpha=(1-j/18)*Math.sin(t*Math.PI/1.5);
        r(w*.95-t*58+j,h*.1+t*29-j/2,2,1,halo);
      }
      ctx.globalAlpha=1;
    }
    for(const [x,y] of stacks) for(let j=0;j<8;j++) {
      const t=(time*2+j)%8;
      ctx.globalAlpha=(1-t/8)*.52;
      disk(r,x+4+t*1.7+Math.sin(t*1.6),y-4-t*4,Math.floor(3+t*.67),day?'#fff':hc?'#0ff':'#aba1ec');
    }
    ctx.globalAlpha=1;
    ctx.drawImage(plant.canvas,0,0);
    for(const [x,y] of stacks) r(x+3,y-3,2,2,time%1.6<1?trim:light);
    for(const [x,y] of wheels) {
      for(let j=0;j<5;j++) for(let k=1;k<=5;k++) {
        const a=time*1.15+j*Math.PI*2/5;
        r(x+k*Math.cos(a),y+k*Math.sin(a),2,2,steel);
      }
      disk(r,x,y,2,light); r(x,y,1,1,ink);
    }
    truck((time*13+w*.32)%(w+40)-20,road+5,false);
    truck(w+20-(time*17+w*.23)%(w+40),road+11,true);
  };
}
