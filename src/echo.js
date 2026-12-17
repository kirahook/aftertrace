'use strict';
// One pair of witness accounts in each ruin. Coordinates are in the matched
// present-day and historic plates, independent of the player's floor coordinates.
const witnesses=[
 [.241,.581,'站台提灯','04:00　·　列车员  陶师傅','“地底下听不到发车铃。我把这盏灯留在站台边，亮一下，下面就知道可以交班了。”'],
 [.844,.566,'花坛边的交接','04:03　·　园务组  秦茵','“白花底下埋着一条旧广播线。上面撤了夜班的名单，我们就自己在广播里点名。”'],
 [.096,.54,'没有计价的车','17:44　·　出租车司机  郑宇','“他们说送水不算营运。那我就不开表了。小姑娘，你的桶放稳，车里还有两个人。”'],
 [.721,.578,'红伞下的水桶','17:49　·　取水人  周禾','“我的号码是四〇一。司机说到了海边，跟着风车走，就能找到那口没上锁的井。”'],
 [.618,.49,'最后一次交接','00:04　·　调度员  杜明','“自动关门的命令已经发出去了。我只来得及把值夜班的名字抄进备用电台。”'],
 [.867,.463,'手写的例外','00:06　·　维修员  林遥','“把巡检机的接收器接到备用线上。要是哪天我不在了，苔藓，替我听听外面。”']
];
witnesses[8]=[.225,.506,'四声交班铃','04:00　·　林遥','“你们听，最后那声比前三声慢半拍。那是凛的脚步。我教她到了这里就敲一下。”'];
witnesses[9]=[.828,.484,'电台的另一端','04:04　·　杜明','“蓝线通往城南。那头还有一台老手泵，两个人轮换就能供一张床。千万别让他们把它拆了。”'];
witnesses[10]=[.204,.588,'两只白桶','18:08　·　郑宇','“车里那根蓝管子还能接。有人会用老式手泵吗？有人愿意跟我换班吗？”'];
witnesses[11]=[.854,.507,'红伞的主人','18:16　·　周禾','“我的号在最后，我有的是时间。我来。一个人按多久换班，你告诉我。”'];
const channels=[
 [904,'夜班点名','陶师傅','“林遥、秦茵、杜明……今晚十二个人都到了。还有两个新来的，谁把铅笔递给我？我得把名字写上。”'],
 [962,'四〇一号','周禾','“我是当年那个提水的小姑娘。现在我负责接站。这条线的规矩只有一条，等最后一个人也上来，再发车。”'],
 [1037,'给七号机','林遥','“七号，你修过的左腿还好吗？如果你能听见，来海边找我。我就坐在站台尽头，老地方。”']
];
const heard=i=>state.echoes.includes(i),pairs=z=>+heard(2*z)+ +heard(2*z+1);
const channelName=z=>(channels[z][0]/10).toFixed(1)+' MHz';
const scope=$('scope');
let lens=null;
function openLens(){
 if(inHall()){freeze();return}
 if(atHaven()){openRadio();return}
 if(!has(0)){say('先找到回溯透镜，把它装进视觉系统。');return}
 if(waitForArt([region().bg,region().bg+'Echo'],openLens))return;
 passage('time');closeUI();hideToast();dropInput();
 mode='lens';$('stage').classList.add('watching');scope.hidden=false;
 lens={x:.5,y:.506,t:0,ping:-5,focus:-1,hold:-1,press:null,axis:{},signal:-1};
 scope.innerHTML='<div class="scopeTop"><div class="eyebrow">OPTICAL MEMORY　 /　'+region().memo+'</div><h2>'+icon('lens',27)+'　回溯视界</h2><span id="found"></span></div><button class="scopeExit" data-cmd="close">'+icon('close',25)+' 退出</button><div id="optics"><span id="fix"></span><div class="scopeActions">'+markup('pulse',icon('scan',19)+' 搜索信号　'+keycap('Q'))+markup('capture',icon('view',20)+' 记录回声　'+keycap('E'))+'</div></div><div id="transcript" hidden></div>';
 $('scope').querySelector('[data-cmd="capture"]').disabled=true;
 const source=img[region().bg+'Echo'];
 try{lens.photo=rig?.memoryPlate(source)||source}catch{lens.photo=source}
 lensCount();music.cue('portal')
}
function lensCount(){
 $('found').textContent=region().name+'　/　已记录 '+pairs(state.area)+' / 2';
}
function exitLens(){
 passage('time',lens?.x??.5,lens?.y??.5);
 lens=null;scope.replaceChildren();scope.hidden=true;mode='';$('stage').classList.remove('watching');
 firstDraw=true;dropInput();resetCamera();refresh();paint(time,0)
}
function resetFocus(){lens.hold=-1;lens.focus=-1;$('transcript').hidden=true;$('optics').hidden=false}
function pulseLens(){
 if(lens.hold>=0)resetFocus();lens.ping=lens.t;music.cue('scan')
}
function listen(id){
 const z=state.area;
 if(id<0||Math.floor(id/2)!==z)return;
 lens.hold=id;
 const [, ,title,speaker,msg]=witnesses[id],was=heard(id);
 [lens.x,lens.y]=witnesses[id];lens.axis={};
 if(!was){state.echoes.push(id);savePos();music.cue('find')}else music.cue('tap');
 lensCount();
 $('optics').hidden=true;const tile=$('transcript');tile.hidden=false;
 tile.innerHTML='<div>'+avatar([0,1,2,3,4,5,0,0,5,4,2,3][id])+'<small>'+speaker+'</small><h3>'+title+'</h3><p>'+msg+'</p><strong>'+(z>3?(pairs(z)===2?(z===5?'已找到手泵的志愿者':'已查明备用供水路线'):'再找一段现场回声。'):pairs(z)===2?'夜班频道已定位　'+channelName(z):'再记录一段回声，拼出夜班频率。')+'</strong></div><div>'+markup('continueLens','继续观察','','plain')+markup('close','返回遗址','','primary')+'</div>'
}
function aim(e){
 if(!lens||lens.hold>=0)return;
 lens.x=clamp(e.clientX/W,0,1);lens.y=clamp(e.clientY/H,0,1)
}
function visibleSignal(e){
 const {w,h,l,top}=lensBounds(),z=state.area*2;
 return [z,z+1].find(i=>{
   if(lens.t-lens.ping>=4&&!heard(i))return false;
   const dx=clamp(l+w*witnesses[i][0],22,W-22);
   const dy=clamp(top+h*witnesses[i][1],85,H-92);
   return Math.hypot(dx-e.clientX,dy-e.clientY)<=28
 })
}
scope.addEventListener('pointerdown',e=>{
 if(!lens||lens.hold>=0||e.target.closest('button'))return;
 e.preventDefault();scope.setPointerCapture(e.pointerId);
 lens.tap={id:visibleSignal(e),x:e.clientX,y:e.clientY};
 aim(e);lens.press=e.pointerId
});
scope.addEventListener('pointermove',e=>{
 if(lens&&!e.target.closest('button')&&(e.pointerType==='mouse'||lens.press===e.pointerId))aim(e)
});
scope.addEventListener('pointerup',e=>{
 if(lens&&lens.press===e.pointerId){
  const tap=lens.tap;aim(e);lens.press=null;
  const id=tap.id!=null&&Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<13?tap.id:lensHit();
  if(id>=0)listen(id);else pulseLens()
 }
});
scope.addEventListener('pointercancel',()=>{if(lens)lens.press=null});
function lensCmd(k){
 if(k==='close'||k==='lens'){exitLens();return}
 if(k==='pulse')pulseLens();
 if(k==='continueLens')resetFocus();
 if(k==='capture'){const i=lensHit();if(i>=0)listen(i);else pulseLens()}
}
function lensKey(k){
 if(['escape','r'].includes(k)){exitLens();return}
 if(['enter',' ','e'].includes(k)){lensCmd(lens.hold>=0?'continueLens':'capture');return}
 if(k==='q')pulseLens();
 else lens.axis[k]=1
}
// Under portrait cropping the lens also pans the view. A touch at (u,v)
// therefore always reveals the same part of the plate, on every aspect ratio.
function lensBounds(){
 const w=Math.max(W,H*16/9),h=w*9/16;
 return {w,h,l:(W-w)*lens.x,top:(H-h)*lens.y,x:W*lens.x,y:H*lens.y,r:clamp(Math.min(H*.266,W*.252),78,365)}
}
function lensHit(){
 const {w,h,r}=lensBounds();
 const z=2*state.area;
 return [z,z+1].find(i=>Math.hypot((witnesses[i][0]-lens.x)*w,(witnesses[i][1]-lens.y)*h)<Math.max(r*.53,Math.min(87,w*.066)))??-1
}
function drawLens(dt){
 const s=lens,ax=s.axis;
 if(s.hold===-1){
  s.x=clamp(s.x+((ax.d||ax.arrowright||0)-(ax.a||ax.arrowleft||0))*dt*.365,.01,.99);
  s.y=clamp(s.y+((ax.s||ax.arrowdown||0)-(ax.w||ax.arrowup||0))*dt*.49,.02,.98);
 }
 s.t+=dt;
 const {w,h,l,top,x,y,r}=lensBounds(),z=state.area,hit=lensHit(),t=s.t,scanned=t-s.ping<4;
 const c=ctx,now=img[region().bg],then=lens.photo;
 c.save();
 c.drawImage(now,l,top,w,h);
 c.fillStyle='#03151d87';c.fillRect(0,0,W,H);
 const phase=state.fx?t:0,accent=hit>=0?'#ffdb8d':'#b4fff1';
 c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
 c.drawImage(then,l,top,w,h);
 const flare=c.createRadialGradient(x,y,r*.59,x,y,r);
 flare.addColorStop(0,'#fcf3ac00');flare.addColorStop(.92,'#f7ffff1c');flare.addColorStop(1,'#fffde4af');
 c.fillStyle=flare;c.fillRect(x-r,y-r,r*2,r*2);
 c.fillStyle='rgba(15,55,51,.109)';
 for(let j=y-r+phase*10%4;j<y+r;j+=4)c.fillRect(x-r,j,r*2,1);
 c.restore();
 c.save();c.translate(x,y);c.strokeStyle=accent;c.shadowColor='#175052';c.shadowBlur=8;
 for(const ring of [0,5,16]){
  c.lineWidth=ring===0?2:1;c.globalAlpha=ring===16?.58:.94;
  c.beginPath();c.arc(0,0,r+ring,0,TAU);c.stroke();
 }
 c.shadowBlur=0;
 for(let j=0;j<120;j++){
  c.rotate(TAU/120);c.fillStyle=accent;c.globalAlpha=j%5?.55:1;
  c.fillRect(-.72,r+6,j%5?1.05:1.7,j%5?4:9)
 }
 for(let j=0;j<4;j++){
  c.rotate(Math.PI/2);
  c.fillStyle=accent;c.globalAlpha=1;c.fillRect(-1,r-11,2,34);c.fillRect(-.7,6,1.4,11);
  c.beginPath();c.arc(0,0,r+19,phase*.23,phase*.23+.32);c.lineWidth=2.4;c.stroke();
 }
 c.restore();
 let strength=0;
 for(let i=2*z;i<2*z+2;i++){
  const [cx,cy]=witnesses[i],dx=l+w*cx,dy=top+h*cy,d=Math.hypot(dx-x,dy-y);
  if(!heard(i)||pairs(z)===2)strength=Math.max(strength,1-Math.min(1,d/(w*.44)));
  const on=hit===i,known=heard(i),color=known?'#84ffdc':'#ffe198';
  if(d<r||scanned||known){
   const px=clamp(dx,22,W-22),py=clamp(dy,85,H-92);
   c.save();c.translate(px,py);c.rotate(Math.PI/4);
   const a=on?11:known?6:8;
   c.strokeStyle=color;c.lineWidth=2;c.shadowBlur=8;c.shadowColor='#121d24';c.fillStyle='#1226289e';
   c.fillRect(-a,-a,2*a,2*a);c.strokeRect(-a,-a,2*a,2*a);c.fillStyle=color;c.fillRect(-3,-3,6,6);c.restore();
   if(!known)ellipse(px,py,19+Math.sin(phase*3)*4,19+Math.sin(phase*3)*4,color,.9)
  }else{
   glow(dx,dy,49,49,color,.43+Math.sin(phase*3+i)*.2);star(dx,dy,9,color,.89)
  }
 }
 c.restore();
 if(hit!==s.focus&&hit>=0&&s.hold<0)music.cue('tap');
 s.focus=hit;
 if(s.hold<0){
   const btn=scope.querySelector('[data-cmd="capture"]');btn.disabled=hit<0;
   const hint=hit>=0?((heard(hit)?'已收录　':'发现回声　')+witnesses[hit][2]):scanned?'将镜心移至菱形信号处':'移动镜片或用方向键搜索　·　信号 '+Math.round(strength*100)+'%';
   if($('fix').textContent!==hint)$('fix').textContent=hint;
 }
}


// The coastal platform is open after any main ending. Listening is always possible,
// matching optical memories supply convenient radio presets but are optional.
function havenPoints(){
 const a=region();
 return [
  {x:.767,y:.63,ax:.765,ay:.465,key:'radio',kind:'radio',name:'夜班电台'},
  {x:.434,y:.57,ax:.434,ay:.548,key:'bench',kind:'bench',name:'海边长椅'},
  {x:a.extra[0],y:a.extra[1],ax:a.extra[2],ay:a.extra[3],key:'extra',kind:'extra',name:a.extra[4]}
 ]
}
function interactHaven(p){
 if(p.kind==='extra'){
  if(!state.extras.includes(3))state.extras.push(3);
  savePos();showExtra()
 }else if(p.kind==='radio')openRadio();
 else if(state.stations.length===3)reunion();
 else show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">长椅上的便条</div><p>“别急着走，先听完右边电台里的三段留言。等日头落到海面上，我就来了。”</p>'+cta('guide','走向电台')+'</div>','talk','low')
}
function openRadio(){
 if(!atHaven())return;
 show('<div class="receiver">'+dismiss()+
 '<div class="eyebrow">'+icon('radio',22)+'　 七号支线　 / 　NIGHT SHIFT</div>'+
 '<header><h2>夜班电台</h2><button data-cmd="voice" id="voiceSwitch"></button><span id="reception"></span></header>'+
 '<div class="screen"><div class="dialRead"><span><b id="digits"></b> MHz</span><span id="signal"></span></div><canvas id="spectrum" width="1280" height="220"></canvas></div>'+
 '<div class="dial">'+markup('nudge','−',-1)+'<input aria-label="频率" type="range" id="frequency" min="880" max="1080" value="'+state.frequency+'">'+markup('nudge','+',1)+'</div>'+
 '<div class="presets" id="presets"></div><div id="playhead"></div><div id="incoming"></div>'+
 '<div class="bottomRow">'+markup('seek',icon('scan',19)+'　搜台　Q','','plain')+markup('receive','接收信号　E','','primary')+'</div></div>','radio');
 $('frequency').oninput=e=>retune(+e.target.value);
 $('frequency').onchange=save;
 updateVoice();renderPresets();retune(state.frequency);music.cue('tap')
}
function updateVoice(){
 $('voiceSwitch').textContent=!state.audio||state.volume===0?'系统静音':state.voiceOff?'语音已关':'语音已开'
}
const nearest=f=>channels.reduce((best,ch,i)=>Math.abs(ch[0]-f)<Math.abs(channels[best][0]-f)?i:best,0);
const hasStation=i=>state.stations.includes(i);
function renderPresets(){
 $('reception').textContent='已接收　'+state.stations.length+' / 3';
 $('presets').innerHTML=channels.map((a,i)=>{
   const ok=hasStation(i)||pairs(i)===2;
   return markup('preset','<span>'+(hasStation(i)?'✓ ':'0'+(i+1)+' ')+a[1]+'</span><small>'+(ok?channelName(i):'回声　'+pairs(i)+' / 2')+'</small>',i,ok?'preset':'preset unlocated')
 }).join('')
}
function retune(f){
 music.silence();
 const val=state.frequency=clamp(f,880,1080),i=nearest(val),d=Math.abs(channels[i][0]-val);
 $('frequency').value=val;$('digits').textContent=(val/10).toFixed(1);
 $('signal').textContent='强度 '+Math.round(100*Math.exp(-d/9))+'%';
 const ok=d<=1;
 const btn=$('overlay').querySelector('[data-cmd="receive"]');
 btn.disabled=!ok;btn.textContent=ok?(hasStation(i)?'重听留言　E':'接收信号　E'):'等待信号';
 $('incoming').innerHTML=ok?'<strong>已锁定　·　'+channels[i][1]+'</strong>':'拖动频率尺或用左右键微调。按「搜台」接近下一个信号峰。';
 $('presets').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('tuned',ok&&i===j));
 music.tune(val,Math.exp(-d/7))
}
function dialSeek(){
 const f=state.frequency;
 const order=[0,1,2].sort((a,b)=>((channels[a][0]-f+198)%200)-((channels[b][0]-f+198)%200));
 const n=order.find(i=>!hasStation(i))??order[0];
 retune(channels[n][0]-3);
 $('incoming').textContent='信号在右侧，向右微调到波峰，再接收留言。';
 music.cue('scan');save()
}
function receive(){
 const i=nearest(state.frequency),[f,n,who,quote]=channels[i];
 if(Math.abs(state.frequency-f)>1){dialSeek();return}
 if(!hasStation(i))state.stations.push(i);
 renderPresets();retune(f);savePos();refresh();music.cue('find');
 music.broadcast(i);
 $('incoming').innerHTML=avatar([0,3,5][i])+'<b>'+who+'　 /　 '+n+'</b><p>'+quote+'</p>';
 const row=document.querySelector('.receiver .bottomRow');
 row.innerHTML=markup('seek',icon('scan',19)+'　搜台　Q','','plain')+markup('receive','重听留言　E','','primary')+(state.stations.length===3?cta('guide','前往长椅'):'')
}
function radioCmd(k,i){
 if(k==='voice'){
  if(!state.audio||state.volume===0){say('可在设置中开启环境音乐与音效并调整音量。');return}
  state.voiceOff=!state.voiceOff;save();updateVoice();
  if(state.voiceOff)music.silence();
  else if($('incoming').querySelector('b'))music.broadcast(nearest(state.frequency));
 }
 if(k==='nudge'){retune(state.frequency+i);save()}
 if(k==='seek')dialSeek();
 if(k==='preset'){
  if(hasStation(i)||pairs(i)===2){retune(channels[i][0]);save()}
  else $('incoming').textContent='在'+areas[i].name+'记录两段回声，就能预设这个频道。也可以现在手动调频。'
 }
 if(k==='receive')receive()
}
function drawRadio(t){
 const c=$('spectrum').getContext('2d'),f=state.frequency,delta=Math.abs(f-channels[nearest(f)][0]),locked=delta<=1;
 c.clearRect(0,0,1280,220);
 const x=k=>40+(k-880)*6;
 c.fillStyle='#9cd8a31c';
 for(let i=0;i<1280;i+=30)c.fillRect(i,0,1.4,145);
 for(let y=0;y<145;y+=25)c.fillRect(0,y,1280,1.4);
 c.textAlign='center';c.font='22px Consolas,monospace';
 for(let n=880;n<=1080;n+=2){
   const major=n%20===0;c.fillStyle=major?'#c3e5ba':'#6b9b83';
   c.fillRect(x(n),149,major?3:2,major?23:11);
   if(major)c.fillText(n/10,x(n),203)
 }
 c.save();c.beginPath();c.moveTo(0,142);
 for(let j=0;j<=1280;j+=2){
   const wave=channels.reduce((a,[freq])=>a+Math.exp(-(((j-x(freq))/27)**2)),0);
   const r=3+4*Math.sin(j*.41+t*11)+2*Math.cos(j*4+t)+1.6*Math.sin(7*j);
   c.lineTo(j,135-r-wave*(102+9*Math.sin(j*.13+t*6)))
 }
 c.strokeStyle='#9aefbd';c.lineWidth=2.6;c.shadowColor='#57ff9e';c.shadowBlur=11;c.stroke();
 c.lineTo(1280,145);c.lineTo(0,145);c.fillStyle='#78f5a91f';c.fill();c.restore();
 c.fillStyle=locked?'#f6ffbd':'#ffc17b';c.fillRect(x(f)-2,0,4,172);c.beginPath();c.moveTo(x(f)-11,0);c.lineTo(x(f)+11,0);c.lineTo(x(f),16);c.fill()
}
const finalReplies=[
 '“昨天收音机里有人念了十二个名字。头一回，播报员把我名字里的遥字念对了。”',
 '“我们收到了你的警告。有人提议再把门锁上。我说，先端杯水出来，让门口的人坐下。”',
 '“你连我的杯子都找回来了。列车进站时，我数了数，车上还多了一只红纸鹤。”',
 '“那张表上明明有十三个签名。五十七年了，你头一回没把自己擦掉。这杯水，算我给你补的夜班津贴。”'
];
function reunion(){
 if(state.stations.length!==3||state.ending<0)return;
 if(waitForArt(['reunion'],reunion))return;
 const lines=[
  ['苔藓','海风里有脚步声。她说，你的左腿走起来，还是比右腿慢半拍。'],
  ['林遥',finalReplies[state.ending]],
  ['林遥','“他们问我，既然你早就不记得我了，为什么还要修你。我说，总得有人回去看看，把那一夜的事记准。”'],
  ['K-07','我接过她递来的水杯，把掌心的加热器调到四十度。五十七年前的维修单上，她也写过这个数。']
 ];
 if(state.line?.finish>=0)lines.push(['林遥　·　旧线来电',state.line.finish?'“钟面上那两把钥匙，我收到一把。另一把，我送去了住户会。”':'“今天有人按了停机键。第一次，他下班时还领到了全额工钱。”']);
 if(state.line?.rings?.length===5)lines.push(['苔藓','“五份工时都签收了，凛。今天你也可以休息了。”']);
 if(countMail())lines.push(['林遥',['','“那封信送到了。第一次收到你的签名，我才知道你醒了。”','“两个邮筒都响了。凛，还有一份等你自己签字。”','“你有地址了，就不必等着别人派你出门。”'+receipt()][countMail()]]);
 if(signed())lines.push(['林遥',state.register===0?'“广播念到第十三个名字的时候，我差一点跟着喊了声到。”':'“十三下铃，我数过。你还记得给自己也敲一下。”']);
 if(sent())lines.push(['周禾　·　月台广播',['“我每次去队尾解释，都把红伞带上。总有人忘带伞。”','“现在站在队尾抬起头，就知道今天能不能轮到自己了。”','“第一天按泵，我连茶杯都端不起来。第二天替我的人带了根吸管。”'][state.dispatch]]);
 if([0,1,2].every(i=>pairs(i)===2))lines.push(['苔藓　·　恢复的私信','“备用线上一直有电，苔藓。你听见凛，就告诉她，下了班不用立刻回来。带她去看看海。”']);
 modeData=null;show('<div class="reunion">'+dismiss()+'<div class="cinemaLabel">七号支线　 /　 2118.09.05</div><div class="lines"><small id="voice"></small><p id="words"></p><div class="bottomRow" id="advance"></div></div></div>','reunion','epilogue');
 document.querySelector('.reunion').style.setProperty('--portrait','url("'+img.reunion.src+'")');
 modeData={lines,page:0};music.cue('portal');nextLine()
}
function nextLine(){
 const {lines,page}=modeData;
 if(page===lines.length){closeUI();return}
 const [speaker,txt]=lines[page],final=page===lines.length-1;
 $('voice').textContent=speaker;$('words').textContent=txt;
 $('advance').innerHTML='<span>'+pad(page+1)+'　/　'+pad(lines.length)+'</span>'+cta('nextLine',final?'返回月台':'继续');
 $('words').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:340});
 if(final){
   const key=state.ending;
   if(!state.epilogues.includes(key))state.epilogues.push(key);
   savePos();refresh()
 }
 modeData.page++;music.cue('tap')
}


function showLogs(z){
 const entries=[2*z,2*z+1].map(id=>{
   const [,,title,who,note]=witnesses[id];
   return heard(id)?'<article>'+avatar([0,1,2,3,4,5,0,0,5,4,2,3][id])+'<small>'+who+'</small><h3>'+title+'</h3><p>'+note+'</p></article>':'<article class="unheard">'+icon('lens',21)+'　尚未记录　 /　 '+['左侧','右侧','左侧','右侧','中央','右侧',null,null,'左侧','右侧','左侧','右侧'][id]+'的信号</article>'
 }).join('');
 show('<div class="inquiry logbook">'+dismiss()+'<div class="eyebrow">回声档案　 /　 '+areas[z].name+'　　 '+pairs(z)+' / 2</div><h2>'+(z>3?areas[z].title:pairs(z)===2?channels[z][1]+'　·　'+channelName(z):'未辨明的频道')+'</h2>'+entries+'<div class="bottomRow">'+cta('findEcho',z===state.area?'打开回溯视界':'前往'+areas[z].name,z)+markup('tree','返回记忆树',z>3?z-4:z,'plain')+'</div></div>','logs')
}

