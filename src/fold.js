'use strict';
const scenes8=[
 {name:'白桦街',code:'BIRCH WALK',stamp:8,ink:'#a2eee0',bg:'atriumEcho',date:'2057.11.02',
  words:['玻璃房','半张票','代班人'],gift:'磁吸书签',benefit:'今后翻页时，接片器会自动跟随碎片。',ask:'玻璃房的另一半车票交给了谁？',options:['植树节的获奖者','来替她值班的人','剪票机的检修员'],ans:1,
  result:'半张票合上，背面印着同一片叶脉。凛按住那道接缝，五十七年前的托儿室亮了起来。一整夜，九名孩子在这里睡觉，登记簿的出勤栏却只有一个名字。'},
 {name:'渡线码头',code:'FERRY EXCHANGE',stamp:2,ink:'#ffc285',bg:'rainEcho',date:'2061.09.03',
  words:['零点表','回程船','湿床单'],gift:'长波线圈',benefit:'城区扫描的标记时间从六秒延长到十二秒。',ask:'渡口不用电也能发出哪种求援信号？',options:['把床单挂在栈桥上','把零点表交给船长','熄灭所有舷灯'],ans:0,
  result:'白布在空中连成一条线。苔藓沿这条线重新计算最短航程，发现当时有条船逆着人群去了医院。它回来的时候，吃水线只多了三寸。凛在甲板底下找到一只装着呼吸器的小木箱。'},
 {name:'山顶天线',code:'RELAY RIDGE',stamp:6,ink:'#d5bcff',bg:'vaultEcho',date:'2061.09.04',
  words:['空载','三短声','人工复核'],gift:'留白磁头',benefit:'开启最后一盘录音，可以为街区写下新的落款。',ask:'发报员怎样把求救藏进故障报告？',options:['让市区所有的钟慢一秒','关闭医院的应急电台','在空载段敲出三短声'],ans:2,
  result:'三声过后，接收机吐出一张窄纸。上面记录了一个请求和两次人工复核。最后的签名只有一截，笔尖被什么东西拽离纸面。凛认得那股力道。她当年正用这只手把门托起来。'}
];
const title8=(top,title,tail='返回现场',a='exit')=>'<header class="fHead"><div><small>'+top+'</small><h2>'+title+'</h2></div>'+btn8(a,tail+'　×')+'</header>';
const label8=(s)=>'<span class="aIcon">'+stamp8(s)+'</span>';
function route8(active){
 const f=folio8(),open=Math.min(f.cleared.length,2);
 let i=active??open;
 const root=panel8('fNet',title8('AT / 02　　 CARBON COPY','复写街区')+
 '<div id="fMap"><canvas id="fTopo"></canvas><div class="fBase">'+stamp8(0)+'<span>七号中继台</span><small>K–07　/　2118</small></div><div id="fPins"></div><canvas id="fUser" width="168" height="168"></canvas></div>'+
 '<div class="fStats"><small>总夹页　 /　'+pad(f.pages.length)+' ・ 36</small><span>复写密钥　'+f.cleared.length+' / 3</span></div>'+
 '<article id="fTarget"></article><footer class="fTicker">'+btn8('deck',stamp8(5)+' 磁带台')+'<span>夜班广播　／　'+(f.ending>=0?['已留下姓名，等待家属来信。','接收口述记录，每个人都有撤回的权利。'][f.ending]:f.cleared.length===3?'天线正在等待你的落款。':'散页携带旧日坐标。翻过三页，把碎片接回同一条街。')+'</span>'+btn8('shelf','遗物夹页　'+f.pages.filter(p=>p<27).length+' / 27　↗')+'</footer>',handle,k=>{
  if(k==='escape')quit8();
  if(['arrowleft','a'].includes(k))choose((i+2)%3);
  if(['arrowright','d'].includes(k))choose((i+1)%3);
  if(['e','enter',' '].includes(k))$('fTarget').querySelector('button')?.click()
 });
 $('fPins').innerHTML=scenes8.map(({name,code,stamp},k)=>btn8('node',label8(stamp)+'<span>'+name+'<small>'+code+'</small></span><b>'+(k>open?icon('lock',16):f.cleared.includes(k)?'✓':pageCount8(k+9)+'/3')+'</b>',k,'fPin '+(k>open?'locked':''))).join('')+
 items.map((o,k)=>btn8('item',label8(has(k)?9:5)+'<span>'+(has(k)?o.name:'未收录')+'<small>'+pad(k+1)+' / '+pageCount8(k)+' · 3</small></span>',k,'fPin relic8 '+(has(k)?'':'locked'))).join('');
 $('fUser').getContext('2d').drawImage($('face'),0,0);
 function handle(a,k){
  music.cue('tap');
  if(a==='exit')quit8();
  if(a==='deck')openDeck(1);
  if(a==='shelf')shelf8();
  if(a==='item')has(k)?volume8(k):shelf8(k);
  if(a==='node')choose(k);
  if(a==='leaf')volume8(9+i);
  if(a==='street')street8(i);
  if(a==='roll')roll8(i);

  if(a==='ending')ending8();
  if(a==='guide')choose(open)
 }
 function choose(k){
  i=k;const s=scenes8[i],j=i+9,done=f.cleared.includes(i),unlocked=i<=open,found=pageCount8(j);
  archive8.style.setProperty('--a',s.ink);
  archive8.querySelectorAll('.fPin').forEach((b,n)=>b.classList.toggle('focus',n===i));
  $('fTarget').innerHTML='<small>0'+(i+1)+' ／ '+s.date+'　·　'+(done?'已复原':unlocked?'调查中':'未接通')+'</small><h2>'+s.name+'</h2><p>'+
   (done?s.gift+'　·　'+s.benefit:!unlocked?'完成「'+scenes8[i-1].name+'」的复写后接通。':found<3?'翻页接住碎片，取得街区的完整坐标。':f.codes[i]===3?'已取得两道印记。进入旧网页，滚动粘起关键证词。':'在立体街道与平面图纸之间切换，拾取两道印记。')+'</p><div>'+
   (!unlocked?btn8('guide','定位当前街区　→'):((done&&i===2?btn8('ending',f.ending<0?'为街区落款':'重听录音'):done?btn8('node','下一街区 →',i+1):'')+
   (found===3&&f.codes[i]===3?btn8('roll',done?'重玩粘词':'滚动粘词　→'):'')+
   (found===3?btn8('street',f.codes[i]?'回到街景':'进入街景　→'):'')+btn8('leaf',(found===3?'重读':'翻阅')+'夹页　'+found+'/3')))+'</div>';
  layout()
 }
 function layout(){
  const cv=$('fTopo'),w=cv.clientWidth,h=cv.clientHeight;
  cv.width=w*1.5;cv.height=h*1.5;const c=cv.getContext('2d');c.scale(1.5,1.5);
  for(let k=-40;k<46;k++){
   c.beginPath();for(let j=0;j<=150;j++){
    const a=j/150*Math.PI*2,r=1+k*.023+.09*Math.sin(a*5+k*.09)+.05*Math.sin(9*a-k*.24)+.026*Math.cos(25*a-2*k)+.01*Math.sin(44*a);
    c.lineTo(w*(.42+.45*r*Math.cos(a)),h*(.48+.6*r*Math.sin(a)))
   }c.strokeStyle=k%5?'#c3cad00c':'#c3cad017';c.stroke()
  }
  const narrow=innerWidth<=820||innerHeight<=485;
  const xy=narrow?[[.26,.24],[.72,.36],[.3,.62]]:[[.185,.26],[.66,.193],[.386,.76],[.07,.49],[.285,.09],[.374,.307],[.51,.084],[.855,.268],[.79,.466],[.115,.73],[.55,.55],[.19,.91]];
  const pins=$('fPins').children;
  const [ox,oy]=narrow?[.445,.425]:[.45,.473];
  const core=archive8.querySelector('.fBase');core.style.left=ox*100+'%';core.style.top=oy*100+'%';
  for(const [k,b] of [...pins].entries()){
    b.hidden=!xy[k];if(!xy[k])continue;
    const [x,y]=xy[k];b.style.left=x*100+'%';b.style.top=y*100+'%';
    if(k===open){const user=$('fUser');user.style.left=(narrow?x*w+28:x*w-70)+'px';user.style.top=(narrow?y*h-42:y*h-69)+'px'}
    const [px,py]=k<3?[ox,oy]:xy[Math.floor(k/3)-1];
    c.beginPath();c.moveTo(x*w,y*h);c.lineTo(px*w,py*h);
    c.strokeStyle=k===i?scenes8[i].ink:k<3?'#eee8':'#d7d9de56';c.lineWidth=k===i?2:1;c.stroke();
    for(const t of [.25,.72]){c.fillStyle=c.strokeStyle;c.fillRect(mix(x,px,t)*w-2,mix(y,py,t)*h-2,4,4)}
  }
 }
 root.add(window,'resize',layout);choose(i)
}
function shelf8(focus=0){
 const f=folio8();
 const body=title8('RELIC INDEX　/　09','遗物夹页','街区图','map')+'<div id="shelf8"><div class="gifts8">'+scenes8.map((s,j)=>btn8('gift',stamp8(s.stamp)+(f.cleared.includes(j)?s.gift:'未取得'),j,f.cleared.includes(j)?'earned':'')).join('')+'</div>'+items.map(({name,zone},j)=>btn8('item',(has(j)?card(j):icon('lock',22))+'<b>'+name+'</b><span>'+areas[zone].name+'　'+pageCount8(j)+'/3</span>',j,has(j)?'owned':'')).join('')+'</div><div id="shelfNote"></div>';
 panel8('fShelf',body,(a,i)=>{
  if(a==='map')route8();else if(a==='gift'){
   const s=scenes8[i];
   $('shelfNote').innerHTML=(f.cleared.includes(i)?s.gift+'　·　'+s.benefit:'完成「'+s.name+'」取得'+s.gift+'。')+btn8('section','查看街区　↗',i)
  }else if(a==='section')route8(i);
  else if(a==='locate'){quit8();cmd('locate',i)}
  else if(has(i))volume8(i);else note(i)
 },k=>{if(k==='escape')route8()});
 function note(j){$('shelfNote').innerHTML=has(j)?'点选遗物，翻开它的三张夹页。':items[j].name+'　·　'+(carried()?'请先完成或退回信件。':allowed(items[j].zone)?btn8('locate','前往'+areas[items[j].zone]+'调查 →',j):'完成前序推理后前往'+areas[items[j].zone])}
 note(focus)
}
function ending8(){
 const f=folio8();
 const endings=[
 '凛写下十二个名字，在每个名字后面留了足够长的一条线。凌晨三点，电台接到第一通更正。一个老太太说，第三行那个人爱写连笔，名字末尾是棠，唐下面还有棵树。她是我姐姐。我听说你们在找她。凛把那棵树补了上去。第二天，白桦街上多了一个可以改错的邮筒。有人把旧工时单投进去，取出来的是一封迟到了五十七年的家信。',
 '凛把磁头往回推了一格，让所有声音都从呼吸开始。第一个走进录音室的人默坐了很久，最后说，今天我只想来听一听。凛替他擦掉空白带上的编号。门外的长椅陆续坐满了人。他们约定，每周留一个夜晚，谁都可以来撤回一句说过的话。衡也申请了一个时段。那天，它把“无人在场”改成了“我没听见”。'
 ];
 panel8('fRecord',title8('LAST TRANSMISSION　/　2118','天线的另一端','街区图','map')+
 '<article>'+stamp8(5)+'<small>AT　07　／　B 面</small><h2>'+['墙上的一棵树','每周四的空白带'][f.ending]+'</h2><p>'+endings[f.ending]+'</p>'+btn8('map','返回复写街区')+'</article>',act,key);
 function key(k){if(k==='escape')route8(2)}
 function act(a,i){if(a==='map')return route8(2);if(f.ending<0){f.ending=i;save();music.cue('find');ending8()}}
 if(f.ending<0)archive8.querySelector('article').innerHTML=stamp8(5)+'<small>AT　07　／　B 面</small><h2>谁能修改这份记录？</h2><p>苔藓把三份底稿复制到一盘空带上。这里面有从未登记过的照看，有船工的私航，还有机器替人按下的手印。把它们挂上墙，家属也许能认出这些名字。把磁带交还当事人，他们就能决定自己愿意留下多少。</p>'+btn8('choose','落款，接受家属更正',0)+btn8('choose','交还，保留撤回的权利',1)
}

// Each sheet has one unique bit of testimony. A missed scrap returns on the next pass.
function volume8(id,selected){
 if(id<9&&!has(id))return;
 const f=folio8(),story=witness8[id],s=scenes8[id<9?Math.floor(id/3):id-9],base=id*3;
 const done=j=>f.pages.includes(base+j);
 const j=selected??Math.max(0,[0,1,2].findIndex(n=>!done(n)));
 const name=(id<9?items[id].name:s.name),key=id<9?['atrium','rain','vault'][items[id].zone]:s.bg;
 let fall=false,elapsed=0,x=.5,caught=done(j),tx=.5,interview=false,down=null;
 const low=gentleMotion()||!state.fx;
 const back=()=>id<9?shelf8(id):route8(id-9);
 const ctx=panel8('fBook',title8('FIELD NOTES　/　'+pad(id+1)+'　 ·　 '+(id<9?areas[items[id].zone].memo:s.date),name,id<9?'遗物索引':'街区图','back')+
 '<div id="fPress"><div id="paperPile">'+[3,2,1,0].map(n=>'<div class="sheet8" style="--n:'+n+'"><div class="print8">AFTERTRACE　/　'+pad(j+1)+'　　'+story[j][0]+'<b>七号线</b></div><div>'+[0,1,2].map(k=>'<canvas width="392" height="196"></canvas>').join('')+'</div></div>').join('')+'</div>'+
 '<canvas id="scraps"></canvas></div><article id="fRead"><nav>'+[0,1,2].map(n=>btn8('select',pad(n+1)+(done(n)?' ✓':''),n,j===n?'current':'')).join('')+'</nav><div id="fWords"></div></article>',act,k=>{
  if(k==='escape')back();
  if(['e','enter',' '].includes(k))primary();
  if(['arrowleft','a','arrowright','d'].includes(k))move(['arrowleft','a'].includes(k)?-.12:.12)
 });
 archive8.style.setProperty('--a',s.ink);
 const cv=$('scraps'),paper=$('paperPile'),c=cv.getContext('2d');
 const images=[key,s.bg,id<9?'objects':'past1','portraits','past2'];
 function draw(){
  for(const [n,node] of [...paper.querySelectorAll('canvas')].entries()){
   let im=img[images[(n+j+id)%images.length]]||img[region().bg]||img.objects;
   const g=node.getContext('2d'),w=im.width,h=im.height;
   g.fillStyle='#d8d2c4';g.fillRect(0,0,392,196);
   let r=Math.min(w/2,h)*(.41+.46*((n+1)%3)/2);
   const u=(n*17+id*7+j*3)%13/13,v=(n*13+j*8)%23/23;
   if(im===img.objects){const o=id<9?id:j;g.drawImage(im,w*(o%3)/3,h*Math.floor(o/3)/3,w/3,h/3,91,-10,216,216)}
   else g.drawImage(im,(w-2*r)*u,(h-r)*v,2*r,r,0,0,392,196);
   if(n%3===0){g.fillStyle='#fff';g.fillRect(8,8,182,44);g.fillStyle='#181817';g.font='20px Microsoft YaHei';g.fillText(story[(j+n/3)%3][0],17,38,160)}
  }
 }
 draw();for(const k of images)if(!img[k])loadImage(k).then(()=>{if(cv.isConnected)draw()}).catch(()=>{});
 function words(){
  const [title,body]=story[j],last=pageCount8(id)===3;
  $('fWords').innerHTML='<small>'+ (interview?'现场对话　/　苔藓':caught?'已归档　 /　'+pageCount8(id)+' OF 03':fall?'DATA FALL　／　接取中':'损坏的夹页　/　'+pad(j+1))+'</small><h2>'+(interview?name:title)+'</h2><p>'+
   (interview?testimony8[id]:caught?body:fall?'左右移动接片器，接住金色碎片。也可点碎片或按 E 吸附，错过会重新掉落。':'向上划动纸张或点「翻页」。当彩色画格掉落时，接住带有金色描边的那一块。')+
   '</p>'+btn8('primary',caught?last&&j===2?(id>=9?'进入街景 →':'返回遗物索引'):'下一页　→':fall?'吸附碎片　E':'翻页　↗')+(caught&&id>=9&&last&&j!==2?btn8('street','进入街景　→'):'')+(last?btn8('chat',interview?'重读夹页':'问苔藓'):'');
  if(caught){const b=$('fRead').querySelector('.current');b.textContent=pad(j+1)+' ✓'}
  $('fRead').scrollTop=0
 }
 function act(a,k){
  if(a==='chat'){interview=!interview;music.cue('tap');words();return}
  if(a==='back')back();if(a==='select')volume8(id,k);if(a==='primary')primary();if(a==='street')street8(id-9)
 }
 function primary(){
  if(caught){
   if(j===2&&pageCount8(id)===3)return id<9?back():street8(id-9);
   return volume8(id,j===2?[0,1,2].find(n=>!done(n)):j+1)
  }
  if(fall){tx=x;capture();return}
  fall=true;elapsed=0;music.cue('paper');words();
  if(!low){
   paper.lastElementChild.animate([{transform:'rotateX(0)'},{transform:'rotateX(-88deg) scaleY(.83)',offset:.61},{transform:'rotateX(-162deg)',opacity:0}],{fill:'forwards',duration:670,easing:'cubic-bezier(.38,0,.32,1)'});
  }
 }
 function capture(){
  if(caught||!fall)return;
  caught=true;fall=false;elapsed=0;
  if(!done(j))f.pages.push(base+j);
  save();music.cue('find');words();
  if(!low)$('fWords').animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:450})
 }
 function move(d){x=clamp(x+d,.08,.92)}
 function point(e){const b=cv.getBoundingClientRect();x=clamp((e.clientX-b.left)/b.width,.08,.92);return (e.clientY-b.top)/b.height}
 ctx.add(cv,'pointerdown',e=>{cv.setPointerCapture(e.pointerId);down=e.clientY;const y=point(e);
   if(fall&&Math.abs(x-tx)<.12&&Math.abs(y-dropY())<.16)capture()
 });
 ctx.add(cv,'pointermove',e=>{if(fall)point(e)});
 ctx.add(cv,'pointerup',e=>{if(!fall&&!caught&&down!=null&&(e.clientY-down< -14||Math.abs(e.clientY-down)<7))primary();down=null});
 ctx.add(cv,'wheel',()=>{if(!fall&&!caught)primary()},{passive:true});
 const dropY=()=>low?.69:.29+.78*(Math.max(0,elapsed-.48)%3.4/3.4);
 words();
 ctx.animate((t,dt)=>{
   elapsed+=dt;
   const w=cv.clientWidth,h=cv.clientHeight;
   if(!w||!h)return;
   if(cv.width!==Math.round(w*1.5)||cv.height!==Math.round(h*1.5)){cv.width=Math.round(w*1.5);cv.height=Math.round(h*1.5);c.scale(1.5,1.5)}
   c.clearRect(0,0,w,h);
   const im=img[key]||img.objects;const q=low?1:fall?clamp(elapsed*2,0,1):1;
   for(let n=0;n<66;n++){
    const u=(n*47%67)/67,v=(n*91%53)/53,sz=w*(.024+v*.057);
    const yy=fall&&!low?(v+elapsed*(.17+u*.36))%1:v*v*(1-Math.abs(u-.5)*1.2);
    const px=w*(.086+.828*u),py=h*(.295+.67*yy);
    c.globalAlpha=(1-yy*.69)*q;c.fillStyle=n%2?'#161617':'#c49964';
    if(n%4)c.drawImage(im,u*im.width*.78,v*im.height*.7,im.width*.147,im.height*.26,px,py,sz,sz*(.8+v));
    else c.fillRect(px,py,sz*.58,sz)
   }
   c.globalAlpha=1;
   if(!fall)return;
   const y=dropY();tx=.21+.28*((id+j)%3)+(low?0:.084*Math.sin(elapsed*1.84));
   if(f.cleared.includes(0))x=tx;
   const a=tx*w,b=y*h,r=Math.min(w*.082,h*.081);
   c.fillStyle='#0a1825';c.shadowColor='#ffab16';c.shadowBlur=23;c.fillRect(a-r,b-r,2*r,2*r);c.shadowBlur=0;
   c.strokeStyle='#ffc332';c.lineWidth=4;c.strokeRect(a-r,b-r,2*r,2*r);
   c.font='bold '+Math.floor(r*.78)+'px monospace';c.fillStyle='#ffe683';c.textAlign='center';c.fillText('0'+(j+1),a,b+.27*r);
   c.fillStyle='#142130';c.fillRect((x-.119)*w,.878*h,.238*w,14);c.fillStyle='#f4af2a';c.fillRect((x-.1)*w,.876*h,.2*w,6);
   if((low?elapsed>1:y>.817&&y<.946)&&Math.abs(x-tx)<.138)capture()
 })
}
