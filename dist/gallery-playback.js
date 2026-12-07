// A single delayed advance, cancelled whenever any playback constraint changes.
export function createRotationGate({advance,delay=5000,paused=false,clock=globalThis,onChange=()=>{}}){
 const blocks=new Set();
 let timer=null,destroyed=false;
 function state(){return {paused,blocked:[...blocks],running:!paused&&!blocks.size&&!destroyed};}
 function cancel(){if(timer!==null){clock.clearTimeout(timer);timer=null;}}
 function schedule(){cancel();const status=state();onChange(status);if(status.running)timer=clock.setTimeout(()=>{timer=null;if(state().running){advance();schedule();}},delay);}
 const api={setPaused(value){paused=!!value;schedule();},setBlock(reason,value){const changed=value?!blocks.has(reason):blocks.has(reason);if(value)blocks.add(reason);else blocks.delete(reason);if(changed)schedule();},restart:schedule,getState:state,destroy(){destroyed=true;cancel();onChange(state());}};
 schedule();return api;
}
