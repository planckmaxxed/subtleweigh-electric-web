// The small and large app icons share one palette and one 20-pixel grid.
const palette = {
  K:'#16142e', B:'#403a69', S:'#7775a0', L:'#b9b8d7', W:'#fffbe0',
  T:'#76ffed', C:'#18bfd8', D:'#2672b9', Y:'#ffdb51', O:'#ff8b26',
  R:'#ce3745', P:'#ff83b8', V:'#9b76fb', G:'#98f57c', F:'#25a36d'
};
const stamps = {
  computer: `
..KKKKKKKKKKKKKKKK
..KWWWWWWWWWWWWWLK
..KWKKKKKKKKKKKWSK
..KWKDDDDDCCCTKLSK
..KWKCTTCCCCCTKLSK
..KWKTTCCCCCCTKLSK
..KWKCCCCCCCCTKLSK
..KWKTTTTTTTTTKLSK
..KLKKKKKKKKKKKLSK
..KLLLLLLLLLLKGLSK
..KSSSSSSSSSSSSSSK
..KKKKKKKKKKKKKKKK
KKKKKKKKKKKKKKKKKKKK
KWWWWWWWWWWWWWWWWWLK
KWLSLLLLLLLLKKKKKLSK
KLGFKLLLLLLLLLLLLLSK
KSSSSSSSSSSSSSSSSSSK
KKKKKKKKKKKKKKKKKKKK`,
  documents: `
.KKKKKKK
.KWYYYYOK
.KWYYYYYKKKKKKKKKKK
.KWYYYYYYYYYYYYYYOK
.KOKKKKKKKKKKKKKKOK
.KOKWWWWWWWWWWWWKOK
.KOKWLLLLLLLLLLWKOK
.KOKWWWWWWWWWWWWKOK
KKKKKKKKKKKKKKKKKKKK
KWWWWWWWWWWWWWWWWYYK
KWYYYYYYYYYYYYYYYOOK
.KWYYYYYYYYYYYYYYOK
.KWYYYYYYYYYYYYYYOK
.KWYYYYYYYYYYYYYYOK
.KWYYYYYYYYYYYYYYOK
.KOOOOOOOOOOOOOOORK
.KKKKKKKKKKKKKKKKKK`,
  games: `
.....KKKK....
.....KWWPK
.....KPPRK
.....KRRRK
......KKK
.......KSK
.......KSK
........KSK...KKKK
........KSK...KYYK
..KKKKKKKKKKKKKOOK
.KWWWWKKKKKKWWWWWWK
KLLLLLLLLLLLLLLLLLLK
KKKKKKKKKKKKKKKKKKKK
KRRPPPRRRRRRRRPPRRBK
KRROYYRRRRRRRROORRBK
KRRRRRRRRRRRRRRRRRBK
KBBBBBBBBBBBBBBBBBBK
KKKKKKKKKKKKKKKKKKKK`,
  radio: `
...............KKK
.............KKSK
...........KKSKK
.........KKSKK
.......KKSKK
.....KKSKK
.KKKKKKKKKKKKKKKKKK
KWWWWWWWWWWWWWWWWYYK
KOOKKKKKKKKKKKKKKORK
KOOCTTTTTRTTTTTTCORK
KOOKKKKKKKKKKKKKKORK
KOOOOOOOOOOOOOOOOORK
KOOKKKKKKKKOOOKKKORK
KOOYYYYYYYOOOKWLKORK
KOOKKKKKKKKOOKLSKORK
KOOYYYYYYYOOOKKKKORK
KRRRRRRRRRRRRRRRRRRK
.KKKKKKKKKKKKKKKKKK`,
  records: `
....KKKKKKKKKKKK
...KWWWWWWWWWWYYK
.KKKWYYYYYYYYYYOKKK
KYYKWYYYYYYYYYOOKYYK
KYKKWYYYWYYYYYOOKKYK
KYKKWYYYYYYYYYOOKKYK
KOK.KWYYYYYYYOOK.KOK
.KOKKWYYYYYYYOOKKOK
..KOOKYYYYYYOOKOOK
...KKKKWYYYOOKKKK
.......KWYOOK
........KYOK
........KYOK
.......KWYYOK
.....KKKKKKKKKK
.....KBBLLLLBBK
....KBBBOYYOBBBK
...KBBBBBBBBBBBBK
...KKKKKKKKKKKKKK`,
  terminal: `
.KKKKKKKKKKKKKKKKKK
KTTTTTTTTTTTTTTTTTCK
KCDDDDDDDDDDDDDDDDDK
KKKKKKKKKKKKKKKKKKKK
KKBBBBBBBBBBBBBBBBKK
KKBKKKKKKKKKKKKKKBKK
KKBKGGKKKKKKKKKKKBKK
KKBKKGGKKKKKKKKKKBKK
KKBKKKGGKKKKKKKKKBKK
KKBKKGGKKKKKKKKKKBKK
KKBKGGKKKGGGGGKKKBKK
KKBKKKKKKKKKKKKKKBKK
KKBKKKKKKKKKKKKKKBKK
KKBBBBBBBBBBBBBBBBKK
KSSSSSSSSSSSSSSSSSSK
.KKKKKKKKKKKKKKKKKK`,
  calculator: `
..KKKKKKKKKKKKKKKK
..KWWWWWWWWWWWWWLK
..KWKKKKKKKKKKKLSK
..KWKGGGGGGGFFKLSK
..KWKGGGGGGGFFKLSK
..KWKKKKKKKKKKKLSK
..KWLLLLLLLLLLLLSK
..KWBBLBBLBBLRRLSK
..KWBBLBBLBBLRRLSK
..KWLLLLLLLLLLLLSK
..KWBBLBBLBBLDDLSK
..KWBBLBBLBBLDDLSK
..KWLLLLLLLLLLLLSK
..KWBBLBBLBBLDDLSK
..KWBBLBBLBBLDDLSK
..KWLLLLLLLLLLLLSK
..KSSSSSSSSSSSSSSK
..KKKKKKKKKKKKKKKK`,
  fractals: `
........KKKK
.......KWWVVK
......KWVVVVBK
.....KWVVVVBBBK
....KWVVVVBBBBBK
...KKKKKKKKKKKKKK
..KWWVK.KTTCK.KWWVK
.KWVVVBKKTCCDKKWVVBK
KWVVVBBK.KDDK.KVVBBK
KBVVBBK.KTCCDK.KVBBK
.KBBBKKKTCCCDDKKKBBK
..KKKKTTCCCCCDDKKKK
.....KKKKKKKKKK
....KPPPK..KPPPK
...KWPPPRKKWPPPRK
..KWPPPRRRKWPPPRRK
.KRRRRRRRRKRRRRRRRK
.KKKKKKKKKKKKKKKKKK`,
  settings: `
.KKKKKKKKKKKKKKKKKK
KWTTTTTTTTTTTTTTTTCK
KWCCCCCCCCCCCCCCCCDK
KWCCKKCCCKKCCCKKCCDK
KWCCBBCCCBBCCCBBCCDK
KWKKKKKKCBBCCCBBCCDK
KWKWWYLKCBBCCCBBCCDK
KWKOOOOKCBBCCCBBCCDK
KWKKKKKKCBBCKKKKKKDK
KWCCBBCCCBBCKWWYLKDK
KWCCBBCCCBBCKOOOOKDK
KWCCBBCKKKKKKKKKKKDK
KWCCBBCKWWYLKCBBCCDK
KWCCBBCKOOOOKCBBCCDK
KWCCBBCKKKKKKCBBCCDK
KWCCKKCCCKKCCCKKCCDK
KCDDDDDDDDDDDDDDDDDK
.KKKKKKKKKKKKKKKKKK`,
  bin: `
.......KKKKKK
.......KWWLSK
..KKKKKKKKKKKKKKKK
.KWWWWWWWWWWWWWWLLK
.KLLLLLLLLLLLLLLSSK
.KKKKKKKKKKKKKKKKKK
..KSWLSLLSLLSLLSSK
..KSWLSLLSLLSLLSSK
..KSWLSLLSLLSLLSSK
...KWLSLLSLLSLSSK
...KWLSLLSLLSLSSK
...KWLSLLSLLSLSSK
...KWLSLLSLLSLSSK
...KWLSLLSLLSLSSK
...KWLSLLSLLSLSSK
...KLLLLLLLLLLSSK
...KSSSSSSSSSSSSK
....KKKKKKKKKKKK`
};

const icons = {};
for (const [name, grid] of Object.entries(stamps)) {
  const rows = grid.trim().split('\n');
  const paths = {};
  rows.forEach((row, i) => {
    for (const {0: run, index} of row.matchAll(/([A-Z])\1*/g)) {
      const key = run[0];
      paths[key] = (paths[key] || '') + `M${index} ${i + Math.floor((20 - rows.length)/2)}h${run.length}v1h-${run.length}z`;
    }
  });
  icons[name] = `<svg class="os-art" aria-hidden="true" viewBox="0 0 20 20" shape-rendering="crispEdges">${Object.entries(paths).map(([key,d]) => `<path fill="${palette[key]}" d="${d}"/>`).join('')}</svg>`;
}
export const icon = name => icons[name];

// A little hand-drawn industrial waterfront. Repaint only when its dimensions
// or colours change. The skyline widens in landscape while keeping square pixels.
export const wallpapers = { shift:'Sunset', night:'Night', dawn:'Dawn', teal:'Teal', orbit:'Orbit', gold:'Gold' };
const skies = {
  shift:['#303478','#6954ac','#df78a5','#ffa373','#ffe48b','#ffffc2','#a15b96','#5e4488','#312961','#191836','#ffbb75'],
  night:['#090d2f','#1d2363','#3c43a0','#4579c5','#79dff4','#eaffff','#475bb1','#272f80','#171b54','#0a0c2b','#5bc1ef'],
  dawn:['#2365ad','#399fd2','#81dbdc','#fee8a9','#ffca7b','#ffffd0','#69a5b8','#456c97','#26496b','#112545','#ffcd97'],
  gold:['#482457','#85455a','#c7673d','#ffc635','#ffff92','#ffffd8','#bd6d37','#954728','#572047','#290f36','#ffe576'],
  orbit:['#220f43','#4b2486','#a047ca','#ff5da5','#ffa8be','#ffe38f','#8139a3','#411a73','#2a124c','#160c32','#42ffc6']
};
export function paint(canvas, name, aspect) {
  const ctx = canvas.getContext('2d');
  const H = Math.max(196, Math.round(142 / aspect)), W = Math.round(H * aspect);
  canvas.width = W;
  canvas.height = H;
  const box = (x,y,w,h,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  };
  if (name === 'teal') return box(0,0,W,H,'#006964');
  const colours = skies[name];
  const [, , , , ,light,far,mid,near,ink,glow] = colours;
  const horizon = H - 37, sun = Math.round(W * (W < 240 ? .74 : .68)), top = horizon - 65;
  let seed = 7819;
  const roll = n => (seed = seed * 16807 % 2147483647) % n;
  function line(x,y,u,v,c) {
    const n = Math.max(Math.abs(x-u), Math.abs(y-v),1);
    for (let i=0;i<=n;i++) box(x+(u-x)*i/n,y+(v-y)*i/n,1,1,c);
  }
  function oval(x,y,w,h,c) {
    for (let j=-h;j<=h;j++) {
      const r = Math.round(w*Math.sqrt(1-(j/h)**2));
      box(x-r,y+j,2*r+1,1,c);
    }
  }
  const sky = ctx.createLinearGradient(0,0,0,horizon-15);
  colours.slice(0,5).forEach((c,i) => sky.addColorStop(i/4,c));
  box(0,0,W,H,sky);
  for (let i=0;i<W/3;i++) {
    const x=roll(W), y=roll(top-9);
    box(x,y,1,1,light+(i%4 ? '69':'e5'));
    if (!(i%21)) {
      box(x-1,y,3,1,light);
      box(x,y-2,1,5,light);
    }
  }
  oval(sun,top,35,35,glow+'1c');
  oval(sun,top,29,29,glow+'3c');
  oval(sun,top,24,24,light);
  if (name==='orbit') {
    for (let q=-48;q<=48;q++) {
      const y=top-Math.round(q*.28);
      box(sun+q,y,1,4,near);
      box(sun+q,y+1,1,2,glow);
    }
    oval(sun-62,top-42,6,6,glow);
  }
  if (name==='night') for(let i=0;i<14;i++) oval(sun-12+roll(25),top-15+roll(31),1+roll(3),2,glow+'4d');
  // Long, highlighted cloud banks and the last birds of the shift.
  for (let i=0;i<W/15;i++) {
    const x=roll(W), y=top-53+roll(93);
    if (Math.abs(x-sun)<50 && y<top+12) continue;
    const w=10+roll(32);
    box(x-w,y,w*2,1,light+'85');
    for(let j=0;j<7;j++) {
      const cx=x-w+roll(w*2);
      box(cx,y-1-roll(3),6+roll(w),1,glow+'bb');
    }
  }
  for (const [x,y] of [[-62,-16],[-54,-21],[-47,-18],[-58,-11]]) {
    box(sun+x,top+y,2,1,near);
    box(sun+x-2,top+y-1,2,1,near);
    box(sun+x+2,top+y-1,2,1,near);
  }
  for (const [layer,c] of [far,mid].entries()) {
    let ridge=0;
    for(let x=0;x<W;x++) {
      ridge = Math.max(-5,Math.min(5,ridge+roll(3)-1));
      const h = Math.round(23-12*layer + ridge + Math.cos(x*.063+layer*3)*4 + Math.sin(x*.113)*2);
      box(x,horizon-h,1,h,c);
    }
  }
  function chimney(x,y,h,w) {
    box(x,y,w,h,near);
    box(x,y,1,h,mid);
    box(x-1,y-1,w+2,2,ink);
    for(let j=3;j<h*.67;j+=7) box(x,y+j,w,3,glow);
    for(let j=0;j<20;j++) {
      const r=1+Math.floor(j/4);
      oval(x+w/2+j*j*.085,y-j-4,r,r,light+'36');
    }
  }
  function pylon(x,h) {
    const y=horizon-h;
    for (const d of [-1,1]) {
      line(x,y,x+d*6,horizon,near);
      for(let i=0;i<3;i++) {
        const arm = 5+i*2;
        box(x-arm,y+5+i*6,arm*2+1,1,near);
        line(x,y+2+i*6,x+d*arm,y+5+i*6,near);
        // Adjacent pylons share a single span of suspended cable.
        if (d>0) {
          const span = 177-2*arm;
          for (let k=0;k<=span;k++)
            box(x+arm+k,y+5+i*6+19*Math.sin(k*Math.PI/span),1,1,near);
        }
      }
      for(let i=0;i<6;i++) line(x+d*i,y+i*h/6,x-d*(i+1),y+(i+1)*h/6,near);
    }
    box(x,y-2,1,2,glow);
  }
  for(let x=sun+52-177*Math.ceil((sun+52)/177);x<W+177;x+=177) pylon(x,57);
  chimney(sun-92,horizon-53,53,5);
  chimney(sun-80,horizon-47,47,4);
  chimney(sun+87,horizon-69,69,6);
  // Clinker silos, conveyor galleries, and light spilling from the workshop.
  const mill=sun-47, base=horizon-29;
  line(mill-28,base+13,mill,base,ink);
  line(mill-28,base+15,mill,base+2,ink);
  for (let x=0;x<3;x++) {
    const tx=mill+8*x;
    box(tx,base,7,27,near);
    box(tx,base,1,27,glow);
    box(tx-1,base-1,9,1,ink);
    box(tx,base-3,7,2,mid);
  }
  box(mill-1,base-6,26,1,ink);
  for (let x=0;x<26;x+=4) box(mill+x,base-6,1,4,ink);
  for(let x=-1;x<W;) {
    const w=6+roll(15), h=3+roll(Math.abs(x-sun)<22 ? 4:16), y=horizon-h;
    box(x,y,w,h,near);
    if (h>10) {
      box(x+2,y-3,4,3,near);
      box(x+w-3,y-5,1,5,near);
    }
    box(x,y+1,w,1,ink);
    for(let i=2;i<w;i+=3) for(let j=3;j<h-1;j+=4) {
      box(x+i,y+j,2,2,roll(3) ? ink:glow);
    }
    x+=w;
  }
  box(0,horizon-3,W,4,ink);
  const water = ctx.createLinearGradient(0,horizon,0,H);
  water.addColorStop(0,mid);
  water.addColorStop(1,ink);
  box(0,horizon,W,H-horizon,water);
  for(let i=0;i<3*W;i++) {
    const x=roll(W), y=roll(37);
    box(x,horizon+y,1+roll(7),1,Math.abs(x-sun)<5+roll(16) ? glow : roll(6) ? near : far);
  }
  // A factory cat on the railing, looking across the river.
  const rail=H-15, cat=Math.min(sun+22,W-28);
  box(0,rail,W,2,ink);
  box(0,rail+7,W,1,ink);
  for (let x=0;x<W;x+=29) box(x,rail-1,2,16,ink);
  box(0,H-3,W,3,ink);
  oval(cat,rail-6,4,6,ink);
  box(cat-4,rail-15,8,7,ink);
  for(let i=0;i<3;i++) {
    box(cat-4,rail-17+i,1+i,1,ink);
    box(cat+3-i,rail-17+i,1+i,1,ink);
  }
  box(cat-3,rail-12,1,1,light);
  box(cat,rail-12,1,1,light);
  box(cat+3,rail-2,6,2,ink);
  box(cat+8,rail-2,2,7,ink);
  box(cat+9,rail+4,4,2,ink);
}
