export const games = {
  ore: ['Ore Catcher','Catch the ore. Dodge the rocks.','cart'],
  kiln: ['Kiln Runner','Jump and slide past obstacles.','boot'],
  conveyor: ['Conveyor Chaos','Sort the cargo by colour.','box'],
  circuit: ['Circuit Rush','Rotate tiles to connect the grid.','bolt'],
  truck: ['Truck Trouble','Pick up ore and deliver it on time.','truck'],
  blocks: ['Factory Blocks','Match four crates or fill a row.','blocks']
};
export const secrets = {
  engineer: ['Sleeping engineer','Wake the hard hat in the control room.',7],
  cat: ['Factory cat','A little stray likes the weigh feeder.',2],
  chai: ['Tea break','Spot the steam beside the drive.',3],
  truck: ['Runaway truck','Tap the moving truck on the campus road.',0],
  rooftop: ['Secret rooftop','Find the ladder at the power plant.',4],
  shift: ['Night shift','Search the HT yard after dark.',5],
  cabinet: ['Hidden arcade','Look for a tiny cabinet in the panel room.',6],
  ufo: ['Close encounter','Tap the moon five times at night.',0],
  retro: ['Retro vision','Try the arrow code on the secrets page.'],
  gold: ['Golden six','Find a gold symbol in each environment.'],
  radio: ['Hidden jukebox','Find the radio in the control room.',7],
  ghost: ['Ghost in the machine','Stay still at the desk for 30 seconds.',8]
};
export const zones = {1:'Rotary kiln',2:'Weigh feeder',4:'Captive power',5:'HT yard',6:'Panel room',7:'Control room'};
export const pcSecrets = {
  track:['After Hours','Recover the lost recording in the Recycle Bin.'],
  wallpaper:['A new horizon','Find the hidden wallpaper.'],
  prototype:['First build','Launch the original ore prototype.'],
  prank:['Gotcha','Find the prank file.'],
  matrix:['Digital rain','Watch the characters fall in Terminal.'],
  transmission:['Contact','Receive a signal in Terminal.'],
  format:['False alarm','Try a pretend disk format.'],
  credits:['Behind the scenes','Find the credits in Terminal.'],
  terminal:['Power user','Try a secret command.'],
  nightlog:['Night watch','Read the night shift log.'],
  photo:['Snapshot','Find the old photograph.'],
  ghostfile:['Haunted disk','Open a ghost file.'],
  saver:['Off duty','Watch the screensaver.'],
  corner:['Perfect bounce','Watch the logo land in a corner.'],
  midnight:['Encore','Play all seven tracks.']
};
export const badges = {
  ...pcSecrets,
  ...Object.fromEntries(Object.entries(secrets).map(([id, [title,hint]])=>[id,[title,hint]])),
  ...Object.fromEntries(Object.entries(games).map(([id,[title]])=>['play-'+id,[title,'Play '+title+'.']])),
  start:['Clocked in','Enter the plant.'],
  tour:['Full circuit','Visit all ten stops.'],
  cats:['Cat whisperer','Spot the cat five times.'],
  trio:['Gold rush','Find three golden symbols.'],
  tracks:['Disc jockey','Play the six original tracks.'],
  best:['Personal best','Beat a saved high score.']
};
const key = 'sw-arcade-v1';
export function readProfile(storage) {
  let saved;
  try { saved = JSON.parse(storage.getItem(key)); } catch {}
  const list = (name, valid) => [...new Set(Array.isArray(saved?.[name]) ? saved[name].filter(valid) : [])];
  const index = max => n => Number.isInteger(n) && n >= 0 && n < max;
  const validName = value => typeof value==='string' && /^[A-Z0-9]{3}$/.test(value);
  const scores = {};
  for (const id of Object.keys(games)) {
    const item = saved?.scores?.[id];
    if (validName(item?.name) && Number.isSafeInteger(item?.score) && item.score>=0) {
      scores[id] = {name:item.name,score:item.score};
    }
  }
  return {
    awards:list('awards', id=>typeof id==='string' && Object.hasOwn(badges,id)),
    gold:list('gold', n=>Number.isInteger(n) && Object.hasOwn(zones,n)),
    visits:list('visits',index(10)), tracks:list('tracks',index(7)),
    restored:list('restored', name=>typeof name==='string' && /^[a-z0-9_. -]{1,64}$/i.test(name)),
    wallpaper:['shift','dawn','night','teal','orbit','gold'].includes(saved?.wallpaper)?saved.wallpaper:'shift',
    reducedMotion:typeof saved?.reducedMotion==='boolean'?saved.reducedMotion:!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    volume:Number.isFinite(saved?.volume) && saved.volume>=0 && saved.volume<=1 ? saved.volume : 1,
    cats:index(6)(saved?.cats) ? saved.cats : 0,
    name:validName(saved?.name) ? saved.name : 'AAA', scores
  };
}
export function storeProfile(profile) {
  try { localStorage.setItem(key,JSON.stringify(profile)); return true; }
  catch { return false; }
}
