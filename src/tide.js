'use strict';
const chimes=[
 {x:-4.58,z:4,tint:0x63e6ec,name:'启泵钟',who:'许棠　·　泵房值守',tones:[0,4,7,11],period:.86,
 line:'“只要我每小时敲四下，隔壁就知道水泵还在转。那年系统把我这份工算成了零。可你听，这一声，是楼上有人把水龙头拧开了。”'},
 {x:4.77,z:-6,tint:0xffbe74,name:'交班钟',who:'赵同　·　报时员',tones:[7,4,2,7,9],period:.72,
 line:'“核定工时只有十二拍。第十三拍留给接班的人，听见回音才松手。衡学会了每一拍该做什么，唯独没学过等人。”'},
 {x:-2.65,z:-17,tint:0xddaeff,name:'归潮钟',who:'林遥　·　站外维护组',tones:[0,7,9,12,9,7],period:.62,
 line:'“七号，回廊进水的时候，你按住了闸板。我们走到对岸，才发现你一直在等下一双手。五十七年了，轮到我了。你可以松手了。”'}
];
const tideMotes=[[-2.4,6],[-6.8,1.8],[-2.2,.4],[.6,-2.52],[3,-4.61],[7.2,-8.2],[3,-10.8],[-.35,-13.5],[-4.2,-15],[-6.87,-18.3],[1,-19.1],[5.7,-15.1]];
let tide=null,observatory=null;
function tideRecord(){return state.tide??={scores:[0,0,0],found:[],end:-1,best:0}}
function enterTide(boot=false){
 if(mode||busy)return;
 if(onLine()&&!boot){say('从旧线地图返回城区，便可进入月潮回廊。');return}
 if(carried()){say('先将信物送达或退回，才能进入月潮回廊。');return}
 if(!rig&&waitForArt(['seedbay'],()=>enterTide(boot)))return;
 const rec=tideRecord(),node=$('tide');
 mode='tide';dropInput();hideToast();drag=null;wipeId++;$('crossing').hidden=true;
 $('stage').classList.add('inTide');node.hidden=false;
 node.innerHTML='<div id="lagoon"></div><canvas id="drift"></canvas><div class="tideShade"></div>'+
 '<header class="tHead"><div class="moonStamp">☾</div><div><span>LUNAR ARCADE　 /　13</span><h2>月潮回廊</h2><button data-cmd="tGuide" id="tObjective"></button></div></header>'+
 '<nav class="tNav">'+markup('tAudio',state.audio?'声音　开':'声音　关')+markup('tNotes','手记')+markup('tExit','离开　×')+'</nav>'+
 '<div id="tPins">'+chimes.map((n,i)=>markup('tPin','<i>◇</i><em>'+n.name+'</em>',i)).join('')+'</div>'+
 '<div id="tStats"><div id="tSeal"></div><b id="tDust"></b><span id="tScore"></span></div>'+
 '<div id="tHint"></div><div class="tActions">'+markup('tScan','寻音 '+keycap('Q'))+markup('tDash','踏浪 '+keycap('空格'))+markup('tUse','共鸣 '+keycap('E'))+'</div>'+
 '<div id="tMeter" hidden></div><button id="tStick" aria-label="拖动移动"><i></i></button><div id="tPage" hidden></div>';
 if(rig&&!observatory){try{observatory=buildObservatory()}catch(e){console.warn('Observatory fallback',e)}}
 if(!observatory&&!img.seedbay)loadImage('seedbay').catch(()=>{});
 const view=observatory||tideChart();
 const a=tide={view,x:0,z:9.5,azimuth:0,pitch:.094,dist:0,yaw:0,lean:0,run:0,speed:0,phase:0,walk:0,vx:0,vz:0,fly:0,land:0,elapsed:0,flash:0,focus:0,
  dash:0,wake:0,cool:0,tap:0,nearest:-1,song:null,book:false,goal:null,grab:null,stick:[0,0],won:rec.scores.map(n=>n>0),collected:tideMotes.map((_,i)=>rec.found.includes(i)),score:0,quality:1,slow:0,
  bursts:[],splashes:[],scan:-10,notice:0,play:0};
 view.enter($('lagoon'));tideControls(a);updateTide();music.cue('travel');
 tideHint(observatory?'拖动转向　·　点地面移动　·　点钟名自动前往':'轻量模式　·　点钟名自动前往，靠近后共鸣',6);
 if(a.won.every(Boolean)&&rec.end<0)lastBell()
}
function leaveTide(){
 if(!tide)return;
 const a=tide;tide=null;a.view.exit();$('tide').hidden=true;$('tide').replaceChildren();$('stage').classList.remove('inTide');
 mode='';dropInput();hideToast();firstDraw=true;prev=performance.now();
 if(onLine()){
  const id=state.line.at;state.line.at=-1;enterLine(id,true);return
 }
 paint(time,0);save();music.cue('travel')
}
function tideChart(){
 const cv=document.createElement('canvas'),g=cv.getContext('2d');
 const project=(x,y,z)=>[W*(.5+x/22),H*(.207+(z+20)/46)-y*5,false];
 return {enter(el){el.append(cv)},exit(){},
  project,ground:(x,y)=>[(x/W-.5)*22,(y/H-.207)*46-20],
  draw(a,t){
   if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
   if(img.seedbay)g.drawImage(img.seedbay,0,0,W,H);
   g.fillStyle='#021f38a1';g.fillRect(0,0,W,H);
   g.strokeStyle='#96e6efaa';g.setLineDash([5,9]);g.beginPath();
   for(const {x,z} of chimes){const [u,v]=project(x,0,z);g.lineTo(u,v)}g.stroke();
   tideMotes.forEach(([x,z],i)=>{if(!a.collected[i]){const [u,v]=project(x,0,z);g.fillStyle='#ffc767';g.font='23px serif';g.fillText('✦',u-9,v)}});
   const [x,z]=project(a.x,0,a.z);if(img.unit)g.drawImage(img.unit,0,0,324,324,x-66,z-101-a.fly*27,132,132);
   else{g.fillStyle='#fff';g.beginPath();g.arc(x,z,10,0,TAU);g.fill()}
  }}
}
function tideHint(txt,dur=2.6){
 $('tHint').textContent=txt;tide.notice=tide.elapsed+dur;
}
function updateTide(){
 const a=tide,r=tideRecord(),n=a.won.filter(Boolean).length;
 $('tSeal').innerHTML=chimes.map((b,i)=>'<i class="'+(a.won[i]?'lit':'')+'"></i>').join('')+'<span>音钟　'+n+' / 3</span>';
 $('tDust').textContent='✦　潮光　'+pad(r.found.length)+' / 12';
 $('tScore').textContent='最高合奏　'+r.scores.reduce((x,y)=>x+y,0);
 $('tObjective').textContent=n<3?'◇　校准三座音钟　'+n+' / 3　›':r.end<0?'◇　回应第十三拍　›':'◇　追潮　·　30 秒挑战　›';
 [...$('tPins').children].forEach((b,i)=>b.querySelector('i').textContent=a.won[i]?'✦':pad(i+1))
}
function tideControls(a){
 const zone=$('lagoon'),stick=$('tStick');
 zone.onpointerdown=e=>{
  if(a.book||e.button!==0)return;
  if(a.song){strikeTide();return}
  zone.setPointerCapture(e.pointerId);a.grab={x:e.clientX,y:e.clientY,az:a.azimuth,pitch:a.pitch,id:e.pointerId,moved:false}
 };
 zone.onpointermove=e=>{
  const v=a.grab;if(!v||v.id!==e.pointerId||a.book||!observatory)return;
  const x=e.clientX-v.x,y=e.clientY-v.y;if(Math.hypot(x,y)>7)v.moved=true;
  if(v.moved){a.azimuth=v.az-x*.005;a.pitch=clamp(v.pitch+y*.003,-.12,.67)}
 };
 zone.onpointerup=e=>{
  if(!a.grab||a.grab.id!==e.pointerId)return;
  if(!a.grab.moved&&!a.song&&!a.book){
   const p=a.view.ground(e.clientX,e.clientY);
   if(p){a.goal={x:clamp(p[0],-8.1,8.1),z:clamp(p[1],-19.8,11.5)};tideBurst(a.goal.x,.1,a.goal.z,10,'#84ffef')}
  }
  a.grab=null
 };
 zone.onpointercancel=()=>a.grab=null;
 zone.onwheel=e=>{a.dist=clamp(a.dist+e.deltaY*.004,-1.9,2.8);e.preventDefault()};
 function stickMove(e){
  const b=stick.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,k=Math.max(27,Math.hypot(x,y));
  a.stick=[x/k,y/k];stick.firstChild.style.transform='translate('+x/k*26+'px,'+y/k*26+'px)'
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stickMove(e)};
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))stickMove(e)};
 stick.onpointerup=stick.onpointercancel=()=>{a.stick=[0,0];stick.firstChild.style.transform='none'};
 $('tMeter').onpointerdown=e=>{if(a.song){e.preventDefault();strikeTide()}}
}
function tideKey(k){
 const a=tide;
 if(k==='escape'||k==='h'){
   if(a.book)closeTidePage();else if(a.song)stopSong();else if(a.race)endChase(false);else leaveTide();return
 }
 if(a.book){if(k==='enter'||k==='e')$('tPage').querySelector('button')?.click();return}
 if(a.song){if([' ','e','enter'].includes(k))strikeTide();return}
 if(k==='q')tideCmd('tScan');else if(k===' ')tideCmd('tDash');
 else if(k==='e'||k==='enter')tideCmd('tUse');
 else if(k==='v'){a.pitch=.094;a.azimuth=0;a.dist=0}
 else if(k==='t'&&!a.race)tideNotes();
 else keys[k]=true
}
function tideCmd(name,i){
 const a=tide;if(!a)return;
 if(name==='tExit'){leaveTide();return}
 if(name==='tAudio'){state.audio=!state.audio;music.apply();$('tide').querySelector('[data-cmd=tAudio]').textContent=state.audio?'声音　开':'声音　关';save();return}
 if(a.book){
  if(name==='tRace'&&tideRecord().end>=0)startChase();
  if(name==='tClose')closeTidePage();
  if(name==='tFinish')lastBell();
  if(name==='tStory')storyPage(i);
  if(name==='tAnswer'){
   const rec=tideRecord();rec.end=i;save();updateTide();music.cue('portal');
   tidePage('第十三拍',i?'等所有人回应':'我来接班',i?'三座钟都停了。有人在很远的地方，慢慢补上了最后一拍。次日的班表第一次出现了空行，留给还没赶来的人。':'凛把手放上钟面。闸门升起，滞留了五十七年的水流进下城。交接记录里，终于有了她的名字。','苔藓已装配「月轨」　·　可返回城区查看',markup('tClose','继续探索')+markup('tRace','限时追潮')+markup('tExit','返回城区'))
  }
  return
 }
 if(a.song){if(name==='tUse')strikeTide();return}
 if(a.race&&['tGuide','tUse','tPin','tNotes'].includes(name)){
   const [x,z]=tideMotes[a.race.next];a.goal={x,z,race:true};return
 }
 if(name==='tNotes'){tideNotes();return}
 if(name==='tGuide'||name==='tUse'&&a.nearest<0){
  i=a.won.indexOf(false);
  if(i<0){if(tideRecord().end<0)lastBell();else startChase();return}
  name='tPin'
 }
 if(name==='tPin'){
  if(a.nearest===i){startSong(i);return}
  a.goal={...chimes[i],id:i};music.cue('tap');tideHint('前往'+a.goal.name+'　·　靠近后按 E 共鸣');return
 }
 if(name==='tUse'){startSong(a.nearest);return}
 if(name==='tScan'){
  a.scan=a.elapsed;music.cue('scan');tideBurst(a.x,.34,a.z,80,'#95fff0');if(!a.race)tideHint('沿金色碎光收集潮光　·　每四枚扩大判定范围');return
 }
 if(name==='tDash'&&a.cool<=0){
   a.dash=1;a.cool=1.68;a.wake=1;
   a.dx=a.speed>.3?a.vx/a.speed:-Math.sin(a.azimuth);
   a.dz=a.speed>.3?a.vz/a.speed:-Math.cos(a.azimuth);
   a.goal=null;music.cue('dash');tideBurst(a.x,.34,a.z,65,'#aefbff')
 }
}
function tidePage(label,title,body,note,actions){
 const a=tide;a.book=true;a.goal=null;dropInput();a.stick=[0,0];a.grab=null;
 const el=$('tPage');el.hidden=false;
 el.innerHTML='<article><small>'+label+'</small><h2>'+title+'</h2><p>'+body+'</p><span>'+note+'</span><footer>'+actions+'</footer></article>'
}
function closeTidePage(){tide.book=false;$('tPage').hidden=true;$('tPage').replaceChildren();dropInput()}
function storyPage(i){
 const rec=tideRecord(),n=chimes[i],all=tide.won.every(Boolean);
 tidePage('口述档案　/　'+n.name,n.who,n.line,'本钟最高　'+rec.scores[i]+' 分',
   (all&&rec.end<0?markup('tFinish','回应第十三拍'):'')+markup('tClose','返回回廊'))
}
function lastBell(){
 tidePage('夜班记录　/　13','谁来敲最后一拍？','报时器停在十二。苔藓从失真的杂音里分离出三组呼吸。最后一个人，还在等确认交接的信号。','选择将写入回廊手记，解锁随行月轨。',markup('tAnswer','我来接班',0)+markup('tAnswer','等所有人回应',1)+markup('tClose','稍后决定'))
}
function tideNotes(){
 const b=tideRecord();
 tidePage('K–07　/　LUNAR ARCADE','夜班手记','点钟名自动走近，按 E 开始。每当光圈收拢到金环，点击屏幕或按 E。漏拍可以重试。三座钟可任选顺序，沿路收集潮光可放宽判定。','潮光 '+b.found.length+' / 12　·　'+(['我来接班','等所有人回应'][b.end]||'第十三拍尚未响起'),
  markup('tClose','返回')+(b.end>=0?markup('tRace','追潮'+(b.best?' · '+b.best.toFixed(2)+' s':'')):'')+chimes.map((v,i)=>b.scores[i]?markup('tStory',v.name,i):'').join('')+(b.end<0&&tide.won.every(Boolean)?markup('tFinish','回应第十三拍'):''))
}
function startSong(i){
 const a=tide,n=chimes[i];if(!n)return;
 a.goal=null;dropInput();a.stick=[0,0];a.grab=null;
 a.song={i,start:performance.now()*.001+.22,next:0,hit:[],marks:[],streak:0,pts:0,p:0,judgment:'准备',last:-1};
 $('tide').classList.add('singing');$('tMeter').hidden=false;
 $('tMeter').innerHTML='<div class="rhythm"><i></i><span></span><b>准备</b></div><strong>光圈与金环重合时　按 E 或点击</strong><div class="beatMarks">'+n.tones.map(()=>'<em></em>').join('')+'</div>';
 music.cue('tap')
}
function stopSong(){
 tide.song=null;$('tide').classList.remove('singing');$('tMeter').hidden=true;$('tMeter').replaceChildren();dropInput()
}
function strikeTide(){
 const a=tide,g=a.song,n=chimes[g.i],now=performance.now()*.001-g.start;
 const index=Math.round(now/n.period)-2;
 if(index<0||index>=n.tones.length||g.hit[index]!=null)return;
 const error=now-(2+index)*n.period,delta=Math.abs(error);
 if(delta>.206+.005*tideRecord().found.length){g.judgment=error<0?'稍早':'稍晚';return}
 const exact=delta<.094;
 g.streak++;g.pts+=(exact?100:60)+5*(g.streak-1);
 g.hit[index]=exact?2:1;g.judgment=exact?'精准':'合拍';g.last=now;
 a.tap=1;a.flash=1;
 tideBurst(n.x,1.58,n.z,exact?95:48,exact?'#ffde8c':'#b5f8ed');
 music.chime(n.tones[index]+12,0,0,1);
}
function tickSong(a){
 const g=a.song,n=chimes[g.i],k=n.tones.length,t=performance.now()*.001-g.start,u=t/n.period;
 for(;g.next<k+2&&u+.17>=g.next;g.next++){
  music.chime(g.next<2?-12:n.tones[g.next-2],Math.max(0,g.next*n.period-t),0,g.next<2?.38:.68)
 }
 for(let j=0;j<k;j++){
   if(g.hit[j]==null&&t>(j+2)*n.period+.28){g.hit[j]=0;g.streak=0;g.judgment='漏拍'}
   $('tMeter').querySelectorAll('em')[j].className=['miss','good','great'][g.hit[j]]||''
 }
 const ring=$('tMeter').querySelector('.rhythm');
 const progress=clamp(Math.max(2,Math.ceil(u))-u,0,1);
 ring.querySelector('i').style.transform='scale('+(1+progress*.9)+')';
 ring.querySelector('i').style.opacity=1-progress*.53;
 ring.querySelector('span').style.opacity=clamp(1-Math.abs(u-Math.round(u))*4,0,1);
 ring.querySelector('b').textContent=u<1.1?'准备':u<1.7?'跟拍':g.judgment==='准备'?'敲响':g.judgment;
 if(t>(k+1)*n.period+.64){
   const got=g.hit.filter(Boolean).length,ok=got>=k-1,rec=tideRecord();
   stopSong();
   if(!ok){music.cue('error');tideHint('命中 '+got+' / '+k+'　·　再按 E 重试，允许漏一拍',5);return}
   a.won[g.i]=true;rec.scores[g.i]=Math.max(rec.scores[g.i],g.pts);save();updateTide();music.cue('find');storyPage(g.i)
 }
}


function tideBurst(x,y,z,n,tint){
 const a=tide;if(!state.fx||gentleMotion())return;
 for(let i=0;i<n;i++){
  const yaw=Math.random()*TAU,d=.6+Math.random()*3.4;
  a.bursts.push({x,y,z,t:a.elapsed,vx:d*Math.sin(yaw),vy:Math.random()*4,vz:d*Math.cos(yaw),life:.52+Math.random()*.91,tint})
 }
}
function drawTideFx(a,t){
 const cv=$('drift'),g=cv.getContext('2d'),scale=Math.min(1.5,dpr);
 if(cv.width!==Math.round(W*scale)||cv.height!==Math.round(H*scale)){cv.width=Math.round(W*scale);cv.height=Math.round(H*scale)}
 g.setTransform(scale,0,0,scale,0,0);g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
 const project=a.view.project;
 function spark(x,y,r,tint,alpha){
  g.fillStyle=tint;g.globalAlpha=alpha;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  g.globalAlpha=alpha*.24;g.drawImage(shade,x-r*7,y-r*7,r*14,r*14)
 }
 a.bursts=a.bursts.filter(b=>{
  const dt=t-b.t;if(dt>b.life)return false;
  const h=b.y+b.vy*dt-3*dt*dt;
  if(h<0)return false;
  const [x,y,hidden]=project(b.x+dt*b.vx,h,b.z+dt*b.vz);
  if(!hidden)spark(x,y,Math.max(.4,1.76-dt),b.tint,1-dt/b.life);
  return true
 });
 const u=(t-a.scan)/1.6;
 if(u>=0&&u<1){
  g.globalAlpha=1-u;g.strokeStyle='#52f8ef';g.lineWidth=2.6;g.beginPath();
  for(let i=0;i<=120;i++){
    const q=i*TAU/120,[x,y,off]=project(a.x+Math.sin(q)*u*28,.13,a.z+Math.cos(q)*u*28);
    if(!off)g.lineTo(x,y);else g.moveTo(x,y)
  }
  g.stroke();
  tideMotes.forEach(([x,z],i)=>{if(!a.collected[i]){const [u,v,h]=project(x,.9,z);if(!h)spark(u,v,5,'#ffda76',1)}})
 }
 if(a.goal&&a.goal.id==null){
   const [x,y,h]=project(a.goal.x,.08,a.goal.z);
   if(!h){g.globalAlpha=.85;g.lineWidth=1.7;g.strokeStyle='#a7fff6';g.beginPath();g.ellipse(x,y,15+Math.sin(t*5)*2,5,0,0,TAU);g.stroke()}
 }
 g.globalAlpha=1;
 if(a.race){showRacePoint(a,project,g);return}
 const pins=$('tPins').children;
 chimes.forEach((n,i)=>{
  const [x,y,off]=project(n.x,2.68,n.z),b=pins[i],d=Math.hypot(n.x-a.x,n.z-a.z);
  b.hidden=off||x<3||x>W-3||y<0||y>H-50||d>19&&i!==a.won.indexOf(false);
  b.classList.toggle('attuned',a.won[i]);b.classList.toggle('near',i===a.nearest);
  b.style.transform='translate('+Math.round(clamp(x,49,W-49))+'px,'+Math.round(clamp(y,95,H-112))+'px) translate(-50%,-35%)'
 })
}
function frameTide(dt){
 const a=tide;if(!a)return;
 const sin=Math.sin,cos=Math.cos,exp=k=>1-Math.exp(-dt*k);
 a.elapsed+=dt;const t=a.elapsed;
 if(dt>.037&&t>1&&!a.book)a.slow++;
 if(a.slow>=15&&a.quality>.69){a.slow=0;a.quality-=.12}
 a.flash*=Math.exp(-dt*4);a.tap*=Math.exp(-dt*4.5);a.wake*=Math.exp(-dt*2.42);
 if(a.song)tickSong(a);
 const locked=a.book||!!a.song;
 let right=+!!(keys.d||keys.arrowright)-+!!(keys.a||keys.arrowleft)+a.stick[0],
 forward=+!!(keys.w||keys.arrowup)-+!!(keys.s||keys.arrowdown)-a.stick[1];
 if(!locked&&observatory)a.azimuth+=dt*1.97*(+!!keys.z-+!!keys.x);
 let dx=right*cos(a.azimuth)-forward*sin(a.azimuth),dz=-right*sin(a.azimuth)-forward*cos(a.azimuth);
 if(locked)dx=dz=0;
 else if(right||forward)a.goal=null;
 else if(a.goal){
  dx=a.goal.x-a.x;dz=a.goal.z-a.z;
  if(Math.hypot(dx,dz)<(a.goal.id==null?.23:1.63)){a.goal=null;dx=dz=0}
 }
 const mag=Math.hypot(dx,dz)||1,run=(keys.shift||a.goal)&&!locked?1:0;
 a.cool=Math.max(0,a.cool-dt);a.dash=Math.max(0,a.dash-dt/.465);
 const speed=(run?5.43:3.22);
 if(a.dash>0){dx=a.dx;dz=a.dz;a.vx=dx*10.8;a.vz=dz*10.8}
 else{a.vx=mix(a.vx,speed*dx/mag,exp(locked?20:11));a.vz=mix(a.vz,speed*dz/mag,exp(locked?20:11))}
 const px=a.x,pz=a.z;
 a.x=clamp(a.x+a.vx*dt,-8.18,8.18);a.z=clamp(a.z+a.vz*dt,-19.8,11.5);
 a.speed=Math.hypot(a.x-px,a.z-pz)/Math.max(dt,.001);
 const fast=clamp((a.speed-3.2)/2.12,0,1);a.run=mix(a.run,fast,exp(10));
 a.walk=mix(a.walk,Math.min(1,a.speed/2.6)*(1-a.dash),exp(14));
 const az=a.speed>.31?Math.atan2(-a.vx,-a.vz):a.song?Math.atan2(a.x-chimes[a.song.i].x,a.z-chimes[a.song.i].z):a.yaw;
 const turn=Math.atan2(sin(az-a.yaw),cos(az-a.yaw));
 a.yaw+=turn*exp(12);a.lean=mix(a.lean,clamp(turn,-.81,.81)*a.walk,exp(8));
 const prev=a.phase;a.phase+=dt*(7.8+a.run*2.94)*a.walk;
 a.fly=sin(piTide*a.dash)*.48;a.land=clamp(1-Math.abs(a.cool-1.17)*6,0,1)*.57;
 if((Math.floor((prev+1.47)/Math.PI)!==Math.floor((a.phase+1.47)/Math.PI)||a.dash>0)&&a.speed>.18){
   const side=Math.sign(cos(a.phase-1.47));
   a.splashes.unshift({x:a.x+.105*side,z:a.z,t,hit:a.dash?1.7:1});a.splashes.length=Math.min(4,a.splashes.length);
   if(!a.dash)music.step(side,true);
   tideBurst(a.x,.13,a.z,5,'#9cf4ff')
 }
 let near=-1;if(!a.race)chimes.forEach((n,i)=>{if(Math.hypot(n.x-a.x,n.z-a.z)<2.53)near=i});
 if(near!==a.nearest){
   a.nearest=near;if(near>=0){music.chime(chimes[near].tones[0],0,0,.6);tideHint(chimes[near].name+'　·　按 E 开始合拍')}
 }
 if(a.race)updateChase(a);
 else tideMotes.forEach(([x,z],i)=>{
  if(!a.collected[i]&&Math.hypot(x-a.x,z-a.z)<1.13){
   a.collected[i]=true;const r=tideRecord();r.found.push(i);save();updateTide();a.flash=.62;
   music.chime([12,16,19,21][i%4],0,(x-a.x)*.48,.82);tideBurst(x,.9,z,42,'#ffdb7a');
   if(r.found.length%4===0)tideHint('潮光共振　·　节奏判定范围扩大')
  }
 });
 const btn=$('tide').querySelector('[data-cmd=tUse]'),txt=near>=0?'共鸣':'引路';
 if(btn.dataset.label!==txt){btn.innerHTML=txt+' '+keycap('E');btn.dataset.label=txt}
 $('tide').querySelector('[data-cmd=tDash]').style.setProperty('--cd',100*(1-a.cool/1.68)+'%');
 $('tHint').classList.toggle('fadeHint',t>a.notice);
 a.view.draw(a,t,dt);drawTideFx(a,t)
}
const piTide=Math.PI;
document.addEventListener('visibilitychange',()=>{
 if(tide&&document.hidden&&tide.song){stopSong();tideHint('已暂停合拍　·　按 E 重新开始')}
});

// Time trials use a separate set of motes. A missed run never erases the
// player's permanent pickups, bell judgments or final response.
function startChase(){
 const a=tide;closeTidePage();
 a.x=0;a.z=9.5;a.vx=a.vz=a.azimuth=a.yaw=a.dash=a.cool=0;a.pitch=.094;
 a.goal=null;a.nearest=-1;
 a.race={at:performance.now(),next:0};a.collected=tideMotes.map(()=>false);
 $('tide').classList.add('chasing');tideHint('按序接住十二枚潮光　·　E 引路　空格踏浪',3.35);
 music.chime(12,0,0,.92)
}
function chaseTime(a){return Math.max(0,(performance.now()-a.race.at)*.001)}
function endChase(success){
 const a=tide,b=tideRecord(),time=chaseTime(a);
 if(success){
  b.best=b.best?Math.min(time,b.best):time;
  music.cue('find');save()
 }else music.cue('error');
 const total=a.race.next;a.race=null;a.goal=null;a.collected=tideMotes.map((_,i)=>b.found.includes(i));
 $('tide').classList.remove('chasing');updateTide();
 tidePage('追潮　/　夜班接力',success?'十二道回声': '潮水退去了',success?'用时 '+time.toFixed(2)+' 秒。凛跑过十二座旧闸门的坐标。散落的光连成一条管线，那是夜班工人用脚走出来的城市地图。':'这次接住了 '+total+' 枚潮光。下一轮试试在长直道上踏浪，靠近转角时松开方向键。',
  b.best?'个人最快　'+b.best.toFixed(2)+' 秒':'时限 30 秒　·　可随时重新挑战',markup('tClose','返回')+markup('tRace','再跑一次'))
}
function updateChase(a){
 const i=a.race.next,[x,z]=tideMotes[i],d=Math.hypot(a.x-x,a.z-z);
 const clock=30-chaseTime(a);
 if(clock<=0){endChase(false);return}
 $('tObjective').textContent='追潮　'+pad(i)+' / 12　　'+clock.toFixed(1)+' s　›';
 if(d<1.26){
  if(a.goal?.race)a.goal=null;
  a.collected[i]=true;a.race.next++;a.flash=1;a.cool=0;
  tideBurst(x,.89,z,65,'#ffdb7a');music.chime([0,4,7,9,11,12,14,16,19,21,23,24][i],0,0,1);
  if(i===tideMotes.length-1)endChase(true)
 }
}
function showRacePoint(a,project,g){
 const [x,z]=tideMotes[a.race.next],[u,v,hidden]=project(x,1.68,z);
 const dx=x-a.x,dz=z-a.z;
 const k=Math.atan2(dx,-dz)+a.azimuth;
 const off=hidden||u<74||u>W-74||v<50||v>H-90;
 const px=off?W/2+Math.sin(k)*(W*.5-65):u;
 const py=off?H/2-Math.cos(k)*H*.28:v;
 g.save();g.globalCompositeOperation='source-over';g.translate(px,py);
 g.fillStyle='#061420db';g.strokeStyle='#ffdb8a';g.lineWidth=1.5;
 g.beginPath();g.arc(0,0,25,0,TAU);g.fill();g.stroke();
 g.fillStyle='#ffe5a2';g.font='bold 13px Arial';g.textAlign='center';g.fillText(Math.round(Math.hypot(dx,dz))+' m',0,4);
 g.rotate(off?k:Math.PI);g.beginPath();g.moveTo(0,-38);g.lineTo(-7,-29);g.lineTo(7,-29);g.fill();g.restore()
}
