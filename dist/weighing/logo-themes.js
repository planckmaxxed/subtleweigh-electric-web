// Process studies on a 100 × 115 grid. Each timeline is a closed six-second
// cycle. Motion along a track is linear, mechanical changes ease at the stops.

const many = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
const round = n => Math.round(n * 100) / 100;
const wire = {
  s: 'M95 24C74 7 14 3 14 31C14 61 89 45 89 74C89 101 32 102 8 80',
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
// Keep movement in local units while masking in the artwork's own coordinate space.
function ink(letter, content) {
  return `<g transform="scale(.168919) translate(-96 -70)"><g mask="url(#sw-official-${letter})">
    <g transform="translate(96 70) scale(5.92)">${content}</g></g></g>`;
}
const flood = color => `<rect width="100" height="115" fill="${color}"/>`;
const face = (key, color = 'var(--ink-'+key+')') => ink(key, flood(color));
const logo = (s, w=s) => face('s', s) + face('w', w);
function sweep(id, content, frames) {
  return `<clipPath id="${id}-sweep"><rect width="100" height="115">${animate('height', frames)}</rect></clipPath>
    <g clip-path="url(#${id}-sweep)">${content}</g>`;
}
function drafting(id) {
  const guide = 'var(--sw-guide)';
  const guides = path('M5 1V114M95 1V114M0 8H100M0 108H100',guide,.8)
    + path('M50 0V115M0 57H100',guide,.9,'','stroke-dasharray="6 3 1 3"')
    + '<circle cx="50" cy="57" r="46" fill="none" stroke="var(--sw-guide)" stroke-dasharray="4 3"/>'
    + path('M5 8l5 -3v6zM95 8l-5 -3v6zM5 108l-3 -6h6zM95 108l-3 -6h6z',guide,1.15);
  const edges = (key, shapes) => ink(key, `<g transform="translate(1.35 1.35) scale(.168919)"
    fill="none" stroke="var(--ink-${key})" stroke-width="19">${shapes}</g>`);
  const outlines = edges('s','<use href="#sw-curve"/>') +
    edges('w','<use href="#sw-legs"/><use href="#sw-peak" clip-path="url(#sw-center)"/>');
  const scan = path('M0 0H100',guide,1.2) + path('M6 -6V6M0 0H12','var(--ink-w)',1.8)
    + dot(6,0,2.5,'var(--ink-w)');
  return fade(guides,{0:.74,20:.74,51:.14,78:.14,100:.74}) + outlines +
    sweep(id,logo(),{0:0,10:0,50:115,81:115,100:0}) +
    fade(slide(scan,{0:'0 0',10:'0 0',50:'0 115'}),{0:0,10:1,44:1,50:0});
}

// Sample the S by arc length. Split each half of W at its corner so every
// frame retains both vertices and the two inside ends meet at the same point.
const smooth = t => {
  t = Math.max(0,Math.min(1,t));
  return t*t*t*(10+t*(-15+6*t));
};
function targets() {
  const line = document.createElementNS('http://www.w3.org/2000/svg','path');
  line.setAttribute('d',wire.s);
  const length = line.getTotalLength();
  const coords = i => Array.from({length:65},(_,j)=>{
    if (i === 0) return line.getPointAtLength(length*j/64);
    const k = i === 1 ? j : 64-j;
    const t = k <= 36 ? k/36 : (k-36)/28;
    const x = k <= 36 ? 25+13*t : 38+12*t;
    return {x:i===1?x:100-x, y:k<=36 ? 7+100*t : 107-75*t};
  });
  return [0,1,2].map(coords);
}
let cycle;
function threePhase(id) {
  const colours = ['#51e3ff','#ff6676','#ffcf52'];
  // Two complete electrical cycles. The phase spacing stays 120 degrees
  // until the wires separate from the trace, then resumes on the way out.
  if (!cycle) cycle = targets().map((points,i)=>{
    const frames = {};
    for(let f=0;f<=120;f++){
      if (f>55 && f<94) continue;
      const t = f/120;
      // Pull the two lower wires apart before bending them, so their
      // return legs never collapse onto one another halfway through.
      const fold = smooth((f-21)/34) - smooth((f-94)/26);
      const bend = i === 0 ? fold : smooth((f-26)/29) - smooth((f-94)/22);
      const span = i === 0 ? fold : smooth((f-21)/25) - smooth((f-101)/19);
      frames[f*100/120] = points.map(({x,y},j)=>{
        const u = i === 0 ? 1-j/64 : j/64;
        const signal = 57.5+30*Math.sin(2*Math.PI*(u-2*t+i/3));
        const px = (1-span)*(4+92*u)+span*x;
        const py = (1-bend)*signal+bend*y;
        return (j?'L':'M')+round(px)+' '+round(py);
      }).join('');
    }
    return frames;
  });
  const scope = '<rect width="100" height="115" fill="#081a2b"/>'
    + fade(many(11,i=>path(`M0 ${7.5+i*10}H100M${i*10} 0V115`,'#436688',.65))
      + path('M0 57.5H100M50 0V115','#6d8daa',.9),{0:.8,21:.8,48:.22,78:.22,100:.8});
  const lines = cycle.map((frames,i)=>{
    const track = id+'-phase-'+i;
    return `<path id="${track}" d="${frames[0]}" fill="none">${animate('d',frames,true)}</path>
      <use href="#${track}" stroke="#061322" stroke-width="10"/>
      <use href="#${track}" stroke="${colours[i]}" stroke-width="6.8"/>
      <use href="#${track}" stroke="#fff" stroke-opacity=".33" stroke-width="1.6"/>`;
  }).join('');
  const bridge = `<clipPath id="${id}-bridges"><path d="M21 34H37V60H21ZM63 48H80V76H63Z"/></clipPath>
    <g clip-path="url(#${id}-bridges)">${path(wire.s,'#061322',10)+path(wire.s,colours[0],6.8)+path(wire.s,'#a4f5ff',1.6)}</g>`;
  return scope+'<g stroke-linejoin="round" stroke-linecap="round">'+lines+
    fade(bridge,{0:0,44:0,46:1,78:1,80:0})+'</g>';
}
export function themeMark(key,id) {
  return `<svg class="sw-monogram sw-woven sw-study" viewBox="0 0 100 115" aria-hidden="true"
    style="--sl:#4a515b;--wl:#8a1734;--sd:#c9ced6;--wd:#ed4968">
    ${key==='cad'?drafting(id):threePhase(id)}
  </svg>`;
}
