'use strict';
// Shared input scope for the deck, route chart and three field instruments.
const archive8=$('archive8');
let clean8=()=>{};
function panel8(kind,body,click,key){
 if(kind==='dDeck'||(kind==='zero12'&&!archive8.classList.contains('zero12'))||kind==='hub11')trace12('fold');
 clean8();hideToast();dropInput();drag=null;
 archive8.style.removeProperty('--a');
 if(ready)mode='archive8';
 archive8.hidden=false;archive8.className=kind;archive8.innerHTML=body;arrival15(archive8,kind);
 const scope=new AbortController(),add=(n,k,f,opts={})=>n.addEventListener(k,f,{...opts,signal:scope.signal});
 const held=new Set(),cleanup=[],ctx={add,held,end:f=>cleanup.push(f),animate(f){
  let prev=performance.now(),raf;
  function step(ms){if(scope.signal.aborted)return;
   if(!document.hidden)f(ms*.001,clamp((ms-prev)/1000,0,.054));prev=ms;
   if(!scope.signal.aborted)raf=requestAnimationFrame(step)
  }
  raf=requestAnimationFrame(step);cleanup.push(()=>cancelAnimationFrame(raf))
 }};
 clean8=()=>{scope.abort();for(const f of cleanup)f();clean8=()=>{}};
 add(archive8,'click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(e.detail)b.blur();music.sound();click(b.dataset.a,+b.dataset.i,b)
 });
 add(window,'keyup',e=>held.delete(e.key.toLowerCase()),{capture:true});
 add(window,'blur',()=>held.clear());
 add(window,'keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;
  held.add(e.key.toLowerCase());e.stopImmediatePropagation();
  if(['Enter',' '].includes(e.key)&&archive8.contains(e.target)&&e.target.closest('button')){if(e.repeat)e.preventDefault();return}
  e.preventDefault();if(!e.repeat){music.sound();key?.(e.key.toLowerCase())}
 },{capture:true});
 return ctx
}
function quit8(){
 depart15(archive8);
 clean8();archive8.hidden=true;archive8.replaceChildren();mode='';dropInput();firstDraw=true;
 if(ready){save();if(onLine())lineHUD();else updateHUD();prev=performance.now()}
}
function dispatch8(i){
 if(i===11)return begin15();
 if(i===10)return signal14(1);
 if(i===9)return hub12();
 if(i===8)return hub11();
 if(i===6||i===7)return begin9(i-6);
 if(i===1)return route8();
 if(i===2)return linePanel();
 if(i===3)return enterTide();
 if(i===4)return board();
 if(i===5)return openMenu('tree')
}
const btn8=(a,t,i=0,cls='',title='')=>'<button data-a="'+a+'" data-i="'+i+'" class="'+cls+'"'+(title?' aria-label="'+title+'"':'')+'>'+t+'</button>';
const glyphs8=[
 'M15 3 3 25h7l5-10 4 7h-5l-3 5h19L17 3Z',
 'M4 24V7L9 3h14l5 4v17h-4l5 6h-5l-4-6h-8l-4 6H3l5-6Zm4-14v7h16v-7Zm1 9v3h4v-3Zm10 0v3h4v-3Z',
 'M16 1C14 8 5 13 5 19a11 11 0 0 0 22 0C27 13 19 7 16 1ZM9 19h4q0 5 5 5v3q-9 0-9-8Z',
 'M2 4h28v24H2ZM5 8v16h22V8L16 19ZM9 8l7 7 7-7Z',
 'M12 2h8v10h10v8H20v10h-8V20H2v-8h10Z',
 'M1 5h30v22H1Zm4 4v10h22V9Zm4 13-2 3h18l-2-3Zm-2-8a3 3 0 1 0 6 0 3 3 0 1 0-6 0m12 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 'M2 16 16 2l14 14-14 14Zm6 0 8 8 8-8-8-8Zm4 0 4-4 4 4-4 4Z',
 'M2 22V4h28v5H7v13Zm8-10h20v17H10Zm3 4v4h14v-4Z',
 'M16 1 7 16h5L3 26h11v5h4v-5h11l-9-10h5Z',
 'M5 2h22v28H5ZM9 6v7h14V6Zm0 11v3h14v-3Zm0 5v3h9v-3Z',
 'M2 16A14 14 0 1 0 16 2 13 13 0 0 1 2 16ZM7 2l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z'
];
function stamp8(i){return '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+glyphs8[i]+'"/></svg>'}
const folio8=()=>state.folio??={pages:[],cleared:[],codes:[0,0,0],words:[[],[],[]],ending:-1};
function pageCount8(i){return folio8().pages.filter(p=>Math.floor(p/3)===i).length}
const tapeInfo=[
 ['停在明天之前','CITY RECORDS','atrium',0,'#aff4db'],
 ['复写街区','CARBON COPY','rainEcho',9,'#ffb556'],
 ['七号旧线','LINE SEVEN','siding',1,'#a6ceff'],
 ['月潮回廊','LUNAR ARCADE','seedbay',10,'#dbbcff'],
 ['倒悬邮局','DEAD LETTERS','hall',3,'#ff967a'],
 ['记忆树','MEMORY TREE','vaultEcho',6,'#ebeead']
];
function tapeProgress(){
 const f=folio8(),l=state.line,t=state.tide;
 return [
  [['主线证词',ledger15().records.length,12],['现场遗物',state.bag.length,9],['推理',state.solved.length,3],['发信',+(state.ending>=0),1],['天井',night9().answers.length+night9().aid.length+ +(night9().end>=0)+(night9().restored?.length||0),10]],
  [['街区夹页',f.pages.filter(n=>n>=27).length,9],['复写密钥',f.cleared.length,3],['落款',+(f.ending>=0),1]],
  [['零件',l?.parts.length||0,10],['工时',l?.rings.length||0,5],['见证者',l?.answers.filter(x=>Number.isInteger(x)&&x>=0).length||0,5]],
  [['潮光',t?.found.length||0,12],['音钟',t?.scores.filter(Boolean).length||0,3],['第十三拍',+(t?.end>=0),1]],
  [['签收信件',countMail(),3]],
  [['遗物夹页',f.pages.filter(n=>n<27).length,27],['现场记录',state.extras.filter(i=>i<3).length,3]]
 ]
}
function count8(rows){return rows.reduce(([x,y],[_,v,n])=>[x+v,y+n],[0,0])}
const deckIntro={prepare(cb,site,continuing){
 const gate=$('loading');$('bootRetry').hidden=true;
 $('startRide').id='oldRide';$('launchMoon').id='oldMoon';$('unstack').hidden=true;
 cover10(cb,site,continuing)
}};
function openDeck(index=0,intro=null,site=region().name,continuing=true){
 let sel=index,locked=false;
 const progress=tapeProgress(),[n,m]=count8(progress.flat().concat([['夜班回线',signalCount14(),4],['高架巡航',total11(),84],['零号保管室',score12(0)+score12(1)+score12(2),15],['共命档案',signed13()+links13().claims.filter(Boolean).length+links13().fuses.reduce((n,b)=>n+count12(b),0)+shift13().filter(x=>x>=0).length,52]])),low=gentleMotion()||!state.fx;
 const body='<img aria-hidden="true" id="deckBackdrop" alt=""><div class="dShade"></div><canvas id="spins"></canvas>'+
 '<div class="dTitle"><div>'+stamp8(0)+'余迹 <b>AFTERTRACE</b></div><small>市政录音局　/　档案播放器　2118</small></div>'+
 btn8('bypass','<span>◉</span>　夜班回线　<kbd>U</kbd>',10,'radioEntry14')+
 '<div class="dMeter"><small>总进度　 /　 '+n+' · '+m+'</small><b>'+Math.floor(n/m*100)+'<i>%</i></b><div><i style="width:'+(100*n/m)+'%"></i></div></div>'+
 '<div class="dDetail"><small id="dStamp"></small><h1 id="dName"></h1><div id="dStory"></div><button id="startRide" data-a="play"></button>'+
 '<button id="launchFold" data-a="launch" data-i="1">复写街区 ↗</button><button id="launchMoon" data-a="launch" data-i="3">月潮回廊 ↗</button></div>'+
 '<div class="new9">'+btn8('bypass','零号保管室　↗',9,'bypass12')+(carried()?'':btn8('bypass','第八频段　↗',8,'bypass11'))+(carried()?'':btn8('bypass','十三号天井　↗',6))+btn8('bypass','画廊　↗',7)+'</div><div id="dStats"></div><div class="dDial"><small>章节磁带　　 /　　 SIDE A</small><div>'+
 tapeInfo.map((t,i)=>tab10(t,i,progress[i])).join('')+'</div></div>'+
 '<div class="dCounter"></div>'+btn8('exit',intro?'返回海报':'返回现场　×',0,'dExit');
 const ctx=panel8('dDeck',body,handle,k=>{
   if(['arrowleft','arrowup','a'].includes(k))pick(sel-1);
   if(['arrowright','arrowdown','d'].includes(k))pick(sel+1);
   if(k==='escape')handle('exit');
   if(k==='enter'||k===' ')handle('play');
   if(k==='u')handle('bypass',10);if(k==='n')handle('bypass',9);if(k==='h')handle('launch',3);
   if(+k>=1&&+k<=6)pick(+k-1)
 });
 const cv=$('spins');let visual;
 try{visual=cassettes8(cv,ctx,low)}catch(e){console.warn('Using flat deck',e);visual=labels8(cv)}
 let swipe=null,throttle=0;
 ctx.add(cv,'pointerdown',e=>{cv.setPointerCapture(e.pointerId);swipe=[e.clientX,e.clientY]});
 ctx.add(cv,'pointermove',e=>{visual.x=e.clientX/innerWidth-.5;visual.y=e.clientY/innerHeight-.5});
 ctx.add(cv,'pointercancel',()=>swipe=null);
 ctx.add(cv,'pointerup',e=>{
   if(!swipe)return;const [x,y]=swipe;swipe=null;
   let dx=x-e.clientX,dy=y-e.clientY;
   if(Math.max(Math.abs(dx),Math.abs(dy))>28)pick(sel+Math.sign(Math.abs(dx)>Math.abs(dy)?dx:dy));
   else{let i=visual.hit?.(x,y);if(i!=null){if(i===sel)handle('play');else pick(i)}}
 });
 ctx.add(archive8,'wheel',e=>{if(performance.now()>throttle){pick(sel+Math.sign(e.deltaY));throttle=performance.now()+320}},{passive:true});
 function handle(a,i){
   if(locked)return;music.sound();
   if(a==='exit'){quit8();if(intro)cover10(intro,site,continuing);return}
   if(a==='bypass'){locked=true;music.cue('spool');quit8();if(intro)intro(i);else dispatch8(i);return}
   if(a==='pick')return sel===i?handle('play'):pick(i);
   if(a==='launch')pick(i);
   if(blocked()){music.cue('error');return}
   locked=true;music.cue('spool');visual.enter=true;
   const id=sel===0?11:sel;
   let timer=setTimeout(()=>{
    quit8();
    if(intro)intro(id);else dispatch8(id)
   },low?5:a==='launch'?430:360);
   ctx.end(()=>clearTimeout(timer))
 }
 function blocked(){return (sel===4&&!has(0))||([2,3].includes(sel)&&carried())}
 function pick(i,start=false){
   if(locked)return;
   sel=(i+6)%6;visual.select(sel,start);
   if(!start){music.sound();music.cue('spool')}
   const [name,en,bg,s,color]=tapeInfo[sel],rows=progress[sel],[a,b]=count8(rows);
   archive8.style.setProperty('--a',color);
   $('deckBackdrop').src=tapeJackets[bg];
   archive8.querySelectorAll('.dTab').forEach((el,j)=>{const [x,y]=count8(progress[j]);el.style.setProperty('--fill',100*x/y+'%');el.classList.toggle('active',j===sel);el.setAttribute('aria-pressed',j===sel)});
   $('dStamp').textContent='SIDE A  /  '+pad(sel+1)+'     '+en;
   $('dName').textContent=sel===0?'第十三人':name;
   $('dStory').textContent=blocked()?(sel===4?'先在穹顶车站拾取回溯透镜':'请先把手中的信件送达或退回'):
    [ledger15().step===12?'尾声　/　归档台':'主线 '+pad(ledger15().step+1)+' / 12　·　'+names13[current15()],'翻阅散页，穿过一张折叠的城市地图。','跟随时空流质者，找回五段工时。','潜入月下天文台，听见第十三拍。','三封没有送到的人类来信。','从证物和证词里找回同一个夜晚。'][sel];
   $('startRide').disabled=blocked();
   $('startRide').innerHTML=(blocked()?'未接通':[ledger15().step===12?'查看结局':ledger15().step||ledger15().found?'继续主线':'开始主线','进入街区','查看线路','音律挑战','查看委托','查看档案'][sel])+'　 ⟶';
   const free=$('launchFold');free.hidden=sel===1;
   free.textContent=sel===0?'自由探索 ↗':'复写街区 ↗';
   free.dataset.a=sel===0?'bypass':'launch';free.dataset.i=sel===0?'0':'1';$('launchMoon').hidden=sel===3||carried();
   $('dStats').innerHTML='<small>调查进度　/　'+pad(a)+' of '+pad(b)+'</small>'+rows.map(([k,v,n])=>'<div>'+k+'<b>'+pad(v)+' / '+pad(n)+'</b><i style="--v:'+100*v/n+'%"></i></div>').join('');
   archive8.querySelector('.dCounter').textContent='TAPE　'+pad(sel+1)+' / 06　　　拖动选带　·　点击播放';
   if(!start&&!low)for(const el of [$('dName'),$('dStats')])el.animate([{opacity:0,transform:'translateY(11px)'},{opacity:1,transform:'none'}],{duration:350});
 }
 pick(sel,true)
}
function labels8(cv){
 const node=document.createElement('div');node.className='flatTape';cv.after(node);node.style.pointerEvents='none';
 return {select(i){node.innerHTML='<i>A / '+pad(i+1)+'　　 '+tapeInfo[i][1]+'</i><div>✹　 ▥▥　 ✹</div>AT–07　 /　 60 min<img alt="" src="'+tapeJackets[tapeInfo[i][2]]+'">'},hit(x,y){const b=node.getBoundingClientRect();if(x>b.left&&x<b.right&&y>b.top&&y<b.bottom)return +archive8.querySelector('.dTab.active').dataset.i}}
}

// Each cassette has its own UV label, picture insert, spools, fasteners and edge notches.
function cassettes8(cv,ctx,low){
 if(!rig)throw Error('2D');
 const T=THREE,r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),scene=new T.Scene(),eye=new T.PerspectiveCamera(35,1,.05,55),ray=new T.Raycaster();
 const pi=Math.PI,add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
 const mat=(color,shininess=34,specular=0x888888)=>new T.MeshPhongMaterial({color,specular,shininess});
 const ink=mat(0x111216,55),body=mat(0x202126,33),nickel=mat(0xb4b6ba,66),edge=mat(0x4d4f52,43),hole=mat(0x020202,12,0x090909);
 const block=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,48),shell=new T.RoundedBoxGeometry(4.74,2.99,.48,4,.072);
 function box(p,x,y,z,w,h,d,m=ink){const b=add(p,new T.Mesh(block,m),x,y,z);b.scale.set(w,h,d);return b}
 function disc(p,x,y,z,r,d,m){const b=add(p,new T.Mesh(cyl,m),x,y,z);b.scale.set(r,d,r);b.rotation.x=pi*.5;return b}
 function skin(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx
 }
 function label(i){return skin(1280,720,g=>{
   const [name,en,,,accent]=tapeInfo[i];g.fillStyle='#111216';g.fillRect(0,0,1280,720);
   g.fillStyle='#e8e9e6';g.font='900 86px Arial';g.fillText('AFTERTRACE',48,106);g.font='28px monospace';g.fillText('TYPE I  /  120 μs     AT – '+pad(i+1),640,103);
   g.font='bold 100px Arial';g.fillText('A',1145,112);
   g.fillStyle=accent;g.fillRect(49,142,1178,6);
   g.fillStyle='#303236';g.fillRect(59,175,1164,316);
   g.fillStyle='#090a0d';g.fillRect(65,181,1152,304);
   g.fillStyle='#e1e4e3';g.font='bold 60px Arial';g.fillText('C60',55,586);
   g.font='26px monospace';g.fillText('HIGH FIDELITY    /    NORMAL BIAS       '+en,209,579);
   g.fillStyle=accent;for(let j=0;j<3;j++)g.fillRect(58,618+j*15,1169,j===0?9:4);
   for(let j=0;j<52;j++)g.fillRect(54+j*3.8,302,2,80);
   for(let j=0;j<52;j++)g.fillRect(1027+j*3.8,302,2,80)
 })}
 const pickables=[],tapes=[],all=[];
 for(let i=0;i<6;i++){
  const p=add(scene,new T.Group()),[name,en,bg,s,accent]=tapeInfo[i];
  const hit=add(p,new T.Mesh(shell,body));hit.userData.index=i;pickables.push(hit);
  box(p,0,0,0,4.755,2.93,.048,edge);
  const face=new T.MeshPhongMaterial({map:label(i),shininess:56,specular:0x444444});
  add(p,new T.Mesh(new T.PlaneGeometry(4.44,2.45),face),0,.17,.249);
  const reels=[];
  for(const side of [-1,1]){
   for(const y of [-1.34,1.34]){
    const x=2.199*side;disc(p,x,y,.242,.094,.012,hole);disc(p,x,y,.256,.064,.02,nickel);
    box(p,x,y,.27,.099,.018,.006,hole);box(p,x,y,.27,.018,.099,.006,hole)
   }
   const x=1.01*side;disc(p,x,.238,.26,.46,.016,edge);disc(p,x,.238,.28,.425,.022,hole);
   disc(p,x,.238,.296,.323,.03,nickel);disc(p,x,.238,.32,.246,.022,hole);
   const spool=add(p,new T.Group(),x,.238,.345);reels.push(spool);
   for(let j=0;j<6;j++){
    const a=j*pi/3;box(spool,.228*Math.cos(a),.228*Math.sin(a),0,.128,.089,.04,nickel).rotation.z=a
   }
   box(p,2.215*side,-.82,.24,.165,.52,.055);
   for(let j=0;j<7;j++)box(p,2.211*side,-1+j*.066,.276,.149,.022,.02,edge);
   for(let j=0;j<3;j++)box(p,side*(.6+j*.44),-1.49,0,.26,.02,.34,hole)
  }
  box(p,0,-1.31,.27,3.42,.326,.12);
  for(let j=-2;j<=2;j++)disc(p,j*.657,-1.31,.342,.082,.012,hole);
  const pic=skin(672,416,g=>{g.fillStyle=accent;g.fillRect(0,0,672,416)});
  const card=add(p,new T.Group(),.33,.26,.56),art=new T.MeshBasicMaterial({map:pic});
  box(card,0,0,-.036,2.11,1.31,.06,hole);add(card,new T.Mesh(new T.PlaneGeometry(2.08,1.286),art));
  const rim=new T.MeshBasicMaterial({color:accent});
  for(const k of [-1,1])for(const j of [-1,1]){
   box(card,1.078*k,.674*j,0,.17,.012,.02,rim);box(card,1.16*k,.605*j,0,.012,.148,.02,rim)
  }
  const slices=[];
  for(let j=0;j<16;j++){
   const x=j%4,y=j>>2,geo=new T.PlaneGeometry(.52,.322);
   const a=geo.attributes.uv;for(let k=0;k<4;k++)a.setXY(k,(x+a.getX(k))/4,(y+a.getY(k))/4);
   slices.push(add(card,new T.Mesh(geo,art),(x-1.5)*.52,(y-1.5)*.322,.01))
  }
  const im=new Image();
  function update(){
   if(!cv.isConnected)return;
   const g=pic.image.getContext('2d'),k=Math.max(672/im.width,416/im.height);
   g.drawImage(im,(672-im.width*k)/2,(416-im.height*k)/2,im.width*k,im.height*k);
   const v=g.createLinearGradient(0,230,0,416);v.addColorStop(0,'#0000');v.addColorStop(1,'#000c');g.fillStyle=v;g.fillRect(0,0,672,416);
   g.fillStyle='#fff';g.font='bold 42px Microsoft YaHei';g.fillText(name,26,380);
   g.font='bold 24px monospace';g.fillText('AT / '+pad(i+1),541,377);
   g.fillStyle=accent;g.fillRect(0,0,672,7);pic.needsUpdate=true
  }
  im.onload=update;im.src=tapeJackets[bg];
  tapes.push({p,card,slices,reels,i});
 }
 // Satin reflections from long soft boxes above the console.
 add(scene,new T.HemisphereLight(0xefefef,0x8d93a7,.81));
 const light=add(scene,new T.DirectionalLight(0xfffbee,2.2),-4,6,2);
 add(scene,new T.DirectionalLight(0xc8dcff,1.56),5,-3,2);
 const beam=add(scene,new T.PointLight(0xffffff,14,12),-1,1.5,3);
 const fog=new T.FogExp2(0x030406,.033);scene.fog=fog;
 let target=0,pos=0,flip=0,zoom=0,w=0,h=0;
 const api={x:0,y:0,enter:false,select(i,init){
   if(init){target=pos=i;flip=low?0:1}
   else{target+=(i-target%6+15)%6-3;flip=1}
  },hit(x,y){const bb=cv.getBoundingClientRect();ray.setFromCamera({x:(x-bb.left)/w*2-1,y:1-(y-bb.top)/h*2},eye);return ray.intersectObjects(pickables,false)[0]?.object.userData.index}};
 ctx.animate((t,dt)=>{
  if(w!==cv.clientWidth||h!==cv.clientHeight){w=cv.clientWidth;h=cv.clientHeight;r.setPixelRatio(Math.min(1.75,devicePixelRatio));r.setSize(w,h,false);eye.aspect=w/h;eye.updateProjectionMatrix()}
  const mobile=w/h<.96,az=low?0:api.x,el=low?0:api.y;
  const z=Math.max(11.45,10.75/eye.aspect);
  pos=low?target:mix(pos,target,1-Math.exp(-8.3*dt));flip=low?0:Math.max(0,flip-dt*1.52);
  zoom=low?0:mix(zoom,api.enter?1:0,1-Math.exp(-7.1*dt));
  eye.position.set(az*.68,-el*.47,z*(1-.6*zoom));eye.lookAt(0,0,0);
  beam.position.x=1.3+az*4;beam.position.y=3+el*3;
  for(const {p,card,slices,reels,i} of tapes){
   const d=((pos-i+3)%6+6)%6-3,u=Math.abs(d),focus=Math.max(0,1-u),hover=low?0:Math.sin(t*.65+i)*.045;
   p.position.set(Math.sin(d*3)*.46+hover,d*1.82+.045+hover,-u*u*.48+.42*focus);
   p.rotation.set(-1.31+focus*(.46+el*.23)+hover*.88,d*.12+az*.4,(i%2?.55:-.55)*(1-focus)+.12*focus+Math.sin(d*2)*.82+hover);
   p.rotation.order='YXZ';p.visible=u<2.8;
   for(const reel of reels)reel.rotation.z=low?0:-t*.35-flip*3;
   card.visible=focus>.03;
   if(card.visible){
    card.scale.setScalar(focus*(1+.5*zoom));card.position.z=.44+focus*.22;
    card.rotation.set(.59+el*.1,-.05-az*.14,-.13);
    const shatter=flip*.9+zoom;
    for(let j=0;j<16;j++){
     const o=slices[j];o.visible=shatter>.01;o.position.z=.01+shatter*((j*13)%11)*.092;
     o.position.x=(j%4-1.5)*.52+shatter*shatter*Math.sin(j*21)*1.4;
     o.position.y=((j>>2)-1.5)*.322+shatter*Math.cos(j*14)*.65
    }
    card.children[1].visible=shatter<.18
   }
  }
  r.render(scene,eye)
 });
 ctx.end(()=>{scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});r.dispose();r.forceContextLoss()});
 return api
}
