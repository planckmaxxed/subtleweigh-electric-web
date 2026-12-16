// Adapter for the local, bundled Three.js scene in plant.html. The tour retains
// its original cameras and loop. The two optional views borrow that same scene.
window.swSetupWorld = function ({
  renderer, scene, camera, day, fill, terrain, areas, sky, resize,
  Mesh, Group, Box, Plane, Torus, Stone, Material, Vec, Texture, Scene,
  Shader, Target, Instanced, Transform
}) {
  const root = document.documentElement;
  const {truck, perimeter, lamps} = terrain.userData;
  const ambient = scene.children.find(node => node.isHemisphereLight);
  const clamp = (v,lo,hi) => Math.max(lo, Math.min(v,hi));
  const emit = (name, detail) => window.dispatchEvent(new CustomEvent('sw-' + name, {detail}));
  const {sin, cos, PI, hypot, atan2} = Math;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const turn = angle => atan2(sin(angle),cos(angle));
  const canvas = renderer.domElement;
  let theme, retro = false, mode = '', previousFocus;
  const pose = {yaw:0,pitch:0,lean:0,focus:0,unfold:0,hover:-1,which:''};

  function mesh(parent, geometry, material, x, y, z) {
    const item = new Mesh(geometry, material);
    item.position.set(x,y,z);
    item.raycast = () => {};
    parent.add(item);
    return item;
  }
  const box = new Box(1,1,1);
  const basic = color => new Material({color});
  function block(parent, color, x,y,z, width,height,depth) {
    const item = mesh(parent,box,basic(color),x,y,z);
    item.scale.set(width,height,depth);
    return item;
  }
  function texture(draw,size = 128) {
    const node = document.createElement('canvas');
    node.width = node.height = size;
    draw(node.getContext('2d'),size);
    return new Texture(node);
  }
  const soft = texture((ctx,size)=>{
    const c = size/2;
    const gradient = ctx.createRadialGradient(c,c,0,c,c,c);
    for (const [at,a] of [[0,1],[.12,.66],[.37,.25],[.7,.08],[1,0]]) {
      gradient.addColorStop(at, 'rgba(255,255,255,' + a + ')');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,size,size);
  });
  const glowMaterial = (color,opacity,map=soft) => new Material({
    color, map, opacity, transparent:true, blending:2, depthWrite:false
  });
  const plane = new Plane(1,1);
  const effects = [];
  function nightLayer(parent) {
    const layer = new Group();
    effects.push(layer);
    parent.add(layer);
    return layer;
  }
  function spill(parent,x,y,z,width,depth,color=0xffaa43,opacity=.6) {
    const pool = mesh(parent,plane,glowMaterial(color,opacity),x,y,z);
    pool.rotation.x = -PI/2;
    pool.scale.set(width,depth,1);
    return pool;
  }
  // Each set of streetlights is one instanced draw. The lamps are taken
  // from the campus builder so their locations follow the actual model.
  const streets = nightLayer(terrain);
  function lampSet(geometry,material,height,scale) {
    const lights = new Instanced(geometry,material,lamps.length);
    const stamp = new Transform();
    lights.raycast = () => {};
    for (const [i,[x,z]] of lamps.entries()) {
      stamp.position.set(x,height,z);
      stamp.scale.set(...scale);
      if (geometry===plane) stamp.rotation.x=-PI/2;
      stamp.updateMatrix();
      lights.setMatrixAt(i,stamp.matrix);
    }
    streets.add(lights);
  }
  lampSet(box,basic(0xfff5ac),2.46,[.205,.29,.205]);
  lampSet(plane,glowMaterial(0xffb948,.64),.058,[5.3,5.3,1]);
  lampSet(plane,glowMaterial(0xffbc64,.82),2.46,[2.3,2.3,1]);
  const cab = nightLayer(truck);
  const beam = texture((ctx,size)=>{
    const gradient = ctx.createLinearGradient(0,0,0,size);
    gradient.addColorStop(0,'#fff');
    gradient.addColorStop(.3,'#ffffff8c');
    gradient.addColorStop(1,'#ffffff00');
    ctx.fillStyle = gradient;
    ctx.beginPath();ctx.moveTo(55,0);ctx.lineTo(73,0);ctx.lineTo(128,128);ctx.lineTo(0,128);ctx.fill();
    ctx.globalCompositeOperation='destination-in';
    const edge = ctx.createLinearGradient(0,0,size,0);
    for(const [at,a] of [[0,0],[.5,1],[1,0]])edge.addColorStop(at,'rgba(255,255,255,'+a+')');
    ctx.fillStyle = edge;ctx.fillRect(0,0,size,size);
  });
  for (const side of [-1,1]) {
    block(cab,0xfffcc3,.38*side,.62,1.25,.27,.15,.065);
    block(cab,0xff3517,.38*side,.55,-1.225,.22,.14,.04);
    const cone = mesh(cab,plane,glowMaterial(0xffed9b,.92,beam),side*.38,.069,3.22);
    cone.rotation.x=-PI/2;
    cone.scale.set(2.1,4.3,1);
    spill(cab,.38*side,.075,1.55,1.3,1.8,0xffed9b);
    spill(cab,.38*side,.075,-1.33,.76,1.3,0xff230e);
  }
  block(cab,0xffad16,0,1.297,0,.55,.14,.21);
  spill(cab,0,1.38,0,1.34,1.34,0xff820e);
  const kiln = nightLayer(areas[0].root);
  spill(kiln,-.65,.145,1.52,11,6,0xff4e0a,.91);
  for (const x of [-3.98,-2.33,1.02,2.67]) {
    const band = mesh(kiln,new Torus(.802,.027,6,36),basic(0xffad3c),x,1.73,1.52);
    band.rotation.y=PI/2;
  }
  const turbine = nightLayer(areas[2].root);
  for (const x of [.534,3.172,5.831]) spill(turbine,x,.96,2.26,4,4);
  const workshop = nightLayer(areas[4].root);
  const control = nightLayer(areas[5].root);
  for (const side of [-1,1]) {
    spill(workshop,side*2.7,.078,3.7,7,4);
    spill(control,side*2.6,.085,4.58,4.3,3.2);
    block(control,0xffcc62,side*5.708,4.12,2.54,2.31,1.1,.05).rotation.y=side*.844;
  }

  // Use real pane and lamp materials, preserving their original values for day.
  const materials = new Map();
  areas.forEach(({root},zone) => root.traverse(node=>{
    const m = node.material;
    if (!m?.color || m.map || materials.has(m)) return;
    const color=m.color.getHex();
    if ((zone===0 && color===15287328) || (zone===2 && color===16775399) ||
        (zone>=4 && (m.transparent || color===16774607))) {
      materials.set(m,{zone,color:m.color.clone(),emissive:m.emissive?.clone(),opacity:m.opacity});
    }
  }));
  const skyMap = sky.material.map;
  const nightSky = texture((ctx,n)=>{
    const grad=ctx.createLinearGradient(0,0,0,n);
    grad.addColorStop(0,'#030718');grad.addColorStop(.56,'#162c5a');grad.addColorStop(1,'#122031');
    ctx.fillStyle=grad;ctx.fillRect(0,0,n,n);
    for(let i=1;i<180;i++) {
      ctx.fillStyle=i%7?'#bdcde6':'#ffffff';
      ctx.fillRect((i*209)%n,(i*i*137)%(.6*n),1,2);
    }
    for (let i=0;i<3;i++) {
      ctx.beginPath();ctx.moveTo(0,n);
      for(let x=0;x<=n;x++)ctx.lineTo(x,n*(.5+.055*i)+12*sin(x/40+i)+5*cos(x/12+1)+2*sin(x/2));
      ctx.lineTo(n,n);ctx.fillStyle=['#122554','#111d36','#071425'][i];ctx.fill();
    }
  },512);
  nightSky.colorSpace = skyMap.colorSpace;
  const originalLights = [day,fill,ambient].map(l=>[l.color.getHex(),l.intensity]);
  const ground = ambient.groundColor.getHex();
  function setTheme(next) {
    if (next===theme && theme) return;
    theme=next || 'light';
    const contrastNight=theme==='contrast';
    const night=theme==='dark'||contrastNight;
    const palette=contrastNight ? [[0x9ce2ff,1.5],[0x7ca1ff,.79],[0x99cfff,.73]] :
      night ? [[0x8caefa,1.12],[0x5e7ffd,.62],[0x96bafa,.58]] :
      originalLights;
    [day,fill,ambient].forEach((light,i)=>{
      light.color.setHex(palette[i][0]);light.intensity=palette[i][1];
    });
    ambient.groundColor.setHex(night ? 0x473871 : ground);
    for(const layer of effects)layer.visible=night;
    for(const [mat,old] of materials) {
      mat.color.copy(old.color);
      if(mat.emissive)mat.emissive.copy(old.emissive);
      mat.opacity=old.opacity;
      if (!night)continue;
      if (old.zone===0)mat.emissive?.setHex(0xce3107);
      else {
        mat.color.setHex(0xffdf93);
        mat.emissive?.setHex(0xffb957);
        if(mat.transparent)mat.opacity=.62;
      }
    }
    sky.material.map=night?nightSky:skyMap;
    day.shadow.needsUpdate=true;
  }
  setTheme(root.dataset.theme);
  addEventListener('sw-theme',event=>setTheme(event.detail));
  new MutationObserver(()=>setTheme(root.dataset.theme)).observe(root,{attributes:true,attributeFilter:['data-theme']});
  addEventListener('sw-retro',event=>{
    retro=!!event.detail;
    canvas.classList.toggle('sw-pixel', retro);
    resize();
  });

  addEventListener('sw-crt',event=>document.body.classList.toggle('sw-crt',!!event.detail));

  // Only the contrast mode pays for a second pass. Detect hard edges in
  // linear colour, then restore sRGB before drawing the canvas.
  let contrast, frozenFrame;
  function render() {
    // Keep the last canvas image behind the pause menu. A theme or size
    // change invalidates it without restarting the clock.
    if (mode==='driving' && state.paused) {
      const key=theme+'-'+canvas.width+'-'+canvas.height;
      if (frozenFrame===key) return;
      frozenFrame=key;
    } else frozenFrame=null;
    if (theme!=='contrast') {
      renderer.clear();renderer.render(scene,camera);
      return;
    }
    if (!contrast) {
      const target=new Target(1,1);
      const post=new Scene();
      const shader=new Shader({
        depthTest:false,depthWrite:false,
        uniforms:{image:{value:target.texture}},
        vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader:`
          varying vec2 uv0;
          uniform sampler2D image;
          float luma(vec2 p){vec4 c=texture2D(image,p);return dot(c.rgb,vec3(.21,.72,.07))+.26*c.a;}
          void main(){
            vec2 delta=1.12/vec2(textureSize(image,0));
            vec4 c=texture2D(image,uv0);
            vec2 edge=vec2(luma(uv0+delta.xy)-luma(uv0-delta.xy),
              luma(uv0+vec2(delta.x,-delta.y))-luma(uv0+vec2(-delta.x,delta.y)));
            float strength=smoothstep(.105,.52,length(edge));
            vec3 ink=c.r>c.b?vec3(1.,.82,.04):vec3(.09,.94,1.);
            c.rgb=mix(clamp(1.18*c.rgb-.012,0.,1.),ink,strength*.96);
            gl_FragColor=vec4(c.rgb*max(c.a,strength),max(c.a,strength));
            #include <colorspace_fragment>
          }`
      });
      mesh(post,new Plane(2,2),shader,0,0,0).frustumCulled=false;
      contrast={post,target};
    }
    const {post,target}=contrast;
    target.setSize(canvas.width,canvas.height);
    renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.clear();renderer.render(post,camera);
  }

  // The moving target also has a stationary keyboard equivalent in the overview.
  const truckLink=document.createElement('button');
  truckLink.type='button';truckLink.id='sw-truck-link';
  truckLink.textContent='Drive the campus truck';
  truckLink.onclick=()=>emit('discovery','truck');
  canvas.parentElement.append(truckLink);
  function truckHit(event) {
    if (!terrain.visible || mode) return false;
    const point = truck.localToWorld(new Vec(0,.76,0)).project(camera);
    const dx=(point.x+1)*innerWidth*.5-event.clientX;
    const dy=(1-point.y)*innerHeight*.5-event.clientY;
    const radius=Math.max(21, innerHeight*.028);
    if(Math.abs(point.z)>1||hypot(dx,dy)>radius)return false;
    emit('discovery','truck');
    return true;
  }
  // Lay a navigation graph over the existing road centre lines. The perimeter
  // is sampled directly from the original Catmull-Rom spline. Intersections
  // share one node so a route can use either side of the roundabout.
  const nodes = [], roads = [];
  function node(x,z) {
    const found = nodes.find(point=>hypot(point.x-x,point.z-z)<.001);
    if(found)return found;
    const result = {x,z,links:[]};
    nodes.push(result);
    return result;
  }
  function road(a,b,width) {
    const dx=b.x-a.x,dz=b.z-a.z;
    const length=hypot(dx,dz);
    if(length<.001)return;
    const segment={a,b,dx,dz,length,width,yaw:atan2(dx,dz)};
    a.links.push([b,length]);b.links.push([a,length]);
    roads.push(segment);
  }
  const ring=perimeter.getSpacedPoints(220).slice(0,-1).map(({x,z})=>node(x,z));
  function intersection(x,z) {
    const nearest=ring.reduce((a,b)=>hypot(a.x-x,a.z-z)<hypot(b.x-x,b.z-z)?a:b);
    nearest.x=x;nearest.z=z;
    return nearest;
  }
  const ore=node(-12,7);
  // The kiln flag sits just before the overhead conveyor so it stays visible.
  const depots=[
    [node(-6.4,-7),'Kiln'],[node(10,-7),'Power house'],[node(12,7),'HT yard'],
    [intersection(11,21),'Panel shop'],[intersection(-9,21),'Control room']
  ];
  for(const side of [-1,1]) {
    const z=side*7;
    const row=[intersection(-22.3,z),side<0?depots[0][0]:ore,node(0,z),
      side<0?depots[1][0]:depots[2][0],intersection(22.3,z)];
    for(let i=1;i<row.length;i++)road(row[i-1],row[i],.74);
    road(row[2],node(0,side*3.05),.74);
  }
  ring.forEach((point,i)=>road(point,ring[(i+1)%ring.length],.8));
  const circle = Array.from({length:32},(_,i)=>node(3.05*sin(PI*i/16),3.05*cos(PI*i/16)));
  circle.forEach((point,i)=>road(point,circle[(i+1)%circle.length],.67));

  function nearestRoad(x,z) {
    let best=Infinity, hit;
    for (const s of roads) {
      if (Math.abs(s.a.z-z)>s.length+2 || Math.abs(s.a.x-x)>s.length+2)continue;
      const t=clamp(((x-s.a.x)*s.dx+(z-s.a.z)*s.dz)/(s.length*s.length),0,1);
      const cx=s.a.x+s.dx*t,cz=s.a.z+s.dz*t;
      const d=(cx-x)**2+(cz-z)**2;
      if(d<best) {best=d;hit={s,cx,cz,t};}
    }
    return hit;
  }
  function routeTo(end) {
    const queue=[end];
    for(const point of nodes){point.distance=Infinity;point.next=null;}
    end.distance=0;
    while(queue.length) {
      const point=queue.pop();
      for(const [other,cost] of point.links) {
        if(other.distance<=point.distance+cost)continue;
        other.distance=point.distance+cost;
        other.next=point;
        queue.push(other);
      }
    }
  }
  const hud = document.createElement('section');
  hud.id='sw-trip';
  hud.hidden=true;
  hud.tabIndex=-1;
  hud.innerHTML=`
    <div class="trip-hud">
      <div class="trip-head trip-box">
        <b class="trip-game">TRUCK TROUBLE</b>
        <span class="trip-time"></span><span class="trip-score"></span>
      </div>
      <div class="trip-actions">
        <button type="button" data-do="pause">Pause</button>
        <button type="button" data-do="restart">Restart</button>
        <button type="button" data-do="exit">Exit</button>
      </div>
    </div>
    <div class="trip-route trip-box">
      <canvas width="320" height="320" aria-label="Route map. Follow the yellow road to the flag."></canvas>
      <span class="trip-aim" role="status"></span>
    </div>
    <div class="trip-info trip-box" role="status"></div>
    <div class="trip-notice trip-box" hidden role="status"></div>
    <div class="trip-pads">
      <div>
        <button type="button" aria-label="Turn left" data-hold="left">◀</button>
        <button type="button" aria-label="Turn right" data-hold="right">▶</button>
      </div>
      <div>
        <button type="button" aria-label="Brake and reverse" data-hold="back">▼</button>
        <button type="button" aria-label="Accelerate" data-hold="go">▲</button>
      </div>
    </div>
    <div class="trip-pause trip-box" hidden>
      <b>PAUSED</b>
      <span>Follow the yellow route. Collect ore and deliver it to the marked depot. Find three hidden gems.</span>
      <span>Steer with the arrow keys, WASD or touch controls. Brake to reverse.</span>
      <button type="button" data-do="resume">Resume</button>
    </div>`;
  document.body.append(hud);
  const part=selector=>hud.querySelector(selector);
  const time=part('.trip-time'), score=part('.trip-score'), aim=part('.trip-aim');
  const pauseBox=part('.trip-pause'), notice=part('.trip-notice'), info=part('.trip-info');
  const map=part('canvas').getContext('2d');
  const game=new Group();
  terrain.add(game);
  game.visible=false;
  const goal=new Group();
  game.add(goal);
  const hoop=mesh(goal,new Torus(1.04,.084,6,44),basic(0xffdb36),0,.11,0);
  hoop.rotation.x=PI/2;
  const flag=new Group();
  goal.add(flag);
  block(flag,0x312344,0,1,0,.075,2,.075);
  block(flag,0xffd431,.5,1.72,0,1.02,.7,.098);
  for(const [x,y] of [[.85,1.89],[.52,1.55],[.18,1.89]])block(flag,0x30233f,x,y,0,.34,.34,.11);
  const gold = basic(0xffd740);
  const path=new Instanced(box,gold,110);
  path.frustumCulled=false;path.raycast=()=>{};game.add(path);
  const stamp=new Transform();
  stamp.scale.set(.145,.024,.37);
  const oreLoad=new Group();
  truck.add(oreLoad);
  oreLoad.visible=false;
  for(let i=0;i<6;i++)mesh(oreLoad,new Stone(.173,0),basic([0x872d1b,0xf48c37,0xa84b2f][i%3]),
    (i%3-1)*.246,.96+.06*(i%2),-.94+.33*(i%2));
  const gems=[[-22.3,-14],[6,-21],[-5,21]].map(([x,z])=>{
    const gem=mesh(game,new Stone(.45,0),basic(0x26f8ef),x,1,z);
    gem.scale.set(.86,1.4,.86);
    mesh(gem,new Torus(.62,.054,6,14),basic(0x442768),0,0,0);
    return gem;
  });
  const state={};
  function say(message) {
    notice.textContent=message;notice.hidden=false;
    state.note=1.65;
    if(window.swSoundEnabled?.())window.swTour?.chime?.(790);
  }
  function refreshScore(){
    const text=state.score+' pts', seconds=Math.ceil(state.time)+'s';
    if(score.textContent!==text)score.textContent=text;
    if(time.textContent!==seconds)time.textContent=seconds;
    time.classList.toggle('trip-low',state.time<=15);
  }
  function objective() {
    const [target,name]=state.loaded?depots[state.runs%depots.length]:[ore,'Ore bay'];
    state.target=target;
    goal.position.set(target.x,0,target.z);
    oreLoad.visible=state.loaded;
    aim.textContent=state.loaded?'Deliver to '+name:'Collect ore';
    routeTo(target);
  }
  const held = new Set(), fingers=new Map();
  function down(key) {
    if (held.has(key))return true;
    for(const pressed of fingers.values())if(pressed===key)return true;
    return false;
  }
  function clearControls(){
    fingers.clear();held.clear();
    for (const button of hud.querySelectorAll('[data-hold]'))button.classList.remove('held');
  }
  function enter(next) {
    if(mode && mode!==next)leave();
    if(!mode)previousFocus=document.activeElement;
    mode=next;window.swTour?.stop();
    document.body.classList.add('sw-'+next);
    hud.hidden=false;
    canvas.parentElement.inert=true;
    clearControls();
    hud.focus({preventScroll:true});
    day.shadow.needsUpdate=true;
  }
  function leave() {
    if(!mode)return;
    const old=mode;
    mode='';
    document.body.classList.remove('sw-'+old);
    game.visible=oreLoad.visible=false;
    hud.hidden=true;
    canvas.parentElement.inert=false;
    sky.visible=false;
    clearControls();
    day.shadow.needsUpdate=true;
    if(previousFocus?.getClientRects().length)previousFocus.focus({preventScroll:true});
    else canvas.focus({preventScroll:true});
    emit(old==='driving'?'truck-exit':'rooftop-exit');
  }
  function start() {
    enter('driving');
    hud.setAttribute('aria-label','Truck Trouble. Collect ore and deliver to the marked flag.');
    game.visible=true;
    for(const gem of gems)gem.visible=true;
    Object.assign(state,{x:-19.5,z:7,yaw:PI/2,view:PI/2,speed:0,runs:0,loaded:false,
      score:0,time:90,ready:true,paused:false,ended:false,gems:0,last:null,note:0});
    part('.trip-game').textContent='TRUCK TROUBLE';
    pauseBox.hidden=notice.hidden=true;
    part('[data-do=pause]').textContent='Pause';
    info.hidden=false;
    info.innerHTML='<b>Follow the gold route to the flag</b><span>Use WASD, arrows or touch to drive. The 90s clock starts when you move.</span>';
    refreshScore();objective();
  }
  function pause(value=true) {
    if(mode!=='driving'||state.ended)return;
    state.paused=value;state.last=null;frozenFrame=null;
    clearControls();
    part('[data-do=pause]').textContent=value?'Resume':'Pause';
    pauseBox.hidden=!value;
    info.hidden=value||!state.ready;
    notice.hidden=true;
    if(value)part('[data-do=resume]').focus();
    else hud.focus();
  }
  function rooftop() {
    enter('rooftop');
    hud.setAttribute('aria-label','Power house rooftop. Drag or use arrow keys to look around.');
    part('.trip-game').textContent='ROOFTOP';
    pauseBox.hidden=notice.hidden=true; game.visible=false;
    Object.assign(state,{yaw:.35,pitch:.27,paused:false,ended:false});
    info.hidden=false;info.textContent='Drag or use the arrows to look around';
  }
  window.swTruck={start,close:()=>{if(mode==='driving')leave()},pause,get active(){return mode==='driving'}};
  window.swRooftop={start:rooftop,close:()=>{if(mode==='rooftop')leave()},get active(){return mode==='rooftop'}};
  addEventListener('sw-truck',start);
  addEventListener('sw-rooftop',rooftop);
  const keys={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'go',KeyW:'go',ArrowDown:'back',KeyS:'back'};
  addEventListener('keydown',e=>{
    if(!mode||e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape') {
      e.stopPropagation();
      e.preventDefault();leave();
    } else if(keys[e.code]) {
      e.preventDefault();
      if(!state.paused)held.add(keys[e.code]);
    } else if(!e.repeat && mode==='driving' && (e.code==='KeyP'||e.code==='KeyR')) {
      e.preventDefault();
      if(e.code==='KeyP')pause(!state.paused);
      else start();
    }
  },true);
  addEventListener('keyup',e=>held.delete(keys[e.code]));
  function suspend(){clearControls();if(mode==='driving'&&!state.ready)pause();}
  addEventListener('blur',suspend);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
  for(const button of hud.querySelectorAll('button')) {
    const {do:action,hold}=button.dataset;
    if(action)button.onclick=()=>({exit:leave,restart:start,pause:()=>pause(!state.paused),resume:()=>pause(false)})[action]();
    if(!hold)continue;
    button.onpointerdown=e=>{
      if(state.paused||state.ended)return;
      e.preventDefault();button.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,hold);button.classList.add('held');
    };
    button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>{
      fingers.delete(e.pointerId);button.classList.remove('held');
    };
    button.onkeydown=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();held.add(hold);}};
    button.onkeyup=button.onblur=()=>held.delete(hold);
  }
  let drag;
  hud.addEventListener('pointerdown',e=>{
    if (mode!=='rooftop'||e.target.closest('button'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    hud.setPointerCapture(e.pointerId);
  });
  hud.addEventListener('pointermove',e=>{
    if(mode!=='rooftop'||drag?.id!==e.pointerId)return;
    state.yaw-=(e.clientX-drag.x)*.006;
    state.pitch-=(e.clientY-drag.y)*.004;
    drag.x=e.clientX;drag.y=e.clientY;
  });
  hud.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null;});
  function advance(dt) {
    const throttle=Number(down('go'))-Number(down('back'));
    const steer=Number(down('left'))-Number(down('right'));
    // Steering also works at rest so the player can always recover at a kerb.
    const braking=state.speed*throttle<0;
    const velocity=throttle<0?-3.7:throttle*6.6;
    const step=(braking?16:throttle?7.4:6.8)*dt;
    state.speed+=clamp(velocity-state.speed,-step,step);
    state.yaw+=steer*dt*2.27*(state.speed<-.2?-1:1);
    // The roundabout is only a truck length from the junctions. Ease onto
    // the circular lane and through to the opposite exit if the wheel is
    // released. Steering or reversing always overrides this assistance.
    const facing=cos(state.yaw);
    const radius=hypot(state.x,state.z);
    const assist=!steer && state.speed>.1 && radius<4.6;
    let guide;
    if (assist && Math.abs(state.x)<1.17 && Math.abs(facing)>.44 && facing*state.z<0) {
      const side=Math.abs(sin(state.yaw))>.44 ? Math.sign(sin(state.yaw)) : 1;
      guide=atan2(2*side,-Math.sign(state.z)*Math.max(.13,Math.abs(state.z)-2.66));
    } else if (assist && Math.abs(state.x)<1.85 && facing*state.z>0 && Math.abs(state.z)>2.16) {
      guide=atan2(-state.x,Math.sign(state.z)*1.64);
    } else if(assist && radius<3.8) {
      const direction=Math.sign(state.z*sin(state.yaw)-state.x*facing)||1;
      const aim=atan2(state.x,state.z)+direction*.47;
      guide=atan2(3.05*sin(aim)-state.x,3.05*cos(aim)-state.z);
    }
    if (guide!==undefined)state.yaw+=clamp(turn(guide-state.yaw)*dt*9,-dt*3.6,dt*3.6);

    const x=state.x+sin(state.yaw)*state.speed*dt;
    const z=state.z+cos(state.yaw)*state.speed*dt;
    const {s,cx,cz}=nearestRoad(x,z);
    const distance=hypot(x-cx,z-cz);
    let scale=Math.min(1,s.width/(distance||1));
    if (guide===undefined && !steer && Math.abs(state.speed)>.12) {
      let align=turn(s.yaw-state.yaw);
      if(Math.abs(align)>PI/2)align=turn(align+PI);
      // Light lane assistance. Straight roads and gentle curves remain easy
      // to hold with a touch pedal. Junctions are left to the driver.
      if(Math.abs(align)<.89) {
        state.yaw+=align*Math.min(1,dt*8);
        scale*=1-2.6*dt;
      }
    }
    state.x=cx+(x-cx)*scale;state.z=cz+(z-cz)*scale;
    if(distance>s.width+.001) {
      // Help a slightly early or late turn into a junction without crossing
      // the kerb. Outside a junction the driver slows against the verge.
      const sign=Math.sign(state.speed);
      const px=x+2.8*sign*sin(state.yaw),pz=z+2.8*sign*cos(state.yaw);
      const branch=nearestRoad(px,pz);
      const along=((branch.cx-state.x)*s.dx+(branch.cz-state.z)*s.dz)/s.length;
      if (Math.abs(state.x)<3 && Math.abs(Math.abs(state.z)-7)<1 &&
          facing*sign*Math.sign(state.z)<-.8 && s.dz===0) {
        const slide=Math.abs(state.speed)*dt;
        state.x+=clamp(-state.x,-slide,slide);
      } else if(branch.s!==s && Math.abs(cos(branch.s.yaw-state.yaw))>.62 &&
        hypot(px-branch.cx,pz-branch.cz)<2.85) {
        const step=Math.abs(state.speed)*dt*.84;
        const shift=clamp(along,-step,step)/s.length;
        state.x+=s.dx*shift;state.z+=s.dz*shift;
      } else state.speed*=1-dt*8;
    }
    if(hypot(state.x-state.target.x,state.z-state.target.z)<1.23) {
      state.loaded=!state.loaded;
      if(state.loaded) {
        state.score+=25;say('Ore loaded  +25');
      } else {
        state.runs++;state.score+=100;say('Delivery '+state.runs+'  +100');
      }
      objective();
    }
    for(const gem of gems) {
      if(gem.visible&&hypot(state.x-gem.position.x,state.z-gem.position.z)<1.02) {
        gem.visible=false;state.gems++;state.score+=50;
        say('Hidden gem '+state.gems+'/3  +50');
      }
    }
  }
  function route() {
    const {s,t,cx,cz}=nearestRoad(state.x,state.z);
    let point=s.a.distance+t*s.length<s.b.distance+(1-t)*s.length?s.a:s.b;
    const trail=[{x:cx,z:cz}];
    while(point){trail.push(point);point=point.next;}
    let offset=.24, count=0;
    for(let i=1;i<trail.length;i++) {
      const from=trail[i-1],dx=trail[i].x-from.x,dz=trail[i].z-from.z;
      const len=hypot(dx,dz);
      stamp.rotation.y=atan2(dx,dz);
      for(;offset<len;offset+=.81) {
        stamp.position.set(from.x+dx*offset/len,.075,from.z+dz*offset/len);
        stamp.updateMatrix();path.setMatrixAt(count++,stamp.matrix);
      }
      offset-=len;
    }
    path.count=count;
    path.instanceMatrix.needsUpdate=true;
    // North stays fixed. The red chevron rotates with the truck.
    const ctx=map;
    ctx.setTransform(5.95,0,0,5.95,160,160);
    ctx.clearRect(-27,-27,54,54);
    ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle='#817ca6';ctx.lineWidth=2.25;
    ctx.beginPath();
    for (const {a,b} of roads){ctx.moveTo(a.x,a.z);ctx.lineTo(b.x,b.z);}
    ctx.stroke();
    ctx.lineWidth=1.65;ctx.strokeStyle='#ffdb53';ctx.beginPath();
    for(const p of trail)ctx.lineTo(p.x,p.z);
    ctx.stroke();
    ctx.fillStyle='#ffdc52';
    ctx.fillRect(state.target.x-2,state.target.z-2,4,4);
    ctx.translate(state.x,state.z);ctx.rotate(-state.yaw+PI);
    ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(2.37,2.1);ctx.lineTo(0,1.37);ctx.lineTo(-2.37,2.1);ctx.closePath();
    ctx.strokeStyle='#fff';ctx.lineWidth=.84;ctx.stroke();ctx.fillStyle='#f04e41';ctx.fill();
  }
  function frame(x,y,z,dx,dy,dz,fov) {
    camera.position.set(x,y,z);
    camera.fov=fov;camera.near=.065;camera.far=160;
    camera.lookAt(dx,dy,dz);camera.updateMatrixWorld();camera.updateProjectionMatrix();
  }
  function update(dt,now) {
    if(mode==='rooftop') {
      state.yaw+=(Number(down('right'))-Number(down('left')))*1.2*dt;
      state.pitch+=(Number(down('back'))-Number(down('go')))*dt;
      state.pitch=clamp(state.pitch,.08,1.06);
      state.yaw=clamp(state.yaw,-1.3,1.53);
      const x=6.15,y=8.26,z=-12.15;
      const dx=-sin(state.yaw),dz=cos(state.yaw);
      frame(x,y,z,x+dx,y-Math.tan(state.pitch),z+dz,innerWidth<innerHeight?68:52);
      sky.visible=true;
      sky.position.set(x+dx*59,10,z+dz*59);
      sky.lookAt(x,10,z);sky.scale.set(Math.max(1.45,camera.aspect*.5),1.46,1);
      return;
    }
    if(sky.visible||sky.position.z!==-43) {
      sky.visible=false;sky.position.set(0,9,-43);sky.rotation.set(0,0,0);sky.scale.setScalar(1);
    }
    if(mode!=='driving')return;
    if(!state.paused&&!state.ended) {
      if(state.ready && (down('go')||down('back'))) {
        state.ready=false;info.hidden=true;
      }
      const seconds=state.last===null?0:Math.max(0,(now-state.last)/1000);
      if(!state.ready)state.time=Math.max(0,state.time-seconds);
      state.last=now;
      state.note=Math.max(0,state.note-dt);
      if(!state.note)notice.hidden=true;
      // Bound the integration step, even when rendering slows down on mobile.
      let remaining=Math.min(seconds,.2);
      while(remaining>0) {
        const step=Math.min(remaining,1/90);
        advance(step);remaining-=step;
      }
      refreshScore();route();
      if(!state.time){
        state.ended=true;clearControls();
        emit('game-over',{id:'truck',score:state.score});
      }
    }
    if(mode!=='driving')return;
    truck.position.set(state.x,.055,state.z);
    truck.rotation.y=state.yaw;
    if(!state.paused&&!motion.matches){
      for(const gem of gems)gem.rotation.y=now*.002;
    }
    state.view+=turn(state.yaw-state.view)*(1-Math.exp(-dt*9));
    const dx=sin(state.view),dz=cos(state.view);
    const narrow=innerWidth<innerHeight;
    const behind=narrow?4.1:3.6;
    const height=narrow?7.6:7.8;
    frame(state.x-behind*dx,height,state.z-behind*dz,
      state.x+dx*1.17,.35,state.z+dz*1.17,narrow?70:61);
    flag.rotation.y=state.view+PI;
  }
  return {pose,update,render,truckHit,active:()=>!!mode,
    ratio:()=>retro?clamp(405/Math.max(innerWidth,innerHeight),.21,.58):null};
};
