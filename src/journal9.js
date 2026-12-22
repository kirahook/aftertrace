'use strict';
// Each visitor owns a separate signal. Replays only read the decisions.
const primary9=(verb,text,i=0)=>btn8(verb,text+'　↗',i,'go9');
const art9=(key,offset='center')=>'<img class="still9" style="object-position:'+offset+'" alt="" src="'+source9(key)+'">';
const closeKeys9=(back,go)=>k=>{if(k==='escape')back();else if(['enter','e',' '].includes(k))go?.()};
function story9(code,title,text,id,back,image='well9'){
 const cast=id>=0, sheet=cast?'gesture':null;
 panel8('talk9',scene10({art:image,tag:code,detail:title,who:cast?name9(id):'凛',words:text,lead:!cast,shot:cast?2:1,
  sheet,id,actions:primary9('exit','收起'),cls:'speech9plus'}),back,closeKeys9(back,back));play10(archive8)
}
function person9(j,back,step=0){
 const a=night9(),[name,role,title,x,y]=people9[j],q=j-3,done=a.aid.includes(j),can=a.bags[q]>0;
 function act(cmd){
   if(cmd==='exit')return back();
   if(cmd==='more')return person9(j,back,1);
   if(cmd==='read')return flash9(j,back,true);
   if(!a.talk.includes(j))a.talk.push(j);
   a.pin=-1;
   if(cmd==='give'&&can&&!done){
    a.bags[q]--;a.aid.push(j);save();music.cue('find');
    return story9('委托完成　／　'+name,title,aid9[q].join('<br>'),j,back)
   }
   if(cmd==='mark'&&!done)a.pin=j;
   save();back()
 }
 const reply=done?'':!step?primary9('more','接着听'):j<3?a.answers[j]!=null?primary9('read','重听录音'):primary9('accept','接取访问权限'):can?primary9('give','交付'+supplies9[q][0]):primary9('mark','追踪'+supplies9[q][0]);
 panel8('talk9',witness10(j,step,done,reply+btn8('exit','返回现场')),act,closeKeys9(back));
 play10(archive8)
}
function tasks9(back){
 const a=night9();
 panel8('log9 roster10',art9('well9')+title9('CISTERN　／　13','值夜名册')+'<div class="list9">'+people9.map(([name,role,title],j)=>{
  const flag=j<3?a.answers[j]!=null?'已记录':a.fixed.includes(j)?'待回溯':a.talk.includes(j)?'终端已授权':'寻找值守人':a.aid.includes(j)?'已交付':(a.bags[j-3]?'交付 ':'需要 ')+supplies9[j-3][0]+'　× '+a.bags[j-3];
  return btn8('mark',portrait10((j<3?a.answers[j]!=null:a.aid.includes(j))?'gesture':'cistern',j)+'<div class="listCopy10"><small>0'+(1+j%3)+'F　'+role+'</small><h3>'+name+'　·　'+title+'</h3><span>'+flag+(a.pin===j?'　◇':'')+'</span></div>',j)
 }).join('')+'</div><footer>选择人物追踪委托。补给可从本层、城市及旧线检修道拾取。'+primary9('mark','追踪主线',-1)+'</footer>',(cmd,j)=>{
   if(cmd==='mark'){a.pin=j>=3&&!a.aid.includes(j)?j:-1;save()}
   back()
 },closeKeys9(back))
}
// A rotary patch board. Masks go clockwise from the north connector.
function circuit9(id,back){
 const a=night9(),n=id?4:3,count=n*n;
 const path=[[0,1,4,7,8],[4,0,1,5,9,10,6,7],[8,12,13,9,5,1,2,6,10,11]][id];
 const dir=d=>d===1?2:d===-1?8:d===n?4:1;
 const design=Array.from({length:count},(_,k)=>{
   const at=path.indexOf(k);
   return at<0?[5,3,9,12,6][(k*3+id)%5]:(at?dir(path[at-1]-k):8)|(at===path.length-1?2:dir(path[at+1]-k))
 });
 const fresh=()=>design.map((_,k)=>1+(k+Math.floor(k/n)+id)%3);
 let turns=a.links[id]||fresh(),live=false;
 const face=mask=>'<svg viewBox="0 0 100 100"><path d="'+[1,2,4,8].map((p,i)=>mask&p?'M50 50L'+['50 0','100 50','50 100','0 50'][i]:'').join(' ')+'" stroke="currentColor" stroke-width="13"/><circle cx="50" cy="50" r="15" fill="currentColor"/><circle cx="50" cy="50" r="6" fill="#fffbee"/></svg>';
 const m=panel8('patch9',title9('K–07　/　REMOTE PATCH　0'+(id+1),['泵控机','分诊电脑','发报机'][id])+
 '<section><article><small id="pulse9"></small><h1>PATCH<span>.</span><br>0'+(id+1)+'</h1><p>'+['恢复水压信号，听见第六十一下。','把脉搏从分诊台接回十三床。','把沉默频段接上短波发射器。'][id]+'</p><p>点击旋转贴片，让亮线从左边的输入端通往右边的接收端。</p><div class="acts9" id="switch9"></div></article>'+
 '<div id="matrix9" style="--n:'+n+';--start:'+(Math.floor(path[0]/n)+.5)/n*100+'%;--finish:'+(Math.floor(path.at(-1)/n)+.5)/n*100+'%">'+design.map((v,i)=>btn8('turn','<i>'+face(v)+'</i>',i,'','旋转贴片 '+(i+1))).join('')+'</div></section>',act,closeKeys9(back,()=>{if(live)act('next')}));
 const board=$('matrix9'),buttons=board.children;
 function masks(k){const t=turns[k]%4;return (design[k]<<t|design[k]>>(4-t))&15}
 function refreshBoard(){
   const active=new Set(masks(path[0])&8?[path[0]]:[]);
   for(const k of active)for(const d of [1,-1,n,-n]){
     const j=k+d;
     if(j<0||j>=count||(Math.abs(d)===1&&Math.floor(j/n)!==Math.floor(k/n)))continue;
     if(masks(k)&dir(d)&&masks(j)&dir(-d))active.add(j)
   }
   live=active.has(path.at(-1))&&!!(masks(path.at(-1))&2);
   design.forEach((v,k)=>{
     const b=buttons[k];b.classList.toggle('hot',active.has(k));b.firstChild.style.transform='rotate('+turns[k]*90+'deg)';
     b.setAttribute('aria-pressed',active.has(k));b.disabled=live
   });
   board.classList.toggle('sync',live);
   $('switch9').innerHTML=live?primary9('next','读出记忆'):btn8('reset','复位')+primary9('hint','校准一格');
   $('pulse9').textContent=live?'●　ONLINE　/　已解锁':'●　SIGNAL　/　'+pad(active.size)+' 接通';
   a.links[id]=turns;
   if(live&&!a.fixed.includes(id)){a.fixed.push(id);music.cue('find')}
   save()
 }
 function act(cmd,k){
  if(cmd==='exit')return back();
  if(live)return cmd==='next'?flash9(id,back):null;
  if(cmd==='reset')turns=fresh();
  if(cmd==='hint'){k=path.find(p=>masks(p)!==design[p]);if(k==null)return;turns[k]+=4-turns[k]%4}
  if(cmd==='turn')turns[k]++;
  music.chime(3+(k||0)%9);refreshBoard()
 }
 refreshBoard()
}
function flash9(id,back,replay=false,frame=0){
 const a=night9(),t=cuts9[id],read=replay||a.answers[id]!=null;
 const next=()=>{if(frame===3)return back();if(frame<2||a.answers[id]!=null){music.cue('spool');flash9(id,back,read,frame+1)}};
 const when=frame===1?t.insert:t.day+'　'+t.time;
 const pic=frame===0?'well9':frame===1?['pumpEcho','clinicEcho','past1'][id]:['pump','clinic','rainEcho'][id];
 const choices=frame<2?primary9('next',frame===0?'倒带':'回到当夜'):frame===3?primary9('next','合上录音'):read?primary9('next','当时的选择'):t.choices.map((s,k)=>primary9('answer',s,k)).join('');
 function act(cmd,k){
   if(cmd==='exit')return back();
   if(cmd==='answer'&&!read&&frame===2){a.answers[id]=k;save();music.cue('find')}
   next()
 }
 panel8('flash9 f'+frame,art9(pic,'50% '+[100,54,10][id]+'%')+title9((read?'重映':'回溯')+'　／　'+name9(id),t.title)+
  (frame===3?portrait10('reply',id,'flashCast10'):frame===0?portrait10('cistern',id,'flashCast10'):'')+'<strong class="time9">'+when+'<small>'+['事发当夜','◀◀　插叙','▶　回到现场','●　写入录音'][frame]+'</small></strong><article class="sub9">'+
 (frame===3?'<small>'+t.choices[a.answers[id]]+'</small><p>'+t.replies[a.answers[id]]+'</p>':'<p>'+t.lines[frame]+'</p>'+(frame===2?'<b>'+t.ask+'</b>':''))+
 '<div class="acts9">'+choices+'</div></article>',act,k=>{if(k==='escape')back();if(['e','enter',' '].includes(k)&&(frame!==2||read))next();if(frame===2&&!read&&['1','2'].includes(k))act('answer',+k-1)})
 film11(archive8,frame,archive8.querySelector('.sub9 p').textContent)
}
const endNames9=['公开失踪者名册','留一条匿名航道','两端同时应答'];
function epilogue9(){
 const a=night9();
 return ['闻婉在海岸读完了那份名单。第十九个名字念出来时，收音机里传来一句很轻的“我改姓了”。档案局第一次给失踪者留出了回信的位置。','靠近旧渡口的每一只船都能收到三声短哨。回来的乘客无需报出工号。陆芊的名字依然空着，渡船却年年以她的生日命名。','汪伯用淡水换来第二条船。许令带来改过的底册，闻婉守着没有断电的接收机。他们分开两个频段，一边读名字，另一边专门等人说“不想留下名字”。'][a.end]+'<br><br>'+['三结绳挂在展柜里。','诊所的水一直流到清晨。'][a.answers[0]]+['闻婉留下了车票。','闻婉留下了母亲的手印。'][a.answers[1]]+['片尾里可以听见井下所有人的名字。','沿着你发出的坐标，还有人找到了陆地。'][a.answers[2]]+'　／　'+a.aid.length+' 位协助者'
}
function finish9(back){
 const a=night9(),order=[];
 if(a.end>=0)return story9('十三号天井　／　尾声',endNames9[a.end],epilogue9(),5,back,'haven');
 if(a.answers.length<3)return story9('海岸接收台','频段缺失','请先接通各层终端。',-1,back);
 function draw(note='按事件发生的先后顺序接入录音，注意跨夜的日期。'){
  const done=order.length===3;
  panel8('log9 final9',title9('13　／　LAST BROADCAST','最后一次闭台')+'<article><p>'+note+'</p><div class="order9">'+
  (done?order:[0,1,2]).map(j=>btn8('order',face9(j)+'<div><small>'+cuts9[j].day+'　'+cuts9[j].time+'</small><h3>'+cuts9[j].title+'</h3>'+(order.includes(j)?'● 0'+(order.indexOf(j)+1):'＋')+'</div>',j)).join('')+'</div>'+
  (done?'<p>广播能永久写入一份记录。'+(a.aid.length<3?'三位居民全部得到帮助后可开启双频。':'两条频段都已上线。')+'</p><div class="acts9">'+endNames9.slice(0,a.aid.length===3?3:2).map((s,j)=>primary9('send',s,j)).join('')+'</div>':btn8('clear','清空排序'))+'</article>',(cmd,j)=>{
    if(cmd==='exit')return back();
    if(cmd==='send'&&done){a.end=j;save();music.cue('find');return finish9(back)}
    if(cmd==='clear')order.length=0;
    if(cmd==='order'&&!order.includes(j)){music.chime(order.length*4);order.push(j)}
    if(order.length===3&&order.join()!=='2,1,0'){order.length=0;return draw('顺序不对。先找午夜之前的呼救，再看诊所和水泵的时间。')}
    draw()
  },closeKeys9(back))
 }
 draw()
}

// Contact sheet, shared across play sessions. The projection is read-only.
function gallery9(back=home9,selected=0){
 const a=night9(),rolls=[];
 const add=(art,title,group,known,body,unlock,person=-1)=>rolls.push({art,title,group,known,body,unlock,person});
 add('atrium','醒来的那一天','序章　／　2118.04.17',true,'凛第一次睁眼时，苔藓正用一根断掉的天线在灰里写字。它写了个“人”，又在旁边画了一个空圈。<br>“这是我们今天要找的东西。”<br>站外空空荡荡，只有一条蓝色的维修线，沿着轨道一直铺到很远。');
 cuts9.forEach((t,i)=>add(['pump','clinic','rain'][i],t.title,'十三号天井　／　'+t.day+'　'+t.time,a.answers[i]!=null,()=>flash9(i,again,true),'在天井的第 '+(i+1)+' 层接通终端，完成一次回溯。',i));
 add('haven','海岸接收台','十三号天井　／　闭台',a.end>=0,()=>finish9(again),'到屋顶把三段记忆按时间顺序接起来。');
 people9.slice(3).forEach(([name,role,title,x],i)=>add(['pumpEcho','vaultEcho','havenHigh'][i],title,role+'　／　'+name,a.aid.includes(i+3),x+'<br>'+aid9[i].join('<br>')+(repaired9(i)?'<br><br>'+fixes9[i][2]:''),'为'+name+'送去'+supplies9[i][0]+'。',i+3));
 areas.slice(0,3).forEach((r,i)=>add(['past1','past2','vault'][i],r.title,'城市　／　'+r.name,watched(i),(r.lines||[]).map(l=>l.join('　')).join('<br>')+(done(i)?'<br>'+r.result:r.summary),'在'+r.name+'回收记忆。'));
 add('reunion','发信台的回音','城市　／　结局',state.ending>=0,endings[state.ending]?.slice(1).join('<br>'),'完成三次推理并在档案库发信。');
 railStops.forEach((r,i)=>add(r.art,sideStories9[i][0],'旧线　／　'+r.name,a.up.includes(i),sideStories9[i][1],'在'+r.name+'登上检修道的信号梁。'));
 cityCache9.forEach((s,i)=>add(areas[i].bg+'High',s[3],'城中拾物　／　'+areas[i].name,a.picked.includes('c'+i),s[4],'在'+areas[i].name+'寻找带黄条的补给箱。'));
 const N=rolls.length,idx=t=>((Math.round(t)%N)+N)%N;
 let cur=selected,goal=cur,last=-1,auto=false,start=null,pitch=1,stamp=0;
 const again=()=>gallery9(back,idx(cur));
 function act(key){
   if(key==='exit')return back();
   if(key==='play'){auto=!auto;$('cycle9').textContent=auto?'Ⅱ　暂停':'▷　自动放映';return}
   if(auto)act('play');
   if(key==='prev'||key==='next'){goal=Math.round(goal)+(key==='prev'?-1:1);music.cue('spool')}
   if(key==='read'){
    const r=rolls[idx(cur)];if(!r.known)return;
    if(typeof r.body==='function')return r.body();
    story9(r.group,r.title,r.body,r.person,again,r.art)
   }
 }
 const m=panel8('gallery9','<div class="screen9">'+title9('AFTERTRACE　　 ●　 '+pad(rolls.filter(o=>o.known).length)+' / '+N,'记忆放映室')+
 '<canvas id="reel9" aria-label="左右拖动切换画面"></canvas><div class="rack9">'+btn8('prev','←',0,'','上一幅')+btn8('next','→',0,'','下一幅')+'<button id="cycle9" data-a="play">▷　自动放映</button></div><article id="caption9"></article><div id="ticks9"></div></div>',act,k=>{
   act(({escape:'exit',p:'exit',arrowright:'next',arrowleft:'prev',d:'next',a:'prev',enter:'read',e:'read',' ':'play'})[k])
 });
 const canvas=$('reel9'),c=canvas.getContext('2d');let previousKey='';
 const images=new Map(),strip=document.createElement('canvas');strip.width=780;strip.height=488;
 const cache=new Map();
 function tile(i){
   if(cache.has(i))return cache.get(i);
   const r=rolls[i],pic=img[r.art]||images.get(r.art);
   if(!pic){const im=new Image();images.set(r.art,im);im.src=source9(r.art);return}
   if(!pic.naturalWidth)return;
   const f=strip.cloneNode(),g=f.getContext('2d');
   g.fillStyle='#1b1a1d';g.fillRect(0,0,780,488);g.fillStyle='#fff';
   for(let j=0;j<24;j++)for(let k of [6,464])g.fillRect(9+32*j,k,20,16);
   g.save();if(!r.known)g.filter='saturate(0.18) brightness(.52)';
   const fit=Math.max(760/pic.width,422/pic.height),ww=pic.width*fit,hh=pic.height*fit;
   g.beginPath();g.rect(10,32,760,422);g.clip();g.drawImage(pic,(780-ww)/2,(488-hh)/2,ww,hh);g.restore();
   if(r.person>=0&&r.known){
    g.save();g.translate(595,277);g.rotate(-.087);g.fillStyle='white';g.fillRect(-8,-8,165,172);
    g.drawImage(img.reply10||img.people9,r.person%3*512,Math.floor(r.person/3)*512,512,512,0,0,149,149);g.restore()
   }
   g.fillStyle=r.known?'#234cff':'#eeefec';g.fillRect(10,32,111,60);g.fillStyle=r.known?'white':'#171819';g.font='bold 32px monospace';g.fillText(pad(i+1)+' A',24,73);
   cache.set(i,f);return f
 }
 m.add(canvas,'pointerdown',e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,cur];if(auto)act('play')});
 m.add(canvas,'pointermove',e=>{if(start)cur=goal=start[1]+(start[0]-e.clientX)/pitch});
 m.add(canvas,'pointerup',e=>{
  if(!start)return;
  const dx=e.clientX-start[0];start=null;
  if(Math.abs(dx)<6){
   const dir=(e.clientX-innerWidth/2)/pitch;
   if(Math.abs(dir)<.48)return act('read');goal=Math.round(cur)+Math.sign(dir)
  }else goal=Math.round(cur-Math.sign(dx)*.26)
 });
 m.add(canvas,'pointercancel',()=>{start=null;goal=Math.round(cur)});
 m.add(canvas,'wheel',e=>{if(e.timeStamp-stamp>240){stamp=e.timeStamp;act(e.deltaY+e.deltaX>0?'next':'prev')}});
 m.animate((t,dt)=>{
   if(auto)goal+=dt*.26;
   cur=mix(cur,goal,gentleMotion()?1:1-Math.exp(-dt*10));
   const index=idx(cur),r=rolls[index];
   if(index!==last){
    last=index;
    $('caption9').innerHTML='<div><small>'+r.group+'</small><h2>'+r.title+'</h2><p>'+(r.known?'已收录　·　拖动胶片或按 ← →':r.unlock)+'</p></div>'+(r.known?primary9('read','剧情回顾'):'<b>未解锁</b>');
    $('ticks9').innerHTML=rolls.map((r,i)=>'<i class="'+(i===index?'now':r.known?'seen':'')+'"></i>').join('')
   }
   const w=canvas.clientWidth,h=canvas.clientHeight,res=Math.min(1.75,devicePixelRatio);
   const key=[cur.toFixed(4),w,h,res].join();
   if(previousKey===key)return;
   previousKey=key;
   if(canvas.width!==Math.round(w*res)||canvas.height!==Math.round(h*res)){canvas.width=Math.round(w*res);canvas.height=Math.round(h*res)}
   c.setTransform(res,0,0,res,0,0);c.clearRect(0,0,w,h);
   pitch=Math.min(w*(w<620?.77:.47),h*.975);
   const size=pitch*.625,bend=pitch*.63,R=pitch*.124;
   c.translate(w/2,h*(w<620?.5:.415));c.rotate(-Math.min(.096,h/w*.21));
   for(const s of [-1,1]){
     const x=s*(bend+R*.7);
     const g=c.createLinearGradient(x-R,0,x+R,0);
     ['#272931','#85858d','#fafaff','#bfc1cc','#63656e','#31323e','#dad9df','#525460'].forEach((v,j)=>g.addColorStop(j/7,v));
     c.fillStyle=g;c.shadowBlur=18;c.shadowColor='#0a258b50';c.fillRect(x-R,-size*.625,R*2,size*1.25);c.shadowBlur=0;
     for(const y of [-1,1]){
      c.beginPath();c.ellipse(x,size*.62*y,R,R*.31,0,0,Math.PI*2);c.fill();c.strokeStyle='#f2f2f6';c.stroke();
      c.fillStyle='#333441';c.beginPath();c.ellipse(x,size*.62*y,R*.27,R*.095,0,0,Math.PI*2);c.fill();c.fillStyle=g
     }
   }
   // Project film in slices around each roller. One continuous transport even at wrap-around.
   for(let j=Math.floor(cur)-5;j<cur+6;j++){
    const f=tile(idx(j));if(!f){previousKey='';continue}
    const base=(j-cur-.5)*pitch;
    for(let u=0;u<780;){
     const x=base+u*pitch/780,delta=Math.max(0,Math.abs(x)-bend);
     const step=Math.min(780-u,delta>0?6:Math.max(6,Math.floor((bend-x)*780/pitch)));
     if(Math.abs(x)<w*.61){
       const twist=Math.min(1,delta/(R*2)),lift=twist*twist*(3-2*twist),scale=1-.26*lift;
       const y=-size*scale*.5+lift*size*.15+pitch*.155*Math.tanh(Math.max(0,delta-R*2)*2.32/pitch);
       const dw=step*pitch/780+.75;
       c.drawImage(f,u,0,step,488,x,y,dw,size*scale);
       c.fillStyle='rgba(9,14,46,'+(.49*lift)+')';c.fillRect(x,y,dw,size*scale)
     }
     u+=step
    }
   }
 })
}
function journal9(page=0){
 const a=night9(),i=(page+4)%4,region9=region(),title=['随身物资','遗物拓片','值夜委托','旧物修复'][i];
 const flip=markup('journal9','←',(i+3)%4)+'<small>0'+(i+1)+' / 04</small>'+markup('journal9','→',(i+1)%4);
 const right=[
 supplies9.map(([n,d],j)=>markup('loan9','<span>'+stamp8([3,5,8][j])+'</span><div><b>'+n+'　× '+a.bags[j]+'</b><p>'+d+'</p><small>'+name9(j+3)+'　'+(a.aid.includes(j+3)?'已交付':a.bags[j]?'前往交付 ↗':'追踪物资 ↗')+'</small></div>',j+3,'row9')).join(''),
 '<div class="slots9">'+items.map((o,j)=>markup('bag',(has(j)?card(j):icon('lock',20))+'<small>'+(has(j)?o.name:pad(j+1))+'</small>',j)).join('')+'</div>',
 people9.slice(3).map(([name,role,title],j)=>markup('loan9',face9(j+3)+'<div><b>'+name+'　·　'+role+'</b><p>'+title+'</p><small>0'+(j+1)+'F　／　'+(a.aid.includes(j+3)?'✓ 已完成':'交付'+supplies9[j][0]+' ↗')+'</small></div>',j+3,'row9')).join(''),
 fixes9.map(([n,h,story,r],j)=>markup('repair9','<span>'+stamp8([10,9,6][j])+'</span><div><b>'+n+'</b><p>'+(repaired9(j)?r:h)+'</p><small>'+(repaired9(j)?'打开回信':a.aid.includes(j+3)?supplies9[j][0]+'　'+a.bags[j]+' / 2':'需要 '+name9(j+3)+' 的委托')+' ↗</small></div>',j,'row9')).join('')
 ][i];
 show('<div class="journal9" data-page="'+i+'">'+dismiss()+'<aside><small>FIELD NOTES　　　 K-07　／　凛</small><h2>拾 遗 手 账</h2><figure><img src="'+source9([region9.bg,'atrium','well9','haven'][i])+'" alt=""><figcaption>'+[region9.name,'穹顶车站','十三号天井','海风月台'][i]+'　　✳　2118</figcaption></figure>'+
 '<p>'+['沿着旧水道找带黄条的箱子。<br>物资 '+a.picked.length+' / 20　·　遗物 '+state.bag.length+' / 9','找到遗物后，把夹页翻到光下。<br>有些字只有从背面才能看清。','先看见结果，才能找到起点。<br>终端 '+a.fixed.length+' / 3　·　援助 '+a.aid.length+' / 3','用剩余物资修复旧设备。<br>收到回信　'+(a.restored?.length||0)+' / 3'][i]+'</p><nav>'+markup('leaves','夹页 / 道具')+markup('gallery','画廊 ↗')+'</nav></aside>'+
 '<article><nav>'+['物资','遗物','委托','修复'].map((s,j)=>markup('journal9',s,j,i===j?'chosen':'')).join('')+'</nav><h2>'+title+'</h2>'+right+'<footer>'+flip+'</footer></article></div>','bag','journalStage');music.cue('spool')
}
