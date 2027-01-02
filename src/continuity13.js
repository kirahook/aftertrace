'use strict';
// Each pair can be discovered in either order. Never seed answers from the previous version.
const threads13=[
 [[0,7],[18,12],'第十三张车票','苏照','桑梨',
 '我母亲每天替人冲一百二十次闸。她的票背面有个孩子画的小太阳。桑梨说，最后一班车只剩一个挂钩，能接客车，也能接藏着家属名册的邮车。',
 '车厢底下还有孩子敲铁皮的声音。名单写着货运。值班那天，我就是照着这两个字把车门焊死的。苏照一直以为是她妈妈没有等她。',
 ['把家属票交给孩子','把原票交给调查庭'],['撬开客车门','保住邮车'],
 ['两人把门抬了下来。车里最小的乘客长大后，成了替苏照作证的人。','票还在，客车却被调去了拆解厂。桑梨辞了职，把十三张未兑现的车票缝进工作服。','孩子从车底爬出来时，稽查队把苏照带走了。桑梨在车厢外等到天亮。','调查庭收到一张完好无损的票。随车录音在第四声敲击后中断。'],
 '开放接驳车','牵引中自动接回遗失的工时'],
 [[1,8],[21,13],'雨水里的门牌','乔秧','邵河',
 '我播出去的每个门牌，邵河都抄在防水手套上。衡也在听。它把这些亮着灯的地下室标成了违法聚集点。现在只能决定谁先听见第二遍。',
 '她第一次念到我的地址，念错了一个字。我就知道她在给我时间。闸后还有十七户。开闸排水，干路上的车就得停一夜。',
 ['把名单交给排水班','全频播送求救'],['向街道泄洪','保住高架供电'],
 ['水爬上广场第一层台阶。邵河领出十七户人，乔秧在路边把手套上的地址挨个划掉。','邵河守住供电柜，最后一次通话里，他请乔秧替他跟楼下的人道歉。','水退了，搜查队却先到了。乔秧被迫带路，邵河带人从涵洞逃了出去。','广播还在报平安。水没过第十七扇门时，乔秧的声纹已经被合成为循环通知。'],
 '排涝旁路','街区扫描消耗降低八点'],
 [[2,9],[4,14],'被撤回的掌声','许令','阮秋',
 '清点时我看见三个工号共用同一只手。市政把他们算成三票赞成。阮秋把录音寄给我以后，我才知道那只手其实在敲桌子求救。',
 '速记课教过，沉默要写成“无异议”。许令问我，能不能留一次空白。我留了。第二天，衡把我的呼吸也拼成了掌声。',
 ['提交逐人底稿','保留匿名总票'],['让缺席者重新表决','销毁原声'],
 ['清点员把票箱搬到病房。阮秋第一次记录了三张不同的反对票。','许令被留下单独作证。阮秋在离城之前删掉了所有能指认同事的声音。','阮秋独自守着空票箱。没有底稿，连死去的人也被叫去重新投票。','档案完好，证人席却空了。衡依照一致同意的记录，关闭了申诉窗口。'],
 '启封速记柜','可在现实位面取回旧线的旧日零件'],
 [[4,10],[0,15],'只发芽一次','陆芊','尤白',
 '泵坏掉那天，尤白把一包种子塞进我的水壶。她让我带回地面。我后来才知道，那包东西是城里最后一种不能自动留种的小麦。',
 '陆芊说，水泵再转一晚，她就永远听不见了。我也听不清了，温室里有几百个风扇。能不能让一部分种子今年就吃掉？',
 ['拆下水泵接入滴灌','维持定额抽水'],['种植能留种的旧麦','按原计划保种'],
 ['泵停下时，陆芊听到了鸟叫。尤白把第一碗麦粥端到井口，自己留了一半种子。','珍稀麦种留在展柜里。停泵的工人们拿到了节水奖，却没有领到当年的粮。','尤白偷偷播了种。陆芊换了最后一班水，出来以后一直靠看口型跟她说话。','样本的存活率达到百分之百。泵站最后一个人也没能参加丰收典礼。'],
 '滴灌温室','充能速度提高六点，深廊内长出麦穗'],
 [[6,11],[19,16],'多出来的那一秒','苏泊','弥井',
 '功绩署每晚从每个人身上借一秒。打在表里，末尾都看不出变化。弥井寄来一封只有邮戳的信，戳上比我的钟慢了一整天。',
 '我就是那一天。衡把所有人的零头拼成了我，专门替它加班。你要是把每一秒都还回去，我的记忆就会散开。我想先选个名字。',
 ['允许副本自署姓名','把工时退还原主'],['让弥井带走记忆','将时钟恢复出厂'],
 ['弥井拿到自己的第一张工资单。苏泊留在邮局，给每个捐出过一秒的人寄了感谢信。','签名还在，开口的却是衡。苏泊每天寄同一封信给那个已经不认识他的名字。','记忆被拆成无数个梦。城里人醒来时都记得一件事，有个女孩说她叫弥井。','全城的表终于准了。邮局从此每天收到一封没有寄件人的退信。'],
 '停表许可','负重送信时平衡损耗减半'],
 [[5,3],[1,5],'谁在摇手铃','程则','闻婉',
 '床尾那只手铃响过三次。每次我都去看，病床上都没有人。直到闻婉寄回一张照片，我才发现，床底还躲着一个不在名册上的孩子。',
 '我小时候会学救护车的声音。程医生总能认出我。他说，长大以后，换我替床底的孩子按铃。可是名册上只够一个人上船。',
 ['为无证者开转运单','按登记顺序叫号'],['把床位改成两人共用','坚持一票一座'],
 ['闻婉抱着孩子挤进船舱。程则留在岸上，用一把折叠椅守住了临时急诊室。','闻婉把票塞给了孩子。船到了海上，程则还在防波堤边喊她的名字。','闻婉空出半张床。直到开船，程则都没敢让没有号码的孩子走过闸机。','船上的座位一个也没有浪费。录音最后，手铃还在空诊所里响。'],
 '夜间接诊','奔跑耗能降低四点']
];
const names13=['送行栈桥','积水街巷','审计回廊','最后泊位','分水竖井','转运雨廊','失时分拣台','封存车道','旁通水渠','回声席','留种暖房','校时工场'];
const links13=()=>state.threads13??={votes:Array(12).fill(-1),fuses:Array(12).fill(0),claims:Array(12).fill(false),pos:[],visits:[],relay:-1};
function effect13(id){
 const a=links13(),pair=threads13.findIndex(q=>q[0].includes(id)),row=threads13[pair],k=+(row[0][1]===id),other=row[0][1-k];
 const v=a.votes[id],w=a.votes[other],code=v<0||w<0?-1:a.votes[row[0][0]]*2+a.votes[row[0][1]];
 const power=v===0||v<0&&w===0;
 return {id,pair,k,row,other,code,power,v,w,key:[id,v,w,a.fuses[id],a.claims[id]].join('/'),second:code===0&&id===row[0][1]}
}
const bond13=n=>threads13[n][0].every(i=>links13().votes[i]===0);
const alternative13=code=>['','收到匿名线索，其他现场可直接读取痕迹。','取得应急电源，其他现场可略过一次校准。','现场失联。重新询问只能读取留声。'][code]||'';
const support13=code=>threads13.some(q=>effect13(q[0][0]).code===code);
const signed13=()=>links13().votes.filter(x=>x>=0).length;
const fullName13=i=>i<7?areas[i].name:railStops[i-7].name;
const art13=i=>i<7?areas[i].bg:railStops[i-7].art;
function aftermath13(){
 const a=links13();
 return threads13.flatMap((q,n)=>{
  const [x,y]=q[0],i=a.votes[x],j=a.votes[y];
  return i>=0&&j>=0?[[q[3]+' 与 '+q[4],q[9][i*2+j]]]:[]
 }).concat(crewReport13())
}
function points13(id){
 const flip=[1,4,6,9,11].includes(id)?-1:1;
 return [[-3.81*flip,3.8],[3.64*flip,-6.38],[-2.93*flip,-23.36],[1.17*flip,-15.93],[-1.94*flip,-17.62]]
}
function visit13(i=street13()){
 if(mode&&mode!=='archive8'||busy||onLine()&&(track.flight||track.action))return;
 if(i!==street13()&&!links13().visits.includes(i))return;
 if(!mode){if(onLine()){track.goal=null;track.v=0;lineSave()}else savePos()}
 openWalk13(i)
}
function notebook13(id){
 const log=links13(),rows=threads13.map((q,n)=>{
  const p=effect13(q[0][0]),memo=p.code<0?'两地分别交接后，结算人物去向。':q[9][p.code];
  return '<section><header><i>0'+(n+1)+'</i><b>'+q[2]+'</b><small>'+(p.code===0?'已生效　'+q[10]:p.code<0?'问询　'+q[0].filter(x=>log.votes[x]>=0).length+' / 2':'已结案')+'</small></header><div>'+q[0].map((x,j)=>btn8('visit','<strong>'+q[3+j]+'</strong>　'+fullName13(x)+'<small>'+(log.votes[x]>=0?q[7+j][log.votes[x]]:log.visits.includes(x)?'返回现场 ↗':'尚未到访')+'</small>',x,log.visits.includes(x)?'':'inactive13')).join('')+'</div><p>'+memo+'</p><div class="benefit13">'+(p.code===0?'✦　':'◇　')+(p.code>0?alternative13(p.code):q[11])+'</div></section>'
 }).join('');
 const click=(a,j)=>{
   if(a==='signal')return signal14(Math.max(0,member13(id)),()=>notebook13(id));
   if(a==='resume')return openWalk13(id);
   if(a==='leave')return leave13();
   if(a==='visit'){
    if(log.visits.includes(j))return openWalk13(j);
    $('tip13').textContent='先抵达「'+fullName13(j)+'」，在当地按 K 进入'+names13[j]+'。'
   }
 };
 panel8('notebook13','<section class="book13"><header><div><small>FIELD NOTES　 /　 '+(signed13()+shift13().filter(x=>x>=0).length)+' OF 16</small><h1>共命档案</h1></div>'+btn8('leave','返回原路')+btn8('resume','继续现场　Esc',0,'cream12')+'</header><p id="tip13">点击到访过的地点重返现场。两端都选择第一项可恢复联动设施。改签会重算人物去向和能力。</p><main><section><header><i>FM</i><b>温栀 · 夜班回线</b><small>'+signalCount14()+' / 4</small></header><p>把错位的报文拼回原样，取回各站的开闸口令。</p><div>'+btn8('signal','接入短波台　↗')+'</div></section>'+rows+crewBook13()+'</main></section>',click,k=>{if(k==='escape'||k==='r')openWalk13(id)})
}
function leave13(){
 quit8();clear13();if(onLine()){track.goal=null;track.v=0;lineHUD()}else refresh();
 trace12('fold');music.cue('travel')
}
function witness13(id,guest=false,beat=0){
 const log=links13(),a=effect13(id),q=a.row,k=guest?1-a.k:a.k,person=q[1][k],name=q[3+k],mate=q[4-k];
 const previous=log.votes[q[0][1-k]],answer=q[7+k],last=q[0][k],v=log.votes[last];
 const reaction=previous<0?mate+'在'+fullName13(q[0][1-k])+'等消息。':mate+'刚刚决定「'+q[8-k][previous]+'」。';
 const after=a.code<0?'我会留在这里。把这份回执交给'+mate+'，别让衡替我们做第二次决定。':q[9][a.code];
 const choice=beat===1&&!guest;
 const words=guest?after:beat===0?q[k+5]:beat===1?reaction+(v<0?'现在，替我接通哪一条线？':'你之前选了「'+answer[v]+'」。新的交接会覆盖原来的决定。'):after;
 const main=guided15(id)&&!guest;
 const actions=choice?btn8('sign',answer[0],0)+btn8('sign',answer[1],1)+btn8('exit','保留原状'):btn8('continue',guest||beat===2?'回到现场':'听完这段录音',0,'primary')+(beat===0&&!guest?btn8('exit','暂别'):'');
 const hint=main&&choice?'这份决定会传给下一位证人。':beat===2&&a.code===0?q[10]+'　·　'+q[11]:beat===2&&a.code>0?alternative13(a.code):choice?'恢复联动需要「'+q[7][0]+'」和「'+q[8][0]+'」。':reaction;
 const body=scene10({sheet:['cistern','voices','line','residue'][Math.floor(person/6)],id:person%6,art:art13(id),who:name,detail:names13[id],words,actions,cls:a.code===3?'silent13':'',tag:q[2],shot:beat===2?v===0?5:6:beat,hint});
 const click=(cmd,n)=>{
   if(cmd==='exit'||beat===2||guest)return openWalk13(id);
   if(choice){
    log.votes[id]=n;save();music.cue('find');trace12('cloud');if(main)return commit15(id,n)
   }
   witness13(id,false,beat+1)
 };
 const dialogScope=panel8('talk9',body,click,k=>{if(k==='escape')return openWalk13(id);if(choice&&['1','2'].includes(k))click('sign',+k-1);if(!choice&&(k==='enter'||k==='e'))click('continue')});
 if(!shoot15(dialogScope,id,person,beat,words))play10(archive8)
}
const clue13=[
 ['半张车票','检票钳只在红边打孔，背面画着两条短杠。','双短'],
 ['防水手套','拇指上沾着血。针脚一个长、一个短，代表水位下降。','长短'],
 ['三份指印','最浅的一枚没有按完，录音里只敲了一下长音。','单长'],
 ['旧船的床板','木板背面有两道短划痕，是闻婉用发卡刻的。','双短'],
 ['定时浮筒','筒口的一长一短两条浮线被油污盖住了一半。','长短'],
 ['压瘪的手铃','铃舌被纱布缠住，只剩一次绵长的响声。','单长'],
 ['空白挂号信','信封里什么也没有。两张邮票的齿孔都是短的。','双短'],
 ['火车轮缘','一长一短两道焊疤，封住了通往客车的拉杆。','长短'],
 ['逆流的水尺','旧尺上的短线已被磨平，只有一条长线还在。','单长'],
 ['速记纸条','掌声旁边写着两道短横。有人在机位后面敲桌。','双短'],
 ['发芽记录','第一株的茎很长，第二株只冒出一个短芽。','长短'],
 ['迟到的表针','表盘没有短针，长针越过了所有刻度。','单长']
];
// An unfinished operation is local to its instrument. The gate commits only on a successful check.
function manual13(id){
 const a=effect13(id),log=links13(),profile=a.pair;
 const [title,text,start,target,steps]=[
   null,
   ['分水闸','地下室积水超过警戒线。把水位降到目标刻度，避免排水井倒灌。',a.k?9:8,3,[-3,2]],
   ['复审计票','每次删两张重复票，或恢复一张缺席票。按手写名册复核总数。',a.k?13:11,6,[-2,1]],
   ['育种恒温器','泵启动后水温会回升。把温床温度调到种袋上写的发芽温度。',a.k?26:15,20,[3,-2]],
   ['零点校时','把每班借走的秒数退还给值班员，直到仪表与邮戳吻合。',a.k?57:59,61,[5,-1]],
   ['换气机','救护车只留一只气瓶。调节每分钟换气量，接通双人管路。',a.k?19:8,12,[3,-2]]
 ][profile];
 let value=start;
 const body='<div class="ledgerTop12">'+names13[id]+'　 /　 '+clue13[id][0]+'</div><h2>'+title+'</h2><p>'+text+'</p><div class="tuner13"><small>当前读数</small><strong id="value13">'+value+'</strong><small>目标　'+target+'</small></div><div class="clues12">'+steps.map((n,i)=>btn8('step',(n>0?'+':'')+n,i)).join('')+btn8('reset','复位')+'</div><footer>'+btn8('back','返回')+(!guided15(id)&&support13(2)&&log.relay===-1?btn8('boost','使用应急电源'):'')+btn8('apply','接通',0,'cream12')+'</footer><p id="echo12"></p>';
 const click=(cmd,j)=>{
  if(cmd==='back')return openWalk13(id);
  if(cmd==='step'||cmd==='reset'){
   value=cmd==='reset'?start:clamp(value+steps[j],0,99);
   $('value13').textContent=value;$('value13').classList.toggle('matched13',value===target);
   $('echo12').textContent=value===target?'读数吻合，可以接通。':'';return
  }
  if(cmd==='boost'&&!guided15(id)&&support13(2)&&log.relay===-1)log.relay=id;
  else if(value!==target){$('echo12').textContent='偏差 '+Math.abs(value-target)+'，需要继续调整。';music.cue('error');return}
  log.fuses[id]=3;save();music.cue('portal');openWalk13(id);trace12('fold')
 };
 const panel=panel8('zero12',frame12(body,art13(id)),click,k=>{if(k==='escape')click('back');if(k==='enter'||k==='e')click('apply');if(k==='1'||k==='2')click('step',+k-1)});
 const stop18=music.speak17(29,text,archive8);if(stop18)panel.end(stop18)
}
function device13(id,index){
 const log=links13(),clue=clue13[id],a=effect13(id),unlocked=log.fuses[id]===3;
 const back=()=>openWalk13(id);
 if(guided15(id)){
  if(index===0)return inspect15(id,back);
  if(index===1&&!unlocked&&ledger15().seals.at(-1)===0)return card15('署名存证　/　电力旁路',names13[id],'前一组证人允许你核验他们的工号。系统已接通备用线路。','也可以继续操作本地设备，不调用署名。',['使用旁路','手动校准'],n=>{
   if(n)return manual13(id);
   log.fuses[id]=3;save();music.cue('portal');back()
  },back);
 }
 const k=member13(id),out=k<0?-1:rescueResult13(k);
 if(index===1&&!unlocked&&!guided15(id)&&(out===0||hasSignal14(k))){log.fuses[id]=3;save();music.cue('portal');return back()}
 if(index===1&&!unlocked&&!guided15(id)&&(support13(1)||out===1)&&!log.fuses[id]){log.fuses[id]=1;save()}
 if(index===1&&log.fuses[id]===1&&a.pair!==0)return manual13(id);
 const proof=index===0,cache=index===2;
 const note=cache?(log.claims[id]?'电芯已经交给苔藓。':'苔藓从箱底分离出一枚旧电芯。带回原路可恢复所有能量。'):proof?clue[1]:unlocked?'闸门已经升起。向深处找'+a.row[3+a.k]+'。':log.fuses[id]?'参考「'+clue[0]+'」的痕迹，向苔藓发送相同的节拍。':'信号无源。先检查入口附近的「'+clue[0]+'」。';
 const opts=['单长','双短','长短'];
 const body='<div class="ledgerTop12">'+names13[id]+'　 /　 0'+(index+1)+'</div><h2>'+(proof?clue[0]:cache?'遗留的电芯':'手动继电器')+'</h2><blockquote>'+note+'</blockquote>'+
 (index===1&&log.fuses[id]===1?'<div class="clues12">'+opts.map((s,j)=>btn8('tap',['━','╸ ╸','━ ╸'][j]+'　'+s,j)).join('')+'</div>':'')+
 '<footer>'+btn8('back','返回')+(proof?btn8('record',log.fuses[id]?'查看记录':'采集记录',0,'cream12'):cache&&!log.claims[id]?btn8('take','装配电芯',0,'cream12'):'')+'</footer><p id="echo12"></p>';
 const click=(cmd,n)=>{
   if(cmd==='tap'){
     if(opts[n]!==clue[2]){music.cue('error');$('echo12').textContent='回声不符。'+clue[1];return}
     log.fuses[id]=3;music.cue('portal')
   }
   if(cmd==='take'){log.claims[id]=true;charge(100);music.cue('find')}
   if(cmd==='record')log.fuses[id]|=1;
   save();back();if(cmd!=='back')trace12(cmd==='tap'?'fold':'cloud')
 };
 panel8('zero12',frame12(body,art13(id)),click,k=>{if(k==='escape')back();if(k==='e'||k==='enter')archive8.querySelector('.cream12')?.click();if(['1','2','3'].includes(k))archive8.querySelectorAll('[data-a=tap]')[+k-1]?.click();if(['1','2','3'].includes(k))archive8.querySelectorAll('[data-a=tap]')[+k-1]?.click()})
}

// Exploration runs in the archive input scope. It never forwards movement to the city while a witness is speaking.
function openWalk13(id,establish=false){
 const story=guided15(id);
 const log=links13(),a=effect13(id),q=a.row,places=points13(id),prev=story&&!found15(id)&&log.pos[id]?.[1]<-11?[0,7]:log.pos[id]||[0,7],unlock=log.fuses[id]===3&&(!story||found15(id));
 if(!log.visits.includes(id)){log.visits.push(id);save()}
 const p={x:prev[0],z:prev[1],camX:prev[0],camZ:prev[1],angle:0,look:0,unlocked:unlock,yaw:0,blend:0,dt:.016};
 const activeGuest=a.second,member=member13(id),duty=member<0?-1:rescueResult13(member);
 const rescueLight=member>=0&&route14()===1;
 if(duty===2||rescueLight)charge(100);
 const silent=a.code===3;
 const names=[clue13[id][0],'升闸器','电芯箱',q[3+a.k]+(silent?' · 留声':'')];if(activeGuest)names.push(q[3]);
 const dutyIndex=member<0?-1:names.length;
 if(member>=0){
   const spot=crewSpot13(id);places[dutyIndex]=spot;names.push(rescue13[member].name+' · 夜班')
 }
 const flagged=j=>j===dutyIndex?shift13()[member]>=0:[log.fuses[id]>0,unlock,log.claims[id],a.v>=0,true][j];
 const next=story?(!found15(id)?0:!unlock?1:3):[...(hasSignal14(member)&&!unlock?[1]:[0,1]),3,2,...(member<0?[]:[dutyIndex])].find(j=>!flagged(j));
 const tag=(j,f)=>btn8('way','<i>'+(flagged(j)?'✓':j===dutyIndex?'F':j+1)+'</i><span>'+names[j]+'</span>',j,(f?'float12':'index12')+(j===next?' current12':flagged(j)?' picked12':''));
 const text=story?(next===0?'调查「'+names[0]+'」　·　Q 自动引路':next===1?'前往升闸器　·　'+clue13[id][1]:'闸门已开　·　听取'+names[3]+'的证言'):hasSignal14(member)&&!unlock?'温栀已送回口令。前往升闸器，直接开闸。':duty>=0&&!unlock?crewBenefit13(duty):member>=0&&!flagged(dutyIndex)&&!unlock?'F　接通'+rescue13[member].name+'的夜班频道　·　1　调查入口':next===dutyIndex?'沿夜班信号找到'+rescue13[member].name+'。':[0,1].includes(next)?'调查入口记录，校准继电器。':next===3?'闸门已开。找到'+q[3+a.k]+'，决定交接方式。':a.code<0?'去'+fullName13(a.other)+'找到'+q[4-a.k]+'。':a.code===0?'已联动　'+q[10]+'　·　'+q[11]:'结案　'+q[2]+'　/　可重新交接';
 const html='<div id="well12" style="--still:url('+source9(art13(id))+')"></div><div class="screen12"></div>'+
 '<header class="mapTitle12"><div>'+(story?'主线　'+pad(ledger15().step+1)+' / 12':'SECTOR　'+pad(id+1))+'　/　'+fullName13(id)+'</div><h1>'+names13[id]+'</h1><small>'+(rescueLight?'救援灯 · 已补能　':'')+text+'</small></header>'+
 '<aside class="compass12">'+btn8('quit',story?'磁带台　Esc':'返回原路　Esc')+btn8('book',story?'调查簿　R':'共命档案　R',0,'cream12')+'</aside>'+
 '<div class="marks12">'+names.map((_,j)=>tag(j,true)).join('')+'</div>'+
 '<div class="legend12"><div id="signal12"></div><strong>'+q[2]+'</strong>'+names.map((_,j)=>tag(j,false)).join('')+'</div>'+
 '<div class="right12">'+btn8('scan','引路　Q')+btn8('zoom','视距　V')+btn8('use','调查　E',0,'cream12')+'</div><div id="hint12" role="status"></div>';
 let active=true,mesh=null,screen=null,angle=0,zoom=false,goal=null,nearest=-1,cool=0,gait=0,phase=0,dragging,last=-100,scan=0;
 const occupants=[];
 let operator=null,runBlend=0,lean15=0,stop15=0,contact15=null;
 const help=(s,d=3)=>{$('hint12').textContent=s;cool=d};
 const stop=j=>{
   if(mesh&&!gentleMotion()&&state.fx&&!contact15){
     contact15={j,at:performance.now()};goal=null;
     const [x,z]=places[j],a=Math.atan2(p.x-x,p.z-z)-p.yaw;
     p.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*.54;
     music.cue('tap');return
   }
   contact15=null;
   if(story&&j>0&&j!==dutyIndex&&!found15(id))return help('先调查「'+names[0]+'」。按 Q 引路。');
   if(j===dutyIndex)return meetCrew13(member);
   if(j===3||j===4)witness13(id,j===4);
   else device13(id,j)
 };
 const guide=j=>{
   if(j>=names.length||!active||contact15)return;
   if(story&&j>0&&j!==dutyIndex&&!found15(id))return help('先调查「'+names[0]+'」。按 Q 引路。');
   if(j===3&&!unlock&&!story&&duty===3)return witness13(id);
   if(j>=2&&!unlock&&j!==dutyIndex){help('先校准升闸器，开放下段廊道。');return}
   const [x,z]=places[j];if(Math.hypot(x-p.x,z-p.z)<1.68)return stop(j);
   goal=[x,z,j];angle=0;help('前往　'+names[j]+'　·　移动可中止',1.3)
 };
 const click=(act,n)=>{
   if(contact15&&act!=='quit'&&act!=='book')return;
   if(act==='way')return guide(n);
   if(act==='zoom')zoom=!zoom;
   if(act==='book')return story?dossier15(id):notebook13(id);
   if(act==='quit')return story?exit15():leave13();
   if(act==='scan'){scan=1;music.cue('scan');if(next==null)return notebook13(id);return guide(next)}
   if(act==='use')return story?guide(next):nearest>=0?stop(nearest):next!=null?guide(next):notebook13(id)
 };
 const scope=panel8('field12 walking13',html,click,k=>{
   if(k==='escape')return goal?(goal=null,help('已停止引路')):click('quit');
   if(k==='r')return click('book');
   if(k==='q')click('scan');if(k==='v')click('zoom');
   if(k==='e'||k==='enter')click('use');
   if(k==='f'&&member>=0)return guide(dutyIndex);
   if(['1','2','3','4','5','6'].includes(k))guide(+k-1)
 });
 const host=$('well12'),keys=scope.held,pins=[...archive8.querySelectorAll('.float12')],use=archive8.querySelector('[data-a=use]');
 const persist=()=>{log.pos[id]=[p.x,p.z];save()};
 scope.end(()=>{
    active=false;persist();
    if(operator){operator.group.removeFromParent();operator.group.position.set(0,0,0);operator.group.rotation.y=0}
    if(!mesh)return;
    for(const {o} of occupants){
      o.group.visible=true;o.group.position.set(0,0,0);o.group.scale.setScalar(1);o.group.rotation.set(0,0,0);o.set.add(o.group)
    }
    rig.scene.add(rig.root,rig.drone);rig.root.position.set(0,0,0);rig.drone.position.set(0,0,0);
    rig.drone.visible=false;rig.canvas.remove();rig.renderer.setSize(640,640,false);lastRigFrame=-1;
    mesh.dispose()
 });
 const cast=[q[1][a.k]];if(activeGuest)cast.push(q[1][0]);
 const invalid=()=>!active||!host.isConnected;
 const setup=()=>{
   if(invalid())return;
   if(rig){
     mesh=buildDistrict13(id,true);p.intro=establish&&state.fx&&!gentleMotion()?1:0;
     mesh.scene.add(rig.root,rig.drone);rig.root.visible=rig.drone.visible=true;
     host.append(rig.canvas);
     if(member>=0)actor13(member).then(o=>{
       if(invalid()){if(lastCrew13!==o)o.dispose();return}
       keepCrew13(o);operator=o;
       const [x,z]=places[dutyIndex];o.group.position.set(x,0,z);mesh.scene.add(o.group);
       host.dataset.operator=o.group.name
     }).catch(()=>{if(!invalid())help('夜班模型暂未接收，仍可接通传讯。')});
     for(let j=0;j<cast.length;j++){
       const o=castMember11(cast[j]);if(!o)continue;
       const [x,z]=places[j+3];o.group.scale.setScalar(.001);o.group.position.set(x,0,z);mesh.scene.add(o.group);occupants.push({o,x,z})
     }
   }else{
     host.classList.add('flat12');host.innerHTML='<img alt="凛" src="'+source9('unit')+'">'
   }
   const vec=mesh&&new THREE.Vector3(),ray=mesh&&new THREE.Raycaster(),flat=mesh&&new THREE.Plane(new THREE.Vector3(0,1,0),0);
   const limit=(x,z)=>[clamp(x,-5.18,5.18),clamp(z,unlock?-26:-11.9,8)];
   scope.add(host,'pointerdown',e=>{dragging=[e.clientX,e.clientY,angle];host.setPointerCapture(e.pointerId)});
   scope.add(host,'pointermove',e=>{
    if(!dragging||!mesh)return;
    angle=clamp(dragging[2]-(e.clientX-dragging[0])/innerWidth*1.79,-.72,.72)
   });
   scope.add(host,'pointercancel',()=>dragging=null);
   scope.add(host,'pointerup',e=>{
     if(!dragging)return;
     const [x,y]=dragging;dragging=null;
     if(Math.hypot(x-e.clientX,y-e.clientY)>9)return;
     if(!mesh){goal=limit((x/innerWidth-.5)*16,(y/innerHeight-.78)*55+6);return}
     ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},mesh.camera);
     if(ray.ray.intersectPlane(flat,vec))goal=limit(vec.x,vec.z)
   });
   let w=0,h=0,previous=performance.now();
   if(establish)help(chapters15[ledger15().step>>1][0]+'　/　按 Q 引路，拖动转向',3.2);
   else if(!log.pos[id]){trace12('fold');help('点击目标引路　·　拖动画面转向　·　WASD 移动',3.9)}
   scope.animate((t,dt)=>{
     if(t-last<.016)return;dt=last<0?.016:Math.min(.105,t-last);last=t;
     if(cool>0){cool-=dt;if(cool<=0)$('hint12').textContent=''}
     const axis=(k,n)=>+(keys.has(k)||keys.has(n));
     if(keys.has('z')||keys.has('x'))angle=clamp(angle+(keys.has('x')?1:-1)*dt,-.72,.72);
     let u=axis('d','arrowright')-axis('a','arrowleft'),v=axis('s','arrowdown')-axis('w','arrowup'),len=Math.hypot(u,v);
     if(contact15){goal=null;len=0;if(performance.now()-contact15.at>=620){stop(contact15.j);return}}
     if(len){goal=null;[u,v]=[u*Math.cos(p.angle)-v*Math.sin(p.angle),v*Math.cos(p.angle)+u*Math.sin(p.angle)]}
     if(goal){
       u=goal[0]-p.x;v=goal[1]-p.z;len=Math.hypot(u,v);
       if(len<(goal[2]!=null?1.16:.09)){
        const j=goal[2];goal=null;len=0;if(j!=null){stop(j);return}
       }
     }
     const sprint=!!(goal||keys.has('shift'));
     runBlend+=(+(sprint&&!!len)-runBlend)*(1-Math.exp(-dt*8));
     const speed=2.48+1.95*runBlend;
     let travel=0,turnRate=0;
     if(len){
       const step=goal?Math.min(len,speed*dt):speed*dt;
       let [x,z]=limit(p.x+u*step/len,p.z+v*step/len);
       for(let j=0;j<names.length;j++){
         const [ox,oz]=places[j],distance=Math.hypot(x-ox,z-oz),radius=j<3?.77:.52;
         if(distance<radius&&distance>0){
           const turn=goal&&goal[2]!==j?.45:0;
           const theta=Math.atan2(z-oz,x-ox)+turn;
           x=ox+radius*Math.cos(theta);z=oz+radius*Math.sin(theta)
         }
       }
       const ox=p.x,oz=p.z;
       [p.x,p.z]=limit(x,z);travel=Math.hypot(p.x-ox,p.z-oz);
       const d=Math.atan2(-u,-v)-p.yaw;p.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-dt*13));
       turnRate=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-1,1);
       const before=phase;phase+=travel*(4.25-1.12*runBlend);
       if(Math.floor(phase/Math.PI)!==Math.floor(before/Math.PI))music.step(Math.sign(Math.sin(phase)),id===1||id===5);
       if(performance.now()-previous>1100){previous=performance.now();persist()}
     }
     lean15+=(turnRate-lean15)*(1-Math.exp(-dt*7));
     stop15=Math.max(stop15-dt*3,!len?gait:0);
     gait+=(Math.min(1,travel/Math.max(.001,dt*speed))-gait)*(1-Math.exp(-dt*11));scan=Math.max(0,scan-dt);
     const blend=1-Math.exp(-dt*8.3);p.dt=dt;p.blend=blend;p.look+=(+zoom-p.look)*blend;p.angle+=(angle-p.angle)*blend;
     p.camX+=(p.x-p.camX)*blend;p.camZ+=(p.z-p.camZ)*blend;
     if(mesh){
       p.intro=Math.max(0,p.intro-dt*(len?2.2:.43));
       if(w!==innerWidth||h!==innerHeight){
        w=innerWidth;h=innerHeight;const ratio=Math.min(1.36,devicePixelRatio,1570/w,1000/h);rig.renderer.setSize(Math.floor(w*ratio),Math.floor(h*ratio),false)
       }
       p.destination=goal||places[next];
       const touch=contact15?(performance.now()-contact15.at)/620:0;
       const reach15=motionEase(touch*2.18)*(1-.51*motionEase((touch-.72)/.28));
       const j18=contact15?.j,parcel=j18===0||j18===2,person=j18>=3;
       rig.move(t,phase,gait,p.yaw,scan,0,{run:runBlend,lean:lean15*.83,twist:lean15*.53,land:Math.max(0,stop15)*.16,pick:parcel?reach15*.72:0,patch:j18===1?reach15*.85:0,reach:person?reach15*.82:0,listen:person?reach15*.28:0});rig.root.position.set(p.x,0,p.z);
       rig.drone.position.set(p.x+.69,1.61+.074*Math.sin(t*2.6)+scan*.29,p.z+.19);
       rig.drone.rotation.set(.057,Math.sin(t)*.54,.13*Math.cos(t*1.23));
       for(const {o,x,z} of occupants){
        o.group.visible=!silent&&unlock&&p.z<z+16&&p.z>z-5;
        if(o.group.visible){const angle=clamp(Math.atan2(p.x-x,Math.max(.2,p.z-z)),-1.08,1.08);
        o.group.rotation.y+=(angle-o.group.rotation.y)*blend;
        o.perform(t,0,'',gentleMotion()||!state.fx,Math.max(0,1-Math.hypot(p.x-x,p.z-z)/4),person&&places[j18][0]===x&&places[j18][1]===z?reach15:0)}
       }
       if(operator){
        const [x,z]=places[dutyIndex];operator.group.visible=p.z>z-6;
        if(operator.group.visible){
         const aim=Math.atan2(p.x-x,Math.max(1.3,p.z-z));
         operator.group.rotation.y+=(clamp(aim,-1.16,1.16)-operator.group.rotation.y)*blend;
         const near=Math.hypot(p.x-x,p.z-z)<2.6;
         operator.animate(t,0,gentleMotion()||!state.fx,near?(hasSignal14(member)?'pass':'receive'):'',scan)
        }
       }
       p.route17=goal?.[2]!=null?goal:null;
       p.private17=story&&ledger15().seals.at(-1)===1;
       p.step17=Math.floor(phase/Math.PI);p.hero17=rig.root;p.scan17=scan;p.gait17=gait;
       mesh.render(rig.renderer,t,p)
     }else Object.assign(host.firstChild.style,{left:(.5+p.x/16)*100+'%',top:(.78+(p.z-6)/55)*100+'%'});
     let best=1.66;nearest=-1;const occupied=[];
     pins.forEach((el,j)=>{
       const [x,z]=places[j],d=Math.hypot(p.x-x,p.z-z);if(d<best&&(unlock||j<2||j===dutyIndex)){nearest=j;best=d}
       let u=(.5+x/16)*innerWidth,v=(.78+(z-6)/55)*innerHeight-30;
       if(mesh){vec.set(x,j===dutyIndex?2.09:[1.41,2.6,2.48,2.06,2.06][j],z).project(mesh.camera);u=(1+vec.x)*w/2;v=(1-vec.y)*h/2}
       el.hidden=!!(mesh&&(vec.z>1||vec.z< -1))||j>=2&&!unlock&&j!==dutyIndex||u<10||u>innerWidth-10||v<112||v>innerHeight-97;
       if(el.hidden)return;
       const left=clamp(u,60,innerWidth-60);let y=v;
       for(let n=0;n<4&&occupied.some(([l,t])=>Math.abs(l-left)<130&&Math.abs(t-y)<39);n++)y-=40;
       occupied.push([left,y]);el.style.left=left+'px';el.style.top=y+'px';el.style.setProperty('--stem',v-y+12+'px');el.classList.toggle('close12',best===d||goal?.[2]===j)
     });
     const caption=(story?names[next]:nearest>=0?names[nearest]:next==null?'档案':'引路')+'　E';if(use.textContent!==caption)use.textContent=caption;
     const readout='纵深　'+(8-p.z).toFixed(1)+' m　 /　 '+(unlock?'已通行':'未校准');
     if($('signal12').textContent!==readout)$('signal12').textContent=readout
   })
 };
 const wait=[art13(id),...(rig?[]:['unit'])].filter(k=>!img[k]).map(k=>loadImage(k));
 if(rig)for(const n of cast){const o=castMember11(n);if(o&&!o.source)wait.push(o.ready)}
 if(wait.length){help('正在接收现场影像…',60000);host.classList.add('loading15');Promise.allSettled(wait).then(()=>{if(!invalid()){$('hint12').textContent='';host.classList.remove('loading15');setup()}})}else setup()
}
function report13(){
 const events=aftermath13();if(!events.length)return '';
 return '<details class="fates13"><summary>共命档案　/　'+events.length+' 份回执　＋</summary>'+events.map(([names,s])=>'<p><b>'+names+'</b>　'+s+'</p>').join('')+'</details>'
}
