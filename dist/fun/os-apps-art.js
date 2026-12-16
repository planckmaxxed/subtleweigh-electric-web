import { sprite } from './sprites.js';

const shapes = {
  folder: [
    ['#1b1738','M0 2h7v1h2v1h7v10H0z'],
    ['#ff9e39','M1 3h5v1h2v1h7v8H1z'],
    ['#fff0a3','M2 5h5v1h7v2H2z'],
    ['#ffcf53','M1 7h14v5h-1v1H1z'],
    ['#fff0a3','M1 7h14v1H2v4H1z']
  ],
  drive: [
    ['#1b1738','M3 2h10v2h1v2h1v2h1v6H0V8h1V6h1V4h1z'],
    ['#8f98c9','M4 3h8v1h1v2h1v2H2V6h1V4h1zM1 9h14v4H1z'],
    ['#fcf5db','M4 3h8v1H4zM1 9h14v1H1zM2 10h1v2H2z'],
    ['#1b1738','M4 11h5v1H4zM11 10h3v2h-3z'],
    ['#96ff61','M12 10h2v1h-2z']
  ],
  file: [
    ['#1b1738','M2 0h8v1h1v1h1v1h1v1h1v12H2z'],
    ['#fff9dc','M3 1h6v4h4v10H3z'],
    ['#94aad8','M10 2h1v1h1v1h-2zM5 7h6v1H5zM5 9h6v1H5zM5 11h4v1H5z'],
    ['#ff804a','M5 3h3v2H5z']
  ],
  music: [
    ['#171533','M5 2h5V1h5v11h-1v1h-1v1H9v-1H8v-3h1V9h3V5H8v9H7v1H6v1H2v-1H1v-3h1v-1h3z'],
    ['#56e7fa','M6 3h5V2h3v9h-1v1h-1v1H9v-3h4V4h-3v1H7v8H6v1H5v1H2v-3h4z'],
    ['#fff9dc','M2 12h2v1H2zM9 10h2v1H9z']
  ],
  prank: [
    ['#171533','M7 0h2v2h1v2h1v2h1v2h1v2h1v2h1v2h1v2H0v-2h1v-2h1v-2h1V8h1V6h1V4h1V2h1z'],
    ['#ffd357','M7 3h2v2h1v2h1v2h1v2h1v2h1v2H2v-2h1v-2h1V9h1V7h1V5h1z'],
    ['#991e2b','M7 6h2v5H7zM7 12h2v2H7z']
  ]
};
export function icon(type='file') {
  if (!Object.hasOwn(shapes,type)) return sprite(type);
  return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+
    shapes[type].map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')+'</svg>';
}

// An 8-bit night shift postcard, drawn at one logical pixel per bitmap cell.
export function catPhoto() {
  const colour = {k:'#161331',b:'#303261',s:'#777ead',l:'#dad9ef',w:'#fff9dd',m:'#ffd25a',o:'#fa8837',r:'#bc4334',p:'#fb86ac',c:'#53ece2'};
  let art='';
  const rect=(x,y,w,h,c)=>{art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+colour[c]+'"/>';};
  rect(0,0,104,58,'k');
  rect(0,0,104,29,'b');
  for (let i=0;i<48;i++) rect((i*29)%104,(i*i+3*i)%21,1,1,i%3?'s':'w');
  for (let i=0;i<10;i++) {
    const offset=[3,2,1,0,0,0,0,1,2,3][i];
    rect(86+offset,i+4,10-2*offset,1,'m');
    rect(89+offset,i+3,10-2*offset,1,'b');
  }
  for (let i=0;i<11;i++) {
    const top=23-(i*7)%10;
    rect(i*10,top,10,29-top,'k');
    for(let j=1;j<9;j+=3) rect(i*10+j,top+2,2,1,(i*j)%3?'o':'s');
  }
  rect(12,11,3,16,'k');rect(12,11,3,1,'p');
  rect(16,29,70,15,'s');rect(18,30,66,13,'b');
  rect(0,41,104,17,'s');rect(0,42,104,16,'b');
  // Keyboard and staggered keycaps
  rect(7,43,90,12,'k');rect(9,42,86,11,'l');rect(9,52,86,2,'s');
  for(let i=0;i<3;i++) for(let j=0;j<16;j++) {
    const x=10+i+j*5, y=43+i*3;
    rect(x,y,4,2,'k');rect(x,y,4,1,i===2&&j===15?'p':'s');
  }
  rect(38,49,29,2,'k');rect(38,49,29,1,'w');
  rect(92,43,2,1,'c');
  // Sleeping tabby, including its tail curled over the top row.
  const rows = [
    '...kk........kk.........................',
    '...kokk....kkok.........................',
    '...kpookkkkoook........kkkkkkkk.........',
    '...kpoorrooropk.....kkkooroorookk.......',
    '..koooorrooroook..kkooooorrorroookk.....',
    '..kooowoowoowookkkooooroooroorooook.....',
    '.koowwwwwwwwwoookooooorooooooooooook....',
    '.kookkwwwwwkkoookooooooroooooooooook..kk',
    '.kokwwkwwwkwwkookooooooooooooooooook.koo',
    '.koowwwwpwwwwoookooooowwwwwwooorrrokkkor',
    '.koowwwkwkwwwoookooowwwwwwwwkoooooorooro',
    '..kwwwwwwwwwwwwkoowwwwwwwwwwkooorrrooooo',
    '..kwwwwwwwwwwwwoowwwwwwwwwwwkorrrooookkk',
    '.kwwkwkkwwwwkkwkwkkwwwwwwkkkkoooookkk...',
    '.kwwwwwkkkkkwwwwwwwkkkkkkkoooookkk......',
    '..kkkkk.....kkkkkkk......kkkkkk.........'
  ];
  rows.forEach((row,y)=>{
    for(const run of row.matchAll(/([a-z])\1*/g)) {
      rect(13+run.index*2,16+y*2,run[0].length*2,2,run[1]);
    }
  });
  for(const [x,y,z] of [[37,11,1],[42,5,2]]) {
    rect(x,y,3*z,z,'c');rect(x+z,y+z,z,z,'c');rect(x,y+2*z,3*z,z,'c');
  }
  return '<svg role="img" aria-label="An orange tabby asleep on the keyboard beneath a crescent moon at the plant" shape-rendering="crispEdges" viewBox="0 0 104 58">'+art+'</svg>';
}
