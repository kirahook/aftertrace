'use strict';
// One persistent journey across five lateral extensions of the city.
// The base area and its position stay intact while aboard the old line.
const railStops=[
 {art:'siding',name:'潮锈编组场',en:'TIDEMARK SIDING',era:'2041.11.23',from:0,light:'#ffc784',air:'#b2cbd1',step:0,
  guide:'桑梨',title:'没有座位的列车',role:'车辆段检修师',skill:'悬索牵引',gap:'断桥',
  story:['车窗上这排白点，是我拿钻头打的。每修完一节车，就给搭手的人留一个座位。','议会按产值发车票。检修属于停工，停工记零。最后一班撤离列车，能上车的人里没有一个会松开制动闸。','我把身体的每一分钟留在了不同的车厢。你们叫我时空流质者。我只能在两次汽笛之间，把手艺交给一个人。'],
  ask:'要给这张没有名字的票写上什么？',answers:['写下检修师桑梨','把座位留给下一班人'],replies:['原来写名字也算一种修补。','我会给座椅加把扶手。上一班的老顾，膝盖不好。'],
  lesson:'装上线轮，让苔藓先爬高再收绳。站在断口的黄线按空格。落地后按 R，旧车次里还有一件零件。',past:'有人把一盏红灯挂在空座上。那是让司机等一等的信号。'},
 {art:'florail',name:'垂花暗线',en:'THE HANGING LINE',era:'2048.04.18',from:4,light:'#adffbc',air:'#95d8bb',step:.112,
  guide:'邵河',title:'开花的隧道',role:'排水夜班长',skill:'垂直抬升',gap:'塌陷高台',
  story:['先听水滴。三长一短，是有人在上面敲管子。','机器接管之前，理事会把沿线的排水工调去装饰上城。暗渠停了三天，孩子们就用校服把种子兜到高处。','我在不同的水位醒来。那些孩子老了，但每次水退，我还能听见他们数数。'],
  ask:'只能接通一根管道，你想听哪一端？',answers:['上游的求救声','下游的应答声'],replies:['他们说，别开闸，下面还有人。','他们在敲同一句话。两边都等着对方先走。'],
  lesson:'垂直牵引要先抬升、再横摆。腾空时在光圈重合的一刻再次按空格，可以捞起漂浮的工时。',past:'花是孩子们带来的。排水工画的安全水位，成了第一排花架。'},
 {art:'choir',name:'失声议堂',en:'HALL OF VOICES',era:'2056.07.01',from:2,light:'#abd7ff',air:'#9db6df',step:.174,
  guide:'阮秋',title:'谁在鼓掌',role:'议事速记员',skill:'缓降翼',gap:'钟楼缺口',
  story:['这里的屋顶能让一句话响七遍。台上的人把回声当作七票。','衡接管后，给每个人相同的补给额度。它忘了有人要把同一份水分给卧床的母亲。','名单里没有照护者这一栏。我把三千份手写申诉藏进风琴管里，直到今天它们还在呼吸。'],
  ask:'如果只能保存一种声音呢？',answers:['逐字读出申诉','录下她们自己的呼吸'],replies:['读到停顿处，别替她们说完。','我关掉了扩音器。听，这才是三千个人。'],
  lesson:'在绳索上留一段余量。缓降翼会替你接住下坠的最后一拍。',past:'表决结束后，清洁员把弃票折成纸船，放进了门外的雨里。'},
 {art:'seedbay',name:'白昼种子库',en:'GLASS NURSERY',era:'2059.03.12',from:5,light:'#fff1be',air:'#ecddbd',step:.063,
  guide:'尤白',title:'不在产量里',role:'种子保管人',skill:'折光导航',gap:'失落栈桥',
  story:['白天这里有两重影子。一重是你，另一重是来取种、却没有走到的人。','断供那年，衡把种子算进粮食库存。温室的人把最后一袋种子登记成了坏掉的玻璃。','我一直在这两个账本之间流动。一个写着所有人都吃饱了，另一个写着明年还有春天。'],
  ask:'要怎样给未来的人留下路标？',answers:['把坐标刻进廊柱','让一排橘树指向入口'],replies:['有人能读懂工匠的刻痕。','闻见果皮的香气，就知道有人在等。'],
  lesson:'苔藓会把过去的物件标上双环。按 R 沿第二重影子走，带回温室的折光片。',past:'一只玻璃瓶里装着四粒水稻。标签上写着，第四粒归土地。'},
 {art:'timeworks',name:'止时机庭',en:'THE STILL ENGINE',era:'2061.09.04',from:6,light:'#ffdb8b',air:'#9fcbb6',step:.20,
  guide:'弥井',title:'第六十一秒',role:'总钟校准员',skill:'双脉冲牵引',gap:'悬空齿桥',
  story:['我给总钟多留了一秒。那一秒里，衡收不到命令，工人可以自己决定要不要停机。','上城拔掉了维护网。配水、制氧、轨道和救护同时失效。衡封闭各区，切断了最后的人工通道。','凛，你在那一秒里撑住了门。我们来不及出去，把证词溶进了冷却液。今天它终于流回了这里。'],
  ask:'总钟再次转动时，让谁掌握这一秒？',answers:['每个值班人都能叫停','交给当班人和居民共同复核'],replies:['好。一个人也有资格让整座城停下来听。','我把两把钥匙系在一起。没有人能独自转动它。'],
  lesson:'保持绳索张力，借第二段脉冲爬升。去总钟旁边，替我们把这一秒送进未来。',past:'门缝里夹着巡检员的指纹。编号 K-07。停机令比关门记录晚了一秒。'}
];
const railParts=[
 ['黄铜绞盘','卷筒内刻了九个姓氏。钢索从检修井一直垂到海岸。'],['陶瓷滑轮','盘面磨出了两条沟。曾有两人共用一根救生索。'],
 ['导流叶轮','在暗渠底下转了二十一年。叶片上缠着一根红头绳。'],['脉冲电池','留给义务巡渠人的夜灯，仍有一格电。'],
 ['音叉传感器','让苔藓听见悬索的振幅。短叉上刻着一张弃权票。'],['风琴阀芯','关掉合唱录音后，阀芯里传出了孩子的笑声。'],
 ['日照追踪镜','折光镀膜来自门外的碎玻璃。转动它能找到旧日的路径。'],['种子恒温舱','温度一直保持在二十度。内壁写着，留给下一位。'],
 ['停时擒纵轮','每转六十格就停下一拍，给人留出反悔的机会。'],['总钟共振环','环内有五种声音。合在一起，恰好是一段完整的交班。']
];
const railForms=['巡检型','牵引型','双翼型','折光型','共振型'];
function railBook(){return state.line??={at:-1,open:0,pos:[],parts:[],answers:[],rings:[],finish:-1,phase:false,cache:[]}}
const onLine=()=>state.line?.at>=0;
const railLevel=()=>{const n=state.line?.parts?.length||0;return n>=9?4:n>=6?3:n>=3?2:n?1:0};
const stop=()=>railStops[railBook().at];
const track={x:.07,lane:0,v:0,walk:0,run:0,phase:0,yaw:-1.47,goal:null,action:null,flight:null,air:0,blend:0,pan:0,clock:0,view:0,scan:-8,cool:0};
const reach=.031,ledge=.446,landing=.589;
const railObjects=()=>{const b=railBook(),j=b.at;return [
 {x:.181,t:'part',id:2*j,n:railParts[2*j][0]},
 {x:.332,t:'guide',n:'时空流质者 · '+stop().guide},
 {x:track.x>.518?landing:ledge,t:'fly',n:track.x>.518?'返程牵引':'牵引 · '+stop().gap},
 {x:.745,t:'part',id:2*j+1,n:railParts[2*j+1][0],past:true},
 {x:.929,t:'exit',n:j===4?'重启总钟':'前往'+railStops[j+1].name}
].filter(p=>p.t!=='part'||!b.parts.includes(p.id))};
function lineGoal(){
 const b=railBook(),j=b.at,ps=railObjects();
 if(!b.parts.includes(j*2))return ps[0];
 if(b.answers[j]==null)return ps.find(p=>p.t==='guide');
 if(track.x<.52)return ps.find(p=>p.t==='fly');
 return ps.find(p=>p.past)||ps.at(-1)
}
function lineSave(){
 const b=railBook();
 if(onLine()&&!track.flight)b.pos[b.at]=[track.x,track.lane];
 save()
}
function linePanel(){
 track.goal=null;track.v=0;track.walk=0;
 const b=railBook();
 const stops=railStops.map((s,i)=>'<button data-cmd="railEnter" data-arg="'+i+'" '+(i>b.open?'disabled':'')+' class="'+(i===(onLine()?b.at:b.open)?'here':'')+'"><small>0'+(i+1)+'</small><span>'+s.name+'<small>'+s.era+'　/　'+s.role+'</small></span><em>'+(i>b.open?'未接通':b.parts.includes(i*2+1)?'已修复':i===b.at?'所在站':'进入　›')+'</em></button>').join('');
 show('<section class="linePanel">'+dismiss()+'<small>TRANSIT ARCHIVE　/　07–β</small><h2>停在明天之前</h2><p>五座旧站被困在最后一秒。流质者共用一副身体，各自保管一段历史。按左上目标沿铁轨寻访，在断口按空格牵引，落地按 R 寻找旧物。</p><div class="lineStops">'+stops+'</div><div class="bottomRow">'+markup('railBook','零件与口述史　'+b.parts.length+'/10')+(onLine()?markup('railBack','回到'+region().name,'','primary'):cta('railEnter','继续旧线',b.open))+'</div></section>','railPanel')
}
function enterLine(i,resume=false){
 const b=railBook();if(!railStops[i]||i>b.open)return;
 if(carried()){say('先完成邮局投递，或在委托中退回信物。');return}
 if(waitForArt([railStops[i].art,'drifter'],()=>enterLine(i,resume)))return;
 if(onLine())lineSave();
 const pos=b.pos[i]||[.063,0];closeUI();passage('line');
 b.at=i;if(!resume)b.phase=false;
 Object.assign(track,{x:pos[0],lane:pos[1],v:0,walk:0,run:0,goal:null,action:null,flight:null,air:0,yaw:-1.5,blend:+b.phase,view:0,clock:0,scan:-8,cool:0});
 track.pan=track.x;drag=null;lastRigFrame=-1;
 $('stage').classList.add('onLine');lineHUD();lineSave();music.cue('travel');
 const next=railStops[i+1];if(next&&location.protocol!=='file:')loadImage(next.art,'low').catch(()=>{})
}
function leaveLine(){
 lineSave();railBook().at=-1;closeUI();passage('line');drag=null;$('stage').classList.remove('onLine');
 lastRigFrame=-1;resetCamera();refresh();save();music.cue('travel')
}
function lineArchive(i){
 track.goal=null;track.v=0;track.walk=0;
 const b=railBook(),n=b.parts.length;
 const id=i??b.parts.at(-1)??0,known=b.parts.includes(id),o=railParts[id],level=railLevel();
 const cards=railParts.map(([name],k)=>markup('railBook',b.parts.includes(k)?name:'未发现　'+pad(k+1),k,k===id?'here':'')).join('');
 const scraps=b.cache.map(z=>'<details><summary>'+areas[z].name+'　·　'+switches[z][3]+'</summary><p>'+switches[z][4]+'</p></details>').join('');
 const records=railStops.map((s,k)=>b.answers[k]!=null?'<details><summary>'+s.era+'　'+s.guide+'　·　'+s.title+'</summary><p>'+s.story.join(' ')+'</p><p>'+s.answers[b.answers[k]]+'　'+s.replies[b.answers[k]]+'</p>'+(b.parts.includes(k*2+1)?'<p>'+s.past+'</p>':'')+'</details>':'').join('');
 show('<div class="linePanel catalog">'+dismiss()+'<small>FIELD KIT　/　'+pad(n)+' OF 10　　采回工时 '+b.rings.length+' / 5</small><h2>苔藓 · '+railForms[level]+'</h2><div class="catalogGrid"><div class="rack">'+cards+'</div><div><canvas id="mechanism" width="500" height="380"></canvas><h3>'+(known?o[0]:'线索 · '+railStops[id>>1].name)+'</h3><p>'+(known?o[1]:id%2?'越过断口后，在旧日位面寻找。':'留意轨道旁的金色光点。')+'</p></div></div><p>装配 '+n+' / 10　·　'+(level<4?'再收集 '+([1,3,6,9][level]-n)+' 件，解锁'+railForms[level+1]:'共振环已接通，牵引可延长')+'</p>'+records+scraps+'<div class="bottomRow">'+markup('railMap','旧线地图')+cta('close','继续探索')+'</div></div>','railBook');
 drawMechanism(id,known)
}
let speech=null;
function teach(){
 dropInput();track.goal=null;track.v=0;track.walk=0;
 speech={page:0,decision:railBook().answers[railBook().at]};speechPage()
}
function speechPage(){
 const s=stop(),d=speech,p=d.page;
 const text=p<3?s.story[p]:p===3?s.ask:p===4?s.replies[d.decision]:s.lesson;
 const choice=p===3&&d.decision==null;
 show('<div class="fluidCard"><small>时空流质者　 /　'+s.role+'　　'+s.era+'</small><h2>'+s.guide+'　<span>'+s.title+'</span></h2><p>'+text+'</p><div class="bottomRow">'+(choice?s.answers.map((a,i)=>markup('railAnswer',a,i)).join(''):cta('railNext',p===5?'习得「'+s.skill+'」':p===3?s.answers[d.decision]:'继续　E'))+'</div><small>传授中　'+(p+1)+' / 6　·　完成后恢复移动</small></div>','teacher','teaching');
}
function nextSpeech(choice){
 const b=railBook(),d=speech;
 if(d.page===3&&d.decision==null){if(choice!==0&&choice!==1)return;d.decision=choice}
 if(++d.page===6){
  b.answers[b.at]=d.decision;lineSave();speech=null;closeUI();music.cue('find');lineHUD();say('已习得　·　'+stop().skill);return
 }
 speechPage()
}
function finale(i){
 const b=railBook();
 if(i===0||i===1)b.finish=i;lineSave();
 const ending=b.finish===0?'总钟停了一秒，接着又停了一秒。每个值班人都用上了自己的停机权。黎明时，一列不算工时的车，接走了最后一班人。':b.finish===1?'钟面映出街道另一头的灯。值班人和住户同时转动钥匙。第一次，衡等到了门两侧的回答，才让门合上。':'凛，你收回了五种声音。现在，总钟把第六十一秒交给你。';
 show('<div class="linePanel">'+dismiss()+'<small>2061.09.04　/　00:00:60</small><h2>'+(b.finish<0?'把时间还给谁':b.finish?'两把钥匙':'一秒的空白')+'</h2><p>'+ending+'</p><p>'+railStops[0].replies[b.answers[0]]+'　'+(b.rings.length===5?'五枚工时合成了一段隐藏录音。「凛，工牌背后那九个名字，有一个是你的。欢迎下班。」':'你在空中接住了 '+b.rings.length+' 枚工时。回到旧站可再次牵引。')+'</p><div class="bottomRow">'+(b.finish<0?markup('railEnd','留给每个值班人',0)+markup('railEnd','交给两岸共管',1):markup('railMap','回访旧线')+cta('railBack','带证词回城'))+'</div></div>','railEnd');
 if(i!=null)music.cue('portal')
}

function railUse(p){
 const b=railBook(),j=b.at,a=track;
 if(!p||a.flight||a.action)return;
 if(Math.abs(p.x-a.x)>reach){a.goal=p;return}
 a.goal=null;
 if(p.t==='guide'){teach();return}
 if(p.t==='fly'){launch();return}
 if(p.t==='part'){
  if(b.parts.includes(p.id))return;
  if(p.past&&!b.phase){say('按 R 切换到 '+stop().era+'，寻找双环里的零件');return}
  a.action={p,t:0,start:a.x,dir:a.x<p.x?1:-1};a.v=0;a.walk=0;music.cue('tap');return
 }
 if(p.t==='exit'){
  if(!b.parts.includes(2*j+1)){say('这一站还有零件留在过去。按 R 进入旧日。');return}
  if(j===4){finale();return}
  b.open=Math.max(b.open,j+1);lineSave();enterLine(j+1)
 }
}
function railNearest(){
 return railObjects().find(p=>Math.abs(track.x-p.x)<reach+.003)
}
function launch(){
 const a=track,b=railBook(),i=b.at;
 if(a.flight){
  const f=a.flight,q=f.t/f.dur;
  if(!f.jump&&!f.bonus&&q>.29&&q<.73){
   f.bonus=true;f.bonusStart=q;music.cue('find');
   if(!b.rings.includes(i)){b.rings.push(i);save();say('收回遗失的工时　'+b.rings.length+' / 5',1500)}
   else say('牵引增强',850)
  }
  return
 }
 if(a.action)return;
 const rev=a.x>.518,start=rev?landing:ledge;
 if(Math.abs(a.x-start)>.044){
  a.flight={t:0,dur:.76,from:a.x,to:clamp(a.x+(a.v||0)*.53,rev?landing:.035,rev?.963:ledge),jump:true};return
 }
 if(!b.parts.includes(2*i)){say('缺少牵引模组　·　先取回'+railParts[i*2][0]);return}
 if(b.answers[i]==null){say('请先向流质者'+stop().guide+'学习'+stop().skill);return}
 a.goal=null;a.v=0;a.walk=0;a.run=0;
 a.flight={t:0,dur:2.46+stop().step*1.8+railLevel()*.075,from:a.x,to:rev?ledge-.019:landing+.019,rev};music.cue('portal');lineHUD()
}
function railJumpFrame(dt){
 const a=track,f=a.flight;
 f.t+=dt;
 const u=clamp(f.t/f.dur,0,1),q=f.jump?u:ease((u-.135)/.73);
 a.x=mix(f.from,f.to,q);
 const arc=4*q*(1-q);
 a.air=f.jump?.144*arc:(.205+railLevel()*.009)*arc+(f.bonus?.035*Math.sin(q*Math.PI)**2*ease((u-f.bonusStart)/.15):0);
 if(!f.jump)a.yaw=mix(a.yaw,f.rev?1.56:-1.56,1-Math.exp(-dt*9));
 if(u>=1){
  a.flight=null;a.air=0;a.cool=.38;a.pan=mix(a.pan,a.x,.22);
  lineSave();lineHUD();music.step()
 }
}
function railGo(p){
 if(!p)return;
 if((track.x<.52)!==(p.x<.52)){p=railObjects().find(x=>x.t==='fly')}
 railUse(p)
}
function railMove(dt){
 const a=track,b=railBook();a.clock+=dt;a.cool=Math.max(0,a.cool-dt);
 a.blend=mix(a.blend,+b.phase,1-Math.exp(-dt*5));
 if(mode)return;
 if(a.action){
  const act=a.action;act.t+=dt;const q=clamp(act.t/1.45,0,1);
  a.yaw=mix(a.yaw,-act.dir*1.53,1-Math.exp(-dt*13));a.x=mix(act.start,act.p.x-act.dir*.015,ease(q*4));
  if(q>=1){
   const prev=railLevel();b.parts.push(act.p.id);a.action=null;lineSave();music.cue('find');lineHUD();
   const id=act.p.id;
   show('<div class="linePanel foundPiece"><small>FIELD SALVAGE　/　'+pad(id+1)+'</small><h2>'+act.p.n+'</h2><canvas id="mechanism" width="500" height="380"></canvas><p>'+railParts[id][1]+'</p><p>'+(act.p.past?stop().past:'')+'</p><div class="bottomRow"><strong>'+(prev!==railLevel()?'苔藓进化　·　'+railForms[railLevel()]:'已装配　'+b.parts.length+' / 10')+'</strong>'+cta('close','继续探索')+'</div></div>','railFound');drawMechanism(id,true)
  }
  return
 }
 if(a.flight){railJumpFrame(dt);return}
 let dx=+!!(keys.d||keys.arrowright)-+!!(keys.a||keys.arrowleft)+stick.x;
 const dy=+!!(keys.s||keys.arrowdown)-+!!(keys.w||keys.arrowup)+stick.y;
 if(dx||dy)a.goal=null;
 if(a.goal){
  const step=a.goal.x-a.x;
  if(Math.abs(step)<(a.goal.t==='ground'?.004:.018)){
    const q=a.goal;a.goal=null;a.v=0;
    if(q.t!=='ground'){railUse(q);return}
  }else dx=Math.sign(step)
 }
 const limit=keys.shift?.15:a.goal?.099:.079;
 a.v=mix(a.v,clamp(dx,-1,1)*limit,1-Math.exp(-dt*(dx?9:17)));
 if(!dx&&Math.abs(a.v)<.001)a.v=0;
 const prev=a.x;a.x=clamp(a.x+a.v*dt,prev<.52?.035:landing,prev<.52?ledge:.963);
 a.lane=clamp(a.lane+dy*dt*1.93,-1,1);
 if(prev===a.x&&dx){a.v=0;a.goal=null}
 const m=Math.min(1,Math.hypot(a.v/limit,dy*.67));
 a.walk=mix(a.walk,m,1-Math.exp(-dt*14));a.run=mix(a.run,keys.shift?m:0,1-Math.exp(-dt*7));
 if(dx||dy){const d=Math.atan2(-dx,-dy)-a.yaw;a.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-dt*14));a.yaw=Math.atan2(Math.sin(a.yaw),Math.cos(a.yaw))}
 const phase=a.phase;a.phase+=dt*(6.9+a.run*3.5)*m;
 if(Math.floor(a.phase/Math.PI)!==Math.floor(phase/Math.PI))music.step();
 if(Math.floor((a.clock-dt)*2)!==Math.floor(a.clock*2))lineSave()
}
function lineHUD(){
 const b=railBook(),a=track,s=stop(),goal=lineGoal();
 $('lineName').textContent=s.name;$('lineIndex').textContent='0'+(b.at+1)+'　/　'+s.en;
 $('lineTask').textContent=(goal.past&&!b.phase?'切换旧日 · ':'')+goal.n;
 $('lineForm').textContent='苔藓 · '+railForms[railLevel()]+'　'+b.parts.length+'/10';
 $('linePhase').textContent=b.phase?'返回现在':'进入旧日';
 $('lineEra').textContent=b.phase?s.era:'2118　/　现在';
 $('strata').classList.toggle('old',b.phase);
 $('lineTrail').innerHTML=railObjects().map(p=>'<i class="'+(goal.t===p.t&&goal.x===p.x?'live':'')+'" style="left:'+p.x*100+'%"></i>').join('');
 $('linePins').innerHTML=railObjects().map((p,i)=>'<button data-cmd="railPoint" data-arg="'+i+'" class="'+(goal.x===p.x?'gold':'')+'"><b></b><span>'+p.n+'</span></button>').join('')
}
function lineCmd(name,i){
 const a=track;
 if(mode==='teacher'){
  if(name==='railAnswer')nextSpeech(i);
  if(name==='railNext')nextSpeech();return true
 }
 if(onLine()&&(a.flight||a.action)){
   if(a.flight&&['railFly','railUse'].includes(name))launch();return true
 }
 if(name==='railMap'){linePanel();return true}
 if(name==='railBook'){lineArchive(i);return true}
 if(name==='railEnter'){enterLine(i);return true}
 if(!onLine())return false;
 if(name==='railBack'){leaveLine();return true}
 if(name==='railEnd'){finale(i);return true}
 if(mode)return false;
 if(name==='character'){a.v=0;a.walk=0;a.goal=null;return false}
 switch(name){
  case 'railUse':railGo(railNearest()||lineGoal());break;
  case 'railGoal':railGo(lineGoal());break;
  case 'railPoint':railGo(railObjects()[i]);break;
  case 'railFly':launch();break;
  case 'railPhase':railBook().phase=!railBook().phase;passage('time');music.cue('portal');lineHUD();lineSave();break;
  case 'railView':a.view=(a.view+1)%3;break;
  case 'railScan':a.scan=a.clock;music.cue('scan');say(stop().lesson);break;
 }
 return true
}
function lineKey(k){
 if(mode==='teacher'){
   if(['e','enter',' '].includes(k))nextSpeech();
   if(k==='1'||k==='2')nextSpeech(+k-1);
   return true
 }
 if(!onLine())return false;
 if(mode){
  if(k==='escape'||mode==='railFound'&&['e','enter',' '].includes(k))cmd('close');
  else if(k==='enter')document.activeElement?.closest('button')?.click();
  return true
 }
 const action={j:'railMap',m:'railMap',escape:'railMap',c:'character',t:'railBook',b:'railBook',q:'railScan',r:'railPhase',v:'railView',e:'railUse',enter:'railUse',' ':'railFly'}[k];
 if(action)cmd(action);else keys[k]=true;return true
}
function lineTap(x){
 const p=clamp((x-railFrame.left)/railFrame.w,.035,.963);
 if((p<.52)!==(track.x<.52))railGo(railObjects().find(a=>a.t==='fly'));
 else track.goal={t:'ground',x:clamp(p,p<.52?.035:landing,p<.52?ledge:.963)}
}


const switches=[
 [.191,.796,0,'折返扳手','列车空驶五年，里程表却每天多出十一公里。旧轨在桥下，穿过另一座城的早晨。'],
 [.826,.81,1,'蓝釉绝缘子','地下排水线与路灯共用一根电缆。灯光暗下去，水泵就会醒。'],
 [.164,.756,2,'表决簧片','投票机把沉默也计成了赞同。有人用铜丝封住了它的第七个触点。'],
 [.651,.853,4,'月台副钟','站长用粉笔写下最晚的到站时间，随后把表拨慢了一秒。'],
 [.74,.806,1,'回水接头','检修图上的花朵标记通向暗线。沿那条线走，能听见两岸的人互相敲管道。'],
 [.21,.807,3,'育苗量筒','诊所把最后一箱葡萄糖送进了温室。送货单被改成了碎玻璃回收单。'],
 [.858,.774,4,'邮筒发条','所有退信都盖着同一秒的邮戳。把五站的时间接起来，信就能从那一秒里出来。']
];
function attachSwitch(){
 const [x,y,i,n]=switches[state.area];if(carried())return;
 if(!points.some(p=>p.key==='oldLine'))points.push({x,y,key:'oldLine',kind:'oldLine',id:i*2,name:n+' · 旧线'})
}
function switchNote(){
 const b=railBook(),z=state.area,[x,y,i,n,text]=switches[z];
 if(!b.cache.includes(z))b.cache.push(z);
 save();
 show('<section class="linePanel">'+dismiss()+'<small>城内道岔　/　'+b.cache.length+' OF 7</small><h2>'+n+'</h2><p>'+text+'</p><p>'+region().name+'　→　'+railStops[i].name+'</p><div class="bottomRow">'+(i<=b.open?cta('railEnter','沿旧线出发',i):cta('railMap','从首站接通线路'))+markup('close','留在这里')+'</div></section>','railNote')
}
function fallbackFrame(row,phase,act,normal){
 if(img.unit.naturalHeight<5616)return normal;
 const col=act.pick>.05?7+Math.ceil(act.pick*6):act.hang>.05?13+Math.ceil(act.hang*4):act.jump>.05?17+Math.ceil(act.jump*4):act.land>.05?21+Math.ceil(act.land*4):act.run>.58?Math.floor(phase*4/Math.PI)%8:-1;
 return col<0?normal:[216*col,3888+216*row,216,216]
}
