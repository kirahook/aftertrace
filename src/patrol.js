'use strict';
// The eighth frequency, a maintenance route through seven surface districts and five rail stops.
// title, custodian, cargo, testimony, keepsake, field note, broadcast, shelter, elevation profile, colour, hazard.
const routes11=[
 ['反向首班车',6,'启动钥匙','发车铃响了两次。第一次给乘客，第二次是给还在车底的人。后来车站把第二次铃声当成了噪声。','倒走的表针','发车表上空着四十七秒。有人在这段时间里从轨道下面爬出来。','把第二声铃写回时刻表。后来的人会知道谁晚到了四十七秒。','给检修员留一节空车。天亮前，先把人送出去。','012132321','95e8eb','巡灯'],
 ['雨的收据',8,'末单计价器','退了三趟单，我才在水站看见她。她抱着个没底的桶，替瘫在家里的父亲排队。','一张零元发票','司机退回了自己的通行分，城市却仍然把这趟路计入了罢工。','把收据送上公屏。每辆被取消的车都会重新出现。','熄掉车顶的灯。给下一位司机一条不被追踪的路。','013242342','84cafa','涨潮'],
 ['名字以外',4,'旧磁芯','议会让我们只保存第一名。空出来的硬盘拿去训练「衡」。我把一百张工牌藏在最后一个扇区。','撕掉姓氏的相片','照片背后只有几行算式。把每行加起来，正好是全市夜班人数。','恢复档案索引。有人第一次能在名册里找到父亲。','保留匿名索引。后来的人能找到职业，找不到住址。','023134243','e1c5ff','逆重力'],
 ['一座会移动的岛',17,'返航信标','我以为自己老了就会忘记检票口的味道。噢，是烤橡胶和咸水。船票印了三十年，我没用过一张。','浮木上的刻度','每一道刻痕表示一座屋顶消失在潮水里。最后一个刻度写着家。','点亮归港灯。远洋的人能据此找到海岸。','让信标追随浮屋漂移。下一次风暴里它会守在船边。','012343231','ffce89','侧风'],
 ['干井夜航',0,'手泵皮碗','手轮卡死了。扳手又不够长。楼上的小孩把自行车拆了，给我们递下来一截车架。','缺了一节的链条','链条沾过三种油。第三种来自儿科门口的轮椅。','让每扇窗都能听见水压。我们轮流值夜。','锁住低位阀，先灌满诊所的水箱。','013123432','71e9cd','蒸汽'],
 ['一口气的长度',1,'备用氧阀','隔壁床的男孩学会了看秒针，我嘱咐他每六秒按一下。值班表上，医生始终只有我一个。','带齿痕的铅笔','小患者替我们记下了九百三十三次呼吸。最后一行开始歪斜。','把这些数字寄回学校。他也该有自己的结业证。','把剩下的氧气装上救援车，他要跟母亲出城。','021324232','ff9da7','停电'],
 ['地址是一首歌',9,'黄铜邮戳','这一带没有门牌。我敲一下，楼上就会唱一句。只有唱到副歌第三行的，才是我要找的那家人。','打湿的谱页','谱面有折痕。四户人家共用一把钥匙，各留一句歌词。','让整条街都学会这首歌。雨夜也能找到他们。','把歌存进邮差的耳机。有人怕认出自己的声音。','012324343','ffcfa0','巡灯'],
 ['退役的制动闸',12,'白瓷闸片','我在最后一班车上拆了一块闸片。不是为了让它停下，我想让它慢一点。','擦亮的坐席号','站着的人也都分到了座位号。座位本身已经被拆去做了担架。','把车号报给前站。先清开一条能落脚的路。','把车厢停在隧道外，接上还在追车的检修队。','023212423','ffb771','侧风'],
 ['花粉警报',13,'滤水罐','花开时所有传感器一起报警。后来我闻见铁锈味才明白，花粉给我们多争取了三分钟。','有花香的纱布','滤网里夹着紫色纤维，和排水队的臂章同色。','把花期记录接到预警网。明年，雨前就能响铃。','留一条静水沟，候鸟也需要这三分钟。','013424321','c5e586','涨潮'],
 ['举手的人',14,'底稿蜡筒','他们把反对票的麦克风接进了掌声通道。我记得第一个举手的人。他只是想说，他的孩子还没有回来。','漏掉的一个字','决议的原文写的是暂缓执行，复印件上没有那个暂字。','播放未剪辑的表决。让掌声回到原来的位置。','把底稿交给家属，删去发言者的门牌号。','021324324','c7b2ff','停电'],
 ['零产量温室',15,'耐盐麦种','这一批麦子很矮。委员会要我销毁它。潮水过后，最高的芦苇都死了，它还活着。','压在账本里的根','报表里的一公顷荒地，地下连着六座菜园。','公开母种配方，让每一间温室都能复种。','把最后一袋原种留给海边。盐水里需要更多根。','012342342','c8f5af','蒸汽'],
 ['第二个午夜',16,'副钟擒纵轮','我把全城的钟拨慢了一秒。你在那一秒里抬头看了我一眼。凛，你记得吗？','磨损的第六十一齿','这一秒没有进入账单。每座工厂的考勤机都在此处留下了空格。','让第六十一秒传到每一只表上。人可以晚一点。','让副钟脱离主机。把这一秒留给还没醒来的机器。','023242434','fee884','逆重力']
];
const goal11=['登高测绘','寻找遗物','遥接巡灯','锁定浮桥','运送物资','营救信号','屋顶答复'];
const mod11=[['轻舷','负重不减速，跳跃高度增加'],['银盾','抵消更多损伤，探灯减速'],['回声','脉冲范围翻倍，回充加速'],['放线','遥控距离增加 240 米'],['急救','初始多 45 点耐久，自动修复'],['定拍','校准窗口扩大，脉冲冷却缩短']];
const journal11=()=>state.patrol??={done:Array(12).fill(0),vote:Array(12).fill(-1),fails:Array(12).fill(0),runs:0,chip:0,kit:[],ending:-1};
const marks11=i=>goal11.reduce((a,_,k)=>a+((journal11().done[i]>>k)&1),0);
const total11=()=>routes11.reduce((a,_,i)=>a+marks11(i),0);
const rank11=()=>[3,12,30,54,78].filter(n=>total11()>=n).length;
const freq11=i=>i<7?areas[i].name:railStops[i-7].name;
const plate11=i=>i<7?areas[i].bg:railStops[i-7].art;
const now11=()=>onLine()?7+state.line.at:state.area;
function mission11(i){
 const [name,id,cargo,story,token,note,broadcast,shelter,steps,accent,danger]=routes11[i];
 const stops=[...steps].map((n,j)=>({x:160+j*307,y:966-Number(n)*152,w:244+((i+j)%3)*16}));
 const at=(j,y=0,x=0)=>({x:stops[j].x+x,y:stops[j].y+y});
 const points=[at(1),at(2+i%2),at(3,-205,88),at(4),at(7),at(6,-238,-55),at(8),at(0)];
 return {name,id,cargo,story,token,note,broadcast,shelter,accent:'#'+accent,danger,stops,points}
}
function hub11(i=now11(),refresh=false){
 if(carried()){say('先把手中的信件送达或退回，再接入高架。');return}
 const log=journal11(),r=mission11(i),sum=total11(),votes=log.vote.filter(x=>x>=0).length;
 if(!log.kit.length||refresh){
   const n=log.runs,choices=(i*2+n)%6;log.kit=[choices,(choices+1+(n%2))%6,(choices+4)%6];log.chip=log.kit[0];save()
 }
 const chip=log.chip,rank=rank11(),done=log.done[i];
 const station=(entry,j)=>btn8('spot',pad(j+1)+'　'+freq11(j)+'<em>'+marks11(j)+' / 7</em>',j,j===i?'here':'');
 const page='<div class="skyMenu11" style="--ice:'+r.accent+'">'+art9(plate11(i))+
 '<header><div><small>AFTERTRACE　　　 08　 /　 NIGHT SHIFT</small><h1>第八频段</h1></div><div>高架巡航　 '+sum+' / 84　'+btn8('exit','返回现场　×')+'</div></header>'+
 '<div class="skyGrid11"><nav>'+routes11.map(station).join('')+'</nav>'+
 '<section><small>FILE　'+pad(i+1)+'　／　'+freq11(i)+'　 ·　'+r.danger+'</small><h2>'+r.name+'</h2><p>'+r.story+'</p>'+
 '<div class="line11">'+r.stops.map((p,j)=>'<i style="left:'+(3+j*11.6)+'%;bottom:'+((990-p.y)/8)+'%">'+(j===0?'始':j===8?'终':'')+'</i>').join('')+'</div>'+
 '<ol>'+goal11.map((s,k)=>'<li class="'+((done>>k)&1?'over':'')+'">'+((done>>k)&1?'✓　':'◇　')+(k===4?'运送'+r.cargo:s)+'</li>').join('')+'</ol>'+
 (done&2?'<p class="tag11">'+r.token+'　/　'+r.note+'</p>':'')+
 (done&64?'<p>'+[r.broadcast,r.shelter][log.vote[i]]+'</p>':'')+
 btn8('start',done?'再次出发　 ↗':'进入高架　 ↗',0,'go11')+
 (votes===12?btn8('final','全城回电　 ↗',0,'finish11'):'')+'</section>'+
 '<aside><small>MOSS　　 /　　 Mk. '+pad(rank+1)+'</small><canvas width="360" height="248" id="moss11"></canvas><b>苔藓　·　'+['守望','探路','架桥','折光','护航','共生'][rank]+'</b>'+
 '<p>'+(rank<5?'下次改装还需 '+([3,12,30,54,78][rank]-sum)+' 项。':'全部外骨骼已展开。')+'改装还会降低城区扫描耗电、提高旧线牵引高度。</p><small>本次装配　／　三选一</small>'+
 log.kit.map(k=>btn8('chip','<b>'+mod11[k][0]+'</b>　'+mod11[k][1],k,chip===k?'here':'')).join('')+
 '<p>完成 '+votes+' / 12 次屋顶答复后接通全城。'+(log.fails[i]?' 已回收 '+log.fails[i]+' 次。点亮的目标会保留。':'')+'</p></aside></div></div>';
 const ctx=panel8('patrol11',page,(a,j)=>{
  if(a==='exit')quit8();
  if(a==='spot')hub11(j);
  if(a==='chip'){log.chip=j;save();archive8.querySelectorAll('aside button').forEach(b=>b.classList.toggle('here',+b.dataset.i===j));music.cue('tap')}
  if(a==='start')launch11(i);
  if(a==='final')final11(i)
 },k=>{
   if(k==='escape')quit8();if(k==='enter')launch11(i);
   if(k==='arrowleft'||k==='arrowright')hub11((i+(k==='arrowleft'?11:1))%12)
 });
 const g=$('moss11').getContext('2d');let last=-1;
 ctx.animate(t=>{
  if(t-last<.046)return;last=t;
  if(rig)rig.showMoss11(t,rank);
  const bot=rig?.canvas||img.drone;if(!bot)return;
  g.clearRect(0,0,360,248);g.drawImage(bot,54,1+Math.sin(t*2)*6,252,252);lastRigFrame=-1
 })
}
function final11(i){
 const a=journal11(),count=a.vote.filter(x=>x===0).length;
 const outcome=count>=8?'十二座塔先后报出人名。苔藓用自己的维修编号，给没人认领的那一行签了字。':count<=4?'公开频道安静了。那些没写进地图的门口，却都亮起了一盏灯。':'白天播报人名，夜里熄灯护航。海上的渔船学会用两长一短的汽笛报平安。';
 a.ending=count>=8?0:count<=4?1:2;save();
 const back=()=>hub11(i);
 panel8('talk9',scene10({art:'haven',sheet:'line',id:5,who:'林遥',tag:'第八频段　／　终曲',detail:'公开 '+count+'　·　守护 '+(12-count),words:outcome+' 凛，下班吧。剩下的那一秒，让苔藓自己选。',shot:2,actions:btn8('quit','收起录音',0,'primary')}),back,k=>{if(['escape','enter','e'].includes(k))back()});play10(archive8)
}
async function launch11(i){
 const key=plate11(i),origin=$('moss11');if(!origin||origin.dataset.loading)return;
 origin.dataset.loading=1;
 archive8.querySelector('.go11').textContent='正在接收高架信号…';
 try{await Promise.all([key,...(rig?[]:['unit','drone'])].map(k=>loadImage(k)))}
 catch{if(origin.isConnected){delete origin.dataset.loading;archive8.querySelector('.go11').textContent='信号中断　·　点击重试'}return}
 if(!origin.isConnected)return;
 const log=journal11();log.runs++;save();music.cue('travel');run11(i)
}

// Simulation coordinates are independent of the camera. Cargo and temporary chips belong to one sortie.
function sortie11(i){
 const log=journal11(),m=mission11(i),chip=log.chip,rank=rank11();
 const state11={x:160,y:966,vx:0,vy:0,face:1,ground:true,jumps:0,phase:0,time:0,remote:false,bx:120,by:840,dead:false,choice:false,
  shield:0,air:0,heat:0,cal:0,stun:0,scan:0,pack:false,dur:100,pulse:0,notice:0,note:'',pickup:0};
 const a=state11,hp=100+rank*7+(chip===4?45:0),range=432+rank*28+(chip===3?240:0),scale=chip===2?2:1;
 a.hp=hp;
 const done=k=>!!(log.done[i]&(1<<k));
 const msg=(s,n=3)=>{a.note=s;a.notice=n};
 const tasks=['在瞭望台测绘','用 Q 显影后取走'+m.token,'切换苔藓，接管巡灯','校准浮桥','送达'+m.cargo,'唤醒失联信标','登上终端，选择答复','背起'+m.cargo];
 const mark=(k,s)=>{
  if(!done(k)){log.done[i]|=1<<k;save();music.cue('find');a.pickup=.47;msg('已记录　'+s,4.3)}
 };
 const angle=()=>Math.sin(a.time*(1.73+.19*(i%4))+i);
 const window11=()=>chip===5?.56:.33;
 const gap=m.stops[4].x;
 const patrols=()=>[2,5,7].map((slot,k)=>{
   const time=a.time*(chip===1?.62:1)*(1.1+.13*(i%4))+2.7*k+i;
   const p=m.stops[slot];
   return {x:p.x+Math.sin(time)*(k===1?204:141),y:p.y-271+25*Math.sin(time*1.4),skew:Math.sin(time*.68)*141,k}
 });
 const tide=()=>m.danger==='涨潮'?961+92*Math.sin(a.time*.84):1190;
 const active=k=>k===7?!a.pack&&!done(4):k===6||!done(k);
 const dist=k=>Math.hypot((a.remote?a.bx:a.x)-m.points[k].x,(a.remote?a.by:a.y)-(m.points[k].y-(a.remote&&![2,5].includes(k)?52:0)));
 function nearest(){
  return m.points.map((p,k)=>k).filter(active).filter(k=>dist(k)<(a.remote?123:104)).sort((u,v)=>dist(u)-dist(v))[0]
 }
 function hint(k){
  if(k===undefined)return '';
  if([2,5].includes(k)&&!a.remote)return 'F　切换苔藓，飞到标记';
  if(![2,5].includes(k)&&a.remote)return 'F　返回凛';
  if([1,5].includes(k)&&!a.scan)return 'Q　发射显影脉冲';
  if(k===4&&!a.pack)return '回到起点取货　/　已建浮桥可抄近路';
  if(k===6&&!done(6)&&!(done(2)&&done(3)&&done(4)))return '需先接管巡灯、校准浮桥并交货';
  return 'E　'+(k===6&&done(6)?'重听答复':tasks[k])
 }
 function interact(){
  const k=nearest();
  if(k==null){msg(a.remote?'飞近青色六边形。方向键上下飞行，F 召回。':'靠近有编号的标记。高处的六边形需要苔藓接入。');return}
  if(!hint(k).startsWith('E')){msg(hint(k));return}
  switch(k){
   case 0: mark(0,'俯瞰全线。地形与信号源已标记。');break;
   case 1: mark(1,m.token+'　·　'+m.note);break;
   case 2: mark(2,'巡灯已转为友方，站到光束下可维修。');a.stun=0;break;
   case 3: if(Math.abs(angle())>window11()){music.cue('tap');msg('等白针进入中央亮区再按 E。',1.2);return}
    mark(3,'浮桥固定。下层出现直达终端的牵引索。');break;
   case 4: a.pack=false;mark(4,m.cargo+'已交付　·　完好度 '+Math.round(a.dur)+'%');break;
   case 5: if(!done(2)){msg('信道被占用，先用苔藓接管 03 巡灯。');return}
    a.tuning=true;break;
   case 6:a.choice=true;break;
   case 7:a.pack=true;music.cue('spool');msg('负重会降低巡航速度。避开红光，将物资带到 05。');break
  }
 }
 function switchLamp(k){
  if(!a.tuning||!Number.isInteger(k)||k<0||k>4)return;
  if(receiver11(i).toggle(k)){a.tuning=false;mark(5,'收到信标　·　'+m.story)}
  else music.cue('tap')
 }
 function vote(k){if(!a.choice)return;
  if(!done(6)){log.vote[i]=k;mark(6,k===0?m.broadcast:m.shelter)}
  a.choice=false
 }
 function impact(force){
   if(a.stun>0||a.shield>0)return;
   const n=force*(chip===1?.57:1);a.hp-=n;a.stun=1.4;
   if(a.pack){a.dur=Math.max(0,a.dur-n*.82);if(!a.dur){a.pack=false;a.dur=100;msg('运输箱返送至起点。可在浮桥底层牵引。')}}
   if(a.hp<=0){a.dead=true;log.fails[i]++;log.kit=[];save()}
   music.cue('error')
 }
 function action(k){
   if(a.choice||a.dead)return;
   if(k==='e'||k==='enter')interact();
   if(k==='f'){
    a.remote=!a.remote;if(a.remote){a.bx=a.x;a.by=a.y-110}
    music.cue('spool');msg(a.remote?'苔藓接管　·　WASD 飞行，E 接入，F 返回。':'牵引恢复。空中再跳一次可升高。',2.3)
   }
   if(k==='q'&&a.heat<=0){
    a.heat=chip===5?1.42:chip===2?1.98:3.1;a.scan=5.6;a.pulse=.75;a.shield=1.25;
    if(patrols().some(p=>Math.hypot(a.x-p.x,a.y-p.y-65)<295*scale)){a.shield=3.1;a.hp=Math.min(hp,a.hp+8)}
    music.cue('portal');msg('脉冲显影　/　暂时免疫探灯',1.2)
   }
   if(!a.remote&&[' ','w','arrowup'].includes(k)&&(a.ground||a.jumps<2)){
    a.vy=-(a.ground?726:693)*(chip===0?1.095:1);
    a.ground=false;a.jumps++;a.air=.28;music.cue(a.jumps>1?'dash':'tap')
   }
   if(!a.remote&&k==='shift'&&a.cal<=0){
    a.cal=1.32;a.shield=.33;a.vx=a.face*900;music.cue('dash')
   }
 }
 const spans=()=>{
  const s=[...m.stops];
  // Low route bypasses exposed spans. The iris opens permanently when calibrated.
  for(let j=1;j<8;j++)if(j!==3&&j!==5&&m.stops[j].y<815)s.push({x:m.stops[j].x+32,y:963,w:316,under:true});
  if(done(3))s.push({x:gap,y:896,w:1920,lift:true});
  else s.push({x:gap-160,y:806+65*Math.sin(a.time*1.8),w:124,lift:true});
  return s
 };
 function step(dt,keys){
  if(a.dead||a.choice||a.tuning)return;
  a.time+=dt;
  for(const k of ['cal','air','heat','stun','pulse','shield','scan','notice','pickup'])a[k]=Math.max(0,a[k]-dt);
  const ax=+(keys.has('d')||keys.has('arrowright'))- +(keys.has('a')||keys.has('arrowleft'));
  const ay=+(keys.has('s')||keys.has('arrowdown'))- +(keys.has('w')||keys.has('arrowup'));
  if(a.remote){
    a.bx+=ax*dt*463;a.by+=ay*dt*463;const dx=a.bx-a.x,dy=a.by-a.y+60,len=Math.hypot(dx,dy);
    if(len>range){a.bx=a.x+dx*range/len;a.by=a.y-60+dy*range/len}
    a.by=clamp(a.by,36,1060);a.bx=clamp(a.bx,14,2780)
  }
  const wind=m.danger==='侧风'&&!a.ground?Math.sin(a.time*1.7)*106:0;
  const lift=done(3)&&a.y>840&&a.x>397&&a.x<2290;
  const speed=a.pack&&chip!==0?307:369;
  if(a.cal<1.12)a.vx+=((a.remote?0:ax*(lift?598:speed))+wind-a.vx)*(1-Math.exp(-dt*19));
  a.x=clamp(a.x+a.vx*dt,28,2730);
  if(Math.abs(a.vx)>15)a.face=Math.sign(a.vx);
  const previous=a.y;
  const gravity=m.danger==='逆重力'?772:1240;
  a.vy=Math.min(1000,a.vy+gravity*dt);a.y+=a.vy*dt;
  const was=a.ground;a.ground=false;
  if(a.vy>=0)for(const p of spans()){
    if(Math.abs(p.x-a.x)>p.w*.5+6||previous>p.y+(was?6:.1)||a.y<p.y-(was?6:0))continue;
    a.y=p.y;a.ground=true;a.jumps=0;a.vy=0
  }
  if(was&&!a.ground)a.jumps=1;
  if(a.y>1130){
    impact(27);a.x=done(3)?gap:160;a.y=done(3)?m.stops[4].y:966;a.vy=a.vx=0;a.remote=false;msg('苔藓已回收。连跳或 Shift 冲刺越过缺口。')
  }
  if(a.y>tide())impact(13);
  if(m.danger==='蒸汽'&&Math.sin(a.time*2)>0&&[2,4,6].some(j=>Math.abs(a.x-m.stops[j].x+81)<24&&Math.abs(a.y-m.stops[j].y)<124))impact(14);
  if(!a.remote){a.bx=a.x-a.face*66;a.by=a.y-147+7*Math.sin(2.6*a.time)}
  for(const p of patrols()){
   const v=(a.y-56-p.y)/276;
   if(v<0||v>1||Math.abs(a.x-(p.x+p.skew*v))>v*83)continue;
   if(done(2))a.hp=Math.min(hp,a.hp+dt*14);else impact(17)
  }
  if(chip===4)a.hp=Math.min(hp,a.hp+dt*1.55);
  a.phase+=Math.abs(a.vx)*dt*.033
 }
 return {m,i,a,done,nearest,active,hint,tasks,angle,window11,step,action,patrols,spans,tide,vote,switchLamp,msg,range,hp,scale}
}

// Each district has a different five-lamp relay. A valid initial state is
// constructed by running a reversible switch sequence from the desired pattern.
const channelNames11=['末班铃','空车灯','姓名索引','海岸灯塔','地下水位','应急呼吸','巷口门灯','车厢坐席','排水报警','表决原声','母种温度','副钟秒针'];
function receiver11(i){
 const log=journal11(),rule=i%4,goal=[21,19,13,23,11,30,17,27,14,9,18,29][i];
 const controls=Array.from({length:5},(_,k)=>[0,1,2,3,4].reduce((v,j)=>{
   const d=Math.abs(k-j);
   return d===0||[d===1,d===2,j===(k+1)%5,d===1||d===4][rule]?v|(1<<j):v
 },0));
 const initial=goal^controls[i%5]^controls[(i+2)%5]^controls[(i+3)%5];
 const progress=log.tuning??={};progress[i]??=initial;
 function solve(){
   let best=null;for(let m=1;m<32;m++){
    let val=progress[i],s=[];
    for(let k=0;k<5;k++)if(m&(1<<k)){val^=controls[k];s.push(k)}
    if(val===goal&&(!best||s.length<best.length))best=s
   }
   return best||[]
 }
 return {goal,initial,controls,rule:['翻转本灯与左右邻灯','翻转本灯与相隔两格的灯','翻转本灯和下一盏，尾端绕回','翻转本灯与两侧，首尾相邻'][rule],
   get lamps(){return progress[i]},solve,toggle(j){progress[i]^=controls[j];save();return progress[i]===goal}}
}
