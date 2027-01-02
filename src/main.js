'use strict';
let ready=false,drag=null,dragged=false;
function cmd(name,arg){
 if(!ready||busy||mode==='gesture')return;
 music.sound();
 if(['well','gallery','height9'].includes(name)){begin9(name==='well'?0:name==='gallery'?1:2);return}
 if(name==='walk13'&&!mode){visit13();return}
 if(name==='zero12'&&!mode){hub12();return}
 if(name==='trial12'){closeUI();dossier12();return}
 if(name==='patrol'&&!mode){hub11();return}
 if(name==='repair9'){repair9(+arg);return}
 if(name==='restore9'){restore9(+arg);return}
 if(name==='journal9'){journal9(+arg);return}
 if(name==='loan9'){closeUI();if(!carried()){const a=night9();a.pin=a.aid.includes(+arg)?-1:+arg;save()}begin9();return}
 if(name==='deck'&&!mode){openDeck(1);return}
 if(name==='leaves'&&!onLine()){closeUI();shelf8();return}
 if(name==='fold'&&has(+arg)){closeUI();volume8(+arg);return}
 if(mode==='tide'){tideCmd(name,+arg);return}
 if(name==='moon'&&!mode){enterTide();return}
 if(mode==='lens'){lensCmd(name);return}
 if(mode==='film'){
  if(name==='pause'){roll.paused=!roll.paused;music.pause18(roll.paused);$('pause').textContent=roll.paused?'继续':'暂停'}
  if(['skip','close','settings'].includes(name))stopFilm();
  return
 }
 const i=arg===''||arg==null?undefined:+arg;
 if(interfaceCmd(name,i))return;
 if(lineCmd(name,i))return;
 if(mode==='radio'&&['preset','nudge','seek','receive','voice'].includes(name)){radioCmd(name,i);return}
 if(['bag','tree','map','settings'].includes(name)){
   music.cue('tap');if(mode===name&&i==null)closeUI();else openMenu(name,i);return
 }
 switch(name){
  case 'close':closeUI();music.cue('tap');break;
  case 'talk':talk();break;
  case 'orders':board();break;
  case 'accept':accept(i);break;
  case 'letter':letter(i);break;
  case 'freeze':freeze();break;
  case 'trail':trail();break;
  case 'seal':seal(i);break;
  case 'returnJob':state.job=-1;state.stamp=0;state.balance=100;save();refresh();board();break;
  case 'character':showModel();break;
  case 'pose':changePose(i);break;
  case 'rotate':
    if(mode==='pipes'&&!state.piped){
      state.pipes[i]=rotating(state.pipes[i]);music.cue('tap');save();drawPipes();
      $('pipes').children[i].focus({preventScroll:true})
    }
    break;
  case 'repipe':state.pipes=pipesInitial.slice();drawPipes();save();break;
  case 'register':register();break;
  case 'sign':if(mode==='ledger')chooseRegister(i);break;
  case 'water':if(mode==='dispatch')chooseWater(i);break;
  case 'interact':if(near)interact(near);else say('靠近发光标记，或直接点击它进行调查。');break;
  case 'scan':scan();break;
  case 'lens':openLens();break;
  case 'nextLine':if(mode==='reunion')nextLine();break;
  case 'logs':showLogs(i);break;
  case 'findEcho':if(i===state.area)openLens();else travel(i);break;
  case 'point':go(points.find(p=>p.key===arg));break;
  case 'view':toggleView();if(mode==='settings')openMenu('settings');break;
  case 'nextItem':closeUI();if(i===0){music.cue('portal');say('按 R 或点「回溯」　·　寻找旧日的身影',4600)}break;
  case 'guide':closeUI();go(target);break;
  case 'route':i===state.area?(closeUI(),go(target)):travel(i);break;
  case 'locate':{
   const z=items[i].zone;
   if(z!==state.area){travel(z,()=>go(points.find(p=>p.id===i)))}
   else {closeUI();go(points.find(p=>p.id===i))}break
  }
  case 'inspect':$('hint').textContent=items[i].text;break;
  case 'answer':{
    if(mode!=='question')return;
    const z=modeData;
    if(i===areas[z].correct)solve(z);
    else{music.cue('error');$('hint').textContent='苔藓　·　'+areas[z].clue;document.querySelectorAll('.options button')[i].classList.add('wrong')}
    break
  }
  case 'infer':showQuestion(i);break;
  case 'decode':record(2);showQuestion(2);break;
  case 'replay':i===2?terminal(true):playFilm(i,true);break;
  case 'travel':travel(i);break;
  case 'decide':decision();break;
  case 'ending':finish(i);break;
  case 'audio':state.audio=!state.audio;music.apply();music.cue('tap');save();openMenu('settings');break;
  case 'dolly':state.dolly=!state.dolly;resetCamera();firstDraw=true;save();openMenu('settings');break;
  case 'voice17':state.voiceOff=!state.voiceOff;if(state.voiceOff)music.silence();save();openMenu('settings');break;
  case 'effects':state.fx=!state.fx;save();openMenu('settings');break;
  case 'full':
   (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>say('此窗口不支持全屏'));
   break;
  case 'restart':show('<div class="dialogue"><h2>重新开始？</h2><p>这会清除本机的收集记录、推理结论和全部结局。</p>'+cta('reset','确认清除')+markup('settings','取消','','plain')+'</div>','confirm');break;
  case 'reset':if(mode==='confirm'){state=fresh();closeUI();setScene(0);save();music.apply()}break;
 }
}
document.addEventListener('fullscreenchange',()=>{if(mode==='settings')openMenu('settings')});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b){cmd(b.dataset.cmd,b.dataset.arg);if(e.detail>0)b.blur()}
 else if(!busy&&e.target===$('overlay')&&mode!=='confirm'&&mode!=='teacher')closeUI();
});
document.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(!ready||busy||e.altKey||e.metaKey||e.ctrlKey)return;
 if(['arrowleft','arrowright','arrowup','arrowdown',' '].includes(k)&&!e.target.matches('input'))e.preventDefault();
 if(mode==='radio'&&['arrowleft','arrowright'].includes(k)){
  e.preventDefault();radioCmd('nudge',k==='arrowleft'?-1:1);return
 }
 if(mode==='character'&&['arrowleft','arrowright','c'].includes(k)){
   if(k==='c')cmd('close');else mannequin.yaw+=k==='arrowleft'?-.12:.12;
   return
 }
 if(e.repeat)return;
 music.sound();
 if(mode==='tide'){e.preventDefault();tideKey(k);return}
 if(!mode&&(k==='y'||k==='p')){cmd(k==='p'?'gallery':onLine()?'height9':'well');return}
 if(!mode&&k==='k'){cmd('walk13');return}
 if(!mode&&k==='n'){cmd('zero12');return}
 if(!mode&&k==='g'){cmd('patrol');return}
 if(!mode&&k==='l'&&!onLine()){openDeck(1);return}
 if(!mode&&k==='h'){enterTide();return}
 if(mode==='bag'&&document.querySelector('.journal9')&&['arrowleft','arrowright'].includes(k)){journal9(+document.querySelector('.journal9').dataset.page+(k==='arrowleft'?-1:1));return}
 if(atlasKey(k)){e.preventDefault();return}
 if(lineKey(k)){e.preventDefault();return}
 if(!mode&&k==='j'){cmd('railMap');return}
 if(mode==='lens'){e.preventDefault();lensKey(k);return}
 if(mode==='radio'&&['q','e','enter'].includes(k)){
  if(k==='enter'&&e.target.matches('button'))return;
  e.preventDefault();radioCmd(k==='q'?'seek':'receive');return
 }
 if(mode==='reunion'&&['e','enter',' '].includes(k)){e.preventDefault();nextLine();return}
 if(mode==='film'){if(k==='escape')cmd('skip');if(k===' '||k==='enter')cmd('pause');return}
 if(mode){
  if(k==='escape'){cmd('close');return}
  if(k==='enter'&&e.target.matches('button'))return;
  if(['1','2','3','4'].includes(k)&&['question','decision'].includes(mode)){document.querySelectorAll('.options button')[+k-1]?.click();return}
  if(['b','t','m'].includes(k)&&['bag','tree','map','settings'].includes(mode))cmd(keyMap[k]);
  if(['e','enter',' '].includes(k)&&['item','result','extra','terminal','talk','end'].includes(mode))document.querySelector('#overlay .primary')?.click();
  return
 }
 keys[k]=true;
 if(keyMap[k])cmd(keyMap[k]);
 if(k==='enter'||k===' ')cmd('interact');
});
document.addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()];if(lens)delete lens.axis[e.key.toLowerCase()]});
window.addEventListener('blur',()=>{dropInput();drag=null;if(lens)lens.axis={}});
window.addEventListener('pagehide',()=>{if(ready)onLine()?lineSave():savePos()});
document.addEventListener('visibilitychange',()=>{music.apply();if(document.hidden&&ready)savePos()});
window.addEventListener('resize',resize);
world.addEventListener('pointerdown',e=>{
 if(mode||busy||!ready||e.button!==0)return;
 music.sound();drag={x:e.clientX,y:e.clientY,id:e.pointerId};dragged=false;world.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 mouse.x=e.clientX/W;mouse.y=e.clientY/H;
 if(mode==='terminal'){
  const a=document.querySelector('.crt');a.style.setProperty('--x',mouse.x*100+'%');a.style.setProperty('--y',mouse.y*100+'%');
  a.style.setProperty('--f',.94+.045*Math.sin(e.clientX/5)+Math.random()*.1);
 }
 if(!drag||drag.id!==e.pointerId||mode||busy)return;
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,n=Math.hypot(dx,dy);
 if(n<11&&!dragged)return;
 dragged=true;stick.x=dx/Math.max(42,n);stick.y=dy/Math.max(42,n);
 const a=$('pad');a.hidden=false;a.style.left=drag.x+'px';a.style.top=drag.y+'px';
 a.firstElementChild.style.transform='translate('+stick.x*29+'px,'+stick.y*29+'px)';
});
function pointerEnd(e){
 if(!drag||drag.id!==e.pointerId)return;
 if(e.type==='pointerup'&&!dragged&&!mode&&!busy){
  if(onLine()){
    if(!track.flight&&!track.action)lineTap(e.clientX);
    drag=null;stick.x=stick.y=0;$('pad').hidden=true;return
  }
  const y=unproject((e.clientY-cam.t)/cam.h),x=floorX(e.clientX,y),p=!high()&&region().portal;
  let hit=points.find(a=>{const [u,v]=anchor(a);return Math.hypot(X(u,v)-e.clientX,Y(v)-e.clientY)<Math.max(28,H*.052)});
  if(p&&Math.hypot((x-p[0])/p[2],(y-p[1])/p[3])<=1.23)hit=points.find(a=>a.kind==='gate');
  if(hit)go(hit);
  else{hero.follow=null;hero.dest=bounds(x,y)}
 }
 drag=null;stick.x=stick.y=0;$('pad').hidden=true;
}
world.addEventListener('pointerup',pointerEnd);world.addEventListener('pointercancel',pointerEnd);
let prev=0;
function frame(ms){
 const dt=clamp((ms-prev)*.001,0,.052);prev=ms;
 if(!document.hidden){
  if(mode==='archive8'){music.tick();requestAnimationFrame(frame);return}
  if(mode==='tide'){frameTide(dt);music.tick();requestAnimationFrame(frame);return}
  if(onLine()){
   if(!busy)railMove(dt);
   if(!mode||mode==='teacher'||firstDraw){paintLine(dt);firstDraw=false}
   if(mode==='character')drawDoll(ms);
   music.tick();requestAnimationFrame(frame);return
  }
  if(!mode&&!busy){time+=dt;walk(dt);if(!mode)tickPost(dt)}else if(mode==='gesture'){time+=dt;updateGesture(dt)}
  if(mode==='film'&&roll&&!roll.paused){roll.t+=dt;if(roll.t>=17.5)stopFilm()}
  if(mode==='lens')drawLens(dt);
  else if(!mode||mode==='gesture'||mode==='film'||busy||firstDraw)paint(time,dt);
  if(mode==='character')drawDoll(ms);
  if(mode==='radio')drawRadio(state.fx?ms*.001:0);
  music.tick();
 }
 requestAnimationFrame(frame)
}
// Avoid making the first visit wait for every scene. A failed background
// request can be retried on demand without losing the current scene.
const transfers=new Map();
function loadImage(key,priority='high'){
 if(img[key])return Promise.resolve();
 if(transfers.has(key)){
  const pending=transfers.get(key);
  if(priority==='high')pending.image.fetchPriority='high';
  return pending.promise
 }
 const image=new Image();image.fetchPriority=priority;
 const promise=new Promise((ok,bad)=>{
  image.onload=()=>{img[key]=image;ok()};
  image.onerror=()=>bad(new Error(key));
  image.src=window.localCast11?.[key]||window.packagedArt?.[key]||'assets/'+key+'.webp'+(['unit','drone'].includes(key)?'?v=9':'')
 }).finally(()=>transfers.delete(key));
 transfers.set(key,{image,promise});return promise
}
function waitForArt(names,again){
 const missing=names.filter(n=>!img[n]);
 if(!missing.length)return false;
 busy=true;dropInput();loading15(true);say('正在接收场景数据…',60000);
 Promise.all(missing.map(n=>loadImage(n))).then(()=>{
  loading15(false);busy=false;hideToast();again()
 },()=>{loading15(false);busy=false;say('未能接收场景，检查网络后可再次尝试。')});
 return true
}
async function prefetchArt(files){
 const name=region().bg;
 const queue=[...new Set([name,name+'Echo',name+'High',state.area===0?'past1':'past2',...files])].filter(k=>files.includes(k));
 async function worker(){
  while(queue.length){try{await loadImage(queue.shift(),'low')}catch{/* retry on use */}}
 }
 await Promise.all([worker(),worker()])
}
async function start(){
 const files=['atrium','rain','vault','objects','past1','past2','atriumHigh','rainHigh','vaultHigh','atriumEcho','rainEcho','vaultEcho','haven','havenHigh','reunion','pump','pumpHigh','pumpEcho','clinic','clinicHigh','clinicEcho','portraits','hall','hallHigh','people9','well9','cistern10','gesture10','voices10','line10','rin10','city10','reply10','residue10'];
 const generated=new Promise((resolve,reject)=>{new p5(p=>{p.setup=()=>{try{buildCharts(p);resolve()}catch(err){reject(err)}}})});
 try{await readySkin9();rig=makeRig()}catch(e){console.warn('WebGL unavailable',e)}
 if(!rig)files.push('unit','drone','parts');
 const initial=location.protocol.startsWith('http')&&!window.packagedArt?
   [region().bg+(high()?'High':''),'objects',...(!rig?['unit','drone','parts']:[])]:files;
 let loaded=0;
 await Promise.all([generated,...initial.map(k=>loadImage(k).then(()=>{
  const node=$('loading8');loaded++;
  if(node)node.firstChild.textContent='AFTERTRACE　/　正在读取现场　'+loaded+' / '+initial.length
 }))]);
 const portrait=new Image();portrait.onload=()=>{
   const c=$('face').getContext('2d');c.clearRect(0,0,168,168);
   c.drawImage(portrait,512*3+157,27,202,202,0,0,168,168)
 };portrait.src=source9('rin10');
 const continuing=!!state.pos||state.bag.length>0;
 resize();setScene(state.area,true,false);paint(0,0);
 $('launchMoon').hidden=carried();
 (parcelIntro||deckIntro).prepare((entry=0)=>{
   ready=true;savePos();music.sound();music.cue('travel');prev=performance.now();requestAnimationFrame(frame);
   if(typeof entry!=='number')entry=0;
   if(!onLine()&&entry!==0){dispatch8(entry);return}
   if(entry!==0&&onLine()){state.line.at=-1;save();dispatch8(entry);return}
   if($('launchMoon')?.dataset.play==='yes'&&!carried()){
     enterTide(true)
   }else if(onLine()){const previous=state.line.at;state.line.at=-1;enterLine(previous,true)}
 },onLine()?stop().name:region().name,continuing);
 if(initial!==files)prefetchArt(files);
}
start().catch(e=>{console.error(e);$('loading').innerHTML='<h2>加载中断</h2><p>'+(location.protocol==='file:'?'请检查游戏文件是否完整。':'未能载入场景，请检查网络后重试。')+'</p><button onclick="location.reload()">重新加载</button>'});
