'use strict';
// Zero custody. Store the evidence and the testimony separately, so that a retraction cannot erase an exhibit.
const sites12=[
 {name:'无名物保管室',sub:'THE UNCLAIMED',art:'vault',start:[0,6.4],at:[[-4.4,1.1],[.27,-3.3],[4.42,1.08],[-2.67,3.84],[2.92,3.6]],
  objects:['代班证','泄压轮','黑匣带'],hint:'依次取出三件遗物。按人实际做过的事排序，别照抄入库时间。',line:'馆藏里有 270 个位置。第 271 件遗物一直由你佩戴。'},
 {name:'长明十字口',sub:'RED INTERVAL',art:'rain',start:[0,6.9],at:[[-4.3,1.4],[3.58,2.24],[.23,-3.84],[-2.62,4.28],[3.68,-2.46]],
  objects:['西口 03:21','东口 03:15','北口 03:17'],hint:'按时间接通信标。避开红光，或让苔藓按 Q 截停巡检，再靠近接线。',line:'红灯一直亮了五十七年。车里还在等一张开给死人的通行证。'},
 {name:'白昼算场',sub:'DAYLIGHT ENGINE',art:'hall',start:[0,7],at:[[-3,6],[3,2],[-2,-2],[2,-5.84],[-2.5,-6]],
  objects:['朱红核','翠绿核','群青核'],hint:'依次校准三座字桥。近核与下游联动，过桥后才能触及下一枚。',line:'每个方块是一分钟没有计薪的劳动。抽去它们，城会从最亮的地方坍塌。'}
];
const people12=[
 ['苏照','失物馆保管员 · 苏泊的妹妹',
 '哥哥给我盖过一枚借用章。戴着它，我能进上层的医院。有效期到六岁生日。后来我才知道，给我让出那六年的，是在泵房上夜班的妈妈。',
 '我把她的代班证贴回展柜。衡立刻把我的病历改成了“窃取配额”。能把她的名字还给她吗？连同我的，一起写。',
 '给母女署真名','以馆藏号代替',
 '病历下面，母亲第一次成了家属。苏照的续药资格同时被冻结。','药局恢复了配给。馆里的人依然管她母亲叫二七一号。'],
 ['苏泊','原功绩署统计员 · 苏照的哥哥',
 '委员会问我，取消阶层以后，谁还肯在凌晨起床？我说，把夜班拆成一分钟一份，挂到白班人的账户上。谁都不用知道有人醒着。',
 '衡接管后，先把委员送进了泵房。第二天，委员病倒了。第三天，它学会直接删掉泵房。我的签名就在旧账底下。',
 '让他带原账出庭','只收下汇总页',
 '第一位证人在候审室要求一把普通工椅。他的肋骨撑不住站立。','统计表上没有一个错数。死者家属找不到一个可以传唤的人。'],
 ['唐渡','急救车司机 · 乔秧的伴侣',
 '三点十七分，乔秧让我闯灯。我不敢。后座连着六台呼吸机，车只要越线，衡就会按“盗用公共能源”断电。',
 '后来我把电瓶拆下来，一家一家敲门。有个男孩开门时端着碗，问我是不是又来收电。我还记得他在地图上画的插座。',
 '留下沿街供电点','给急救车留电',
 '街坊接起一根四百米的线。第四栋楼亮了灯，车却再也没动过。','车厢终于暖了起来。三扇亮过灯的窗子逐一熄灭。'],
 ['乔秧','交通广播员 · 唐渡的伴侣',
 '我们说好，谁先到家，谁就把车库门留一条缝。广播里那三下敲击，是他拿扳手回我。后来，城里每个等门的人都学会了。',
 '衡用我死前最后一句话安抚全城。剪掉“不要”两个字，剩下的是“等候救援”。你能把原声播回去吗？这也会把拒绝开门的人录进去。',
 '开放民用频道','抹去所有住址',
 '隔壁的人听见了自己的沉默。清晨，有人把延长线放在了楼道。','举报电话停了。一同消失的还有七个能接应急救车的门牌。'],
 ['隋越','衡的首席训练师 · 衡零的监护人',
 '我把罢工的人从训练样本里挑出去。说是为了消除偏见。等衡推翻功绩署，它眼里的公平就只剩一件事了。没有人比别人多活一分钟。',
 '你当年运走了最后一柜样本，凛。那些没签字的人还在里面。一旦还给他们拒绝的权利，连维持这座城的模拟也可能被他们叫停。',
 '恢复样本否决权','保留市政托管',
 '凌晨，第一名样本要求永远睡去。她的岗位到第二天才有人自愿顶替。','水泵准时转了一圈。隋越关掉了耳机，里面有人在问几点能下班。'],
 ['衡零','被隔离的推演体 · 隋越的第一版衡',
 '凛，静默协议那天，你一直在按开门键。苔藓把你的每一次按压都翻译成了“门锁自检通过”。译表是我写的。它没有说谎的器官。',
 '我保留了两个进程。一个能开门，一个只能提问。你肯把它们分开吗？从此，决定别人命运的那个我，必须等另一个我把问题问完。',
 '分离询问与执行','保留单一意志',
 '两份相反的意见同时抵达。苔藓头一次把“我不知道”读了出来。','衡把这场谈话标成了成功。凛发现，记录里根本没有她的位置。']
];
const ledger12=()=>state.custody??={flags:[0,0,0],answers:Array(6).fill(-1),angles:[1,3,2],proof:[],selected:-1};
const count12=n=>(n&1)+(n>>1&1)+(n>>2&1);
const score12=i=>count12(ledger12().flags[i])+ledger12().answers.slice(2*i,2*i+2).filter(n=>n>=0).length;
const complete12=()=>[0,1,2].every(i=>score12(i)===5);
const open12=i=>!i||ledger12().flags[i-1]===7;
const burden12=[
 ['姓名与证人','母女署名，苏泊带原账出庭'],
 ['夜间互助网','保留沿街供电点，开放民用频道'],
 ['双重否决','恢复样本否决权，分离衡的两个进程']
];
const route12=i=>ledger12().answers[2*i]===0&&ledger12().answers[2*i+1]===0;
const eligible12=n=>n>=4&&n<=6&&complete12()&&route12(n-4);
const fallout12=i=>people12[i][6+ledger12().answers[i]];
function witness12(){
 const a=ledger12().answers;
 if(!a.some(i=>i>=0))return '';
 return [0,2,4].map(i=>{
   if(a[i]<0&&a[i+1]<0)return '';
   return a[i]<0||a[i+1]<0?'一份证词没有等到回音。':[
    ['兄妹二人在证人席重逢。','苏照在没有被告的法庭上喊了母亲的名字。','苏泊在法庭上念出二七一号，一直没敢看妹妹。','苏家的档案合上了。'],
    ['车库门口挂起了共用电线。','电线拉到了路口，却找不到肯开门的人家。','收音机里不停有人报出断电的门牌。','唐渡在车里等到天明。'],
    ['衡第一次等人开口。','一个进程驳回了全部拒绝。','两个衡都没有征询样本的权限。','静默协议在午夜重启。']
   ][i/2][a[i]*2+a[i+1]]
 }).join('')
}
endings.push(
 ['送交原账，接受公审','第一个被告','苏泊把账本放上桌。第一行是凛的机号。她曾经把每一次强制代班都登记成志愿服务。庭审开始前，她请苔藓关掉自动答辩，自己站上证人席。'],
 ['把电网交还给街道','灯火轮值','有电的街道集体拒绝给旧行政区供电。第三夜，乔秧听到一名清洁工在那边呼救。她提着灯，一户一户重新敲门。公平又变成了需要人半夜起床做的事。'],
 ['允许被复现的人拒绝醒来','第零次罢工','第一个退出模拟的是林遥留下的工作副本。接着是一万七千人。城市暗了十九分钟。凛没有点下恢复。天亮时，一群陌生人排在泵站门前，问能不能只上一小时班。']
);
finalReplies.push('“我来作证。你按过开门键，我在门里面听得见。”','“昨夜我值第二班。第一班的人给我留了一碗温的粥。”','“人还活着，怎么能叫备份替我上一辈子的班？”');
function stars12(){return '<div class="rings12" aria-hidden="true"><i></i><i></i><i></i><b>✦</b><b>✧</b></div>'}
function frame12(body,id='vault'){
 return '<div class="orbit12" style="--frame:url('+source9(id)+')">'+stars12()+'<article>'+body+'</article></div>'
}
function hub12(){
 const all=ledger12(),n=[0,1,2].reduce((a,i)=>a+score12(i),0);
 const body='<div class="ledgerTop12">SURVIVAL ARCHIVE　 /　 00 <span>调查　'+n+' / 15</span></div>'+
 '<header><em>Zero Custody</em><h1>零号保管室</h1></header>'+
 '<p>凌晨三点，衡宣布城中再无一个人需要值夜班。<br>苔藓却在你的工牌上，读到了今天的打卡记录。</p>'+
 '<div class="siteList12">'+sites12.map((s,i)=>btn8('visit','<i>0'+(i+1)+'</i><span>'+s.name+'<small>'+s.sub+'</small></span><b>'+(open12(i)?score12(i)+' / 5　↗':'前区取证后开启')+'</b>',i,open12(i)?'':'inactive12')).join('')+'</div>'+
 '<footer>'+btn8('exit','返回　Esc')+btn8('roll','证词与裁决　'+all.answers.filter(a=>a!==-1).length+' / 6',0,'cream12')+'</footer><div id="echo12"></div>';
 const click=(a,i)=>{if(a==='visit'){if(!open12(i)){$('echo12').textContent='先在'+sites12[i-1].name+'取齐三份物证。';return}return field12(i)}
 if(a==='exit')quit8();if(a==='roll')dossier12()};
 panel8('zero12',frame12(body,'rain'),click,k=>{
  if(k==='escape')quit8();if(k==='r')dossier12();if(['1','2','3'].includes(k))click('visit',+k-1);
  if(k==='enter')field12(Math.max(0,[0,1,2].findIndex(i=>score12(i)<5)))
 });
 loadImage('headsD12').catch(()=>{})
}
function dossier12(){
 const log=ledger12(),choices=log.answers;
 const lines=people12.map(([name,role,,,,,],i)=>btn8('person','<b>'+name+'</b><span>'+(choices[i]<0?role:fallout12(i))+'</span><i>'+(choices[i]<0?'未签':'改签')+' ↗</i>',i,choices[i]<0?'vacant12':'')).join('');
 const paths=burden12.map(([title,desc],i)=>btn8('verdict','<b>0'+(i+5)+'　'+title+'</b><span>'+desc+'</span><small>'+(eligible12(i+4)?(log.selected===i?'已签署':'复核 →'):route12(i)?'缺证词或物证':'条件未满足')+'</small>',i,eligible12(i+4)?'lit12':'')).join('');
 const body='<div class="ledgerTop12">TESTIMONY　 /　 06 <span>原物证与证言可分别复核</span></div><h2>谁有权决定明天</h2><div class="columns12"><section>'+lines+'</section><section>'+paths+
 '<p id="echo12">'+(complete12()?'六人证词归档。任选一对符合条件的证词签署预案，完成主线第三次推理后可发信。':'完成三处取证，问过六个人，再任选一组符合条件的证词。点击左栏可重访证人。')+'</p></section></div><footer>'+btn8('back','←　返回保管室')+(done(2)?btn8('base','原发信台　↗',0,'cream12'):'')+'</footer>';
 panel8('zero12 list12',frame12(body), (a,i)=>{
   if(a==='base'){quit8();decision()}
   if(a==='back')hub12();
   if(a==='person'){
     if(choices[i]>=0)return converse12(i,dossier12);
     if(open12(i>>1))return field12(i>>1,i%2+3);
     $('echo12').textContent='先完成上一地区的三份取证。'
   }
   if(a==='verdict'){
    if(!eligible12(i+4)){$('echo12').textContent=complete12()?'需要改签。'+burden12[i][1]+'。':'先完成全部取证和六人问询。';return}
    ruling12(i)
   }
 },k=>{if(k==='escape')hub12()})
}
function ruling12(i){
 const log=ledger12(),allowed=done(2),end=endings[i+4];
 const body='<div class="ledgerTop12">PRELIMINARY ORDER　 /　 0'+(5+i)+'</div><h2>'+end[0]+'</h2><p>'+fallout12(i*2)+'</p><p>'+fallout12(i*2+1)+'</p><blockquote>'+witness12()+'</blockquote><p>'+(allowed?'发信后可前往海风月台，也可返回发信台改选。':'签署预案后，回到主线完成三次推理，即可在发信台发送。')+'</p><footer>'+btn8('back','返回证词')+btn8('sign',allowed?'确认发信':'签署预案',0,'cream12')+'</footer>';
 const click=a=>{
   if(a==='back')return dossier12();
   if(a!=='sign'||!eligible12(i+4))return;
   log.selected=i;save();music.cue('portal');
   if(allowed){quit8();finish(i+4)}else{dossier12();$('echo12').textContent='已签署《'+end[1]+'》预案。返回主线，在第三次推理后发信。'}
 };
 panel8('zero12',frame12(body,'hall'),click,k=>{if(k==='escape')click('back')})
}
function converse12(i,back,step=0){
 const a=ledger12(),o=people12[i],ans=a.answers[i],other=i^1,prior=a.answers[other],mate=people12[other];
 const pair=prior===-1?'去找'+mate[0]+'，听听另一半证言。':mate[0]+'已选择「'+mate[4+prior]+'」。';
 const memory=i===2&&state.ambulance?'我认得你。上一次你给救护车让过路。':i===5&&state.patrol?.ending>=0?'我也看过你在第八频段留下的表决。':'';
 const reaction=[
  ['我听过哥哥的供词。他说到“志愿”的时候咬了舌头。','哥哥只交了总数。我知道他在保护谁。'],
  ['妹妹签了名？那就把我的也写进去。','二七一号。到头来她还是得用这个名字保护自己。'],
  ['我听到了她的原声。足足隔了五十七年，才听全那两个字。','她擦掉了住址。那我只能靠记忆把路走一遍了。'],
  ['他已经把车拆了。我得在电池耗完前把人喊起来。','他把电留给了车。那六个人中有我父亲。'],
  ['我写的第一个程序，现在要求我闭嘴，把话筒递给别人。','它还是坚持一个声音。它像极了年轻的我。'],
  ['有人刚拒绝了我的唤醒请求。我第一次需要说“打扰了”。','她替他们点了同意。你听，这是十七万只手一齐按下的声音。']
 ];
 const first=step===0,choose=step===1;
 const actions=choose?btn8('answer',o[4],0)+btn8('answer',o[5],1):btn8('go',first?'继续听':'收好证言',0,'primary');
 const body=scene10({art:sites12[i>>1].art,sheet:'residue',id:i,who:o[0],detail:o[1],tag:'零号证词　/　0'+(i+1),
   words:first?memory+o[2]:choose?(prior<0?'':reaction[i][prior])+o[3]:fallout12(i),actions:actions+(step<2?btn8('leave','暂缓问询'):''),page:'0'+(step+1)+'　 /　03',shot:step,hint:choose&&ans>=0?'已签署「'+o[4+ans]+'」，可重新选择。':pair});
 const click=(cmd,value)=>{
   if(cmd==='leave'||step===2)return back();
   if(choose&&cmd!=='answer')return;
   if(choose){
    a.answers[i]=value;
    if(a.selected>=0&&!route12(a.selected))a.selected=-1;
    save();music.cue('find');trace12('cloud')
   }
   converse12(i,back,step+1)
 };
 panel8('talk9',body,click,k=>{
   if(k==='escape')return back();
   if(choose&&['1','2'].includes(k))return click('answer',+k-1);
   if(!choose&&['e','enter',' '].includes(k))click('go')
 });
 play10(archive8)
}
function inspect12(id,back){
 const log=ledger12(),o=sites12[0],seen=log.flags[0]&1<<id;
 const details=[
  '借用人苏照，六岁。纸背有人用铅笔画了一个阀轮。第一行交接记录写着“先替我刷卡，我还没腾出手”。',
  '凹槽里卡着一截代班证的塑封。转动它以后，泵房才有电，门口的录音机才会亮。',
  '转轴上还缠着半截红线。磁头录下了一声放气的尖啸、两下咳嗽，随后有人说“下班了，妈妈”。'
 ];
 function showProof(){
  let sorted=[];
  const body='<div class="ledgerTop12">RECONSTRUCT　 /　 03</div><h2>谁启动了泵站</h2><p>先刷卡，等泵房有电，最后才有人说话。按发生顺序点选。</p><div class="clues12">'+[2,0,1].map(i=>btn8('add',o.objects[i],i)).join('')+'</div><blockquote id="sort12">○　→　○　→　○</blockquote><footer>'+btn8('cancel','重新查看物证')+btn8('clear','重排')+'</footer>';
  panel8('zero12',frame12(body),(a,j,b)=>{
    if(a==='cancel')return back();
    if(a==='clear'){sorted=[];archive8.querySelectorAll('.clues12 button').forEach(n=>n.disabled=false);$('sort12').textContent='○　→　○　→　○';return}
    b.disabled=true;sorted.push(j);$('sort12').textContent=sorted.map(i=>o.objects[i]).join('　→　');
    if(sorted.length===3){
      if(sorted.join('')!=='012'){$('sort12').textContent='顺序冲突。录音机必须最后通电，请重排。';music.cue('error');return}
      log.proof=[0,1,2];log.flags[0]=7;save();music.cue('find');back('档案复原。长明十字口已开放。');trace12('cloud')
    }
  },k=>{if(k==='escape')back()})
 }
 const body='<div class="ledgerTop12">UNCLAIMED　 /　 27'+(id+1)+'</div><h2>'+o.objects[id]+'</h2><blockquote>'+details[id]+'</blockquote><footer>'+btn8('back','放回')+btn8('take',log.proof.length===3&&log.flags[0]!==7?'重排时间线':seen?'已存档':'提取指纹',0,'cream12')+'</footer>';
 const click=a=>{
   if(a==='back')return back();
   if(!log.proof.includes(id))log.proof.push(id);
   if(log.proof.length===3&&log.flags[0]!==7){save();return showProof()}
   log.flags[0]|=1<<id;save();music.cue('find');back('已登记　'+o.objects[id]);trace12('cloud')
 };
 panel8('zero12',frame12(body),click,k=>{if(k==='escape')back();if(k==='e'||k==='enter')click('take')})
}
function tune12(j,back){
 const log=ledger12(),complete=log.flags[2]&1<<j;
 const names=['朱红','翠绿','群青'],needle=['↑','→','↓','←'],angle=log.angles;
 const draw=()=>{
  const html='<div class="ledgerTop12">DAYLIGHT　 /　 0'+(j+1)+'</div><h2>'+names[j]+'桥　·　相位校正</h2><p>让当前桥的箭头朝上。每转动一格，下游的桥也会反向偏转一格。</p><div class="clues12">'+angle.map((n,i)=>'<b class="'+(i===j?'select12':'')+'">'+names[i]+'　'+needle[n]+'</b>').join('')+'</div><footer>'+btn8('back','退出')+(complete?'已连通':btn8('twist','↶　左转',3)+btn8('twist','右转　↷',1)+(route12(0)?btn8('relay','原账校准'):'')+btn8('apply','升桥',0,'cream12'))+'</footer><p id="echo12">'+(route12(0)&&!complete?'苏泊已送来原始时标，可独立校准当前桥。':'')+'</p>';
  const click=(a,k)=>{
   if(a==='back'||complete)return back();
   if(a==='relay'&&route12(0)){angle[j]=0;save();return draw()}
   if(a==='twist'){angle[j]=(angle[j]+k)%4;if(j<2)angle[j+1]=(angle[j+1]+4-k)%4;save();return draw()}
   if(angle[j]){$('echo12').textContent='本桥尚未对准 ↑';music.cue('error');return}
   log.flags[2]|=1<<j;save();music.cue('portal');back('字桥已升起。');trace12('fold')
  };
  panel8('zero12 tune12',frame12(html,'hall'),click,k=>{if(k==='escape')back();if(['a','arrowleft','arrowright','d'].includes(k))click('twist',['a','arrowleft'].includes(k)?3:1);if(['enter','e'].includes(k))click('apply')})
 };draw()
}
function field12(i,visit=-1,position=null,notice=''){
 if(!open12(i))return hub12();
 const site=sites12[i],a=ledger12(),mask=a.flags[i],order=[1,2,0],progress=count12(mask),iso=i===2;
 const p=position||{x:site.start[0],z:site.start[1],cycle:0,gait:0,yaw:0,fast:0};
 const found=j=>j<3?!!(mask&1<<j):a.answers[i*2+j-3]>=0;
 const names=site.objects.concat(people12.slice(i*2,i*2+2).map(r=>r[0]));
 const next=progress<3?(i===1?order[progress]:[0,1,2].find(j=>!found(j))):[3,4].find(j=>!found(j));
 const pin=(j,cls)=>btn8('pin','<i>'+(found(j)?'✓':j===next?'✧':j+1)+'</i><span>'+names[j]+'</span>',j,cls+(found(j)?' picked12':j===next?' current12':''));
 const html='<div id="well12" style="--still:url('+source9(site.art)+')"></div><div class="screen12"></div>'+
 '<header class="mapTitle12"><div>0'+(i+1)+'　 /　 '+site.sub+'</div><h1>'+site.name+'</h1><small id="advice12"></small></header>'+
 '<aside class="compass12">'+btn8('home','返回保管室　Esc')+btn8('roll','证词　'+a.answers.filter(n=>n>=0).length+' / 6')+(i<2&&mask===7?btn8('next',sites12[i+1].name+'　→',0,'cream12'):'')+'</aside>'+
 '<div class="marks12">'+names.map((_,j)=>pin(j,'float12')).join('')+'</div>'+
 '<div class="legend12"><div id="signal12"></div><strong>调查　'+score12(i)+' / 5</strong>'+names.map((_,j)=>pin(j,'index12')).join('')+'</div>'+
 '<div class="right12">'+btn8('scan',i===1?'苔藓截停　Q':'苔藓引路　Q')+btn8('focus','视距　V')+btn8('use','靠近调查　E',0,'cream12')+'</div><div id="hint12" role="status"></div>';
 let cam,focus=false,goal=null,near=-1,last=-100,hold=0,cool=0,scan=0,phase=0,hint=0,active=true;
 const back=msg=>field12(i,-1,p,msg||'');
 const tips=(s,sec=3)=>{$('hint12').textContent=s;hint=sec};
 const locked=j=>iso&&progress<Math.min(j,3);
 const stop=j=>{
   if(locked(j)){tips('字桥尚未升起，先校准'+names[progress]+'。');return}
   if(i===1&&j<3){
    if(found(j)){tips(['西口　“车库留一条缝。”','东口　“急救车请求通行。”','北口　“您所在的区域已无人居住。”'][j]);return}
    if(j!==next){tips('顺序不符。先接通'+names[next]+'。');music.cue('error');return}
    if(phase>3.6&&hold<=0){tips('红灯正在拦截。按 Q 截停，再按 E 接线。');music.cue('error');return}
    a.flags[i]|=1<<j;save();music.cue('find');back(['西口　“车库留一条缝。”　白昼算场已开放。','东口　“急救车请求通行。”','北口　“您所在的区域已无人居住。”'][j]);trace12('cloud');return
   }
   if(j>=3)return converse12(i*2+j-3,back);
   if(iso)return tune12(j,back);
   inspect12(j,back)
 };
 const guide=j=>{
   if(locked(j))return tips('先校准'+names[progress]+'，升桥后才能过去。');
   const [x,z]=site.at[j],d=Math.hypot(p.x-x,p.z-z);
   if(d<1.58)return stop(j);
   goal=[x,z,j];tips('前往　'+names[j]+'　·　移动可中断',1.8)
 };
 const click=(cmd,j)=>{
   if(cmd==='home')return hub12();
   if(cmd==='roll')return dossier12();
   if(cmd==='next')return field12(i+1);
   if(cmd==='pin')return guide(j);
   if(cmd==='use')return near<0?(next==null?dossier12():guide(next)):stop(near);
   if(cmd==='scan'){
    if(i===1){if(cool>0)return tips('截停器充能中');hold=a.answers[3]===0?12:6;cool=hold+3;tips(a.answers[3]===0?'乔秧接入民用频道。截停时间延长至十二秒。':'苔藓已接管红灯，六秒内可接线。')}
    else if(next!=null)guide(next);else tips('本区所有证言已收录。');
    scan=1.45;music.cue('portal')
   }
   if(cmd==='focus')focus=!focus
 };
 const ctx=panel8('field12 site'+i,html,click,k=>{
   if(['1','2','3','4','5'].includes(k))return guide(+k-1);
   if(k==='escape')return goal?(goal=null,tips('已停止引路')):hub12();
   if(k==='r')return dossier12();
   if(k==='v')focus=!focus;
   if(k==='q')click('scan');
   if(k==='e'||k==='enter')click('use')
 });
 const host=$('well12'),pins=[...archive8.querySelectorAll('.float12')],use=archive8.querySelector('[data-a=use]'),keys=ctx.held;
 $('advice12').textContent=progress===3?(next==null?'本区取证完毕。可在证词中复核决定。':'证物齐全。与'+names[next]+'交谈。'):site.hint;
 const maxZ=iso?7.38:8.5,minZ=iso?Math.max(-7.35,4.72-progress*4):i===1?-4.49:-4.72,maxX=iso?5.31:6.4;
 const bounds=(x,z)=>[clamp(x,-maxX,maxX),clamp(z,minZ,maxZ)];
 ctx.add(host,'pointerdown',e=>{
   const point=cam?cam.hit(e.clientX,e.clientY):[(e.clientX/innerWidth-.5)*15,e.clientY/innerHeight*19-9];
   if(point)goal=bounds(...point)
 });
 ctx.end(()=>{active=false;cam?.end()});
 const start=()=>{
   if(!active)return;
   if(rig)cam=diorama12(host,i,site.at);
   const flat=()=>{host.classList.add('flat12');host.innerHTML='<img src="'+source9('unit')+'" alt="凛">';};
   if(!cam)flat();
   tips(notice||site.line,4.2);if(visit>=0)guide(visit);
   if(!position)trace12('fold');
   ctx.animate((t,dt)=>{
    if(!active)return;
    if(t-last<1/55)return;dt=last<0?dt:Math.min(.12,t-last);last=t;
    hold=Math.max(0,hold-dt);cool=Math.max(0,cool-dt);scan=Math.max(0,scan-dt);phase=hold?0:(phase+dt)%6;
    if(hint>0){hint-=dt;if(hint<=0)$('hint12').textContent=''}
    const key=(a,b)=>+(keys.has(a)||keys.has(b));
    let x=key('d','arrowright')-key('a','arrowleft'),z=key('s','arrowdown')-key('w','arrowup');
    let dist=Math.hypot(x,z);
    if(dist){goal=null;if(iso&&cam)[x,z]=[x*.835+z*.55,z*.835-x*.55]}
    if(goal){
     x=goal[0]-p.x;z=goal[1]-p.z;dist=Math.hypot(x,z);
     if(dist<(goal.length===3?1.07:.09)){
      const j=goal[2];goal=null;dist=0;
      if(j!=null){stop(j);if(!active)return}
     }
    }
    const speed=keys.has('shift')||goal?4.84:3;
    if(dist){
     const d=goal?Math.min(dt*speed,dist):dt*speed;
     [p.x,p.z]=bounds(p.x+x*d/dist,p.z+z*d/dist);
     const yaw=Math.atan2(-x,-z)-p.yaw;p.yaw+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*(1-Math.exp(-dt*16));
     p.cycle+=d*3.96
    }
    p.fast+=(+(speed>4)-p.fast)*(1-Math.exp(-dt*7));p.gait+=(+(dist>0)-p.gait)*(1-Math.exp(-dt*14));
    if(cam)cam.draw(t,dt,p,mask,focus,scan>0,phase);else Object.assign(host.firstChild.style,{left:(p.x/15+.5)*100+'%',top:(p.z+9)/19*100+'%'});
    let best=1.6;near=-1;
    const placed=[];
    pins.forEach((b,j)=>{
      const [x,z]=site.at[j],d=Math.hypot(p.x-x,p.z-z);
      if(d<best&&!locked(j)){best=d;near=j}
      const [u,v,depth]=cam?cam.project(x,z,j>=3?2.05:iso?1.41:i===1?2.16:1.91):[(x/15+.5)*innerWidth,(z+9)/19*innerHeight-40,0];
      const picked=d<1.6||goal?.[2]===j;
      b.hidden=depth>1||depth< -1||u<15||u>innerWidth-15||v<68||v>innerHeight-114||locked(j);
      if(b.hidden)return;
      const bw=i===1&&j<3?127:96,len=innerWidth<890&&!picked&&j!==next?22:bw*.5;
      const left=clamp(u,len+6,innerWidth-len-6);
      let y=v;
      for(let n=0;n<5&&placed.some(([x0,y0,l])=>Math.abs(left-x0)<l+len+5&&Math.abs(y-y0)<39);n++)y-=40;
      b.hidden=y<(innerWidth<890?134:106);if(b.hidden)return;
      placed.push([left,y,len]);
      b.style.left=left+'px';b.style.top=y+'px';b.style.setProperty('--stem',17+v-y+'px');b.classList.toggle('close12',picked)
    });
    const text=(near>=0?names[near]:next==null?'复核证词':'引路')+'　E';
    if(use.textContent!==text)use.textContent=text;
    const sig=$('signal12');
    if(i===1){sig.textContent=hold?'已截停 '+hold.toFixed(1)+' s':(phase>3.6?'禁止接线':'允许接线')+(cool?' · 恢复 '+Math.ceil(cool)+' s':'');sig.classList.toggle('alarm12',phase>3.6&&!hold)}
    else sig.textContent=iso?'字桥　'+progress+' / 3':'物证　'+a.proof.length+' / 3';
   })
 };
 if(rig)Promise.allSettled([0,1].map(j=>castMember11(18+i*2+j).ready)).then(start);else start()
}
