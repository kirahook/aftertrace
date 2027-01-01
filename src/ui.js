'use strict';
const markup=(cmd,txt,arg='',cls='')=>'<button class="'+cls+'" data-cmd="'+cmd+'" data-arg="'+arg+'">'+txt+'</button>';
const keycap=k=>'<kbd>'+k+'</kbd>';
const card=(id,cls='')=>'<span class="relic '+cls+'" style="background-position:'+id%3*50+'% '+Math.floor(id/3)*50+'%"></span>';
const cta=(a,b,c)=>markup(a,b+icon('arrow',19),c,'primary');
const dismiss=()=>'<button class="dismiss" data-cmd="close" aria-label="关闭">'+icon('close')+'</button>';
let markers=[];
function updateHUD(){
 const z=state.area,a=region();
 $('location').textContent=a.name;
 $('english').innerHTML=(z>3?'BRANCH 0'+(z-3):'SECTOR 0'+(z+1))+'　<span></span>　'+a.en;
 $('chapter').textContent=a.chapter;
 $('task').textContent=objective();$('questMark').innerHTML=icon('mark',21);
 $('climate').innerHTML=icon(a.weather,19)+'<span>'+a.time+'</span>';
 $('charge').innerHTML=icon('bolt',16)+' <b id="powerValue"></b><span> %</span>';
 charge(energy);
 $('door9').hidden=carried();$('tideDoor').hidden=carried();
 $('oldLine').innerHTML=stamp8(7)+'　七号旧线　'+keycap('J');
 $('tideDoor').innerHTML=stamp8(10)+'　月潮回廊　'+keycap('H');
 $('spool').innerHTML=stamp8(5)+'磁带任务台　'+keycap('L');
 $('post').hidden=!has(0);
 $('post').innerHTML=stamp8(3)+'　'+(state.job>=0?letters[state.job].title:'倒悬邮局')+'　'+countMail()+'/3　'+keycap('O');
 $('gauge').hidden=!carried();
 const tools=actions.slice();
 if(has(0))tools.splice(1,0,['lens',inHall()?'定相':atHaven()?'电台':'回溯','R']);
 $('toolbar').innerHTML=tools.map(([cmd,n,k])=>'<button data-cmd="'+cmd+'" aria-label="'+n+' '+k+'"><span class="tool">'+(cmd==='tree'?stamp8(8):cmd==='map'?stamp8(6):icon(cmd==='lens'&&atHaven()?'radio':cmd,29))+keycap(k)+'</span><span class="toolName">'+n+'</span></button>').join('');
}
function placeMarkers(){
 attachSwitch();cityNodes9();
 if(!points.some(p=>p.key==='depth13')){
   const i=state.area;points.push({x:i%2?.736:.266,y:.692,key:'depth13',name:names13[i]+' · 深入',kind:'depth13'})
 }
 $('beacons').replaceChildren();
 markers=points.map(p=>{
  const el=document.createElement('button');
  el.dataset.cmd='point';el.dataset.arg=p.key;el.setAttribute('aria-label',p.name);
  el.className='beacon '+(p===target?'gold':p.kind==='item'?'minor':'landmark');
  el.innerHTML='<span class="beaconText">'+p.name+'</span><span class="jewel">'+(p===target?icon('mark',30):p.kind==='item'?icon('mark',19):icon(p.kind==='extra'?'view':p.kind==='gate'?'scan':'pin',19))+'</span><span class="stem"></span><small></small>';
  $('beacons').append(el);return {el,p};
 })
 syncMarkers(time);
}
function syncMarkers(t){
 const scanning=t-scanStart<(state.folio?.cleared?.includes(1)?12:6);
 const occupied=[];
 // A camera edge can place an off-screen point directly underneath a HUD
 // shortcut. Reserve the actual button bounds before assigning tap positions.
 const panels=['sector','corner','status','toolbar'].map(id=>$(id).getBoundingClientRect());
 const overPanel=(x,y)=>panels.some(b=>x>b.left-26&&x<b.right+26&&y>b.top-25&&y<b.bottom+27);
 for(const {el,p} of markers){
  const [ax,ay]=anchor(p),main=p===target,px=X(ax,ay),py=Y(ay),offset=(main?65:43)*viewScale;
  const off=px<32||px>W-32||py>H+20||py<42;
  el.hidden=off&&!main&&!scanning;
  if(el.hidden)continue;
  el.classList.toggle('reveal',scanning||hero.follow===p);
  el.classList.toggle('side',off);
  const margin=scanning?55:34;
  let x=clamp(px,margin,W-margin),y=clamp(py-offset,98,H-88);
  if(H<500&&x<208)y=Math.max(y,scanning?165:135);
  if(x>W-142)y=Math.max(y,Math.min(H*.29,203)+(scanning?62:36));
  // Prevent clipped points in the same direction sharing a tap target.
  for(let j=0;j<5&&occupied.some(o=>Math.abs(o.x-x)<(scanning?94:45)&&Math.abs(o.y-y)<(scanning?83:48));j++){
    if(y>H*.38)y-=scanning?86:50;
    else x+=x>W/2?-96:96;
  }
  if(overPanel(x,y)||x<24||x>W-24||y<35){
    let best=Infinity,px=x,py=y;
    for(let row=56;row<H-44;row+=41)for(let col=35;col<W-28;col+=42){
     if(overPanel(col,row)||occupied.some(o=>Math.abs(o.x-col)<44&&Math.abs(o.y-row)<48))continue;
     const score=(col-x)**2+(row-y)**2;
     if(score<best){best=score;px=col;py=row}
    }
    x=px;y=py
  }
  occupied.push({x,y});
  el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
  el.querySelector('small').textContent=off?(px<32?'◂':px>W-32?'▸':py<42?'▴':'▾'):Math.max(1,Math.round(dist(p,hero)*53))+' m';
 }
}
function updatePrompt(){
 const u=$('use');u.hidden=!near;
 if(near)u.innerHTML=keycap('E')+(near.kind==='item'?'拾取':near.kind==='exit'&&state.area!==2?'前往':'调查')+' · '+near.name;
}
function show(content,kind,classes=''){
 if(['decision','end','result'].includes(kind))trace12('cloud');
 if(['map','tree','bag'].includes(kind)&&kind!==mode)trace12('fold');
 if(mode==='radio')music.silence();
 hideToast();dropInput();mode=kind;
 $('stage').classList.add('inUI');const e=$('overlay');e.hidden=false;e.className=classes;e.innerHTML=content;
 e.scrollTop=0;present10(kind,e);arrival15(e,kind);
}
function closeUI(){
 if(mode==='radio')music.silence();
 if(mode==='film'){stopFilm();return}
 depart15($('overlay'));$('stage').classList.remove('inUI');$('overlay').hidden=true;$('overlay').replaceChildren();mode='';modeData=null;dropInput();
}
function showItem(i){presentParcel(i,false)}
function talk(){
 if(inHall()){board();return}
 if(onShift()){shiftTalk();return}
 const n=need(),z=state.area;
 if(atHaven()){
   const text=state.stations.length===3?'海风把长椅上的那张便条吹起来了。有人在等你，七号。':'广播线有三处接头。先去右边的电台，按「搜台」，再慢慢向右调。以前找到的回声也能直接帮你定位。';
   show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">AI　/　苔藓</div><p>'+text+'</p>'+cta('guide','带我过去')+'</div>','talk','low');return
 }
 const lines=[
  '凛，你醒了。我是你的向导苔藓。人类消失后的第五十七年，我们又收到了人类的信号。先看看水洼边那个发光的东西。',
  '这场雨和录音里的很像。我们得找到她留下的录音机和管网图，才能核对接管的时间。',
  '人类给城市智能取名叫“衡”。听，他们把最后一次裁决留在了这间屋子里。'
 ];
 const txt=done()?(z===2?'无线电那头有人在等。我们可以回去找齐林遥的私人物品，再决定如何回答。':'新的路线已经解锁，地图里可以直接前往'+areas[z+1].name+'。'):!n.length?(watched()?'已有足够的证据了。打开记忆树，试着把线索连起来。':z===2?'右侧旧屏幕还亮着。我们去看看。':'环门里的光变了。我们可以走近它，看看当年的情形。'):n.length===2?lines[z]:'还缺一件证物。跟我去找'+items[n[0]].name+'吧。';
 show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">AI  /  苔藓</div><p>'+txt+'</p>'+cta('guide','带我过去')+markup('settings','操作说明','','plain')+'</div>','talk','low');
}
function showExtra(){
 let [,,,,n,h,a,b]=region().extra;
 show('<div class="dialogue">'+dismiss()+'<div class="eyebrow">'+n+'　/　'+h+'</div><p>'+a+'</p><p class="muted">'+b+'</p>'+cta('close','结束调查')+'</div>','extra','low');
}
function terminal(replay=false){
 show('<div class="crt">'+dismiss()+'<div class="eyebrow">CENTRAL ARCHIVE　 /　'+areas[2].memo+'</div><h2>衡 · 最终裁决</h2>'+archiveText.map((line,i)=>'<p style="animation-delay:'+i*.29+'s">&gt;　'+line+'</p>').join('')+'<div>'+cta(replay?'tree':'decode',replay?'返回记录':'提取记录',2)+'</div></div>','terminal','console');
 modeData=replay;music.cue('scan')
}
function showQuestion(z){
 const a=areas[z];
 show('<div class="inquiry">'+dismiss()+'<div class="eyebrow">'+icon('tree',21)+'　记忆推理　 / 　0'+(z+1)+'</div><h2>'+a.ask+'</h2><div class="evidence">'+[z*3,z*3+1].map(i=>markup('inspect',card(i)+items[i].name,i)).join('')+'</div><div id="hint">点击证物查看记录</div><div class="options">'+a.choices.map((s,i)=>markup('answer','<b>0'+(i+1)+'</b>'+s+icon('arrow',19),i)).join('')+'</div></div>','question');
 modeData=z;
}
function showResult(z){
 let a=areas[z];show('<div class="inquiry result">'+dismiss()+'<div class="eyebrow">'+icon('tree',22)+'　记忆已接续　/　'+a.memo+'</div><h2>'+a.title+'</h2><p>'+a.result+'</p><div class="bottomRow">'+(z<2?cta('travel','调查'+areas[z+4].name,z+4):'')+markup(z===2?'decide':'travel',z===2?'接入发信台':'前往'+areas[z+1].name,z+1,z===2?'primary':'plain')+markup('close','继续探索','','plain')+'</div></div>','result');
 modeData=z;
}
function decision(){
 show('<div class="inquiry decision">'+dismiss()+'<div class="eyebrow">七号支线　 /　 11.7 MHz</div><h2>要把真相交给谁？</h2><p>电台里传来一个苍老的声音。“这里是七号线。外面还有人在吗？”</p><div class="options">'+endings.slice(0,4).map(([txt],i)=>i===3&&!delivered()?markup('orders',icon('lock',19)+'　邮局签收　'+countMail()+' / 3'):i!==2||fullSet()?markup('ending','<b>0'+(i+1)+'</b>'+txt+icon('arrow',19),i):markup('bag',icon('lock',19)+'　找齐私人遗物　'+[2,5,8].filter(has).length+' / 3')).join('')+markup('trial12','零号证词　/　追加裁决 →')+'</div></div>','decision');
}
function finish(i){
 if(i>=4&&!eligible12(i))return;
 if(!done(2)||i===2&&!fullSet()||i===3&&!delivered())return;
 state.ending=i;state.opened=3;if(!state.received.includes(i))state.received.push(i);save();music.cue('portal');refresh();
 show('<div class="inquiry end"><img src="assets/mark.svg" width="50" alt=""><div class="eyebrow">余迹　 /　 结局 0'+(i+1)+'</div><h2>'+endings[i][1]+'</h2><p>'+endings[i][2]+'</p>'+report13()+(witness12()?'<p class="muted">'+witness12()+'</p>':'')+(addendum()?'<p class="muted">'+addendum()+'</p>':'')+'<div class="stats">已收集 '+state.bag.length+' / 9　　记忆 3 / 3　　结局 '+state.received.length+' / 7</div>'+cta('travel','尾声 · 海风月台',3)+markup('close','返回遗址','','plain')+'</div>','end')
}
function bagBody(i){
 if(i==null)i=state.bag.at(-1)??0;
 const a=items[i],found=has(i);
 return '<div class="bagBody"><div class="slots">'+items.map(o=>markup('bag',(has(o.id)?card(o.id):icon('lock',22))+'<span>'+ (has(o.id)?o.name:'未发现')+'</span>',o.id,'slot '+(has(o.id)?'':'locked ')+(i===o.id?'active':''))).join('')+'</div><div class="artNotes"><small>NO. 0'+(i+1)+'　/　'+a.type+'</small><h2>'+(found?a.name:'未发现的遗物')+'</h2><div class="displayArt">'+(found?card(i):icon('lock',48))+'</div><p>'+(found?a.text:'苔藓在'+areas[a.zone].name+'记录到了相应的信号。')+'</p><div class="footnote">'+icon('pin',16)+areas[a.zone].name+(found&&i===0?'　·　回溯视界已装备':'')+'</div>'+(found?markup('fold','翻阅夹页　'+pageCount8(i)+' / 3　↗',i,'leafLink'):'')+(!found&&a.zone<=state.opened?cta('locate','追踪遗物',i):'')+'</div></div>';
}
function treeBody(z){
 if(z==null)z=atHaven()?2:onShift()?state.area-4:state.area;
 const a=areas[z];
 return '<div class="treeBody"><div class="branches">'+areas.slice(0,3).map((u,j)=>'<div class="branch '+(z===j?'chosen':'')+'">'+markup('tree','<span>'+ (done(j)?icon('tree',26):watched(j)?icon('view'):icon('lock',20))+'</span><div><small>0'+(j+1)+'　 /　'+u.name+'</small><b>'+(done(j)?u.title:watched(j)?'等待推理':'记忆缺失')+'</b></div>',j,'node')+'<div class="twigs">'+[0,1,2].map(k=>markup('bag',has(j*3+k)?card(j*3+k):'?',j*3+k)).join('')+'</div></div>').join('')+'</div><article class="history"><small>'+a.memo+'　/　'+a.name+'</small><h2>'+a.chapter+'</h2><p>'+(done(z)?a.summary:watched(z)?a.ask:need(z).length?'收集两件关键遗物，重建这段记忆。':'前往'+(z===2?'裁决终端':'回溯之门')+'，提取记录。')+'</p><p class="muted">'+(state.extras.includes(z)?a.extra[7]:'还有一处现场记录未调查。')+'</p>'+(has(0)&&z<=state.opened?markup('logs',icon('lens',20)+'　回声档案　'+pairs(z)+' / 2　　›',z,'logLink'):'')+sideLink(z)+(has(0)?markup('trail','倒悬邮局　·　签收记录　'+countMail()+' / 3','','logLink'):'')+'<div class="bottomRow">'+(watched(z)?markup('replay','重温记录',z,'primary'):'')+(watched(z)&&!done(z)?cta('infer','推理',z):done(z)&&z===2?cta('decide','发信台'):!watched(z)&&z<=state.opened?cta('route','追踪',z):'')+'</div></article></div>';
}
function settingsBody(){
 return '<div class="settingsBody"><div><h3>游戏设置</h3>'+markup('view', '镜头视角 <b>'+['探索','近景跟随','高位远景'][state.camera]+'　›</b>')+markup('dolly','边缘变焦 <b>'+(state.dolly?'开启':'关闭')+'</b>')+markup('audio','环境音乐与音效 <b>'+(state.audio?'开启':'关闭')+'</b>')+'<label>音量<input type="range" min="0" max="1" step=".05" value="'+state.volume+'" aria-label="音量" id="volume"></label>'+markup('voice17','角色拟声与语音 <b>'+(state.voiceOff?'关闭':'开启')+'</b>')+markup('effects','天气与光效 <b>'+(state.fx?'开启':'关闭')+'</b>')+markup('full','全屏显示 <b>'+(document.fullscreenElement?'退出':'进入')+'</b>')+'</div><div class="help"><h3>操作说明</h3><p>点击地面移动，点击光点靠近并调查。地图可拖动和缩放，点站名查看详情。</p>'+[['W A S D','移动　 /　 Shift 加速'],['E','拾取或交互'],['F','与苔藓对话，回溯中穿越'],['C','查看凛的模型'],['O','查看邮局委托'],['K','深入现场'],['G','第八频段'],['N','零号保管室'],['J','七号旧线与飞行'],['H','月潮回廊与音律挑战'],['Q','扫描周围的信号'],['R','回溯视界或海岸电台'],['V','切换镜头'],['B T M','背包、记忆树、地图'],['Esc','关闭或暂停']].map(([k,txt])=>'<div>'+keycap(k)+txt+'</div>').join('')+'</div></div><div class="save">'+(canSave?'进度自动保存在本机浏览器':'当前浏览器无法持久保存')+markup('restart','重新开始','','plain')+'</div>'
}
function openMenu(page,i){
 if(page==='bag'&&i==null){journal9(0);return}
 if(page==='map'){openAtlas(i);return}
 const labels={bag:['遗物背包','COLLECTION',pad(state.bag.length)+' / 09'],tree:['记忆树','MEMORY TREE',pad(state.solved.length)+' / 03'],map:['路线地图','ROUTE MAP',pad(routeOrder.filter(allowed).length)+' / 07'],settings:['系统设置','SYSTEM','']};
 const [label,en,num]=labels[page];
 show('<div class="menu">'+dismiss()+'<div class="tabs">'+Object.entries(labels).map(([name,[n]])=>markup(name,icon(name,19)+n,'',page===name?'selected':'')).join('')+'</div><div class="menuHead"><div><small>'+en+'</small><h2>'+label+'</h2></div><strong>'+num+'</strong>'+(page==='settings'?'':markup('railBook','旧线档案　›','','lineLink')+(!onLine()?markup('leaves','夹页 / 道具　›','','lineLink'):''))+'</div>'+({bag:bagBody,tree:treeBody,settings:settingsBody}[page])(i)+'</div>',page,'menuOverlay');
 if(page==='settings')$('volume').oninput=e=>{state.volume=+e.target.value;save();music.apply()}
}
