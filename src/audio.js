// Generated local soundscape. No microphone or network access.
const music=(()=>{
 let ac,master,rain,clock=0,notes=0,noise;
 function tone(f,len=1,amp=.032,delay=0,kind='sine',end=f){
  if(!ac||!state.audio)return;
  const s=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
  s.type=kind;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(end,t+len);
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(amp,t+Math.min(len*.21,.16));
  g.gain.exponentialRampToValueAtTime(.00001,t+len);s.connect(g).connect(master);s.start(t);s.stop(t+len+.01);
 }
 function sound(){
  if(!window.AudioContext)return;
  if(!ac){
    ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);
    noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);
    const data=noise.getChannelData(0);
    for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;
    const w=ac.createBufferSource(),f=ac.createBiquadFilter();
    w.buffer=noise;w.loop=true;f.type='lowpass';f.frequency.value=1500;rain=ac.createGain();rain.gain.value=0;
    w.connect(f).connect(rain).connect(master);w.start();
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  apply();
 }
 function apply(){
  if(ac)master.gain.setTargetAtTime(!document.hidden&&state.audio?state.volume:0,ac.currentTime,.055)
 }
 function cue(k){
  if(!ac||!state.audio)return;
  if(k==='scan'){tone(253,.74,.068,0,'sine',1260);tone(1370,1.2,.045,.45,'sine',1220);return}
  const line={tap:[536],find:[392,587,784,1175],travel:[294,196,147],error:[176,165],portal:[146.8,220,293.7,440,587,659,880]}[k]||[660];
  line.forEach((n,i)=>tone(n,k==='tap'?.157:1.65,k==='tap'?.046:.071,i*.105));
 }
 function step(){
  if(!ac||!state.audio)return;
  tone(155,.12,.07,0,'sine',42);
  const w=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  w.buffer=noise;f.frequency.value=state.area===2?680:1960;
  g.gain.setValueAtTime(.056,ac.currentTime);g.gain.exponentialRampToValueAtTime(.00001,ac.currentTime+.15);
  w.connect(f).connect(g).connect(master);w.start(0,Math.random()*2,.17);
 }
 function tick(){
  if(!ac||!state.audio||ac.currentTime<clock)return;
  rain.gain.setTargetAtTime(mode==='radio'?.026:[.012,.14,.021,.045,.038,.14,.031][state.area],ac.currentTime,.8);
  const root=[146.83,130.81,110,164.81,123.47,98,82.41][state.area],step=[0,7,12,14,19,16,7,11,4,7,14,19,12,7,0,2][notes++%16];
  tone(root*2**(step/12),4,.039);if(notes%3===1){tone(root/2,8,.061);tone(root*.751,7,.041)}
  clock=ac.currentTime+(mode==='film'?.96:1.94);
 }
 function tune(f,q){
  if(!ac||!state.audio)return;
  tone(210+(f-880)*2.3,.105,.018+q*.035,0,'sine');
  const w=ac.createBufferSource(),g=ac.createGain(),bp=ac.createBiquadFilter();
  bp.type='bandpass';bp.frequency.value=730+(f-880)*10;w.buffer=noise;
  g.gain.setValueAtTime(.048*(1-q)+.0001,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.00001,ac.currentTime+.16);
  w.connect(bp).connect(g).connect(master);w.start(0,Math.random(),.17)
 }
 let air=null;
 function silence(){
  if(air){air.pause();air=null}
  if($('playhead'))$('playhead').style.width='0';
 }
 function broadcast(id){
   silence();
   if(!state.audio||!state.volume||state.voiceOff)return;
   const sample='air'+id;
   const a=air=new Audio(window.packagedArt?.[sample]||'assets/'+sample+'.wav');
   a.volume=state.volume;
   a.ontimeupdate=()=>{
     if(air!==a||!$('playhead')||!a.duration)return;
     $('playhead').style.width=(100*a.currentTime/a.duration)+'%';
   };
   a.onended=()=>{if(air===a)air=null};
   a.play().catch(()=>{if(air===a){silence();say('语音播放不可用，留言已转写为字幕。')}})
 }
 document.addEventListener('visibilitychange',()=>{
  if(!air)return;
  if(document.hidden)air.pause();
  else if(mode==='radio')air.play().catch(silence)
 });
 return {sound,cue,step,apply,tick,tune,broadcast,silence}
})();
