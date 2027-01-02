// Local soundscape and Mandarin dialogue transport.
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
  if(!state.audio||!state.volume||state.voiceOff)hush17();
  else if(line18){if(line18.audio)line18.audio.volume=state.volume;pause18(document.hidden||!!roll?.paused)}
  if(ac)master.gain.setTargetAtTime(!document.hidden&&state.audio?state.volume*(line18? .33:1):0,ac.currentTime,.055)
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
 // Filtered wind bus.
 let wind17,low17;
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
 function hush17(){if(line18)finish18(line18)}
 // One dialogue transport. Late network events must never resume an earlier scene.
 let line18=null;
 function pause18(paused){
  const v=line18;if(!v||!!v.paused===!!paused)return;
  v.paused=paused;
  if(v.audio){if(paused)v.audio.pause();else v.audio.play().catch(v.fallback)}
  if(v.speech){if(paused)speechSynthesis.pause();else speechSynthesis.resume()}
 }
 function finish18(v){
  if(line18!==v)return;
  line18=null;
  if(v.audio){v.audio.onended=v.audio.onerror=null;v.audio.pause()}
  if(v.speech){speechSynthesis.cancel();if(speechSynthesis.paused)speechSynthesis.resume()}
  if(ac)master.gain.setTargetAtTime(!document.hidden&&state.audio?state.volume:0,ac.currentTime,.19)
 }
 function level18(id){
  const v=line18;
  if(!v||v.id!==id||v.paused)return 0;
  if(v.speech)return v.started?(.48+.38*Math.sin(performance.now()*.028)):0;
  const a=v.audio;
  if(!a||a.paused||!isFinite(a.duration))return 0;
  const x=a.currentTime/a.duration*v.env.length,i=Math.floor(x);
  return ((v.env.charCodeAt(i)||0)*(1-x+i)+(v.env.charCodeAt(i+1)||0)*(x-i))/255
 }
 function speak17(id,text,shot){
  hush17();text=text?.trim();
  if(!state.audio||!state.volume||state.voiceOff||document.hidden||air||!text||shot?.classList.contains('silent13'))return;
  const v=line18={id,shot,text,paused:false},stop=()=>finish18(v);
  const clip=mandarin18[id+'_'+text];
  const rewind=shot?.querySelector('.rewind18');
  if(rewind){rewind.style.removeProperty('--played');rewind.onclick=e=>{e.stopPropagation();speak17(id,text,shot)}}
  function duck(){
   if(line18===v&&ac)master.gain.setTargetAtTime(state.volume*.33,ac.currentTime,.065)
  }
  function fallback(){
   if(line18!==v||v.speech)return;
   if(v.audio){v.audio.onerror=null;v.audio.pause();v.audio=null}
   if(!window.speechSynthesis){stop();return}
   const voices=speechSynthesis.getVoices().filter(o=>/^zh[-_](CN|Hans)/i.test(o.lang)&&o.localService);
   const u=v.speech=new SpeechSynthesisUtterance(text);
   u.lang='zh-CN';if(voices.length)u.voice=voices[id%voices.length];
   u.volume=state.volume;u.rate=.98+.028*(id%4);u.pitch=.95+.04*(id%4);
   u.onstart=()=>{v.started=true;duck()};u.onend=u.onerror=stop;
   speechSynthesis.speak(u)
  }
  v.fallback=fallback;
  if(clip){
   const a=v.audio=new Audio();v.env=atob(clip[1]);a.volume=state.volume;
   a.onplaying=duck;a.onerror=fallback;a.onended=stop;
   if(rewind)a.ontimeupdate=()=>{
    if(line18===v&&a.duration)rewind.style.setProperty('--played',100*a.currentTime/a.duration+'%')
   };
   a.src='assets/zh18/'+clip[0]+'.mp3';
   a.play().catch(()=>{if(!v.paused)fallback()})
  }else fallback();
  return ()=>{if(line18?.shot===shot)finish18(line18)}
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
 return {level18,pause18,hush17,breeze17,speak17,sound,cue,step,apply,tick,tune,broadcast,silence,chime}
})();
