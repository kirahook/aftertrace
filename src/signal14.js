'use strict';
// A station's two relay switches affect overlapping sections of an eight-bit message.
// The receiver only commits acknowledged, complete messages. Draft edits stay in the panel.
const channels14=[
 {code:0b11001001,offset:3,noise:2,title:'车顶还在响',note:'报务员把扳手抵在车顶。我把钳子挪开，听见她敲了自己的工号。'},
 {code:0b10110010,offset:1,noise:0,title:'空白的十一分钟',note:'姐姐说，等信号回来再松手。她不知道，这句话我已经等了五十七年。'},
 {code:0b01110010,offset:6,noise:3,title:'低处的刻度',note:'水尺最底下那道刻痕是我加的。躺在担架上的人，也得看得见水到了哪儿。'},
 {code:0b11010010,offset:2,noise:1,title:'留一口气',note:'我拔下空床的管子，接到隔壁。护士在交班簿上替我留了一格，等我回来签名。'}
];
const hasSignal14=i=>i>=0&&i<4&&!!(state.signal14&(1<<i));
const signalCount14=()=>channels14.filter((_,i)=>hasSignal14(i)).length;
const route14=()=>signalCount14()===4&&[1,2].includes(state.route14)?state.route14:0;
const routeNotes14=[
 '四声回执都到了。温栀把那卷空磁带翻过来，在背面写下了四个名字。',
 '温栀关掉了内线。四个站台的救援灯依次亮起。最后一盏下面，留着给凛充电的插座。',
 '备用电全给了内线。第五声从听筒里传来，又轻又短。那是温栀第一次向他们报出自己的名字。'
];
function signalReport14(){
 const count=signalCount14();
 return count?[[ '温栀 · 夜班回线',count===4?routeNotes14[route14()]:'温栀在天亮前收到了'+count+'段回话。其余频道还在监听。' ]]:[]
}
function decode14(c,phase,mask){
 const shift=(c.offset+phase)&7;
 const bits=((c.code<<shift)|(c.code>>>(8-shift)))&255;
 const noise=c.noise^mask;
 return bits^(noise&1?0xf0:0)^(noise&2?0x3c:0)
}
function signal14(index=1,back=()=>openDeck()){
 const order=[1,0,3,2],drafts=channels14.map(()=>({phase:0,mask:0}));
 const body=`<div class="desk14">
  <aside><button class="zoom14" type="button" hidden>全身</button><button hidden type="button" class="art14">查看原画</button><button hidden type="button" class="demo14">演示交接</button><img src="assets/wenzhi14.webp" alt="温栀，铁路应急通信工程师"><div class="id14"><small>RELAY　/　W–05</small><h2>温栀</h2>应急通信工程师</div></aside>
  <section><header><small>AFTERTRACE　 /　 FM 07</small>${btn8('exit','返回　Esc')}</header>
  <h1>夜班回线</h1><nav>${order.map((j,i)=>btn8('station',rescue13[j].name,j)).join('')}</nav>
  <div class="readout14"><b id="call14"></b><span id="count14"></span></div>
  <div class="scope14"><div id="ref14"></div><div id="out14"></div></div>
  <div id="message14" role="status"></div>
  <div class="keys14">${btn8('turn','←　左移',-1)+btn8('turn','右移　→',1)+btn8('mask','A　反转 1–4',1)+btn8('mask','B　反转 3–6',2)}</div>
  <div class="route14" hidden><span id="routeNote14"></span><div>${btn8('route','A　救援灯 · 补能',1)+btn8('route','B　内线 · 通话',2)}</div></div>
  <footer>${btn8('reset','复位')+btn8('clue','提示　Q')+btn8('send','回传　E',0,'ack14')}</footer>
  </section></div>`;
 const view={pose:'receive',power:0};
 const scope=panel8('signal14',body,action,key=>{
   if(key==='escape')return back();
   if(/^[1-4]$/.test(key))return action('station',order[+key-1]);
   if(key==='arrowleft'||key==='arrowright')action('turn',key==='arrowleft'?-1:1);
   if(key==='a'||key==='b')action(signalCount14()===4?'route':'mask',key==='a'?1:2);
   if(key==='f')action('call');
   if(key==='q')action('clue');
   if(key==='e'||key==='enter')action('send')
 });
 wen14(scope,view);
 scope.end(()=>music.hush17());
 const buttons=[...archive8.querySelectorAll('[data-a=station]')];
 function row(label,bits,err){
  return '<label>'+label+'</label>'+Array.from({length:8},(_,i)=>{
   const b=128>>i;
   return '<i class="'+(bits&b?'hi ':'')+(err&b?'bad':'')+'"><em>'+(bits&b?'1':'0')+'</em></i>'
  }).join('')
 }
 function paint(msg=''){
  if(msg.includes('温栀'))music.speak17(28,msg.split('“')[1].split('”')[0],archive8);
  const c=channels14[index],d=drafts[index],done=hasSignal14(index),a=rescue13[index];
  const value=done?c.code:decode14(c,d.phase,d.mask),error=value^c.code;
  view.preview=0;view.pose=done?'pass':'receive';view.power=1-error.toString(2).replace(/0/g,'').length/8;
  archive8.querySelector('.demo14').textContent=done?'演示收听':'演示交接';
  buttons.forEach(b=>{const j=+b.dataset.i;b.setAttribute('aria-pressed',j===index);b.textContent=(hasSignal14(j)?'✓ ':'')+rescue13[j].name});
  $('call14').textContent=fullName13(a.id)+'　/　'+c.title;
  $('count14').textContent=signalCount14()+' / 4';
  $('ref14').innerHTML=row('原声',c.code,0);
  $('out14').innerHTML=row('回波',value,error);
  $('message14').textContent=done?a.name+'　“'+c.note+'”　'+(signalCount14()===4?'四路已归档。':'')+'已取得本站开闸口令。':msg||(error?'移动下排，让两排数字相同。橙色表示错位。A、B 会翻转指定区间的数字。':'波形重合。回传给'+a.name+'，取回开闸口令。');
  archive8.querySelectorAll('.keys14 button,[data-a=reset],[data-a=clue]').forEach(b=>{b.disabled=done;if(b.dataset.a==='mask')b.setAttribute('aria-pressed',!!(d.mask&+b.dataset.i)&&!done)});
  const all=signalCount14()===4,route=route14(),panel=archive8.querySelector('.route14');
  archive8.querySelector('.keys14').hidden=all;
  panel.hidden=!all;
  const reset=archive8.querySelector('[data-a=reset]'),clue=archive8.querySelector('[data-a=clue],[data-a=call]');
  reset.hidden=all;clue.hidden=all&&route!==2;
  if(all){
   panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===route));
   $('routeNote14').textContent=['温栀　“备用电只够一条线。留给谁？”　可随时改接。','四处夜班现场可充满能量。可改接内线。','内线接通，可直接联系夜班员。可改接救援灯。'][route];
   if(route===2){clue.disabled=false;clue.textContent='联系'+a.name+'　F';clue.dataset.a='call'}
  }
  const send=archive8.querySelector('[data-a=send]');
  send.textContent=done?'下一频道　E':'回传　E';
  send.classList.toggle('matched',!error)
 }
 function action(act,n){
  if(act==='exit')return back();
  if(act==='station'){music.hush17();index=n;return paint()}
  if(act==='route'&&signalCount14()===4){
   state.route14=n;save();music.cue('portal');return paint()
  }
  if(act==='call'&&route14()===2)return meetCrew13(index,0,()=>signal14(index,back));
  if(hasSignal14(index)){
   if(act==='send'){
    music.hush17();let i=order.indexOf(index);
    for(let j=1;j<=4;j++){const next=order[(i+j)%4];if(!hasSignal14(next)||signalCount14()===4){index=next;break}}
    paint()
   }
   return
  }
  const c=channels14[index],d=drafts[index];
  if(act==='turn')d.phase=(d.phase+n)&7;
  if(act==='mask')d.mask^=n;
  if(act==='reset'){d.phase=0;d.mask=0}
  const error=decode14(c,d.phase,d.mask)^c.code;
  if(act==='clue'&&error){
   const mask=c.noise^d.mask,steps=(c.offset+d.phase)&7;
   return paint('温栀　“'+(mask?'先按一次 '+(mask&1?'A':'B')+' 消除干扰。':steps<=4?'往左移 '+steps+' 格。':'往右移 '+(8-steps)+' 格。')+'”')
  }
  if(act==='send'){
   if(error){music.cue('error');return paint('温栀　“还有 '+(error.toString(2).split('1').length-1)+' 位不一致。先别发，让我帮你听听。”　按 Q 获取提示。')}
   music.speak17(24+index,c.note,archive8);
   state.signal14=((state.signal14||0)|(1<<index))&15;
   save();music.cue('find');trace12('cloud')
  }
  paint()
 }
 paint()
}
