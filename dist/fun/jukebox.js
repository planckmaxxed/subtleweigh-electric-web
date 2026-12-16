// Seven original 32-step loops. Notes are semitone offsets, null is a rest.
const tracks = [
  ['Blast Furnace',148,38,'sawtooth',[0,0,3,5,7,3,5,0],[12,7,12,15,17,12,19,null,17,15,12,10,12,null,7,10]],
  ['Night Shift',92,41,'triangle',[0,7,3,10,-4,3,-2,5],[19,null,15,14,12,null,10,null,7,10,14,null,15,14,10,null]],
  ['Heavy Metal',166,33,'square',[0,0,1,0,3,0,5,1],[0,12,0,12,13,null,12,7,10,12,15,12,17,15,13,12]],
  ['Conveyor Groove',119,40,'triangle',[0,3,5,7,10,5,7,-2],[12,null,15,17,null,19,22,19,15,12,null,7,10,12,7,null]],
  ['Electric Dreams',130,43,'square',[0,7,9,4,5,0,2,7],[12,16,19,23,21,19,16,14,17,21,24,28,26,21,19,14]],
  ['Shutdown Sequence',78,36,'triangle',[0,0,-2,-2,-4,-4,-5,-7],[24,null,19,null,15,14,12,null,10,null,7,5,3,null,0,null]],
  ['After Hours',103,39,'triangle',[0,7,10,5,3,-2,5,7],[12,null,19,22,17,15,null,10,14,17,21,null,22,19,14,7]]
];
export const titles = tracks.map(t=>t[0]);
let context, mix, tick, step, next;
export function setVolume(value) {
  if (mix) mix.gain.setTargetAtTime(.38*value,context.currentTime,.015);
}
export function stop() {
  clearInterval(tick);
  if (!mix) return;
  const out = mix;
  out.gain.setTargetAtTime(0,context.currentTime,.012);
  setTimeout(()=>out.disconnect(),130);
  mix = null;
}
function note(at,pitch,length,type,volume) {
  if (pitch===null) return;
  const osc = context.createOscillator(), gain = context.createGain();
  osc.frequency.value = 440*2**((pitch-69)/12);
  osc.type = type;
  gain.gain.setValueAtTime(0,at);
  gain.gain.linearRampToValueAtTime(volume,at+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,at+length);
  osc.connect(gain).connect(mix);
  osc.start(at); osc.stop(at+length+.01);
}
export function play(index) {
  stop();
  context ||= new AudioContext();
  context.resume();
  mix = context.createGain();
  mix.gain.value = .38*(window.swVolume??1);
  mix.connect(context.destination);
  const [,bpm,root,wave,bass,lead] = tracks[index];
  const length = 30/bpm;
  step=0; next=context.currentTime+.025;
  function schedule() {
    if (next<context.currentTime) next=context.currentTime;
    while (next<context.currentTime+.13) {
      const motif = lead[step%16], bassNote = root+bass[step>>2];
      if (motif!==null) note(next,root+12+motif+(step>23?5:0),length*1.4,wave,.16);
      if (step%2===0) note(next,bassNote,length*1.9,'triangle',.29);
      if (step%4===0) note(next,35,.12,'sine',.36);
      if (step%4===2) note(next,105,.065,'square',.038);
      step=(step+1)%32;
      next+=length;
    }
  }
  schedule();
  tick=setInterval(schedule,60);
}
