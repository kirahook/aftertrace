'use strict';
// The wells and all five old-line catwalks are continuous in elevation, including camera travel.
function well9(line=-1){
 const a=night9(),side=line>=0;
 const bg=img[side?railStops[line].art:'well9'],heights=side?[890,599,307]:[881,609,345],ladder=side?[467,1145]:[127,1461];
 const levels=side?['站台下沿','悬架层','信号梁']:['机泵底舱','夜班诊所','屋顶电台'];
 const decks=a.decks??={},resume=decks[line];
 let floor=side?(resume?.floor||0):a.floor,x=side?(resume?.x||245):a.x,y=heights[floor],phase=0,yaw=-1.57,v=0,walk=0,sign=0,climb=null,action=null,auto=null,clock=0,cx=x,cy=y,stick=0,tap=0;
 const nodes=[];
 const node=(f,x,type,id,label)=>nodes.push({f,x,type,id,label});
 if(side){
  node(0,733,'lineSupply',line,supplies9[line%3][0]);node(1,850,'lineSupply',line+5,supplies9[(line+5)%3][0]);
  node(2,489,'log',line,sideStories9[line][0]);node(2,1340,'well',0,'去十三号天井')
 }else{
  for(let i=0;i<3;i++){
   node(i,[361,462,1068][i],'npc',i,name9(i));node(i,[666,904,1323][i],'pc',i,['泵控机','分诊电脑','发报机'][i]);
   node(i,[545,1162,652][i],'npc',i+3,name9(i+3));
   node(i,[211,679,858][i],'stock',i,supplies9[i][0])
  }
  node(2,338,'final',0,'海岸接收台')
 }
 for(let i=0;i<2;i++){node(i,ladder[i],'up',i,'上层 ↑');node(i+1,ladder[i],'down',i,'下层 ↓')}
 function exists(p){
   if(p.type==='stock')return !a.picked.includes('w'+p.id);
   if(p.type==='lineSupply')return !a.picked.includes('r'+p.id);
   return true
 }
 const m=panel8('w9', '<canvas id="wField"></canvas><div id="wNodes">'+nodes.map((p,k)=>btn8('walk',(p.type==='npc'?face9(p.id):'<b>'+({pc:'⌘',up:'↑',down:'↓',final:'◈',log:'◉'}[p.type]||'＋')+'</b>')+'<span>'+p.label+'</span>',k,'pin9 '+p.type)).join('')+'</div>'+
 '<div class="wInfo"><small>'+(side?'07  /  '+railStops[line].en:'13　 /　 THE CISTERN')+'</small><h2 id="wFloor"></h2>'+btn8('task','',0,'task9')+'</div>'+
 '<nav class="wNav">'+btn8('album','画廊　P')+btn8('log','任务簿')+btn8('exit','返回　×')+'</nav>'+
 '<div class="wControls">'+btn8('left','◀',0,'dir9','向左')+btn8('right','▶',0,'dir9','向右')+btn8('climb','爬梯')+btn8('use','互动　E')+'</div><div id="wHint"></div>',act,k=>{
  if(k==='escape')act('exit');if(k==='e'||k==='enter')act('use');
  if(k==='p')act('album');if(k==='b'||k==='t')act('log');if(k==='q')act('task');
  if(['w','arrowup','s','arrowdown'].includes(k))goLadder(k==='w'||k==='arrowup'?1:-1)
 });
 const cv=$('wField'),c=cv.getContext('2d'),els=$('wNodes').children;
 const rerun=()=>well9(line);
 let z=1,ox=0,oy=0,delay=0,dx0=0,dy0=0;
 const notice=(msg,d=2.4)=>{delay=clock+d;$('wHint').textContent=msg};
 function persist(){if(side)decks[line]={x,floor};else{a.x=x;a.floor=floor}save()}
 m.end(persist);
 const deck18=trackSet18(m,side?line+7:4,heights);
 const showName=()=>$('wFloor').textContent=levels[floor]+'　0'+(floor+1)+'F';
 showName();
 function target(){
  let p;
  if(side)p=nodes.find(o=>o.type===(a.up.includes(line)?'well':'log'));
  else if(a.pin>=3&&!a.aid.includes(a.pin)){
   const j=a.pin-3;p=nodes.find(o=>a.bags[j]?o.type==='npc'&&o.id===a.pin:o.type==='stock'&&o.id===j)
  }else{
   const j=a.answers.length;
   p=j===3?nodes.find(o=>o.type==='final'):nodes.find(o=>o.id===j&&o.type===(a.talk.includes(j)?'pc':'npc'))
  }
  return p||nodes.find(o=>o.type==='npc')
 }
 function guide(){const p=target();$('wNodes').querySelectorAll('button').forEach((el,i)=>el.classList.toggle('lit',nodes[i]===p));
  $('wField').dataset.task=p.label;
  archive8.querySelector('.task9').textContent='◇　'+(side?(a.up.includes(line)?'已归档 · ':'上层记录 · '):a.end>=0?'重听 · ':'追踪 · ')+p.label+'　›'
 }
 guide();
 function goLadder(dir){
   const p=nodes.find(o=>o.f===floor&&o.type===(dir>0?'up':'down'));
   if(p)go(p);else notice(dir>0?'已经是最上层。':'已经是最下层。')
 }
 function go(p){
  if(climb||action||!p)return;
  if(p.f!==floor)return goLadder(p.f>floor?1:-1);
  if(Math.abs(x-p.x)>37){auto=p;return}
  v=0;auto=null;persist();
  const j=p.id;
  if(p.type==='up'||p.type==='down'){
   if(!side&&p.type==='up'&&a.answers.length<=j){notice('升降锁尚未释放。先与'+name9(j)+'交谈，再接通本层终端。');return}
   climb={from:floor,to:floor+(p.type==='up'?1:-1),u:0,x,y};music.cue('spool');return
  }
  if(p.type==='stock'||p.type==='lineSupply'){
    take9((side?'r':'w')+j,j%3);notice('收进手账　＋1　'+supplies9[j%3][0]);guide();tap=.5;return
  }
  if(p.type==='log'){
   if(!a.up.includes(j))a.up.push(j);save();return story9('七号旧线　／　'+railStops[j].name,sideStories9[j][0],sideStories9[j][1],-1,rerun)
  }
  if(p.type==='well')return well9();
  if(p.type==='npc'){
   if(j>=3&&a.bags[j-3]&&!a.aid.includes(j)&&!gentleMotion()){action={start:clock,span:1,run:()=>person9(j,rerun),pose:'hold'};return}
   return person9(j,rerun)
  }
  if(p.type==='pc'){
   if(!a.talk.includes(j)){notice('需要值守人授权。先找'+name9(j)+'。');return}
   if(a.answers[j]!=null)return flash9(j,rerun,true);
   if(a.fixed.includes(j))return flash9(j,rerun);
   if(gentleMotion())return circuit9(j,rerun);
   music.cue('tap');action={start:clock,span:1.1,run:()=>circuit9(j,rerun),pose:'patch'};return
  }
  if(p.type==='final')return finish9(rerun)
 }
 function near(){return nodes.filter(o=>o.f===floor&&exists(o)&&Math.abs(x-o.x)<52).sort((t,u)=>Math.abs(t.x-x)-Math.abs(u.x-x))[0]}
 function act(a,k){
  if(a==='exit'){home9();return}if(climb||action)return;
  if(a==='walk')go(nodes[k]);
  if(a==='task')go(target());
  if(a==='use')go(near()||target());
  if(a==='log')tasks9(rerun);
  if(a==='album')gallery9(rerun);
  if(a==='climb')goLadder(floor===2||near()?.type==='down'?-1:1);
  if((a==='left'||a==='right')&&Math.abs(v)<70)auto={f:floor,x:x+(a==='left'?-1:1)*155,type:'floor'}
 }
 for(const el of archive8.querySelectorAll('.dir9')){
  m.add(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);stick=el.dataset.a==='left'?-1:1;auto=null});
  for(const k of ['pointerup','pointercancel'])m.add(el,k,()=>stick=0)
 }
 m.add(window,'blur',()=>stick=0);
 m.add(cv,'pointerdown',e=>{cv.setPointerCapture(e.pointerId);dx0=e.clientX;dy0=e.clientY});
 m.add(cv,'pointerup',e=>{
  if(climb||action)return;const dy=e.clientY-dy0;
  if(Math.abs(dy)>55&&Math.abs(dy)>Math.abs(dx0-e.clientX))return goLadder(dy<0?1:-1);
  auto={type:'floor',f:floor,x:clamp((e.clientX-ox)/z,64,1480)}
 });
 const axis=(k,k2)=>+(m.held.has(k)||m.held.has(k2));
 function update(dt){
  if(action){
   walk=mix(walk,0,1-Math.exp(-dt*16));yaw=mix(yaw,Math.sign(yaw||1)*.91,1-Math.exp(-dt*9));
   if(clock>=action.start+action.span){const f=action.run;action=null;f()}
   return
  }
  if(climb){
   const f=climb;f.u=clamp(f.u+dt*.48,0,1);
   const l=ladder[Math.min(f.from,f.to)];
   x=mix(f.x,l,motionEase(f.u*4));y=mix(f.y,heights[f.to],motionEase((f.u-.067)*1.11));yaw=0;walk=0;
   const old=phase;phase+=dt*7.8;if(Math.floor(old/Math.PI)!==Math.floor(phase/Math.PI))music.cue('tap');
   if(f.u===1){floor=f.to;y=heights[floor];x=l;climb=null;persist();showName();music.cue('spool');notice(levels[floor]+'　·　点左上角目标引路')}
   return
  }
  let dx=stick||axis('d','arrowright')-axis('a','arrowleft');
  if(dx)auto=null;
  if(auto){
   if(Math.abs(x-auto.x)<(auto.type==='floor'?9:26)){
    const p=auto;auto=null;v=0;
    if(p.type!=='floor')return go(p)
   }else dx=Math.sign(auto.x-x)
  }
  const speed=m.held.has('shift')||auto?247:158;
  v=mix(v,dx*speed,1-Math.exp(-dt*15));
  const before=x;x=clamp(x+v*dt,64,1480);if(x===before&&dx){v=0;auto=null}
  walk=mix(walk,Math.min(1,Math.abs(v)/144),1-Math.exp(-dt*12));
  if(dx)sign=dx;
  yaw=mix(yaw,-(sign||1)*1.571,1-Math.exp(-dt*12));
  const step=phase;phase+=Math.abs(x-before)*.054;
  if(Math.floor(step/Math.PI)!==Math.floor(phase/Math.PI))music.step(sign,floor===0);
  if(Math.floor(clock)!==Math.floor(clock-dt))persist()
 }
 function paint(w,h){
  const now=gentleMotion()||!state.fx?0:clock;
  if(deck18)deck18(c,cx,0,1536,1024);
  else if(side){
   const view=bg.height*1.5,pan=(bg.width-view)*clamp(.5+(cx-768)/2500,0,1);
   c.drawImage(bg,pan,0,view,bg.height,0,0,1536,1024);
   c.fillStyle='#08171d55';c.fillRect(0,0,1536,1024);
   for(const y of heights){
    c.lineWidth=3;c.strokeStyle='#26383b';c.beginPath();
    for(let u=0;u<1536;u+=192){
     c.moveTo(u,y);c.lineTo(u,y-79);c.lineTo(u+192,y-79);
     c.moveTo(u,y-40);c.lineTo(u+192,y-40);
     c.moveTo(u,y+22);c.quadraticCurveTo(u+85,y+84,u+192,y+22)
    }
    c.stroke();
    for(let u=0;u<1536;u+=192){
     c.fillStyle='#19292c';c.fillRect(u-4,y-83,8,88);
     c.fillStyle='#ffbc56';c.fillRect(u-5,y-85,10,7);
     c.fillStyle='#281f1c';c.fillRect(u-24,y+17,48,14)
    }
    c.fillStyle='#17242c';c.fillRect(0,y,1536,26);c.fillStyle='#fcda7b';c.fillRect(0,y,1536,3);
    for(let u=0;u<1536;u+=31){c.fillStyle=u%2?'#6a6554':'#384350';c.fillRect(u,y+6,27,12)}
   }
  }else{
   c.drawImage(bg,0,0,1536,1024);
   for(let j=0;j<38;j++){
    const y=950+j*1.9;c.drawImage(bg,0,y,1536,2,Math.sin(j*.47+now*3)*3,y,1536,2)
   }
   const g=c.createLinearGradient(820,100,570,234);g.addColorStop(0,'#fff8ae00');g.addColorStop(.48,'#fff4ba2d');g.addColorStop(1,'#ffce6500');
   c.fillStyle=g;c.fillRect(0,0,1536,1024)
  }
  for(let j=0;j<2;j++){
    const enabled=side||a.answers.length>j;const l=ladder[j],base=heights[j],head=heights[j+1];
    c.fillStyle=enabled?'#ffcf70':'#704a398c';
    if(side||!j){for(let r=head+8;r<base;r+=17)c.fillRect(l-13,r,26,3);for(let s of [-1,1])c.fillRect(l+s*14,head-12,3,base-head+13)}
    c.fillStyle=enabled?'#87ffd8':'#ff6b4f';c.fillRect(l-19,base-22,38,5)
  }
  for(const p of nodes){
   if(!exists(p))continue;const gx=p.x,gy=heights[p.f];
   if(p.type==='pc'||p.type==='final'){
    const a1=p.type==='pc'&&a.fixed.includes(p.id);
    c.fillStyle='#1b2529';c.fillRect(gx-29,gy-79,58,80);c.fillStyle='#596669';c.fillRect(gx-32,gy-77,64,45);
    c.fillStyle='#112328';c.fillRect(gx-29,gy-74,58,36);
    c.shadowColor=c.fillStyle=a1?'#80ffe7':'#ff9249';c.shadowBlur=10;
    for(let j=0;j<5;j++)c.fillRect(gx-21,gy-69+j*6,23+19*Math.sin(j*14+now*2),2);c.shadowBlur=0
   }else if(p.type==='npc'){
    const glow=c.createRadialGradient(gx,gy-56,4,gx,gy-56,82);glow.addColorStop(0,'#a7ffff77');glow.addColorStop(1,'#b1ffff00');
    c.fillStyle=glow;c.fillRect(gx-85,gy-142,170,156);
    c.save();c.globalAlpha=.86+.09*S9(now*4+p.id);
    const figure=(a.aid.includes(p.id)||p.id<3&&a.answers[p.id]!=null)?img.gesture10:img.cistern10;
    const model=hologram11(p.id,now,p.f===floor,x<gx);
    if(model)c.drawImage(model,gx-78,gy-150,156,156);
    else c.drawImage(figure,p.id%3*512,Math.floor(p.id/3)*512,512,512,gx-61,gy-129,122,122);
    c.globalAlpha=.29;c.fillStyle='#b4fffb';c.fillRect(gx-32,gy-14-(now*18+p.id*23)%100,64,1.3);c.restore();
    c.fillStyle='#9efff5';c.fillRect(gx-23,gy-5,46,3)
   }else if(!['up','down'].includes(p.type)){
    c.fillStyle='#1b333d';c.fillRect(gx-19,gy-28,38,27);c.fillStyle='#ffe683';c.fillRect(gx-20,gy-26,40,5);
    c.fillRect(gx-2,gy-28,4,27)
   }
  }
  if(!side){
   c.save();
   if(repaired9(0)){
    for(const gx of [270,460,791,1010,1220]){
     const gy=963+4*Math.sin(now*2.3+gx);
     c.fillStyle='#1c3034';c.fillRect(gx-9,gy-4,18,7);c.fillRect(gx-3,gy-24,6,21);
     c.shadowBlur=16;c.shadowColor=c.fillStyle='#92ffcb';c.fillRect(gx-4,gy-25,8,9);
     for(let j=0;j<6;j++){c.globalAlpha=.56-j*.085;c.fillRect(gx+Math.cos(now*4+j)*5-4,gy+6+j*6,8,2)}c.globalAlpha=1
    }
   }
   if(repaired9(1)){
    for(let j=0;j<6;j++){
     const u=(now*.31+j/6)%1;
     c.save();c.translate(904+u*119,584-u*107+Math.sin(u*5)*19);c.rotate(4*u);
     c.fillStyle='#f8efd3';c.fillRect(-10,-7,20,14);c.fillStyle='#8b816a';for(let i=-4;i<5;i+=3)c.fillRect(-7,i,14,1);c.restore()
    }
   }
   if(repaired9(2)){
    for(let j=0;j<4;j++){
     const u=(now*.42+j/4)%1;c.strokeStyle='#b9ffff';c.lineWidth=4*(1-u);c.globalAlpha=1-u;
     c.beginPath();c.arc(1324,273,15+u*105,Math.PI*1.17,Math.PI*1.84);c.stroke()
    }
   }
   c.restore()
  }
  if(now)for(let j=0;j<176;j++){
    c.fillStyle=j%3?'#ffe1a1aa':'#adffef9c';c.fillRect((j*227+now*6+9*Math.sin(now+j))%1536,(j*511+now*11)%1024,1+j%2,2)
  }
  const k=78,cl=climb?Math.min(1,climb.u*8,(1-climb.u)*8):0;
  const pic=rig?.canvas||img.unit;
  c.fillStyle='#070a0fa9';c.beginPath();c.ellipse(x,y+1,27,5,0,0,2*Math.PI);if(!climb)c.fill();
  if(rig){
    rig.pose(clock,phase,walk,yaw,floor===0?1:floor===1?3:0,0,0,.95,0,{run:clamp((Math.abs(v)-160)/80,0,1),level:railLevel(),climb:cl,carry:1,...(action?{[action.pose]:motionEase((clock-action.start)/action.span*1.6)}:{}),pick:gather(1-tap*2)});
    c.drawImage(pic,x-k*1.32,y-k*2.26,k*2.64,k*2.64)
  }else{
    const row=climb?0:yaw>0?2:6,col=9+(walk<.2&&!climb?0:1+Math.floor(phase*4/Math.PI)%8);
    c.drawImage(pic,col*324,row*324,324,324,x-k*1.32,y-k*2.26,k*2.64,k*2.64)
  }
  const bot=rig?.bot||img.drone;if(bot)c.drawImage(bot,x-63,y-168+Math.sin(clock*2)*5,47,47)
 }
 function S9(x){return Math.sin(x)}
 m.animate((t,dt)=>{
   clock+=dt;tap=Math.max(0,tap-dt);update(dt);if(!cv.isConnected)return;
   const w=innerWidth,h=innerHeight,ratio=Math.min(1.7,devicePixelRatio);
   if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio)}
   z=Math.max(w/1536,h/945,Math.min(w/990,h/541));
   // Keep her clear of the top navigation when tall phones reach the roof.
   const tall=motionEase((h/w-1)*1.5);
   z=mix(z,Math.max(z,h*.57/heights[2]),tall*motionEase((heights[1]-cy)/(heights[1]-heights[2])));
   cv.classList.toggle('upper',floor>0);
   cx=mix(cx,x+sign*46,1-Math.exp(-dt*6));cy=mix(cy,y,1-Math.exp(-dt*5.6));
   ox=clamp(w*.5-cx*z,w-1536*z,0);oy=clamp(h*.685-cy*z,h-1024*z,0);
   c.setTransform(z*ratio,0,0,z*ratio,ox*ratio,oy*ratio);paint(w,h);
   for(const [k,p] of nodes.entries()){
    const node=els[k],sx=ox+p.x*z;
    let sy=oy+(heights[p.f]-(Math.abs(x-p.x)<45?172:p.type==='npc'?135:101))*z;
    if(!side&&p.type==='stock'&&p.id===0&&z<1.06)sy+=44;
    node.hidden=!exists(p)||!!climb||p.f!==floor||sx<0||sx>w;
    if(!node.hidden){node.style.left=clamp(sx,49,w-49)+'px';node.style.top=clamp(sy,h<500?96:122,h-115)+'px'}
   }
   const close=near(),p=target();
   if(clock>delay)$('wHint').textContent=climb?'正在攀爬　·　'+levels[climb.to]:action?(action.pose==='patch'?'正在接入终端…':'正在取出物资…'):auto?'前往 '+(auto.label||'标记位置'):close?close.label+'　·　E 调查':p.f!==floor?'前往'+levels[p.f]+'　·　W / S 爬梯':'点击地面移动　·　点目标或按 Q 引路'
 })
}
