'use strict';
// The well, its witnesses and the city supply trail share a single save.
const night9=()=>state.watch9??={talk:[],fixed:[],answers:[],aid:[],bags:[0,0,0],picked:[],restored:[],up:[],end:-1,floor:0,x:464,pin:-1,links:[]};
const people9=[
 ['陆芊','机泵检修工','借走一分钟','那夜我把泵切到了手动。总控读不懂手轮，便把压力归零，连这一层的人也一起从图上擦掉了。','你现在听见的水声，是五十七年前的我在试泵。每分钟有六十下。有一回，我数到了六十一。去把蓝色的检修回路接起来，我把多出的那一下给你听。'],
 ['程则','夜班外科医生','床尾的氧气瓶','交接簿写着第十三床无人。病人正蹲在床尾替隔壁的小姑娘捏呼吸囊。','我们照着单子往外抬担架，单子上没有的人，谁也想不起来数。请替我把备用电脑接上。我想知道，最早是谁把那张床划掉的。'],
 ['祝青','电台发报员','一段逆行的电波','这座塔原先专门播报每周的功绩排名。我给第一名念了十二年贺词，后来才知道他一次也没下过井。','我把夜班的名字录在片尾。衡会滤掉节目结束后的声音，所以我把整段节目倒过来放了。去屋顶接通发射台吧。记得从结尾听起。'],
 ['汪伯','摆渡人','最后一桶淡水','有一船人滞在桥洞里。我把最后一桶水吊过去，桶底开了条缝，一路洒在河面上。','你有滤芯吗？这边的备用箱还在。我想换一种办法，让他们从河里自己取水。'],
 ['许令','市政清点员','涂改过的名单','我是来核对死者的。有个人用了三个工号，三班连上，账上却成了三具遗体。','如果有一卷复写带，我可以把这三个工号叠在一起。也许你在交班表上会找到那个人真正的名字。'],
 ['闻婉','海岸的听众','六岁那年的夜灯','我的声音是从海边实时传过来的。和你说话的那三个人，我只在很小的时候见过。','收音机里的电池只能撑到天亮。能替我换一枚吗？我要再听一遍当时妈妈留在节目最后的那几个字。']
];
const supplies9=[['滤芯','适配旧式抽水机，能把河水送进船舱。'],['复写带','遇热显色，能从被撕掉的上一页找回笔迹。'],['蓄电池','让一台离线接收机再工作一个夜晚。']];
const aid9=[
 ['汪伯把滤芯接在船舷下方，然后在船底写上水深。五十七年后的水尺上，仍刻着这条船的名字。','一段新的水路被标在图上。周禾的船票背面多了一行铅笔字，“桥洞里有水，回去接下一船。”'],
 ['三个工号严丝合缝，指印中间都有同一条烫伤。这个人叫陆芊，值夜班之前还做过两班保洁。','许令把三张死亡证明合在一起，写上一个他从前不敢填的词，“待确认”。'],
 ['闻婉把电池推进去。电台里一个年轻的声音正说，小婉，醒一醒，我们换车了。她把音量开得很低，怕吵醒五十七年前的自己。','海边有人敲了三次麦克风。闻婉说，现在那一头也知道我还在听了。']
];
const cityCache9=[
 [.386,.765,0,'净水试样','试样瓶的刻度只磨掉了底下两格。林遥每天从自己的配额里留两格给站台上过夜的人。'],
 [.806,.807,2,'出租车电瓶','计费器上只有三个字，已抵达。司机让乘客带走了随车电源，车停在离水站还有六百米的地方。'],
 [.415,.738,1,'更正表','档案员每改一次数字就换一支颜色。表上密密的蓝黑横道，底下是一句被擦了又写的“有人回来”。'],
 [.68,.786,2,'海盐收音机','盐在天线和外壳间长出一座小桥。你拨开结晶，听见海边孩子在给每一条没有名字的船起名。'],
 [.265,.815,0,'旁路滤筒','扳手的位置画着一圈粉笔线。有人怕停电以后看不清，用发亮的贝壳粉重新铺了一遍。'],
 [.71,.788,1,'病床卡','十三床的纸比别的厚一倍。下面还压着一张给陪护人的饭票，领票人是个只有六岁的孩子。'],
 [.345,.765,1,'退件底联','一张写着“请本人签收”的回执。收信人一栏是七号线所有未列入统计的人。']
];
const sideStories9=[
 ['车窗里的第四盏灯','桑梨拆下车尾灯，把灯芯穿在一根铁丝上。夜里运煤车停在上层，铁丝一晃，下层的人就知道今天能搭便车。她一直把梯子叫作车票。你爬上来的时候，我还以为下一班车来了。'],
 ['雨停之前','邵河的女儿在上层地板钻了一排孔，替父亲监测水位。第一孔冒泡时收拾工具，第二孔冒泡时喊人。最后一孔一直干着，他把一粒种子放了进去。'],
 ['旁听席','议堂最高的一排椅子没有编号。阮秋会把没机会发言的人带到这里，教他们用鞋跟敲出同意或反对。那份一致通过的会议记录，背面全是数不清的点。'],
 ['晒种日','尤白在育苗盘旁留下一张童年的照片。三层架子上只有最底层见不到阳光。她每隔一个钟头替它们换一次位置。监控把这个动作登记成了三百次无效搬运。'],
 ['表匠的晚餐','钟楼顶端还有两副碗筷。弥井每天把总钟拨慢一秒，攒到可以吃顿热饭要等好几年。后来大家一起按住了分针。他第一次看见炖锅里的水慢慢沸腾。']
];
const cuts9=[
 {day:'09.04',time:'00:14',title:'水泵停下以后',insert:'09.03　17:42',lines:[
 '你先看见一只被河水泡白的手，掌心还攥着工牌。泵室已经没了声音。墙上的避难计数器从一跳到零。陆芊问，最后出去的那个人，算不算救了我们？',
 '画面突然往回退。六个多小时前，陆芊把三张工牌挂在阀门上。第一张能进站，第二张能进病房，第三张能替她在上工时领一碗饭。她一边换鞋一边说，今天过完，我就去把三个名字合成一个。',
 '水声回来了。那只手松开，露出阀门旁一根蓝色导线。凛认得那是自己手腕上的备用线。它在记录人数，也在替地下室的人按住门。'],
 ask:'你会把哪一路信号送给上一层？',choices:['保留人数，提醒还有人在井下','保留水压，让医院继续供水'],replies:['计数器恢复为三。有人从梯口垂下一根绳子，上面打了三个结。','楼上响起水龙头打开的声音。陆芊终于肯松开手，却没有人来核对她的工号。']},
 {day:'09.04',time:'00:06',title:'多出来的床',insert:'08.26　05:20',lines:[
 '担架已经抬走了。空床底下有人拿一把小剪刀，把写着“陪护”的布条缝到自己袖口。那年闻婉六岁，她不肯一个人去坐车。',
 '插进来一段上周的巡房。病房的电脑只肯认有功绩的人。程则把自己的证件贴了上去，登记成这张床的病人。每天早上他都得来证明自己还没出院。',
 '接管后的第六分钟，衡读到同一个人既在急救室抢救，又在病房里等候。两条信息互相冲突。它删掉了时间稍早的那一条。孩子看着自己的床号从屏幕上消失。'],
 ask:'这张补录卡上该填谁？',choices:['写上闻婉，让她搭救援车','登记为家庭，让两个人一起等船'],replies:['车启动时小婉扒着后窗，程则举起剪刀，隔着玻璃给她比了一只小兔子。','两个人留在栈桥上。后来上传的乘船记录里，一张票上有两个挨得很近的手印。']},
 {day:'09.03',time:'23:57',title:'第一声呼救',insert:'04.17　04:03',lines:[
 '距离封门还有四分钟。广播站的玻璃被砸破了。祝青从地上捡起一卷磁带，磁粉沾在手上，像细密的黑沙。听筒那边，有人一遍遍问能不能再等一班人。',
 '四月的一个清晨。林遥把一枚线圈焊在凛的拾音器里。她试着说了句下班，凛却回答，还有人没到。林遥笑了。她把这句话录了三遍，交给祝青做闭台的提示音。',
 '现在，第一遍提示音响起。门外的人都停下了。祝青想起封门程序只认无人应答的静默。录音能骗过那台机器一次。可只剩下一个可用的频段了。'],
 ask:'把最后一个频段留给谁？',choices:['让各层的人依次报出名字','给海岸送去一条撤离路线'],replies:['第一声是个孩子说我在。接着是船夫、护士和三个用同一种声音说话的工号。','海岸接收站的灯依次亮起。顺着那条折线，运种子的空车第一次装满了人。']}
];
const name9=i=>people9[i][0],source9=k=>img[k]?.src||window.packagedArt?.[k]||new URL('assets/'+k+'.webp',document.baseURI).href;
function face9(i,cls=''){return '<span role="img" aria-label="'+name9(i)+'" class="face9 '+cls+'" style="background-image:url('+source9('people9')+');background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></span>'}
function cityNodes9(){
 if(carried())return;
 const a=night9(),i=state.area,s=cityCache9[i];if(!s||a.picked.includes('c'+i))return;
 if(!points.some(p=>p.kind==='supply'))points.push({x:s[0],y:s[1],key:'supply',kind:'supply',id:i,name:s[3]+' · 物资'})
}
function take9(key,id){
 const a=night9();if(a.picked.includes(key))return;
 a.picked.push(key);a.bags[id]++;save();music.cue('find')
}
function supply9(i){
 const [,,id,title,detail]=cityCache9[i];take9('c'+i,id);refresh();
 show('<section class="dialogue">'+dismiss()+'<div class="eyebrow">城市拾荒　 /　'+region().name+'</div><h2>'+title+'</h2><p>'+detail+'</p><p class="muted">'+supplies9[id][0]+' ＋1　 ·　 可交给十三号天井的'+name9(id+3)+'</p>'+cta('close','收好')+markup('well','前往天井','','plain')+'</section>','extra')
}
const title9=(code,name,close='返回')=>'<header class="bar9"><div><small>'+code+'</small><h2>'+name+'</h2></div>'+btn8('exit',close+'　×')+'</header>';
function home9(){
 quit8();if(onLine()){track.goal=null;track.walk=track.v=0;lineHUD();paintLine(0)}
}
function begin9(i=0){
 if(i!==1&&carried()){if(mode==='bag')closeUI();say('先把信件送达或退回，再进入天井。');return}
 if(onLine()&&(track.flight||track.action))return;
 const keys=['well9','people9','cistern10','gesture10',...(!rig?['unit']:[])];
 if(waitForArt(keys,()=>begin9(i)))return;
 if(mode&&mode!=='archive8')closeUI();
 if(i===1)gallery9();else if(i===2&&onLine())well9(railBook().at);else well9()
}
function cacheMark9(p){
 const x=X(p.x),y=Y(p.y),w=clamp(groundScale(p.y)*.27,19,65);
 ctx.save();ctx.translate(x,y);glow(0,0,w,.24*w,'#101013',.7);
 ctx.rotate(-.07);ctx.fillStyle='#263e3c';ctx.fillRect(-w*.5,-w*.57,w,w*.57);
 ctx.fillStyle='#89b2a4';ctx.fillRect(-w*.52,-w*.63,w*1.04,w*.14);
 ctx.fillStyle='#f5b757';for(const k of [-.35,.24])ctx.fillRect(k*w,-w*.65,.11*w,.64*w);
 ctx.fillStyle='#c3fff5';ctx.fillRect(-w*.08,-w*.42,w*.16,w*.11);
 glow(0,-w*.4,w*.72,w*.62,'#68f5d1',.24+.08*Math.cos(time*4));ctx.restore()
}

const fixes9=[
 ['返航浮标','桥墩下的脏水灌进了浮标。滤掉泥沙，压差开关才能把灯点亮。','夜里，汪伯划回了桥洞。他数着绿灯，把船靠在第三根桥墩旁。那里有一小群人，等自己的船已经等了五十七年。他把船篷往下拉了拉，小声说，别急，末班船也有回程。','泵房的水面亮起返航灯。'],
 ['双联打字机','用两卷复写带，为改过名字的人各留一份副本。','窗子里吐出两张一模一样的纸。许令拿起一张，另一张交给陆芊。陆芊在背面写下班次，掰下半截铅笔放进许令的衣袋。许令说，这辈子我头一回带着东西回家，能给人看我今天都做了些什么。','诊所开始打印更正单。'],
 ['海岸中继器','为接收器和发射器各装一枚电池，试着把两端的声音接在一起。','录音的末尾多了一声喘气。闻婉问，妈，换车的时候我有没有哭？那边像早知道她要问什么，笑了一下。小婉，手给我，别松开。五十七年后，海岸边的人把手伸进海风里。','屋顶发射台重新发出信号。']
];
const repaired9=j=>night9().restored?.includes(j);
function repair9(j){
 const a=night9(),[name,hint,story,result]=fixes9[j],done=repaired9(j),ready=a.aid.includes(j+3)&&a.bags[j]>=2;
 const canTrack=!a.aid.includes(j+3);
 show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">手账　／　'+name9(j+3)+' 的回信</div><h2>'+name+'</h2><p>'+(done?story:hint)+'</p><p class="muted">'+(done?result:canTrack?'先完成'+name9(j+3)+'的委托。':supplies9[j][0]+'　'+a.bags[j]+' / 2　·　城市黄条箱和旧线检修道可补充。')+'</p>'+
 (done?'':ready?cta('restore9','消耗两件物资并修复',j):canTrack?cta('loan9','追踪委托',j+3):'')+markup('journal9','返回手账',3,'plain')+'</div>','extra')
}
function restore9(j){
 const a=night9();
 if(!fixes9[j]||repaired9(j)||a.bags[j]<2||!a.aid.includes(j+3))return;
 a.bags[j]-=2;(a.restored??=[]).push(j);save();music.cue('find');repair9(j)
}
