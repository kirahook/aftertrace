'use strict';
// The order is independent of overworld area IDs. Signatures remain shared with free exploration.
const order15=[0,7,1,8,2,9,4,10,6,11,5,3];
const chapters15=[
 ['票背的小太阳','凛，名单上只有十二个签名，检票钳却响了十三次。你去找那张没被撕走的票根。','车底的焊缝里夹着半张红票。另一半在苏照手上，合起来刚好盖住一个孩子的掌心。','票背的太阳有十七道光。乔秧说，那是地下室的门牌。'],
 ['被划去的门牌','乔秧每念到一个门牌，就故意咳嗽一次。衡把咳嗽当成噪声剪了。我们得听剪掉的那一轨。','水尺刻着十七个名字，刻到最后一个，字迹忽然变成了孩子的身高线。','衡把每次咳嗽都登记成一票赞成。去审计厅，找记录掌声的人。'],
 ['沉默如何表决','凛，在你醒来前，城里开过一次听证会。每个不在场的人都投了票，包括你。','速记员留下了一段空白。把灯移到纸面下方，能看到铅笔擦掉的两个字。等我。','这场投票通过了停泵令。签字用的墨里，有一粒尚未发芽的麦种。'],
 ['温室里的一顿饭','播种簿写着发芽率百分之百。旁边的配餐表从那天起再也没有填过。','尤白把一粒种子含在嘴里。那是孩子们约定好的暗号，饿的人可以先吃。','每个领种人都签收了明天。但在邮局里，明天已经过期一天了。'],
 ['拆开的明天','时钟借走的一秒，够一个人说出“不”。每次表决前，衡都把这一秒拨走。','弥井把邮戳压在凛的手背上。第一次，有人把她的时间当成她自己的东西。','还回去的这一秒里，有人摇了一下手铃。床号和车票号相同。'],
 ['没有床号的孩子','那张车票从没有第十三个座位。它背面的小太阳，是住在床底的孩子给自己的门牌。','救护船在码头等了五十七年。凛听见有人问，如果我不想把名字留下，你还会来接我吗？','最后一道登记栏要求填写证人的名字。签名笔被放回你手里。']
];
const ledger15=()=>state.inquiry15??={step:0,found:0,records:[],seals:[],verdict:-1};
let story15=false;
const current15=()=>order15[ledger15().step];
const found15=id=>!!(ledger15().found&(1<<id));
const guided15=id=>story15&&current15()===id;
function receipt15(i){
 const a=effect13(order15[i]),n=ledger15().records[i].vote===1?1:0;
 return {name:a.row[3+a.k],choice:a.row[7+a.k][n],vote:n}
}
function exit15(){story15=false;save();openDeck(0)}
function begin15(){
 story15=true;
 const s=ledger15();
 if(s.step===12)return verdict15();
 if(s.records.length>s.step)return handover15();
 brief15()
}
function card15(kicker,title,line,note,actions,accept,close=exit15){
 const html='<article><header><span>'+kicker+'</span>'+btn8('back','返回　Esc')+'</header><div class="sprocket15" aria-hidden="true">'+order15.map((_,i)=>'<i class="'+(i<ledger15().records.length?'lit':i===ledger15().step?'now':'')+'"></i>').join('')+'</div><h1>'+title+'</h1><p>'+line+'</p><div class="memo15">'+note+'</div><footer>'+actions.map((t,i)=>btn8('choose',t,i)).join('')+'</footer></article>';
 const scope=panel8('card15',html,(a,n)=>a==='back'?close():accept(n),k=>{
  if(k==='escape')return close();
  if(actions.length===1&&(k==='e'||k==='enter'))accept(0);
  if(+k>=1&&+k<=actions.length)accept(+k-1)
 });
 const stop=music.speak17(29,archive8.querySelector('article>p').textContent,archive8);
 if(stop)scope.end(stop);
 return scope
}
function brief15(){
 const s=ledger15(),i=s.step,id=current15(),ch=chapters15[i>>1],a=effect13(id);
 const last=s.seals.at(-1);
 if(rig)castMember11(a.row[1][a.k]);
 const path17=rig&&lively15();
 const access=last===0?'设备认得上一卷的署名，校准时可用旁路。'+(path17?'按 Q 跟随金色箭头。':''):last===1?'上一卷的姓名已遮去。你需要亲手校准设备。'+(path17?'按 Q 跟随青色箭头。':''):'找到证物，校准升闸器，再听取当事人的证词。';
 const line=(i===0?'五十七年前，衡把所有没有回答的人算成了同意。今天轮到你替他们签字。<br>':'')+ch[1+(i%2)];
 const scope=card15('凛　/　调查卷 '+pad((i>>1)+1)+'　·　'+pad(i+1)+' / 12',ch[0],line,
   (i%2?'上一站的决定　'+receipt15(i-1).choice+'<br>':'')+access,
   [(found15(id)?'继续调查':'进入')+'　'+names13[id]+'　→'],()=>{music.cue('travel');openWalk13(id,true)});
 establishing15(scope,id,false)
}
function commit15(id,n){
 const s=ledger15(),a=effect13(id);
 if(!guided15(id)||s.records.length!==s.step||!found15(id))return;
 s.records.push({vote:n});
 save();handover15()
}
function handover15(){
 const s=ledger15(),i=s.step,p=i>>1,ch=chapters15[p],r=receipt15(i),a=effect13(current15()),pair=i%2;
 const line=pair?a.row[9][2*receipt15(i-1).vote+r.vote]:r.name+'把「'+clue13[current15()][0]+'」交给了凛。<br>“'+a.row[4]+'还不知道我选了什么。请你亲口告诉对方。”';
 card15('交接记录　/　'+pad(i+1)+' · '+r.name+'　'+r.choice,pair?'名字留在谁手里':ch[0],line,
   pair?ch[3]+'<br><br>署名能让证词被核验，也会暴露两个人的身份。遮名后只保留事件。':'下一站　'+names13[order15[i+1]]+'　/　'+a.row[4],
   pair?['1　署名存证','2　遮名留声']:['带着决定去下一站　→'],n=>{
    if(pair)s.seals.push(n);
    s.step++;save();music.cue('spool');begin15()
   })
}
function verdict15(){
 const s=ledger15(),named=s.seals.filter(v=>v===0).length*2;
 const record=s.seals.map((v,i)=>'<div><b>'+chapters15[i][0]+'</b>　'+[receipt15(2*i),receipt15(2*i+1)].map(r=>(v?'匿名':r.name)+' · '+r.choice).join('　/　')+'</div>').join('');
 if(s.verdict===-1)return card15('归档台　/　12 份证言','第十三个签名','衡问，未答复的人同意公开吗？<br>你不能替他们回答。你能决定的，是谁为这份记录负责。',record,['1　凛签名，公开记录','2　封存，等本人答复'],n=>{s.verdict=n;save();verdict15()});
 const broadcast=s.verdict===0;
 const tail=named===0?'没有一个名字留在公开栏。孩子凭票背的太阳认出了自己的母亲。':named===12?'十二个名字都能被查到。第二天，有人在名单上发现了搜查队留下的折角。':'有人能凭名字认领那一夜，也有人只能凭一小段喘息找到亲人。';
 const scope=card15('尾声　/　署名 '+named+'　·　遮名 '+(12-named),broadcast?'签名的人':'把这一格空着',broadcast?'凛在第十三格写下 K-07。那一格原本印着“全体同意”。她把它划掉，改成“由我决定公开”。<br>'+tail:'凛拔掉自动签收器，把回信地址改成了车站。第一封回信没有署名，里面只有一张画了太阳的车票。<br>这一次，衡等到天亮也没有替谁填完那一格。',record,['回到章节磁带','重选归档方式'],n=>{if(n){s.verdict=-1;save();verdict15()}else exit15()});
 establishing15(scope,3,true)
}
function dossier15(id){
 const s=ledger15(),i=s.step,read=s.records.map((_,k)=>receipt15(k)).map((r,k)=>'<div>'+pad(k+1)+'　'+(s.seals[k>>1]?'匿名':r.name)+'　/　'+r.choice+'</div>').join('');
 card15('主线　/　'+pad(i+1)+' · 12',chapters15[i>>1][0],found15(id)?clue13[id][1]:'先去调查「'+clue13[id][0]+'」。按 Q 自动靠近下一处目标。',read||'还没有签名。', ['继续现场','回到磁带台'],n=>n?exit15():openWalk13(id),()=>openWalk13(id))
}
