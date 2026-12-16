// Process studies on a 100 × 115 grid. Each timeline is a closed six-second
// cycle. Motion along a track is linear, mechanical changes ease at the stops.

const many = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
const round = n => Math.round(n * 100) / 100;
const steel = '#98aebb', copper = '#ea9855', cyan = '#57e2ff', live = '#78efb4';
const backplate = '<rect x="-4" y="-1" width="108" height="117" rx="5" fill="#102338" stroke="#637e93" stroke-width="1.5"/>';
const wire = {
  s: 'M95 24C74 7 14 3 14 31C14 61 89 45 89 74C89 101 32 102 8 80',
  w: 'M25 1L38 113L51 32L64 113L78 1'
};
const path = (d, color, width, content = '', extra = '') =>
  `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${extra}>${content}</path>`;
const dot = (x, y, r, color, content = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}">${content}</circle>`;
function animate(name, frames, linear = false) {
  const transform = ['rotate','translate','scale','skewX'].includes(name);
  const tag = transform ? 'animateTransform' : 'animate';
  const attr = transform ? `attributeName="transform" type="${name}"` : `attributeName="${name}"`;
  const keys = Object.keys(frames).map(Number).sort((a,b) => a-b);
  const values = keys.map(k => frames[k]);
  if (keys[0] > 0) { keys.unshift(0); values.unshift(values[0]); }
  if (keys.at(-1) < 100) { keys.push(100); values.push(values.at(-1)); }
  const timing = linear ? '' : `calcMode="spline" keySplines="${keys.slice(1).map(()=>'.42 0 .32 1').join(';')}"`;
  return `<${tag} ${attr} ${timing} dur="6s" repeatCount="indefinite"
    keyTimes="${keys.map(k => k / 100).join(';')}" values="${values.join(';')}"/>`;
}
const group = (content, animation) => `<g>${animation}${content}</g>`;
const slide = (content, frames) => group(content, animate('translate', frames));
const fade = (content, frames) => group(content, animate('opacity', frames));
const draw = (d, color, width, start, end) => path(d, color, width,
  animate('stroke-dashoffset', {[start]:100, [end]:0, 72:0, 98:100}), 'pathLength="100" stroke-dasharray="100 101"');
const pulse = (d, color, width, start, end, length=14) => path(d, color, width,
  animate('stroke-dashoffset', {[start]:length+4, [end]:-105}, true), `pathLength="100" stroke-dasharray="${length} 125" stroke-linecap="round"`);

// Keep movement in local units while masking in the artwork's own coordinate space.
function ink(letter, content) {
  return `<g transform="scale(.168919) translate(-96 -70)"><g mask="url(#sw-official-${letter})">
    <g transform="translate(96 70) scale(5.92)">${content}</g></g></g>`;
}
const flood = color => `<rect width="100" height="115" fill="${color}"/>`;
const face = (key, color = 'var(--ink-'+key+')') => ink(key, flood(color));
const logo = (s, w=s) => face('s', s) + face('w', w);
const both = fn => ['s','w'].map(fn).join('');


const grid = many(11, i => path(`M0 ${i*11}h100M${i*10} 0v115`, '#437095', .65));
const label = (x,y,txt) => `<text x="${x}" y="${y}" font-family="monospace" font-size="11" text-anchor="middle" fill="white">${txt}</text>`;

const watermark = '<g opacity=".22">' + logo('#a6d7e8','#f7798e') + '</g>';
const plate = backplate + watermark;
function sweep(id, content, frames) {
  return `<clipPath id="${id}-sweep"><rect width="100" height="115">${animate('height', frames)}</rect></clipPath>
    <g clip-path="url(#${id}-sweep)">${content}</g>`;
}
function drafting(blue, id) {
  const lines = blue ? backplate.replace('#102338','#103c77') + grid :
    path('M5 1V114M95 1V114M0 7H100M0 108H100M50 0V115M0 57H100','var(--sw-guide)',1) +
    '<circle cx="50" cy="57" r="46" fill="none" stroke="var(--sw-guide)" stroke-dasharray="4 3"/>' +
    path('M5 8l5 -3v6zM95 8l-5 -3v6zM6 108l-3 -6h6zM95 108l-3 -6h6z','var(--sw-guide)',1.4);
  const edges = (key, shapes) => ink(key, `<g transform="translate(1.35 1.35) scale(.168919)"
    fill="none" stroke="${blue?'white':'var(--ink-'+key+')'}" stroke-width="23">${shapes}</g>`);
  const use = (key, extra='') => `<use href="#sw-${key}" ${extra}/>`;
  const outlines = edges('s',use('curve')) + edges('w',use('legs')+use('peak','clip-path="url(#sw-center)"'));
  const guides = blue ? path('M2 0H98',cyan,3) : path('M0 0H100','var(--sw-guide)',1.5) + dot(5,0,3,'var(--ink-w)');
  const scan = {0:0,48:115,52:115,100:0};
  const fill = blue ? logo('#4296ea','#8ac4fc') : logo();
  return lines + fade(outlines, {0:.6,50:.92,100:.6}) +
    sweep(id, '<g opacity=".68">'+fill+'</g>'+outlines, scan) +
    slide(guides, {0:'0 0',48:'0 115',52:'0 115',100:'0 0'});
}

function assembly() {
  const parts = [[-16,-15],[16,-15],[-16,15],[16,15]];
  const pieces = parts.map(([dx,dy], i) => {
    const x = i%2*50, y = Math.floor(i/2)*57.5;
    const panel = `<svg x="${x}" y="${y}" width="50" height="57.5" viewBox="${x} ${y} 50 57.5" overflow="hidden">
      ${logo('#7698b4','#db8050')}</svg>`;
    const open = dx+' '+dy;
    return slide(panel, {0:open,[12+i*3]:open,[42+i*3]:'0 0',64:'0 0',96:open});
  }).join('');
  const scaled = group(pieces,animate('scale',{0:.74,21:.74,51:.96,64:.96,96:.74}));
  return path('M50 0V115M0 57H100','var(--sw-guide)',1.3)
    + slide(scaled, {0:'13 15',21:'13 15',51:'2 2',64:'2 2',96:'13 15'});
}

function isometric() {
  const relief = many(6, i => slide(logo('#59738b','#782342'),
    {0:`${6-i} ${(6-i)*2}`,50:`${i-6} ${(6-i)*2}`,100:`${6-i} ${(6-i)*2}`}));
  const tilt = group(relief+logo('#d1dfec','#eb5c79'),animate('skewX',{0:-23,50:23,100:-23}));
  const scale = group(tilt,animate('scale',{0:'.76 .71',25:'.88 .79',50:'.76 .71',75:'.88 .79',100:'.76 .71'}));
  return slide(scale,{0:'28 12',25:'6 7',50:'-4 12',75:'6 7',100:'28 12'});
}

function punching(id) {
  const holes = many(11, i => `<path d="M0 ${5+10*i}H100" stroke="#07121f" stroke-width="7" stroke-linecap="round" stroke-dasharray=".2 9.8"/>`);
  const reveal = sweep(id, both(k=>ink(k,flood('#657381') + holes)), {0:0,50:115,100:0});
  const die = '<rect x="-3" y="-4" width="106" height="8" rx="2" fill="#304761" stroke="#e3eaf1"/>' +
    many(10, i=>dot(i*10+5,0,2.4,copper));
  return flood('#b6c5d1') + logo('#94a6b5','#7d8fa1') + reveal + slide(die,{0:'0 0',50:'0 115',100:'0 0'});
}

function metal(id) {
  const gradient = `<linearGradient id="${id}" x1="0" x2=".34" y2="1">
    <stop stop-color="#a84b19"/><stop offset=".24" stop-color="#ffd7a0"/><stop offset=".46" stop-color="#bd5b29"/>
    <stop offset=".66" stop-color="#ffce92"/><stop offset="1" stop-color="#914321"/></linearGradient>`;
  // Keep the same five vertices as each bend wraps around its die.
  const straight='M25 1L28 28L31 56L35 84L38 113';
  const first='M25 1L38 113L49 83L60 53L71 23';
  const second='M25 1L38 113L51 32L59 71L64 113';
  const bar = path(wire.w,`url(#${id})`,12,animate('d',{
    0:straight,15:first,30:second,45:wire.w,55:wire.w,70:second,85:first,100:straight
  }),'stroke-linejoin="round"');
  const dies = [[38,106],[51,34],[64,106]].map(([x,y],i)=>
    fade(dot(x,y,5,'#58301f')+dot(x,y,2.7,'#ffd69a'),{[i*15+8]:0,[i*15+15]:1,[85-i*15]:1,[92-i*15]:0})).join('');
  return gradient + face('s',`url(#${id})`) + bar + dies;
}

function powder(id) {
  const mist = many(42,i=>dot((i*37)%100, -(i*17%19), 1+(i%4)*.45, i%2?steel:'#e44563'));
  const finish = sweep(id, logo('#364866','#b12749'), {0:0,48:115,54:115,100:0});
  return logo('#aab8c5','#798d9d') + finish +
    slide(mist+path('M-3 -20H103','#7896ac',4),{0:'0 0',48:'0 135',54:'0 135',100:'0 0'});
}

function panel() {
  const parts = many(3,i=>{
    const module = `<rect width="32" height="101" rx="2" fill="#bdcad6" stroke="#50677b"/>
      <rect x="4" y="10" width="24" height="71" rx="2" fill="#172a3c"/>
      ${many(5,j=>path(`M8 ${32+j*9}h16`,steel,4))}
      ${fade(dot(11,19,3,live),{0:.15,[28+i*7]:.15,[34+i*7]:1,65:1,86:.15})}${dot(21,19,3,'#f37658')}
      ${path('M6 88H26M6 92H26','#718196',2)}
      <svg y="28" width="32" height="49" viewBox="${i*34} 0 32 115" overflow="hidden">
        ${logo('#e5edf6','#d83652')}</svg>`;
    const start = `${i*34} ${i===1?-13:27}`;
    const docked = `${i*34} 7`;
    return slide(module,{0:start,[28+i*6]:docked,64:docked,100:start});
  });
  return slide(group(parts,animate('scale',{0:.79,40:1,64:1,100:.79})),
    {0:'10.5 12',40:'0 0',64:'0 0',100:'10.5 12'});
}

// Power and plant control.
function singleLine() {
  const main = 'M50 0V15M10 34H90M50 27V34';
  const feeders = [17,50,83].map((x,i)=>{
    const d = `M${x} 34V91`;
    return path(d,steel,3) + draw(d,live,3,19+9*i,36+i*9) +
      `<rect x="${x-5}" y="51" width="10" height="18" fill="#182b43" stroke="#b4c9db" stroke-width="2"/>` +
      dot(x,95,12,steel) + dot(x,95,10,'#102338') + label(x,99,'M')+
      fade(dot(x,95,9,live),{[27+9*i]:0,[36+9*i]:1,72:1,93:0});
  }).join('');
  return plate+path(main,steel,3)+draw(main,live,3,2,22)+feeders+
    group(path('M50 27L50 13',copper,4),animate('rotate',{5:'-45 50 27',16:'0 50 27',77:'0 50 27',95:'-45 50 27'}));
}

// Resample curves by distance so the live signal and letter have matching
// vertices. Interpolating the coordinates keeps a continuous moving stroke.
const samples = new Map();
function sample(d) {
  if (!samples.has(d)) {
    const curve = document.createElementNS('http://www.w3.org/2000/svg','path');
    curve.setAttribute('d', d);
    const length = curve.getTotalLength();
    samples.set(d, many(65, i => {
      const pt = curve.getPointAtLength(length*i/64);
      return (i?'L':'M')+round(pt.x)+' '+round(pt.y);
    }));
  }
  return samples.get(d);
}
function bend(from, to, color, width, offset=0) {
  const a=sample(from), b=sample(to);
  return path(a,color,width,animate('d',{[10+offset]:a,[45+offset]:b,64:b,96:a}),
    'stroke-linejoin="round" stroke-linecap="round"');
}

// Only the outer crossings sit in front of the W. Draw the two short
// overpasses while the wire has settled into the central arc of the S.
function overpasses(d, color, width, segments) {
  const extra = `pathLength="100" stroke-dasharray="${segments}"`;
  return fade(path(d,'#102338',width+3,'',extra)+path(d,color,width,'',extra),
    {0:0,49:0,54:1,63:1,68:0});
}

function threePhase() {
  const phases = [cyan,'#f86971','#ffd15e'];
  return backplate + grid + phases.map((color,i)=>{
    const wave = phase => many(65, j => (j?'L':'M')+round(3+94*j/64)+' '+round(57+31*Math.sin(Math.PI*(j/32+phase))));
    const first = wave(i*2/3);
    const target = sample([wire.s,'M25 6L38 106L51 32','M51 32L64 106L78 6'][i]);
    return path(first,color,6,animate('d',{0:first,12:wave(i*2/3-.5),24:wave(i*2/3-1),50:target,
      65:target,88:wave(i*2/3-1.5),100:first}),'stroke-linecap="round" stroke-linejoin="round"');
  }).join('') + overpasses(sample(wire.s),cyan,6,'0 38 6 9 6 50');
}

function gauge(calibration) {
  const dial = many(25,i=>`<g transform="rotate(${i*10-120} 50 58)">
    ${path('M50 12V'+(i%4?17:23), i===12&&calibration?live:i>19?'#f56772':steel, i%4?2:4)}</g>`);
  const turns = calibration ? {0:0,16:-54,31:32,43:-15,56:7,67:0,100:0} : {0:-86,21:56,33:27,54:84,75:13,100:-86};
  const needle = group(path('M50 58V23', '#ff655a',4),
    animate('rotate',Object.fromEntries(Object.entries(turns).map(([n,a])=>[n,a+' 50 58']))));
  return dot(50,58,50,calibration?'#14443e':'#11283d')+watermark+dial+needle+dot(50,58,7,steel)+dot(50,58,3,'#152738')+
    label(50,85,calibration?'0.00':'kWh')+fade(dot(50,94,3,live),{0:0,55:0,65:1,90:1,100:0});
}

function ladder() {
  return plate + path('M6 11V103M94 11V103',steel,4) + many(4,i=>{
    const y=21+i*24;
    const rung=path('M6 0H22M28 0H45M51 0H70M86 0H94M22 -7V7M28 -7V7M45 -7V7M51 -7V7',steel,2.7)
      +dot(78,0,8,steel)+dot(78,0,5,'#102338');
    return `<g transform="translate(0 ${y})">${rung}
      ${draw('M6 0H70',live,4,5+i*12,14+i*12)}${fade(dot(78,0,5,live),{[12+i*12]:0,[15+i*12]:1,72:1,98:0})}</g>`;
  });
}

function network() {
  const nodes = [[50,10],[89,32],[89,82],[50,104],[11,82],[11,32]];
  return backplate+nodes.map(([x,y],i)=>{
    const d = `M${x} ${y}L50 57`;
    return path(d,steel,2.2)+pulse(d,cyan,5,2+i*12,34+i*12,26)+dot(x,y,8,'#5e92ad')+dot(x,y,4,live);
  }).join('')+
    '<rect x="33" y="40" width="34" height="34" rx="5" fill="#0a1724" stroke="#6edfff" stroke-width="3"/>'+
    `<g transform="translate(36 41) scale(.28)">${fade(logo('#e2e8ed','#ed4c6b'),{0:.52,47:1,100:.52})}</g>`;
}

function scada() {
  const tanks = [8,65].map((x,i)=>`<g transform="translate(${x} 0)">
    <rect y="13" width="27" height="65" rx="7" fill="#182e43" stroke="${steel}" stroke-width="2.5"/>
    <rect y="20" x="4" width="19" height="54" fill="${i?live:cyan}">
      ${animate('y',i?{0:68,50:24,100:68}:{0:24,50:68,100:24})}${animate('height',i?{0:6,50:50,100:6}:{0:50,50:6,100:50})}
    </rect></g>`).join('');
  const pipe = 'M22 78V96H79V78';
  return plate+tanks+path(pipe,steel,5)+path(pipe,live,3,animate('stroke-dashoffset',{0:0,50:-96,100:0}),'stroke-dasharray="7 5"')
    +dot(50,96,12,'#26886e')+group(path('M50 87V105M41 96H59',live,4),animate('rotate',{0:'0 50 96',50:'720 50 96',100:'0 50 96'}));
}

function fieldWires() {
  const paths = ['M89 21C70 2 12 6 12 30Q12 48 50 55','M50 55C110 64 89 115 9 84',
    'M23 10L38 106L51 32','M51 32L65 106L77 10'];
  const cables = ['#67d8fc','#ffd76b','#ed7354','#75e5b9'].map((color,i)=>{
    const x = 14+24*i;
    const d = `M${x} 10V23C${x} 43 ${96-x} 54 ${96-x} 78V104`;
    return bend(d,paths[i],'#09101a',10,i*3)+bend(d,paths[i],color,6,i*3);
  }).join('');
  const terminals = many(4,i=>{
    const x = 14+24*i;
    return dot(x,10,6,steel)+dot(x,10,3,'#35445a')+dot(96-x,104,6,steel)+dot(96-x,104,3,'#35445a');
  });
  return backplate+fade(path('M0 9H100M0 104H100','#415468',16)+terminals,{9:1,38:0,67:0,96:1})+cables+
    overpasses(sample(paths[0]),'#67d8fc',6,'0 76 14 15')+
    overpasses(sample(paths[1]),'#ffd76b',6,'0 7 12 85');
}

function acquisition() {
  const analog='M1 57Q13 -5 26 57T51 57T76 57T101 57';
  const digital = many(12,i=>`H${round(8.33*(i+1))}V${round(57-27*Math.sin((i+1)*Math.PI/3))}`);
  return backplate+grid+bend(analog,wire.s,cyan,5)+bend('M0 57'+digital,'M25 5L38 109L51 32L64 109L78 5','#ffca6c',5,9)+
    overpasses(sample(wire.s),cyan,5,'0 38 6 9 6 50')+
    fade(many(11,i=>dot(round(8.33*(i+1)),round(57-27*Math.sin((i+1)*Math.PI/3)),3,live)),{9:1,30:0,78:0,96:1});
}

// Material handling and measurement.
function conveyor() {
  const rollers = [[17,31],[84,73]].map(([x,y])=>dot(x,y,13,'#39566e')+
    group(path(`M${x-8} ${y}h16M${x} ${y-8}v16`,steel,3),
      animate('rotate',{0:`0 ${x} ${y}`,100:`720 ${x} ${y}`},true))).join('');
  return rollers+path(wire.s,'#546275',14)+path(wire.s,copper,8,
    animate('stroke-dashoffset',{0:0,100:-196},true),'stroke-dasharray="1 13" stroke-linecap="round"')+
    face('w','#b53d4f');
}

function loadCell() {
  const beam = path('M4 86H96',steel,7,animate('d',{0:'M4 86Q50 86 96 86',24:'M4 86Q50 104 96 86',37:'M4 86Q50 97 96 86',44:'M4 86Q50 99 96 86',58:'M4 86Q50 86 96 86'}));
  const block = '<rect x="25" width="50" height="26" rx="4" fill="#647b91"/>'+label(50,17,'kg');
  return beam + path('M12 89V105M88 89V105M0 105H100','#8298aa',5)+
    slide(block,{0:'0 -9',18:'0 2',24:'0 12',37:'0 6',44:'0 8',68:'0 -9'})+
    slide(`<g transform="scale(.5)">${logo()}</g>`,
      {0:'25 28',18:'25 28',24:'25 38',37:'25 33',44:'25 34',58:'25 28'});
}

function dosing() {
  const material = many(36,i=>{
    const start=i%19;
    return dot(5+(i*37)%90,0,2+i%3, i%2 ? copper : '#ffd47b',
      animate('cy',{[start]:-6,[start+40]:123},true));
  });
  const fill = '<rect width="100" height="115" fill="#ce8a4d">'+animate('y',{0:110,52:0,67:0,100:110})+'</rect>';
  return both(k=>ink(k,flood(k==='s'?'#48586b':'#722c43')+fill+material));
}

function control() {
  const track = many(80,i=>(i?'L':'M')+round(i*1.22+2)+' '+round(54+44*Math.exp(-i*.053)*Math.cos(i*.28)));
  return plate+grid+path('M0 54H100',live,2,'','stroke-dasharray="6 4"')+
    path(track,'#6b6253',2)+draw(track,'#ffbe63',4,3,57)+fade(dot(95,54,5,live),{54:0,58:1,72:1,82:0});
}

const scenes = {
  cad: id => drafting(false,id), blueprint: id => drafting(true,id),
  assembly, isometric, punching, metal, powder, panel, singleLine, threePhase,
  metering: () => gauge(false), ladder, network, scada, fieldWires, acquisition,
  conveyor, loadCell, dosing, calibration: () => gauge(true), control
};

export function themeMark(key,id) {
  return `<svg class="sw-monogram sw-woven sw-study" viewBox="0 0 100 115" aria-hidden="true"
    style="--sl:#4a515b;--wl:#8a1734;--sd:#c9ced6;--wd:#db3a57">
    ${scenes[key](id)}
  </svg>`;
}
