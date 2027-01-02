'use strict';
function run11(i){
 const sim=sortie11(i),{a,m,done}=sim;
 const ctx=panel8('run11','<canvas id="road11"></canvas><div class="read11"><small>08　 /　'+freq11(i)+'　 ·　'+m.danger+'</small><h2>'+m.name+'</h2><div class="power11"><i></i></div><b></b></div>'+
 '<div class="track11"></div><div class="top11">'+btn8('guide','巡航手册　?')+btn8('exit','撤回　×')+'</div><div id="msg11"></div>'+
 '<div class="help11">A D　移动　　　 空格　连跳　　　 Shift　冲刺　　　 F　切换苔藓　　　 Q　脉冲　　　 E　互动</div>'+
 '<div class="touch11">'+['a','d','w','s','shift','f','q','e'].map((k,j)=>'<button data-key="'+k+'">'+['◀','▶','▲','▼','冲刺','切换','脉冲','互动'][j]+'</button>').join('')+'</div>'+
 '<aside id="guide11" hidden><h2>高架巡航</h2><p>起点按 E 背起物资，送到 05。左右移动，空格或 W 连跳两次，Shift 飞越缺口。坠落会消耗耐久，交货前留意红色灯束。</p><p>F 切换到苔藓，用方向键或 WASD 飞行。接近 03 按 E 接管巡灯，把红光变成维修光。靠近 06 按 Q 显影后按 E 搜救。F 返回凛。</p><p>在 04 等白针经过亮区按 E。校准后下层多一条捷径。交货、接管、校准完成后，在 07 决定这片街区的命运。01 测绘和 02 取证可在重访时补齐。</p><p>每次出发只带一个临时模块。已完成的目标和苔藓改装永久保留。触屏长按方向，双击上箭头连跳。</p>'+btn8('guide','返回巡航　↗')+'</aside>',act,key);
 const skyline18=trackSet18(ctx,i);
 const cv=$('road11'),c=cv.getContext('2d'),manual=$('guide11'),label=archive8.querySelector('.read11 b'),bar=archive8.querySelector('.power11 i'),track=archive8.querySelector('.track11');
 archive8.style.setProperty('--ice',m.accent);
 sim.msg(done(4)?'重访　·　寻找尚未点亮的标记':'按 E 背起物资。连跳登台，F 切换苔藓。',4);
 let x=0,y=320,last=-1,old='',moving=0;
 function key(k){
  if(a.tuning){
    if(k==='escape')act('stopSignal');
    if(/^[1-5]$/.test(k))act('toggle',Number(k)-1);
    return
  }
  if(k==='escape'){act(manual.hidden?'exit':'guide');return}
  if(k==='?'||k==='/')return act('guide');
  if(manual.hidden)sim.action(k)
 }
 function tune(){
  ctx.held.clear();
  const rec=receiver11(i);
  let host=$('receiver11');
  if(!host){host=document.createElement('article');host.id='receiver11';archive8.append(host)}
  const lamps=n=>rec.controls.map((_,j)=>'<i class="'+(n&(1<<j)?'lit':'')+'"></i>').join('');
  host.innerHTML='<small>MOSS　 /　'+pad(i+1)+'　　SOS</small><h2>'+channelNames11[i]+'</h2><p>匹配上排的求救信号。'+rec.rule+'。</p>'+
   '<div>'+lamps(rec.goal)+'</div><div>'+lamps(rec.lamps)+'</div><div>'+rec.controls.map((_,j)=>btn8('toggle','0'+(j+1),j)).join('')+
   '</div><footer>'+btn8('stopSignal','保留进度　×')+btn8('tip','苔藓提示　↗')+'</footer>'
 }
 function act(k,j){
  if(a.tuning){
    if(k==='stopSignal'){a.tuning=false;$('receiver11')?.remove()}
    if(k==='toggle'){sim.switchLamp(j);if(a.tuning)tune();else $('receiver11')?.remove()}
    if(k==='tip'){
      const answer=receiver11(i).solve()[0];
      $('receiver11')?.querySelectorAll('[data-a=toggle]')[answer]?.classList.add('tip')
    }
    return
  }
  if(k==='exit')return hub11(i,true);
  if(k==='guide'){manual.hidden=!manual.hidden;ctx.held.clear()}
 }
 const touches=new Map();
 ctx.add(archive8,'pointerdown',e=>{
  const b=e.target.closest('[data-key]');if(!b||a.tuning||!manual.hidden)return;
  e.preventDefault();b.setPointerCapture(e.pointerId);
  const k=b.dataset.key;touches.set(e.pointerId,k);ctx.held.add(k);key(k)
 });
 const up=e=>{ctx.held.delete(touches.get(e.pointerId));touches.delete(e.pointerId)};
 for(const t of ['pointerup','pointercancel','lostpointercapture'])ctx.add(archive8,t,up);
 function reply(){
  const finished=done(6),log=journal11(),keeper=m.id,sheet=keeper<6?'cistern':keeper<12?'voices':'line';
  const who=keeper<6?name9(keeper):keeper<12?names[keeper-6]:keeper===17?'林遥':railStops[keeper-12].guide;
  const text=finished?[m.broadcast,m.shelter][log.vote[i]]:m.story+(done(1)?' '+m.note:'');
  const buttons=finished?btn8('exit','回到频段',0,'primary'):btn8('answer','向全城公开',0,'primary')+btn8('answer','守护身边的人',1);
  const choose=(cmd,j)=>{
   if(cmd==='answer'){sim.vote(j);reply();return}
   if(cmd==='exit')hub11(i,true)
  };
  panel8('talk9',scene10({art:plate11(i),sheet,id:keeper%6,who,tag:m.name,detail:freq11(i)+'　/　'+(finished?'收到答复':'屋顶电台'),words:text,shot:finished?1:2,actions:buttons}),choose,k=>{
   if(k==='escape')choose('exit');
   if(finished&&['enter','e'].includes(k))choose('exit')
  });play10(archive8)
 }
 function fail(){
  const back=()=>hub11(i,true);
  panel8('talk9',scene10({art:plate11(i),who:'苔藓',lead:true,tag:'信号中断',detail:m.name+'　／　第 '+journal11().fails[i]+' 次回收',words:'我把你拉回来了。'+(done(2)?'下次受损就站进蓝色光束里，我替你焊好。':'下次先让我飞上去接管巡灯。红光刺眼，蓝光能修复你的外壳。')+' 这趟留下的 '+marks11(i)+' 项记录还在。',actions:btn8('exit','重新装配',0,'primary')}),back,k=>{if(['e','enter','escape'].includes(k))back()});play10(archive8)
 }
 ctx.animate((t,dt)=>{
  if(!manual.hidden)return;
  if(a.tuning){if(!$('receiver11'))tune();return}
  if(a.choice)return reply();if(a.dead)return fail();
  const steps=Math.ceil(dt/.012);
  for(let j=0;j<steps;j++)sim.step(dt/steps,ctx.held);
  const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(1.55,devicePixelRatio||1);
  if(!w||!h)return;
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const z=Math.max(h/680,w/1700),W=w/z,H=h/z;
  x+=(clamp((a.remote?a.bx:a.x)+clamp(a.vx*.36,-W*.2,W*.2)-W*.47,0,2780-W)-x)*(1-Math.exp(-dt*6.7));
  y+=(clamp((a.remote?a.by:a.y)-H*.704,-100,1190-H)-y)*(1-Math.exp(-dt*6.7));
  c.setTransform(z*d,0,0,z*d,0,0);
  const bg=img[plate11(i)],s=Math.max(W*1.12/bg.width,H*1.18/bg.height);
  if(skyline18)skyline18(c,x,y,W,H);
  else c.drawImage(bg,-(bg.width*s-W)*(.08+.84*x/(2780-W)),-(bg.height*s-H)*clamp((100+y)/(1290-H),0,1),bg.width*s,bg.height*s);
  const fog=c.createLinearGradient(0,0,0,H);
  const dim=m.danger==='停电'&&!done(2)&&!a.scan;
  fog.addColorStop(0,'#051526b6');fog.addColorStop(.44,dim?'#020a17d5':'#111b2c39');fog.addColorStop(1,'#04101abd');c.fillStyle=fog;c.fillRect(0,0,W,H);
  c.save();c.translate(-x,-y);
  renderRoute11(c,sim,x,y,W,H);
  moving+=(Math.min(1,Math.abs(a.vx)/260)-moving)*(1-Math.exp(-17*dt));
  const actor=rig?.canvas||img.unit,k=70;
  if(rig&&t-last>1/32){
   last=t;rig.pose(a.time,a.phase,a.ground?moving:0,a.face>0?-1.57:1.57,i%7,0,0,1,0,{jump:a.ground?0:.68,run:moving*.9,hang:a.air&&a.jumps===2?.49:0,level:railLevel(),carry:+a.pack,pick:gather(1-a.pickup/.47),listen:a.remote?.76:0});
   lastRigFrame=-1
  }
  if(a.ground){c.fillStyle='#0009';c.beginPath();c.ellipse(a.x,a.y+1,38,5,0,0,7);c.fill()}
  if(a.shield>0){c.strokeStyle='#a6faffad';c.lineWidth=2;c.beginPath();c.arc(a.x,a.y-64,83,0,7);c.stroke()}
  if(a.stun>0)c.globalAlpha=.72+.22*Math.sin(a.time*31);
  if(rig)c.drawImage(actor,a.x-1.32*k,a.y-2.26*k,2.64*k,2.64*k);
  else c.drawImage(actor,(a.ground&&moving>.2?10+Math.floor(a.phase*4/Math.PI)%8:9)*324,(a.face>0?6:2)*324,324,324,a.x-1.32*k,a.y-2.26*k,2.64*k,2.64*k);
  c.globalAlpha=1;
  if(a.remote||a.jumps===2){c.strokeStyle='#a3eafaab';c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(a.x,a.y-94);c.lineTo(a.bx,a.by);c.stroke();c.setLineDash([])}
  if(a.remote){c.strokeStyle='#99ebff85';c.beginPath();c.arc(a.x,a.y-60,sim.range,0,7);c.stroke()}
  if(a.pulse>0){c.strokeStyle='#bdfffedd';c.globalAlpha=a.pulse;c.lineWidth=5;c.beginPath();c.arc(a.bx,a.by,(.75-a.pulse)*410*sim.scale,0,7);c.stroke();c.globalAlpha=1}
  c.shadowColor='#5df1ff';c.shadowBlur=12;c.drawImage(rig?.bot||img.drone,a.bx-33,a.by-33,66,66);c.shadowBlur=0;
  c.restore();
  const n=sim.nearest(),hint=sim.hint(n);
  if(n===3&&!done(3)){
   const pos=W*.5,top=H*.66,w=Math.min(W*.32,178);
   c.fillStyle='#051426ee';c.fillRect(pos-w,top,2*w,18);c.fillStyle=m.accent;c.fillRect(pos-w*sim.window11(),top,2*w*sim.window11(),18);
   c.fillStyle='white';c.fillRect(pos+w*sim.angle()-2,top-5,5,28)
  }
  const note=(a.notice>0?a.note:'')+(hint?((a.notice>0?'\n':'')+hint):'');
  if(old!==note){old=note;$('msg11').textContent=note}
  bar.style.width=100*a.hp/sim.hp+'%';
  label.textContent=(a.remote?'苔藓':'凛')+'　'+Math.ceil(a.hp)+'　/　'+(a.heat?'脉冲 '+a.heat.toFixed(1):'脉冲就绪')+(a.pack?'　'+m.cargo+' '+Math.ceil(a.dur)+'%':'');
  const pos=a.remote?a.bx:a.x;
  const path=m.points.slice(0,7).map((p,j)=>'<i class="'+(done(j)?'lit':'')+'" style="left:'+p.x/28+'%;bottom:'+(done(0)?(1030-p.y)/26:10)+'px">'+(done(j)?'✓':j+1)+'</i>').join('');
  if(track.dataset.log!==String(journal11().done[i])){track.dataset.log=journal11().done[i];track.innerHTML=path+'<em></em>'}
  track.lastElementChild.style.left=pos/28+'%'
 })
}

function renderRoute11(c,sim,x,y,W,H){
 const {a,m,done}=sim,t=a.time;
 const rect=(color,u,v,w,h)=>{c.fillStyle=color;c.fillRect(u,v,w,h)};
 const seg=(color,w,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.lineWidth=w;c.strokeStyle=color;c.stroke()};
 const halo=(u,v,r,color)=>{
  const g=c.createRadialGradient(u,v,1,u,v,r);g.addColorStop(0,color+'b8');g.addColorStop(.27,color+'46');g.addColorStop(1,color+'00');rect(g,u-r,v-r,2*r,2*r)
 };
 const words=(s,u,v,size,color='white')=>{c.fillStyle=color;c.font='500 '+size+'px "Microsoft YaHei", sans-serif';c.textAlign='center';c.fillText(s,u,v)};
 const poly=(u,v,r,n,fill,edge)=>{
   c.beginPath();for(let j=0;j<=n;j++)c.lineTo(u+Math.sin(j*2*Math.PI/n)*r,v-Math.cos(j*2*Math.PI/n)*r);
   c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=2;c.stroke()
 };
 for(let j=0;j<9;j++){
  const p=m.stops[j],q=m.stops[j+1];
  if(p.x<x-380||p.x>x+W+380)continue;
  if(q){
   c.strokeStyle='#0a1723b0';c.lineWidth=4;c.beginPath();c.moveTo(p.x,p.y+20);c.quadraticCurveTo(q.x-140,Math.max(p.y,q.y)+140,q.x,q.y+20);c.stroke();
   if(done(0)){c.setLineDash([3,9]);seg(m.accent+'90',2,p.x,p.y-33,q.x,q.y-33);c.setLineDash([])}
  }
  if(j%2===0){
   rect('#05142077',p.x-6,p.y,12,1100-p.y);
   for(let k=0;k<12;k++)seg('#0a1b2888',3,p.x-23,p.y+k*56,p.x+23,p.y+k*56+26,p.x-23,p.y+k*56+56)
  }
 }
 for(const p of sim.spans()){
  const l=p.x-p.w/2,v=p.y;
  if(l+p.w<x||l>x+W)continue;
  if(p.lift){
   rect(m.accent+'40',l,v,p.w,11);rect(m.accent,l,v,p.w,2);
   for(let k=0;k<p.w-42;k+=50){const dx=(t*58)%40;seg('#c4f7ff',2,l+k+dx,v+3,l+k+dx+6,v+6,l+k+dx,v+9)}
   continue
  }
  for(const s of [-1,1]){
   const px=p.x+s*(p.w*.5-18);seg('#071723db',5,px,v,px,v-48,px-s*56,v-48);seg('#839298',1,px-2,v,px-2,v-50,px-s*56,v-50);
   rect('#0f1b1f',px-5,v-57,10,12);rect(m.accent,px-4,v-56,8,6);halo(px,v-54,24,m.accent)
  }
  const metal=c.createLinearGradient(0,v,0,v+32);
  metal.addColorStop(0,'#d6e2d8');metal.addColorStop(.12,'#3a545e');metal.addColorStop(.18,'#0b1822');metal.addColorStop(.62,'#253439');metal.addColorStop(1,'#0b151a');
  rect(metal,l,v,p.w,29);rect('#050d14',l-2,v+23,p.w+4,6);
  for(let k=0;k<p.w-24;k+=26){seg('#080f19',3,l+k,v+19,l+12+k,v+7,l+k+25,v+19);rect('#95a9a3',l+k+12,v+5,2,2)}
  for(let k=0;k<4;k++)seg('#f7c074',3,l+k*8,v+1,l+k*8+6,v+5);
  rect(m.accent,l+100,v+23,46,2);
  if(['蒸汽'].includes(m.danger)&&[2,4,6].includes(m.stops.indexOf(p))){
    const h=Math.sin(2*t)>0?146:22;halo(l+45,v-15,44,'#ff975d');
    for(let j=0;j<18;j++)halo(p.x-81+Math.sin(j*12+t)*13,v-h*((j/18+t*1.6)%1),16,'#ffa073')
  }
 }
 if(m.danger==='涨潮'){const water=sim.tide();rect('#1481b48c',x,water,W,300);
  for(let k=0;k<85;k++)rect('#b8eeff8a',x+((k*113+t*21)%W),water+Math.sin(k+t)*3+(k%4)*8,14,1.5)}
 for(const e of sim.patrols()){
  if(Math.abs(x+W/2-e.x)>W/2+240)continue;
  const tint=done(2)?'#69ffdb':'#ff6648',light=c.createLinearGradient(0,e.y,0,e.y+273);
  light.addColorStop(0,tint+'85');light.addColorStop(1,tint+'14');c.fillStyle=light;
  c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+e.skew-82,e.y+276);c.lineTo(e.x+e.skew+82,e.y+276);c.fill();
  seg(tint+'9f',1,e.x+e.skew-82,e.y+276,e.x,e.y,e.x+e.skew+82,e.y+276);
  rect('#071120',e.x-35,e.y-7,70,10);poly(e.x,e.y,19,6,'#182937','#9baaa6');halo(e.x,e.y,63,tint);rect('white',e.x-7,e.y-2,14,4)
 }
 for(const [j,p] of m.points.entries()){
   if(p.x<x-80||p.x>x+W+80||j===7&&!sim.active(j))continue;
   const remote=[2,5].includes(j),ok=done(j),v=remote?p.y:p.y-94,u=p.x+(remote?0:72);
   const ink=ok?'#86d6b6':remote?'#91f3ff':'#ffe2a3';
   if(!remote){
    rect('#1b282f',u-19,p.y-10,38,10);rect('#1b2932',u-8,p.y-65,16,58);
    rect('#314653',u-24,p.y-60,48,35);rect(ink,u-20,p.y-56,40,3);
    for(let k=0;k<5;k++)rect('#091a27',u-18+k*8,p.y-44,5,12)
   }
   if(ok&&j!==6){words('✓',u,v,23,ink);continue}
   const z=v+Math.sin(t*2.4+j)*5;
   halo(u,z,65,ink);poly(u,z,26,remote?6:4,'#0c1928ea',ink);
   words(j===7?'起':pad(j+1),u,z+6,17,ink);
   const text=[1,5].includes(j)&&!a.scan?'未识别　Q':remote?'苔藓　'+goal11[j]:j===7?'取货':goal11[j];
   const w=text.length*17+22;
   rect('#081423d9',u-w/2,z-66,w,29);words(text,u,z-45,16,ink)
 }
 for(let j=0;j<83;j++){
   const u=x+(j*213+42*Math.sin(t*.5+j))%W,v=y+(j*137+H-(t*(j%7+11)%H))%H;
   rect(j%2?'#fff7':'#c6ffeaad',u,v,j%3+1,m.danger==='涨潮'?11:2)
 }
}
