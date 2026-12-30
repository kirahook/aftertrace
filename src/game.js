'use strict';
const saveKey='aftertrace.op2';
const fresh=()=>({area:0,bag:[],seen:[],solved:[],opened:0,extras:[],ending:-1,received:[],audio:true,camera:0,fx:true,volume:.55,echoes:[],stations:[],epilogues:[],dolly:!matchMedia("(prefers-reduced-motion: reduce)").matches,frequency:880,piped:false,job:-1,letters:[-1,-1,-1],returnTo:0,balance:100,stamp:0,pipes:[],register:-1,ambulance:false,dispatch:-1});
let state=fresh(),canSave=true;
try{const saved=JSON.parse(localStorage.getItem(saveKey)??localStorage.getItem('aftertrace.op1'));if(saved&&areas[saved.area]&&Array.isArray(saved.bag))Object.assign(state,saved)}catch{canSave=false}
if(state.ending>=0)state.opened=3;
const atHaven=()=>state.area===3;
function save(){try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{canSave=false}}
const has=i=>state.bag.includes(i),done=(id=state.area)=>state.solved.includes(id),watched=(id=state.area)=>state.seen.includes(id),fullSet=()=>[2,5,8].every(has);
const region=()=>areas[state.area],need=(id=state.area)=>id>=3?[]:[id*3,id*3+1].filter(i=>!has(i));
const hero={x:0,y:0,yaw:-.26,stride:0,moving:0,dest:null,follow:null};
let points=[],target=null,near=null,mode='',modeData=null,busy=false,roll=null,scanStart=-30,
    time=0,lastSave=0,ripples=[],mouse={x:.5,y:.5},stick={x:0,y:0},keys={},toastTimer=0;
let energy=100,overheated=false,arrival=0;
function charge(value){
  energy=clamp(value,0,100);
  if(energy<=0)overheated=true;
  if(energy>=22)overheated=false;
  const n=Math.ceil(energy);
  if($('powerValue').textContent!==String(n)){
    $('powerValue').textContent=n;
    $('status').style.setProperty('--reserve12',n+'%');
    $('status').classList.toggle('low12',n<=22);
    document.querySelector('.meter div').style.clipPath='inset(0 '+(100-n)+'% 0 0)';
  }
}
const dist=(a,b)=>Math.hypot((a.x-b.x)*1.32,(a.y-b.y));
function say(msg,dur=3300){
  const el=$('toast');el.innerHTML=msg;el.classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),dur);
}
function hideToast(){clearTimeout(toastTimer);$('toast').classList.remove('show')}
function dropInput(){keys={};stick.x=stick.y=0;hero.dest=hero.follow=null;hero.moving=0;$('pad').hidden=true}
function bounds(x,y){
  const border=state.area===0?.152:atHaven()?.19:.106;
  x=clamp(x,border,1-border*.66);
  return {x,y:clamp(y,region().limit+Math.max(0,Math.abs(x-.5)-.23)*.242,.926)}
}
function setScene(id,restore=false,persist=true){
  if(id===6&&state.area!==6)state.returnTo=state.area;
  freezeEnd=coolEnd=-20;tilt=tension=0;hero.run=0;dropInput();state.area=id;const [x,y]=region().spawn;
  Object.assign(hero,restore&&state.pos?.area===id?bounds(state.pos.x,state.pos.y):{x,y});
  hero.yaw=id===1?.38:-.31;if(id<4)state.opened=Math.max(id,state.opened);
  ripples=[];scanStart=-30;near=null;energy=100;overheated=false;arrival=time;
  resetCamera();refresh();if(persist)savePos();
}
function travel(id,after){
  if(busy||!areas[id]||!allowed(id))return;
  if(waitForArt([areas[id].bg+(high()?'High':'')],()=>travel(id,after)))return;
  closeUI();busy=true;music.cue('travel');
  setTimeout(()=>{passage('station');setScene(id);busy=false;paint(time,0);after?.();},gentleMotion()?10:165);
}
function savePos(){state.pos={area:state.area,x:hero.x,y:hero.y};save();lastSave=time}
function refresh(){
  const a=region(),z=state.area,[x,y,ax,ay,name]=a.extra;
  if(inHall()){hallHUD();return}
  if(onShift()){sideRefresh();return}
  if(atHaven()){
    points=havenPoints();
    target=points.find(p=>p.kind===(state.stations.length===3?'bench':'radio'));
    near=points.find(p=>dist(hero,p)<.089);
    updateHUD();placeMarkers();updatePrompt();return
  }
  points=items.filter(i=>i.zone===z&&!has(i.id)).map(i=>({...i,key:'i'+i.id,kind:'item'}));
  const gate={x:a.gate[0],y:a.gate[1],ax:a.portal?.[0]??.918,ay:a.portal?a.portal[1]+a.portal[3]*.83:.46,key:'gate',kind:'gate',name:z===2?'裁决终端':'回溯之门'};
  points.push(gate,{x,y,ax,ay,name,key:'extra',kind:'extra'});
  if(done(z))points.push({x:a.exit[0],y:a.exit[1],name:z===2?'城市发信台':areas[z+1].name,key:'exit',kind:'exit'});
  if(z<2&&done())points.push({x:.4,y:.67,key:'shift',name:areas[z+4].name,kind:'shift'});
  target=points.find(p=>p.id===need()[0]&&p.kind==='item')||points.find(p=>p.kind===(done()?'exit':'gate'));
  if(near&&!points.find(p=>p.key===near.key))near=null;
  updateHUD();placeMarkers();updatePrompt(true);
}
function objective(){
  if(inHall())return carried()?'投递 · '+target.name:'查看未投递的信件';
  if(onShift())return (target.kind==='exit'?'前往':'调查')+target.name;
  if(atHaven())return state.stations.length===3?(state.epilogues.includes(state.ending)?'在长椅重温相遇':'赴约 · 去海边的长椅'):'接收夜班广播　'+state.stations.length+' / 3';
  if(done())return state.area===2?(state.ending<0?'在发信台做出决定':'发信台 · 可改选或前往海岸'):'前往'+areas[state.area+1].name;
  if(need().length)return '寻找'+target.name;
  if(watched())return '整理线索，完成记忆推理';
  return state.area===2?'读取裁决终端':'穿过环门，回溯过去';
}
function go(p){
  if(!p||mode||busy)return;
  if(dist(hero,p)<.085){interact(p);return}
  hero.follow=p;hero.dest=bounds(p.x,p.y);music.cue('tap');
}
function performInteraction(p){
  if(!p||mode||busy)return;
  ping15($('prompt'));dropInput();hideToast();hero.yaw=p.kind==='gate'?0:hero.yaw;
  const i=state.area;
  if(p.kind==='depth13'){visit13();return}
  if(p.kind==='supply'){supply9(p.id);return}
  if(p.kind==='oldLine'){switchNote();return}
  if(inHall()){hallUse(p);return}
  if(onShift()){sideUse(p);return}
  if(p.kind==='shift'){travel(i+4);return}
  if(atHaven()){interactHaven(p);return}
  if(p.kind==='item'){
    if(has(p.id))return;
    state.bag.push(p.id);savePos();refresh();music.cue('find');showItem(p.id);
  }else if(p.kind==='gate'){
    if(need().length){say('苔藓　·　还需要'+need().map(id=>'「'+items[id].name+'」').join('和'));scan();return}
    if(watched()&&!done()){showQuestion(i);return}
    if(i===2)terminal();else playFilm(i);
  }else if(p.kind==='extra'){
    if(!state.extras.includes(i))state.extras.push(i);
    save();showExtra();
  }else if(p.kind==='exit'){i===2?decision():travel(i+1)}
}
function scan(){
  if(time-scanStart>1)charge(energy-18+rank11()+(bond13(1)?8:0));
  scanStart=time;music.cue('scan');syncMarkers(time);
  const b=document.querySelector('[data-cmd="scan"]');b.classList.remove('scanning');void b.offsetWidth;b.classList.add('scanning');
}
function record(z){if(!watched(z))state.seen.push(z);save();refresh()}
function solve(z){
  if(!done(z))state.solved.push(z);state.opened=Math.max(state.opened,Math.min(2,z+1));
  save();refresh();music.cue('find');showResult(z);
}
function toggleView(){
  const next=region().bg+(state.camera===1?'High':'');
  if(waitForArt([next],()=>{toggleView();if(mode==='settings')openMenu('settings')}))return;
  const old=high();if(old||state.camera===1){depart15($('world'));passage('station')}
  state.camera=(state.camera+1)%3;save();music.cue('tap');
  if(old!==high()||matchMedia('(prefers-reduced-motion: reduce)').matches||mode==='settings'){
    resetCamera();lastRigFrame=-1;firstDraw=true;syncMarkers(time);
  }
  say(['探索视角','近景跟随','高位远景'][state.camera],1500);
}
function walk(dt){
  let dx=(+!!(keys.d||keys.arrowright))-(+!!(keys.a||keys.arrowleft))+stick.x,
      dy=(+!!(keys.s||keys.arrowdown))-(+!!(keys.w||keys.arrowup))+stick.y;
  const boost=keys.shift&&!overheated;
  hero.run=mix(hero.run||0,boost?1:0,1-Math.exp(-dt*7.4));
  // Shorten projected steps in the distance. This is a world-space rule,
  // so changing lens or camera never changes time to reach a waypoint.
  const horizon=stageLens[state.area][0],depth=(hero.y-horizon)/(.82-horizon);
  const pace=clamp(.22+.78*depth,.46,1.21),load=carried()?1-letters[state.job].mass*.018:1;
  const accelerate=.47+.53*hero.moving;
  const speed=load*(.252+.114*hero.run)*pace*accelerate,step=speed*dt;
  if(dx||dy)hero.dest=hero.follow=null;
  else if(hero.dest){
    dx=(hero.dest.x-hero.x)*1.32;dy=hero.dest.y-hero.y;
    if(Math.hypot(dx,dy)<step+.001||hero.follow&&dist(hero,hero.follow)<.052){
      const p=hero.follow;hero.follow=hero.dest=null;dx=dy=0;
      if(p){interact(p);return}
    }
  }
  let amp=0,turning=0;
  if(dx||dy){
    const norm=Math.hypot(dx,dy),next=bounds(hero.x+dx/norm*step/1.32,hero.y+dy/norm*step);
    amp=dist(hero,next)>.000001?1:0;
    hero.x=next.x;hero.y=next.y;
    const yaw=Math.atan2(-dx,-dy),err=yaw-hero.yaw;
    const turn=Math.atan2(Math.sin(err),Math.cos(err));
    turning=clamp(turn,-1,1)*amp;hero.yaw+=turn*(1-Math.exp(-dt*14));
    const prev=hero.stride;
    hero.stride+=dt*(6.9+3.1*hero.run)*amp*Math.sqrt(load)*(.69+.31*accelerate);
    if(Math.floor((prev-1.46)/Math.PI)!==Math.floor((hero.stride-1.46)/Math.PI)){
      ripples.push({x:hero.x+.012*Math.sign(Math.cos(hero.stride)),y:hero.y,t:time});music.step(Math.sign(Math.sin(hero.stride)));
    }
    if(time-lastSave>1)savePos();
  }
  hero.moving=mix(hero.moving,amp,1-Math.exp(-dt*(amp?11:8.9)));
  hero.lean=mix(hero.lean||0,turning,1-Math.exp(-dt*9));
  if(!amp)hero.stride+=dt*4.72*hero.moving;
  if(boost&&amp)charge(energy-dt*(bond13(5)?7:11));
  else if(energy<100&&time-scanStart>1.1)charge(energy+dt*(8+rank11()+(bond13(3)?6:0)));
  const closest=points.filter(p=>dist(p,hero)<.089).sort((a,b)=>dist(a,hero)-dist(b,hero))[0];
  if(near!==closest){near=closest;updatePrompt(true)}
}
