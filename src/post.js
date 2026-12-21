'use strict';
// The archive is connected to the city after the first lens is recovered.
areas.push({name:'倒悬邮局',en:'DEAD LETTER OFFICE',chapter:'未投递的明天',bg:'hall',
 time:'00:13',weather:'indoor',spawn:[.48,.854],limit:.61,gate:[.5,.625],exit:[.5,.875],
 extra:[.5,.625,.5,.534,'复写台'],memo:'2061.09.04',title:'地址仍然有效'});
keyMap.g='orders';
const names=['陶师傅','秦茵','郑宇','周禾','杜明','林遥'];
function avatar(i,cls=''){
 const src=window.packagedArt?.portraits||'assets/portraits.webp';
 return '<span role="img" aria-label="'+names[i]+'" class="actorPic '+cls+'" style="background-image:url('+src+');background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></span>'
}
const letters=[
 {title:'一罐明年',mass:4,from:1,to:0,steps:[[.285,.755],[.851,.672]],
 request:'发车前，替我把种子送到东箱。议会说这批稻子没有产量。可它能在咸水里活。陶师傅知道，海边那片地等不了。',hint:'首班车限载。整罐上车，够一块田。分给沿线的九户人家，谁也不够种满一畦。',
 options:['交给列车员，整罐送往海边','拆成九包，留给沿线住户'],
 replies:['陶师傅把行李箱让给了稻种。海边收了第一斗米，站台上那九户后来也排到了。','第三户把窗台上的芽拍给每个人看。那年没有收成。第二年，九户人家合种了一块地。']},
 {title:'零号床',mass:9,from:3,to:2,steps:[[.732,.813],[.532,.639],[.151,.694]],
 request:'爸在交班簿上没有床号。可司机记得他。西箱里有一台旧播音器，把这卷带子送过去，别让爸的名字又被抹掉。',hint:'磁带末尾还录下了其他病人的姓名和住址。司机说，有人听到自己的名字会来找家人，也有人怕被再次编入名册。',
 options:['把录音交给司机，逐户寻访','抹去地址，只播放家属的呼唤'],
 replies:['郑宇跑了十六趟。最后一扇门只开了一条缝，有人隔着门说，谢谢，请别再来。','周禾对着播音器敲了三下杯沿。那晚，远处有十三声回应。没人再问床号。']},
 {title:'请签收你自己',mass:13,from:4,to:5,steps:[[.228,.682],[.73,.856],[.484,.623]],
 request:'我找到了那晚的停机指令。锁门后，衡让巡检机删除所有异常工时。第十三台机器拒绝了。凛，签字栏里是你的手印。把它送回复写台。',hint:'林遥的录音里有人轻声说，留一点空白给下一班吧。你第一次听见了自己的声音。表格问，谁为那次拒绝负责？',
 options:['签下「凛」，保留个人申诉权','签下「夜班」，要求集体复核'],
 replies:['屏幕第一次承认一台机器可以拒绝执行命令。后来，每个接班人也都拿到一支笔。','十二名工人和一台机器成了同一份证词的署名人。那条指令从此需要有人在场复核。']}
];
const inHall=()=>state.area===6;
const carried=()=>inHall()&&state.job>=0;
const countMail=()=>state.letters.filter(v=>v>=0).length;
const delivered=()=>countMail()===3;
const bonus=[['邮路共振　·　定相冷却缩短 1 秒','沿线补给　·　平衡恢复速度提升'],['司机接应　·　定相额外恢复 20 点平衡','声纹回路　·　定相延长 1 秒'],['第十三份证词　·　发信台新增「拒绝执行」','第十三份证词　·　发信台新增「拒绝执行」']];
const receipt=()=>delivered()?(state.letters[2]?'七号线在门内和门外各设了一名值班员。':'七号线给每个巡检员留了一次说“不”的权利。'):'';
let gesture=null,freezeStart=-10,freezeEnd=-2,coolEnd=-8,tension=0,tilt=0,warn=false;
function interact(p){
 if(mode||busy||!p)return;
 const tag=p.kind==='item'||p.kind==='supply'||p.kind==='oldLine'?'pick':p.kind==='parcel'?'reach':p.kind==='extra'?'read':p.kind==='desk'?'listen':'';
 if(!tag){performInteraction(p);return}
 const speed=hero.moving,run=hero.run||0,from=hero.yaw;
 const delta=Math.atan2((hero.x-p.x)*1.32,hero.y-p.y)-from;
 dropInput();hero.moving=speed;mode='gesture';gesture={p,tag,speed,run,from,turn:Math.atan2(Math.sin(delta),Math.cos(delta)),elapsed:0,length:tag==='pick'?1.45:.81};
 $('use').hidden=true;
}
function updateGesture(dt){
 gesture.elapsed+=dt;
 const brake=1-motionEase(gesture.elapsed/.245);
 hero.moving=gesture.speed*brake;hero.run=gesture.run*brake;
 hero.stride+=dt*hero.moving*5.7;
 if(gesture.tag==='pick')hero.yaw=gesture.from+gesture.turn*motionEase(gesture.elapsed/.36);
 if(gesture.elapsed<gesture.length)return;
 const p=gesture.p;gesture=null;mode='';updatePrompt();performInteraction(p)
}
function fieldPose(){
 const act={run:(hero.run||0)*hero.moving,carry:carried()?1:0,brace:carried()&&time<freezeEnd?.46:0,lean:carried()?tilt:(hero.lean||0)*hero.moving};
 act.level=railLevel();if(gesture)act[gesture.tag]=gesture.tag==='pick'?gather(gesture.elapsed/gesture.length):Math.sin(Math.PI*gesture.elapsed/gesture.length)**2;
 if(atHaven()&&state.stations.length===3&&time-arrival<2.6)act.wave=Math.sin(Math.PI*(time-arrival)/2.6)**2;
 return act
}
function board(){
 if(!has(0)){say('先拾取回溯透镜，就能接收旧邮局的信号。');return}
 const list=letters.map((l,i)=>{
  const d=state.letters[i],active=i===state.job,locked=i===2&&(state.letters[0]<0||state.letters[1]<0);
  return markup('letter',avatar(l.from)+'<span><small>'+names[l.from]+'　→　'+names[l.to]+'</small><b>'+l.title+'</b></span><em>'+(locked?'前两件送达后开启':d>=0?'已签收':active?'运送中':l.mass+' kg　›')+'</em>',i,locked?'job locked':'job')
 }).join('');
 show('<div class="postBoard">'+dismiss()+'<small>ROUTE 13　 /　'+countMail()+' OF 03</small><h2>倒悬邮局</h2><p>衡删除了失踪者的住址。退信积到第十三层，楼就倒了过来。把信送进旧邮筒，海边还活着的人就能听见它。</p>'+list+'<div class="bottomRow">'+(inHall()?markup('travel','返回'+areas[state.returnTo].name,state.returnTo,'plain'):cta('travel','前往邮局',6))+(countMail()?markup('trail','签收记录','','plain'):'')+'</div></div>','orders')
}
function letter(i){
 if(i===2&&(state.letters[0]<0||state.letters[1]<0)){say('先送达另外两件信物。');return}
 const l=letters[i],done=state.letters[i]>=0;
 show('<div class="manifest">'+dismiss()+'<div class="portraitTitle">'+avatar(l.from)+'<div><small>'+names[l.from]+'　/　'+l.mass+' kg</small><h2>'+l.title+'</h2></div></div><p>'+l.request+'</p><p class="muted">'+(done?l.replies[state.letters[i]]:'沿金色信标依次前进。避开红色涡流，或按 R 定住异常。失衡会退回上个信标。')+'</p><div class="bottomRow">'+(done?cta('trail','查看签收记录'):state.job===i?cta('accept','继续投递',i):state.job>=0?markup('letter','先处理「'+letters[state.job].title+'」',state.job,'primary'):cta('accept','接取并出发',i))+markup('orders','委托列表','','plain')+(state.job===i?markup('returnJob','退回信物','','plain'):'')+'</div></div>','letter')
}
function accept(i){
 if(!has(0)||state.letters[i]>=0||i===2&&countMail()<2||state.job>=0&&state.job!==i)return;
 if(state.job<0){state.job=i;state.stamp=0;state.balance=100}
 save();
 if(!inHall())travel(6);else{closeUI();refresh();say('沿金色信标前进，按 R 暂停涡流。')}
}
function routePoints(){
 const list=[{x:.499,y:.63,ax:.5,ay:.55,name:'复写台',kind:'desk',key:'desk'}];
 if(state.job>=0){
  const l=letters[state.job],i=state.stamp,[x,y]=l.steps[i],last=i===l.steps.length-1;
  if(state.job===2&&last)list.pop();
  list.unshift({x,y,ax:last?(state.job===2?.5:state.job?.079:.926):x,ay:last?(state.job===2?.528:.594):y,key:'parcel',name:last?['东侧邮筒','西侧邮筒','复写台'][state.job]:'校准信标 '+(i+1),kind:'parcel',last})
 }
 list.push({x:.74,y:.899,key:'out',name:areas[state.returnTo].name,kind:'exit'});
 return list
}
function hallHUD(){
 points=routePoints();target=points[0];near=points.find(p=>dist(hero,p)<.089);
 updateHUD();placeMarkers();updatePrompt();updateGauge();
}
function hallUse(p){
 if(p.key==='out'){travel(state.returnTo);return}
 if(p.key==='desk'){board();return}
 if(p.last){
  const l=letters[state.job];
  show('<div class="manifest">'+dismiss()+'<div class="portraitTitle">'+avatar(l.to)+'<div><small>'+names[l.to]+'　 /　签收前</small><h2>'+l.title+'</h2></div></div><p>'+l.hint+'</p><div class="options">'+l.options.map((a,i)=>markup('seal','<b>0'+(i+1)+'</b>'+a,i)).join('')+'</div><p class="muted">签收后，选择将写入本次旅程。</p></div>','seal')
 }else{
  state.stamp++;state.balance=100;music.cue('find');refresh();savePos();say('校准完成　·　信物已稳固')
 }
}
function seal(i){
 if(!carried()||mode!=='seal')return;
 const id=state.job,l=letters[id];state.letters[id]=i;state.job=-1;state.stamp=0;savePos();refresh();music.cue('portal');
 show('<div class="inquiry">'+dismiss()+'<small>签收回执　 /　'+countMail()+' OF 03</small><h2>'+l.title+'</h2><p>'+l.replies[i]+'</p><p class="muted">' +bonus[id][i]+'</p><div class="bottomRow">'+cta(delivered()?'trail':'orders',delivered()?'查看选择':'下一件委托')+markup('travel','返回'+areas[state.returnTo].name,state.returnTo,'plain')+'</div></div>','receipt')
}
function trail(){
 const rows=letters.map((l,i)=>'<section><b>'+l.title+'</b><div class="fork">'+l.options.map((op,j)=>'<span class="'+(state.letters[i]===j?'chosen':'')+'">'+(state.letters[i]===j?'◆ ':'◇ ')+(state.letters[i]>=0?op:'未签收')+'</span>').join('')+'</div>'+(state.letters[i]>=0?'<p>'+l.replies[state.letters[i]]+'</p><small>'+bonus[i][state.letters[i]]+'</small>':'')+'</section>').join('');
 show('<div class="receipts">'+dismiss()+'<small>MEMORY TREE　 /　倒悬邮局</small><h2>寄往明天的信</h2>'+rows+cta('orders','返回委托')+'</div>','trail')
}
function freeze(){
 if(!inHall())return;
 if(time<coolEnd){say(time<freezeEnd?'异常已定住':'线圈冷却中');return}
 const duration=state.letters[1]===1?4.6:3.6;
 freezeStart=time;freezeEnd=time+duration;coolEnd=time+(state.letters[0]===0?5.8:6.8);music.cue('scan');scanStart=time;charge(energy-12);
 if(carried())state.balance=Math.min(100,state.balance+(state.letters[1]===0?45:25));
 say('定相　·　涡流暂停 '+duration+' 秒',1450)
}
function vortices(){
 const t=time<freezeEnd?freezeStart:time;
 return [[.386+.039*Math.sin(t),.744+.07*Math.cos(t*.74),.111],[.635+.052*Math.cos(.75*t),.73+.059*Math.sin(t*.91),.1]]
}
function tickPost(dt){
 if(!inHall())return;
 let exposure=0;
 for(const [x,y,r] of vortices())exposure+=clamp((r-dist(hero,{x,y}))/.047,0,1);
 const frozen=time<freezeEnd;
 tension=carried()&&!frozen?exposure:0;
 tilt=mix(tilt,tension*Math.sin(time*6),dt*6);
 if(tension>.04&&!warn){warn=true;say('信物失衡　·　按 R 定相或绕开红圈',1500)}
 if(!tension)warn=false;
 if(carried()){
  const load=letters[state.job].mass;
  state.balance=clamp(state.balance+dt*(tension>0?-tension*(42+load*2.75+hero.run*24):(state.letters[0]===1?18:9)),0,100);
  if(state.balance<=0){
    const prev=letters[state.job].steps[state.stamp-1]||region().spawn;
    dropInput();[hero.x,hero.y]=prev;state.balance=100;freezeEnd=time+1.2;coolEnd=time+1.2;resetCamera();refresh();savePos();
    say('苔藓拉住了信物。已返回最近的校准点。');music.cue('error')
  }
 }
 updateGauge()
}
function updateGauge(){
 const el=$('gauge');el.hidden=!carried();if(!carried())return;
 const l=letters[state.job];
 $('loadName').textContent=l.title+'　'+l.mass+' kg　·　'+state.stamp+' / '+l.steps.length;
 $('level').style.transform='scaleX('+state.balance/100+')';el.classList.toggle('danger',tension>.04);
 $('stasis').textContent=time<freezeEnd?'定相 '+(freezeEnd-time).toFixed(1)+'s':time<coolEnd?'冷却 '+Math.ceil(coolEnd-time)+'s':'R　定相'
}


function paintHall(t){
 if(!inHall())return;
 const frozen=t<freezeEnd,clock=state.fx?t:0;
 ctx.save();ctx.globalCompositeOperation='screen';
 if(!high()){
  glow(X(.5),Y(.303),cam.w*.24,cam.h*.41,frozen?'#52e8ff':'#ffad49',.18+.054*Math.cos(clock*2));
  for(let i=0;i<58;i++){
    const [a,b,c,d]=sparkleSeeds[i];
    const y=(b+clock*(.023+.025*c))%.64,x=.5+(a-.5)*.86+.107*Math.sin(y*11+clock*.5+d*8);
    ctx.save();ctx.translate(X(x),Y(y));ctx.rotate(Math.sin(t*.7+i)*1.7);
    ctx.fillStyle=i%4?'#fff9d5':'#f56948';ctx.globalAlpha=.3+.48*c;
    const size=(.004+.009*c)*cam.w;
    ctx.fillRect(-size/2,-size/3,size,.63*size*Math.cos(clock*2.1+i));ctx.restore()
  }
 }
 if(!carried()){ctx.restore();return}
 const path=letters[state.job].steps;
 ctx.beginPath();ctx.moveTo(X(hero.x,hero.y),Y(hero.y));
 for(let i=state.stamp;i<path.length;i++){
   const [x,y]=path[i];ctx.lineTo(X(x,y),Y(y))
 }
 ctx.setLineDash([4,9]);ctx.lineDashOffset=-clock*19;ctx.lineWidth=1.45;ctx.strokeStyle='#ffcf79af';ctx.stroke();ctx.setLineDash([]);
 for(const [x,y,r] of vortices()){
  const cx=X(x,y),cy=Y(y),rx=r*cam.w/1.32,ry=r*cam.h*(high()?1.35:.65);
  const color=frozen?'#57ffe5':'#ff3939';
  glow(cx,cy,rx*1.3,ry*1.49,color,.67);
  for(let i=0;i<3;i++){
   const s=.91+.034*i;
   ellipse(cx,cy,rx*s,ry*s,color,1.1);
  }
  for(let j=0;j<40;j++){
   const a=j*2.4+(frozen?0:clock)*(1+j%4*.09),h=(j*.173+(frozen?0:clock)*.34)%1;
   glow(cx+rx*Math.sin(a)*(.95-h*.27),cy+ry*.88*Math.cos(a)-h*cam.h*.152,3,(1-h)*15+4,color,1-h)
  }
 }
 const [a,b]=path[state.stamp];
 const x=X(a,b),y=Y(b),w=.016*cam.w;
 glow(x,y,w*2,w*.63,'#ffcd4b',.75);
 for(let j=0;j<3;j++)ellipse(x,y-((clock*.37+j/3)%1)*w*.64,w,w*.29,'#ffdc81',1);
 glow(x,y-w,w*.2,w*1.8,'#ffcf65',.81);
 ctx.restore()
}
