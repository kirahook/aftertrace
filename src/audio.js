// Generated local soundscape. No microphone or network access.
const music=(()=>{
 let ac,master,rain,clock=0,notes=0,noise,space,limiter;
 // Early reflections on the left and right decay at different rates.
 function spaceBus(){
  const ir=ac.createBuffer(2,Math.floor(ac.sampleRate*1.94),ac.sampleRate);
  for(let i=0;i<2;i++){
   const d=ir.getChannelData(i);let f=0;
   for(let k=0;k<d.length;k++){
    f=.64*f+.36*(Math.random()*2-1);
    d[k]=k<.023*ac.sampleRate?0:f*(1-k/d.length)**(3+i*.48)
   }
   for(let n=1;n<7;n++)d[Math.floor(ac.sampleRate*(.023+.014*n+i*.002*n))]=.85/n
  }
  const convolution=ac.createConvolver(),wet=ac.createGain();convolution.buffer=ir;
  wet.gain.value=.28;space=ac.createGain();space.connect(convolution).connect(wet).connect(master)
 }
 function route(pan,room){
  const node=ac.createStereoPanner(),send=ac.createGain();
  node.pan.value=Math.max(-1,Math.min(1,pan));node.connect(master);
  send.gain.value=room;node.connect(send).connect(space);return node
 }
 function chime(semitone,delay=0,pan=0,vol=1){
  if(!ac||!state.audio)return;
  const t=ac.currentTime+delay,f=293.665*Math.pow(2,semitone/12),dest=route(pan,.88);
  for(const [ratio,level,len] of [[1,.134,2.8],[2.006,.053,1.83],[3.01,.021,.94],[4.19,.027,.41],[6.075,.012,.18],[.5,.046,1.41]]){
   const o=ac.createOscillator(),g=ac.createGain();
   o.frequency.setValueAtTime(f*ratio*1.006,t);o.frequency.exponentialRampToValueAtTime(f*ratio,t+.081);
   g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(vol*level,t+.006);
   g.gain.exponentialRampToValueAtTime(.00001,t+len);
   o.connect(g).connect(dest);o.start(t);o.stop(t+len+.01)
  }
 }
 function airBrush(from,to,len,amp,pan=0,delay=0,q=1.2){
  if(!ac||!state.audio)return;
  const w=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+delay;
  w.buffer=noise;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(amp,t+Math.min(.07,len*.1));g.gain.exponentialRampToValueAtTime(.00001,t+len);
  w.connect(f).connect(g).connect(route(pan,.48));w.start(t,Math.random()*2,len)
 }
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
    ac=new AudioContext();master=ac.createGain();limiter=ac.createDynamicsCompressor();
    limiter.threshold.value=-13;limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.25;
    master.connect(limiter).connect(ac.destination);spaceBus();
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
  if(document.hidden||!state.audio||state.voiceOff)hush17();
  if(ac)master.gain.setTargetAtTime(!document.hidden&&state.audio?state.volume:0,ac.currentTime,.055)
 }
 function cue(k){
  if(!ac||!state.audio)return;
  if(k==='paper'){airBrush(1060,6400,.19,.24,-.52);airBrush(5430,880,.36,.22,.56,.085);return}
  if(k==='spool'){tone(145,.14,.095,0,'triangle',48);airBrush(350,3700,.27,.13,.14);tone(652,.066,.04,.13,'triangle',110);return}
  if(k==='dash'){airBrush(360,6410,.6,.34,-.52);airBrush(6100,170,.57,.23,.53,.12);tone(162,.68,.11,0,'triangle',46);return}
  if(k==='tap'){airBrush(4310,710,.076,.074,.06);tone(760,.13,.038,.013,'sine',544);return}
  if(k==='portal'){
   airBrush(221,4600,1.13,.24,-.68);airBrush(6200,82,1.3,.26,.68,.28);tone(70,1.62,.16,0,'sine',33);
   [0,7,14,19].forEach((n,i)=>chime(n,.11*i,i*.36-.51,.61));return
  }
  if(k==='find'){
   airBrush(1200,6200,.41,.12,-.34,.14);airBrush(6100,870,.82,.18,.32,.57);
   [7,14,16,23].forEach((n,i)=>chime(n,[.03,.42,.77,1.24][i],i*.29-.46,.57));return
  }
  if(k==='scan'){tone(253,.74,.068,0,'sine',1260);tone(1370,1.2,.045,.45,'sine',1220);return}
  const line={tap:[536],find:[392,587,784,1175],travel:[294,196,147],error:[176,165],portal:[146.8,220,293.7,440,587,659,880]}[k]||[660];
  line.forEach((n,i)=>tone(n,k==='tap'?.157:1.65,k==='tap'?.046:.071,i*.105));
 }
 function step(side=0,wet=false){
  if(!ac||!state.audio)return;
  const water=wet||(!onLine()&&[0,1,4].includes(state.area));
  const pan=side*.23;
  tone(water?140:183,.117,.078,0,'sine',47);
  airBrush(water?3200:1100,water?580:215,water?.28:.16,water?.18:.14,pan);
  if(water)airBrush(920,5900,.168,.094,pan+.07,.045);
  else airBrush(3800,1250,.09,.064,pan,.044);
 }
 function tick(){
  if(!ac||!state.audio||ac.currentTime<clock)return;
  if(mode==='tide'){
   const idx=notes++%12,p=[0,7,4,11,7,14,9,4,2,7,4,-1][idx];
   rain.gain.setTargetAtTime(.019,ac.currentTime,.64);
   if(!tide?.song){chime(p-12,0,Math.sin(idx)*.64,.27);if(idx%3===0)airBrush(910,178,1.95,.081,Math.sin(idx)*.65)}
   if(idx%3===0){tone(73.416,7,.071);tone(110.1,6,.036);tone(147.1,5,.028)}
   clock=ac.currentTime+1.23;return
  }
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
 // Wind is filtered noise. Vocal gestures use a voiced glottal source plus breath,
 // routed through three moving formants. No speech service or microphone.
 let wind17,low17,voice17;
 function breeze17(gust,wet){
  if(!ac||!state.audio||document.hidden)return;
  if(!wind17){
   const w=ac.createBufferSource();
   w.buffer=noise;w.loop=true;low17=ac.createBiquadFilter();low17.type='bandpass';low17.Q.value=.74;
   wind17=ac.createGain();wind17.gain.value=0;
   w.connect(low17).connect(wind17).connect(master);w.start()
  }
  const time=ac.currentTime,g=state.fx?Math.max(0,gust):0;
  low17.frequency.setTargetAtTime(240+390*g+(wet?240:0),time,.14);
  wind17.gain.cancelScheduledValues(time);
  wind17.gain.setTargetAtTime(.042*g,time,.12);
  wind17.gain.setTargetAtTime(0,time+.16,.24)
 }
 function hush17(){
  if(!voice17)return;
  const {source,breath,gain}=voice17,t=ac.currentTime;
  voice17=null;gain.gain.cancelScheduledValues(t);
  gain.gain.setTargetAtTime(0,t,.012);
  source.stop(t+.06);breath.stop(t+.06)
 }
 function speak17(id,text,shot){
  hush17();
  if(!ac||!state.audio||!state.volume||state.voiceOff||document.hidden||air||!text||shot.classList.contains('silent13'))return;
  const start=ac.currentTime+.025,source=ac.createOscillator(),breath=ac.createBufferSource(),gain=ac.createGain();
  const pitch=[189,112,208,88,134,165,110,210,124,187,133,203,161,98,194,202,96,157,198,124,109,181,144,223,108,209,120,174,193][id]||162;
  const mouth=[[730,1160,2440],[380,2010,2720],[490,950,2210],[590,1710,2490],[355,820,2060]];
  const band=mouth[0].map((_,k)=>{
   const filter=ac.createBiquadFilter(),level=ac.createGain();
   filter.type='bandpass';filter.Q.value=[5,7,9][k];level.gain.value=[1,.6,.32][k];
   source.connect(filter);filter.connect(level).connect(gain);return filter
  });
  const airGain=ac.createGain();airGain.gain.value=.15;
  breath.buffer=noise;breath.loop=true;breath.connect(airGain).connect(band[2]);
  source.type='sawtooth';gain.gain.value=.00001;gain.connect(master);
  const pace=5.07*(.93+.04*(id%5)),question=/[？?]/.test(text);
  let end=start;
  for(let i=0;i<Math.min(text.length,76);i++){
   if(/[，。？！、…：；\s]/.test(text[i]))continue;
   const t=start+i/pace,code=text.charCodeAt(i),form=mouth[(code+id)%mouth.length];
   const f=pitch*(1+.058*Math.sin(.91*i)+.014*(code%7-3)+(question&&i>text.length-5?.12:0));
   source.frequency.setValueAtTime(f*.98,t);source.frequency.linearRampToValueAtTime(f*(.96+.022*(code%5)),t+.117);
   band.forEach((b,j)=>b.frequency.setTargetAtTime(form[j]*(.87+pitch*.00089),t,.024));
   gain.gain.setValueAtTime(.00001,t);gain.gain.linearRampToValueAtTime(.097+.018*(code%3),t+.032);
   end=t+.16;gain.gain.exponentialRampToValueAtTime(.00001,end)
  }
  voice17={source,breath,gain,shot};source.start(start);breath.start(start);
  source.stop(end+.02);breath.stop(end+.02);
  source.onended=()=>{if(voice17?.source===source)voice17=null;gain.disconnect()};
  return ()=>{if(voice17?.source===source)hush17()}
 }

 let air=null;
 function silence(){
  hush17();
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
 return {breeze17,speak17,sound,cue,step,apply,tick,tune,broadcast,silence,chime}
})();
