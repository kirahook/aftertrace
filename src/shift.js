'use strict';
keyMap.c='character';
$('face').getContext('2d').drawImage(portraitAtlas,14,12,168,168,0,0,168,168);
areas.push({
 name:'地下泵房',en:'PUMP HOUSE',chapter:'第四声铃',bg:'pump',time:'09:15',weather:'indoor',
 spawn:[.473,.842],limit:.62,gate:[.855,.647],exit:[.664,.68],
 extra:[.193,.645,.184,.46,'检修手轮','回水铭牌','铸铁手轮已经锈死。你把左手搭上去，腕部电机自动转了四圈。','四声短铃，四小时一换班。旁边有一行歪斜的字，写着“凛，下次别等我们叫你。”'],
 memo:'2061.04.18',title:'第十三个名字'
},{
 name:'城南诊所',en:'SOUTH CLINIC',chapter:'第 401 号',bg:'clinic',time:'19:02',weather:'rain',
 spawn:[.471,.85],limit:.637,gate:[.596,.662],exit:[.393,.688],
 extra:[.856,.662,.89,.586,'红伞','伞柄上的号牌','伞骨夹着一张取水号。周禾，401 号。背面写着“急诊床上那位，也排在我后面。”','凛把伞撑开。伞面有两种高度的补丁，像是两个人一道缝的。'],
 memo:'2061.09.03',title:'排队的人'
});
const onShift=()=>state.area===4||state.area===5;
const allowed=i=>i===6?has(0):i<4?i<=state.opened:done(i-4);
const routeOrder=[0,4,1,5,2,6,3];
const signed=()=>state.register!==-1;
const sent=()=>state.dispatch!==-1;
const sideDone=i=>i===4?signed():sent();
const ledger=['公开署名','封存姓名'],orders=['急诊优先','依次供水','启用手泵'];
const sideName=i=>i===4?ledger[state.register]:orders[state.dispatch];
function sidePoints(i){
 const a=areas[i], [x,y,ax,ay,name]=a.extra;
 const list=[{x,y,ax,ay,name,kind:'extra',key:'extra'}];
 if(i===5)list.push({x:.165,y:.687,ax:.145,ay:.538,key:'van',name:'救护车交班簿',kind:'extra'});
 list.push({x:a.gate[0],y:a.gate[1],ax:i===4?.876:.61,ay:i===4?.511:.547,key:'gate',kind:'gate',name:i===4?(state.piped?'夜班登记台':'管网控制台'):'应急调度台'});
 list.push({x:a.exit[0],y:a.exit[1],name:areas[i-3].name,kind:'exit',key:'exit'});
 return list
}
function sideRefresh(){
 const i=state.area;
 points=sidePoints(i);
 const key=sideDone(i)?'exit':!state.extras.includes(i)?'extra':i===5&&!state.ambulance?'van':'gate';
 target=points.find(p=>p.key===key);
 near=points.find(p=>dist(hero,p)<.089);
 updateHUD();placeMarkers();updatePrompt();
}
function shiftTalk(){
 const pump=state.area===4;
 const words=pump?(!state.piped?'手轮认出了你的掌纹。去左边启动检修，再接通右侧的回水管。金色管线里有水。每次转动四分之一圈。':'登记台只剩一条命令，是否把被抹去的名字写回广播？有人希望被听见，也有人担心被找到。'):
 (!state.ambulance?'红伞的主人是周禾。她是为了给谁打水？去看看那辆车的交班簿。':'用回溯透镜看一眼车边和诊所门前。若泵房的名单还在，我们或许能找到另一条水路。');
 show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">AI　 /　苔藓</div><p>'+words+'</p>'+cta('guide','带我过去')+markup('lens','回溯现场','','plain')+'</div>','talk','low')
}
function sideUse(p){
 const i=state.area;
 if(p.key==='exit'){travel(i-3);return}
 if(p.key==='extra'){
  if(!state.extras.includes(i))state.extras.push(i);
  save();refresh();showExtra();return
 }
 if(p.key==='van'){
  state.ambulance=true;save();refresh();
  show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">交班簿　/　18:11</div><p>“病人四名，能走动的只剩一名。车上最后一桶水，借给了街口的小周。她说排到号就还，叫我们别关门。”</p><p class="muted">页尾多了一行铅笔字。“18:23，周禾回来四趟，桶都是空的。”</p>'+cta('close','合上交班簿')+'</div>','extra','low');return
 }
 if(!state.extras.includes(i)||i===5&&!state.ambulance){say('苔藓　·　先调查'+target.name+'，再启动终端。');scan();return}
 if(i===4){state.piped?register():pipeDesk()}else clinic()
}
function rotating(mask){return ((mask<<1)|(mask>>3))&15}
// Connections, clockwise from north. A tile lights only if both ends meet.
function flowState(tiles){
 const wet=new Set(),queue=tiles[0]&8?[0]:[];
 while(queue.length){
  const i=queue.pop();if(wet.has(i))continue;wet.add(i);
  for(const [dir,j,ok,opp] of [[1,i-3,i>=3,4],[2,i+1,i%3<2,8],[4,i+3,i<6,1],[8,i-1,i%3>0,2]]){
   if(ok&&tiles[i]&dir&&tiles[j]&opp)queue.push(j)
  }
 }
 return {wet,solved:wet.has(8)&&!!(tiles[8]&2)}
}
const pipesInitial=[5,10,3,12,5,6,9,10,5];
function pipeDesk(){
 if(state.pipes.length!==9)state.pipes=pipesInitial.slice();
 show('<div class="pipeBox">'+dismiss()+'<div><small>04:00　 /　水务维护组</small><h2>恢复回水管</h2><p>点按管节顺时针转动，让左上方的水流通往右下方的机组。</p><p id="pressure" aria-live="polite"></p><div id="pipeAction"></div></div><div class="network" id="pipes"></div></div>','pipes');
 drawPipes()
}
function drawPipes(){
 const {wet,solved}=flowState(state.pipes);
 $('pipes').innerHTML=state.pipes.map((mask,i)=>{
  const path=['V0','H80','V80','H0'].map((d,k)=>mask&(1<<k)?'M40 40'+d:'').join('');
  return markup('rotate','<svg viewBox="0 0 80 80" aria-label="旋转第'+(i+1)+'节管"><path d="'+path+'"/><path d="'+path+'"/><circle cx="40" cy="40" r="7"/></svg>',i,wet.has(i)?'wet':'')
 }).join('');
 $('pressure').textContent=solved?'回水恢复。登记台开始打印。':'通水管节　'+wet.size+' / 9';
 $('pipeAction').innerHTML=solved?cta('register','查看登记表'):markup('repipe','重置管线','','plain');
 if(solved&&!state.piped){state.piped=true;save();music.cue('find');refresh()}
}
function register(){
 if(!state.piped)return;
 show('<div class="inquiry">'+dismiss()+'<div class="eyebrow">04:03　 /　交班记录</div><h2>第十三个名字</h2><p>十二行被划掉的工号下面，另有一行小字。“凛 · 巡检机，算半班，左腿待修。”</p><p>林遥在页边写道，“广播里念一遍名字，家人就知道我们还活着。”旁边有人补了一句，“上次念完，议会第二天就来抓人。”</p><div class="options">'+markup('sign','把名字念给七号支线听',0)+markup('sign','加密原件，公开无名的工时',1)+'</div></div>','ledger')
}
function chooseRegister(i){
 if(!state.piped||i<0||i>1)return;
 state.register=i;save();refresh();music.cue('portal');
 const text=i===0?'扬声器逐个念完十二个名字。隔了很久，传来第十三声。“凛。”你伸手接过一张没有分数的值班表。':'凛把名单锁进自己的存储器。外面只听见了十二声交班铃。她又按了一次，替自己也敲了一声。';
 note('第四声铃',text,'打印机最后吐出一条蓝线，沿高架一直通到城南诊所。有人把它接成了人力备用管。',1)
}
function note(title,line,after,next){
 show('<div class="inquiry result">'+dismiss()+'<small>现场记录　 /　'+region().name+'</small><h2>'+title+'</h2><p>'+line+'</p><p class="muted">'+after+'</p><div class="bottomRow">'+cta('travel','前往'+areas[next].name,next)+markup('close','留在这里','','plain')+'</div></div>','result')
}
function clinic(){
 const backup=signed()&&pairs(5)===2;
 show('<div class="inquiry">'+dismiss()+'<small>应急调度台　 /　历史模拟</small><h2>四分钟的水压</h2><p>诊所请求把急诊提到队首。街口还有四百个人，他们等了六小时。你可以重演一次分流。七号线将收到你的调度建议。</p><div class="options">'+markup('water','先把余水送进急诊',0)+markup('water','按取水号逐个发放',1)+(backup?markup('water','召集夜班，启用备用手泵',2):!signed()?markup('travel',icon('lock',18)+'　去地下泵房恢复值班表',4):markup('lens',icon('lens',18)+'　查找诊所的回声　'+pairs(5)+' / 2'))+'</div></div>','dispatch')
}
const outcomes=[
 ['先救眼前的人','透析机复位了。队伍末端传来铁桶滚下台阶的声音。周禾听见父亲的名字，转身跑进诊所，忘了取走红伞。','七号线增设了急诊阀门。每次插队，值班人必须亲自去向队尾解释。'],
 ['号码上的公平','水压在第七十二号耗尽。周禾的号码还差三百二十九位。她把伞留在门口，挨家挨户借装过雨水的盆。','七号线把每日供水量写在排号处。人们终于能看见，还有多少人在等。'],
 ['两个队尾','一只手按下手泵，另一只手接过空桶。四分钟后，急诊床边的水表还在动。排到第七十二号的人自愿去替第一班。','七号线在每座水站留下手泵。每个换班的人都能叫停下一轮配给。']
];
function chooseWater(i){
 if(i===2&&(!signed()||pairs(5)<2))return;
 state.dispatch=i;save();refresh();music.cue('portal');
 note(...outcomes[i],2)
}
function addendum(){
 return receipt()+(signed()?(state.register===0?'七号线的早班广播，开始逐个念出维护员的姓名。':'七号线的档案里，每一笔无名的工时都能被查到。'):'')+(sent()?outcomes[state.dispatch][2]:'')
}
function sideLink(z){
 if(!done(z)||z>1)return '';
 const s=z+4;
 return markup('travel',icon('pin',17)+'　'+areas[s].name+'　·　'+(sideDone(s)?sideName(s):'待调查')+'　›',s,'logLink')+
 markup('logs',icon('lens',17)+'　支线回声　'+pairs(s)+' / 2　›',s,'logLink')
}

let mannequin;
function showModel(){
 const buttons=(rig?['待机','参考姿势','面部',...linClips.slice(1).map(c=>c[1])]:['待机','行走']).map((s,i)=>markup('pose',s,!rig&&i?3:i)).join('');
 show('<div class="profile">'+dismiss()+'<div class="modelFrame"><div class="axisRing"></div><canvas id="doll" width="1080" height="1080" aria-label="凛的三维模型，可横向拖动旋转"></canvas><small>拖动旋转　·　滚轮缩放</small></div><article><small>FIELD UNIT　　 /　　 K–07</small><h2>凛　<span>RIN</span></h2><p>水务维护组的仿生巡检员。醒来时，左腿比时钟慢半拍。她记得怎么修一座城，却想不起是谁修好了她。</p><div class="spec"><b>执勤搭档</b>苔藓　/　辅助智能</div><div class="spec"><b>视觉组件</b>'+(has(0)?'回溯透镜　已接入':'等待校准')+'</div><div class="spec"><b>交班记录</b>'+(signed()?ledger[state.register]:'记录缺失')+'</div><div class="modes">'+buttons+'</div>'+(rig?'<div class="playbar">'+markup('animPlay','暂停')+markup('animSpeed','1.0 ×')+'<input aria-label="动作进度" type="range" min="0" max="1000" value="0" id="playPosition"></div>':'')+'<div class="bottomRow">'+cta('close','返回现场')+markup('talk','询问苔藓','','plain')+'</div></article></div>','character');
 const c=$('doll');mannequin={yaw:Math.PI,pose:0,grab:false,tick:0,speed:1,playing:true,play:0,zoom:1};
 if(rig){
  c.onwheel=e=>{e.preventDefault();mannequin.zoom=clamp(mannequin.zoom*Math.exp(-e.deltaY*.001),.76,2.35)};
  $('playPosition').oninput=e=>{mannequin.play=+e.target.value/1000;mannequin.playing=false;document.querySelector('[data-cmd=animPlay]').textContent='播放';mannequin.previous=null}
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);mannequin.grab=true;mannequin.start=e.clientX;mannequin.base=mannequin.yaw};
 c.onpointermove=e=>{if(mannequin.grab)mannequin.yaw=mannequin.base+(e.clientX-mannequin.start)*.013};
 c.onpointerup=c.onpointercancel=()=>mannequin.grab=false;
 changePose(0)
}
function changePose(i){
 const m=mannequin;
 if(rig&&m.startMs&&!gentleMotion()&&i>2&&m.pose!==2){
  m.previous=[];rig.root.traverse(n=>{if((n.isGroup||n.isBone)&&n!==rig.root)m.previous.push([n,n.position.clone(),n.quaternion.clone(),n.scale.clone()])})
 }else m.previous=null;
 m.startMs=performance.now();m.pose=i;m.tick=0;m.play=0;
 if(i<3){m.yaw=Math.PI;m.zoom=1}
 m.playing=true;
 if(rig)document.querySelector('[data-cmd=animPlay]').textContent='暂停';
 for(const b of document.querySelectorAll('.modes button'))b.classList.toggle('current',Number(b.dataset.arg)===i);
 drawDoll(0)
}
function drawDoll(ms){
 const a=mannequin;
 if(!a||!$('doll')||ms>0&&ms-a.tick<11)return;
 const c=$('doll').getContext('2d'),running=a.pose===3,t=a.pose===1?0:ms*.001;
 const delta=a.tick?Math.min(.065,(ms-a.tick)*.001):0;a.tick=ms;
 c.clearRect(0,0,1080,1080);
 if(rig){
  const index=Math.max(0,a.pose-2);
  if(a.playing)a.play=(a.play+delta*a.speed/linClips[index][2])%1;
  const f=clipFrame(index,a.play);
  $('playPosition').value=Math.round(a.play*1000);
  f.act.zoom=a.zoom;
  f.act.elevation=clamp(a.zoom-1,0,1)*.42;
  if(a.previous){
   const fraction=motionEase((ms-a.startMs)*3.6);
   if(fraction<1)f.act.transition={bones:a.previous,progress:fraction};
   else a.previous=null
  }
  rig.pose(a.pose===1?0:f.t,f.phase,f.walk,a.yaw,0,0,f.scan,1,[1,2,3][a.pose]||1,f.act);c.drawImage(rig.canvas,0,0)
 }else{
  const col=running?1+Math.floor(t*9)%8:0,row=(Math.round(a.yaw*4/Math.PI)%8+8)%8;
  c.drawImage(img.unit,324*col,324*row,324,324,-147,-147,1374,1374)
 }
 lastRigFrame=-1
}
