'use strict';
// Each city uses one reusable orthographic diorama. Screen markers are projected
// against the same camera after every pan and zoom, including on touch devices.
const districts=[
 [-7,3.6,'穹顶车站'],[.1,1.1,'潮汐广场'],[6.1,-3.7,'零号档案库'],[9,4.7,'海风月台'],
 [-9,-3.45,'地下泵房'],[.3,-5.95,'城南诊所'],[4.6,5,'倒悬邮局']
];
const sidings=[[-8,4],[-5.8,-3.1],[-.8,1.36],[4.1,-4.38],[8.8,3.66]];
let atlas=null,miniCity=null;
function cityModel(){
 const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 r.setPixelRatio(Math.min(1.75,devicePixelRatio));
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-14,14,8,-8,.1,160);
 scene.background=new T.Color(0xe5ece2);scene.fog=new T.FogExp2(0xf5f7ff,.006);
 const sun=new T.DirectionalLight(0xfff4e5,2.22);sun.position.set(-14,19,-9);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:21,bottom:-21,near:.2,far:75});
 sun.shadow.normalBias=.014;sun.shadow.bias=-.00024;sun.shadow.radius=2.6;
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
 scene.add(sun,new T.HemisphereLight(0xfffeff,0xd1e0f3,2.18));
 let seed=1816;const rnd=()=>((seed=48271*seed%2147483647)/2147483647);
 const sets={},dummy=new T.Object3D(),scratch=new T.Color();
 function model(kind,x,y,z,w,h,d,color,a=0){
   dummy.position.set(x,y,z);dummy.rotation.set(0,a,0);dummy.scale.set(w,h,d);dummy.updateMatrix();
   (sets[kind]??=[]).push([dummy.matrix.clone(),color])
 }
 function tile(x,z,w,d,color,y=.001,angle=0){model('flat',x,y,z,w,.022,d,color,angle)}
 function building(x,z,w,d,h,shade){
  model('wall',x,h/2,z,w,h,d,shade);
  model('wall',x,h+.035,z,w+.047,.068,d+.047,0xf8f7f3);
  if(h>1.42){
   model('wall',x+.09*w,h+.14,z,w*.54,.19,d*.64,shade);
   if(h>2.8)model('wall',x,h+.34,z,w*.23,.33,d*.31,0xeceae9);
   for(let i=1;i<h/.32;i++)model('glass',x,i*.305,z+d*.501,w*.86,.044,.022,0xb1c5ca)
  }
 }
 tile(0,0,130,110,0xb9dc86,-.05);
 for(let i=0;i<550;i++)tile((rnd()-.5)*60,(rnd()-.5)*49,1+rnd()*4,.5+rnd()*2.4,[0xb3d787,0xaada81,0xc2e491][i%3],-.033);
 const river=z=>-3.12+Math.sin(z*.39)*1.14;
 for(let i=-265;i<=265;i++){
  const z=i*.11;tile(river(z),z,2.5,.16,0x84b79b,-.005);tile(river(z),z,2.14,.16,0x71cfd8,.014)
 }
 function line(x,z,X,Z,w,y,color){tile((x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z)+.04,w,color,y,-Math.atan2(Z-z,X-x))}
 function road(x,z,X,Z,w=.56,h=.05){
  line(x,z,X,Z,w+.23,h,0xc8cfc9);line(x,z,X,Z,w,h+.014,0xfafaf0)
 }
 for(let col=-10;col<=10;col++){
   const x=col*3.2+.7;
   road(x,-26,x,26,.47);
   for(let row=-8;row<=8;row++){
    const z=row*3.8+.2;if(col===0)road(-36,z,36,z,.57,.086);
    const xx=x+1.59,zz=z+1.91,dd=Math.hypot(xx*.81,zz);
    if(Math.abs(xx-river(zz))<2.37||dd<4.1||rnd()<.19||districts.some(([u,v])=>Math.hypot(u-xx,v-zz)<1.88))continue;
    const n=rnd()<.62?2:1;
    for(let j=0;j<n;j++){
     const h=.52+rnd()*(dd>10?2.91:1.24);
     const px=xx+(j-(n-1)*.5)*1.25;
     building(px,zz,(n===2?.98:2.19),1.5+rnd()*.9,h,0xe7e9e8);
     if(n===1&&rnd()<.5)building(xx-.4,zz-1.18,1.35,.69,h*.69,0xf2eee7)
    }
   }
 }
 for(let arm=0;arm<7;arm++){
  const ang=arm*Math.PI*2/7+.2;let x=.1,z=1.1;
  for(let i=1;i<=19;i++){
    const t=i*.45,k=ang+.23*Math.sin(t*.93);
    const nx=.1+t*Math.cos(k),nz=1.1+t*Math.sin(k);
    line(x,z,nx,nz,.172,.035,0xf3edcd);x=nx;z=nz
  }
 }
 const railZ=x=>2.75+1.39*Math.sin(.27*x+.65);
 for(let j=-95;j<95;j++){
   const x=j*.32,y=railZ(x),y2=railZ(x+.32);
   line(x,y,x+.32,y2,.39,.195,0x98a29f);
   for(const d of [-.094,.094])line(x,y+d,x+.32,y2+d,.03,.215,0x525e69);
   if(j%4===0)model('wall',x,.102,y,.13,.23,.32,0xd2d7cf)
 }
 for(const [id,[x,z]] of districts.entries()){
   tile(x,z,2.15,1.64,0xf5f0dc,.122);
   if(id===0){
    for(let j=-1;j<2;j++){
      model('wall',x,.51,z+j*.51,2,.69,.448,0xf1f0eb);
      model('roof',x,.89,z+j*.51,2.01,.57,.45,0x9cb8bf)
    }
   }else if(id===1||id===4){
    for(let k=0;k<3;k++)model('drum',x,.24+k*.17,z,1.55-.42*k,.2,1.55-.42*k,k===1?0x7bc2c8:0xe9eae4)
   }else if(id===2){
    for(let j=-1;j<=1;j++)building(x+j*.74,z,.63,1.35,2.4-.69*Math.abs(j),0xf3f2ef)
   }else{
    building(x,z,1.93,1.26,.65,0xfaf5ed);building(x+.54,z,.6,.89,1.15,0xebecea);
    if(id===5){tile(x-.41,z,.58,.16,0xe78370,.706);tile(x-.41,z,.16,.62,0xe78370,.708)}
   }
 }
 for(let i=0;i<3150;i++){
   const x=rnd()*49-24.5,z=rnd()*34-17;
   if(Math.abs(x-river(z))<1.23||Math.abs(z-railZ(x))<.29||Math.abs((x+32-.7)%3.2-1.6)>1.22||Math.abs((z+38-.2)%3.8-1.9)>1.45)continue;
   const a=.088+rnd()*.164;
   model('wall',x,a,z,.04,a*2,.04,0x777756);
   model(i%4?'tree':'pine',x,a*2.25,z,a,a*(1.04+rnd()*.7),a,[0x60995d,0x438350,0x8cb85d,0x66a457,0xa8c25e][i%5])
 }
 const basis={flat:new T.BoxGeometry(),wall:new T.BoxGeometry(),glass:new T.BoxGeometry(),tree:new T.IcosahedronGeometry(1,0),pine:new T.ConeGeometry(.94,2.7,6),drum:new T.CylinderGeometry(.5,.5,1,32),roof:new T.SphereGeometry(.5,10,7)};
 const mat=new T.MeshLambertMaterial({flatShading:true});
 for(const [kind,records] of Object.entries(sets)){
   const group=new T.InstancedMesh(basis[kind],mat,records.length);
   records.forEach(([mx,col],i)=>{group.setMatrixAt(i,mx);group.setColorAt(i,scratch.setHex(col))});
   group.castShadow=!['flat','glass'].includes(kind);group.receiveShadow=true;scene.add(group)
 }
 const train=Array.from({length:4},(_,i)=>{
  const o=new T.Mesh(new T.BoxGeometry(.61,.225,.271),new T.MeshLambertMaterial({color:i?0xffeede:0xf49246}));scene.add(o);return o
 });
 return {canvas:r.domElement,render(w,h,angle,focusX,focusZ,scale,time){
   const v=scale*h/w;
   if(r.domElement.clientWidth!==w||r.domElement.clientHeight!==h||r.domElement.width!==Math.floor(w*r.getPixelRatio()))r.setSize(w,h,false);
   Object.assign(camera,{left:-scale/2,right:scale/2,top:v*.5,bottom:-v*.5});camera.updateProjectionMatrix();
   camera.position.set(focusX+Math.sin(angle)*21,24,focusZ+Math.cos(angle)*21);camera.lookAt(focusX,0,focusZ);
   for(let i=0;i<train.length;i++){
    const x=(time*1.16+15)%44-22-i*.67;
    train[i].position.set(x,.356,railZ(x));train[i].rotation.y=-Math.atan(.375*Math.cos(x*.27+.65))
   }
   r.render(scene,camera);
   return (x,z,y=0)=>{const pt=new T.Vector3(x,y,z).project(camera);return [(pt.x+1)*w/2,(1-pt.y)*h/2]}
 }}
}


// Canvas fallback keeps the same projected points and picking in graphics-safe mode.
function paperCity(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 return {canvas,render(w,h,a,cx,cz,scale){
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const u=w/scale,cs=Math.cos(a),sn=Math.sin(a);
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#c1dc95';c.fillRect(0,0,w,h);
  c.translate(w/2,h/2);c.scale(u,u*.752);c.rotate(a);c.translate(-cx,-cz);
  c.lineWidth=2.5;c.strokeStyle='#72c9d3';c.beginPath();
  for(let i=-60;i<=60;i++)c.lineTo(-3.12+Math.sin(i*.195)*1.14,i/2);
  c.stroke();c.fillStyle='#f9f8ed';
  for(let x=-36;x<36;x+=3)c.fillRect(x,-30,.31,60);
  for(let y=-30;y<30;y+=3)c.fillRect(-36,y,72,.32);
  for(let i=-12;i<12;i++)for(let j=-10;j<10;j++){
   let x=i*3+1.5,z=j*3+1.5;
   if(Math.abs(x+3)<1.6)continue;
   if(Math.hypot(x,z)>4&&(i+2*j)%5){
    c.fillStyle='#8893898e';c.fillRect(x-.61,z-.57,1.77,1.64);
    c.fillStyle='#d4dbd8';c.fillRect(x-.89,z-.76,1.69,1.69);
    c.fillStyle='#fcfcfa';c.fillRect(x-.98,z-.95,1.69,1.49)
   }else for(let q=1;q<16;q++){
    c.beginPath();c.arc(x+Math.cos(i+q*17),z+Math.sin(j+q*33),.27,0,TAU);
    c.fillStyle=q%3?'#6ca86c':'#9ec959';c.fill()
   }
  }
  return (x,z)=>[(cs*(x-cx)-sn*(z-cz))*u+w/2,(sn*(x-cx)+cs*(z-cz))*u*.752+h/2]
 }}
}
function openAtlas(id,rail=false){
 const coords=rail?sidings:districts,places=rail?railStops:areas,b=railBook(),current=rail?b.at:state.area;
 const enabled=i=>rail?i<=b.open:allowed(i),active=rail&&current<0?b.open:current;
 const pins=places.map((v,i)=>markup(rail?'railPin':'map',
  '<i>'+(enabled(i)?(stamp8(rail?[1,7,3,8,6][i]:[1,2,5,7,0,4,3][i])):icon('lock',17))+'</i><span>'+v.name+'</span>',i,
  'cityPin'+(i===current?' here':'')+(enabled(i)?'':' sealed'))).join('');
 const tabs=rail?markup('railBook','零件与口述史　'+b.parts.length+'/10')+ (onLine()?markup('railBack','返回'+region().name):markup('map','城市地图')):
   [['bag','背包'],['tree','记忆树'],['settings','设置']].map(([k,n])=>markup(k,icon(k,17)+' '+n)).join('');
 const foot='<div class="atlasDock"><div><span>'+(rail?'07 β　 /　 OLD LINE':'K–07　 /　 CITY ATLAS')+'</span><b>'+(rail?'七号旧线':'路线地图')+'　'+pad(coords.filter((_,i)=>enabled(i)).length)+' / '+pad(coords.length)+'</b></div>'+
  (rail?cta('railEnter','继续旧线',active):markup('railMap','七号旧线　↗','','lineLink'))+'</div>';
 show('<section id="atlas"><div id="blocks"></div><div class="miniature"></div><svg id="paths" aria-hidden="true"></svg><div id="cityPins">'+pins+'</div>'+
  '<nav class="atlasNav">'+tabs+'</nav>'+dismiss()+'<div class="atlasScale">'+markup('magnify','＋',1)+markup('magnify','−',-1)+markup('recenter',icon('scan',20))+'</div>'+
  '<div class="atlasTip">点选站点查看详情　·　拖动地图探索</div>'+foot+'<aside id="district" hidden></aside></section>',rail?'railPanel':'map','atlasOverlay');
 const root=$('atlas'),stage=$('blocks'),tags=[...$('cityPins').children],paths=$('paths');
 const a=atlas={rail,coords,places,enabled,root,current,focus:null,zoom:1,dx:0,dz:0,
  reset(){this.zoom=1;this.dx=this.dz=0},magnify(d){this.zoom=clamp(this.zoom*Math.exp(d),.83,2.9)}};
 const stops=rail?[[0,1,2,3,4]]:[[0,1,2,3],[0,4],[1,5],[1,6]];
 paths.innerHTML=stops.map((_,j)=>'<polyline fill="none" stroke="'+(j?'#365352':'#995332')+'" stroke-width="2.5" stroke-dasharray="4 7" stroke-linecap="round"/>').join('');
 for(const [i,pin] of tags.entries())pin.setAttribute('aria-label',places[i].name+(enabled(i)?'，查看地点':'，查看解锁条件'));
 for(const [i,btn] of [...root.querySelectorAll('.atlasScale button')].entries())btn.setAttribute('aria-label',['放大','缩小','复位'][i]);
 if(!miniCity){
   try{miniCity=rig?cityModel():paperCity()}catch{miniCity=paperCity()}
 }
 stage.appendChild(miniCity.canvas);
 let angle=0,cx=0,cz=0,scale=0,last=0,t=0,hold=false,pressed=null;
 for(const tag of tags){tag.onpointerenter=()=>hold=true;tag.onpointerleave=()=>hold=false}
 const fingers=new Map();
 const pinch=()=>{const [u,v]=fingers.values();return Math.max(10,Math.hypot(u.clientX-v.clientX,u.clientY-v.clientY))};
 stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);pressed=e;fingers.set(e.pointerId,e);stage.classList.add('panning')};
 stage.onpointerup=stage.onpointercancel=e=>{fingers.delete(e.pointerId);pressed=fingers.values().next().value;if(!pressed)stage.classList.remove('panning')};
 stage.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  if(fingers.size>1){
   const before=pinch();fingers.set(e.pointerId,e);a.magnify(Math.log(pinch()/before));return
  }
  fingers.set(e.pointerId,e);
  const x=(e.clientX-pressed.clientX)*scale/root.clientWidth,z=(e.clientY-pressed.clientY)*scale/root.clientWidth/.752;
  a.dx=clamp(a.dx-Math.cos(angle)*x-Math.sin(angle)*z,-12,12);
  a.dz=clamp(a.dz+Math.sin(angle)*x-Math.cos(angle)*z,-8,8);pressed=e
 };
 root.onwheel=e=>{if(!e.target.closest('#district')){e.preventDefault();a.magnify(clamp(-e.deltaY*.0015,-.32,.32))}};
 function draw(ms){
  if(!root.isConnected||atlas!==a)return;
  const dt=Math.min(.09,(ms-last)*.001),k=!scale||gentleMotion()?1:1-Math.exp(-dt*7.8);
  last=ms;
  if(!hold&&!pressed&&a.focus==null&&!gentleMotion()&&state.fx&&!a.dx&&!a.dz)t+=dt;
  const w=root.clientWidth,h=root.clientHeight,ratio=w/h,vertical=ratio<.94;
  if(!w||!h){requestAnimationFrame(draw);return}
  const focus=a.focus!=null,pt=focus?coords[a.focus]:[0,0],bottom=w<=660&&h>=540;
  const targetAngle=(vertical?1.52:.135)+.055*Math.sin(t*.46);
  angle+=(targetAngle-angle)*k;
  const fit=vertical?Math.max(14,25*ratio):Math.max(25,14.9*ratio);
  const span=fit/(focus?1.83:1)/a.zoom;
  scale+=(span-scale)*k;
  const dx=focus&&!bottom?Math.min(.23,206/w)*span:0;
  const dz=focus&&bottom?span*.22/(ratio*.752):-.62;
  cx+=(pt[0]+a.dx+dx*Math.cos(angle)+dz*Math.sin(angle)-cx)*k;
  cz+=(pt[1]+a.dz-dx*Math.sin(angle)+dz*Math.cos(angle)-cz)*k;
  const project=miniCity.render(w,h,angle,cx,cz,scale,gentleMotion()?0:ms*.001);
  const pos=coords.map(([x,z])=>project(x,z,.45));
  tags.forEach((el,i)=>{
   const [x,y]=pos[i];el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
   el.classList.toggle('picked',a.focus===i);
   el.tabIndex=(x<10||x>w-10||y<28||y>h)?-1:0
  });
  stops.forEach((path,i)=>paths.children[i].setAttribute('points',path.map(j=>pos[j].join(',')).join(' ')));
  requestAnimationFrame(draw)
 }
 if(id!=null)focusDistrict(id);
 draw(performance.now())
}
function focusDistrict(i){
 const a=atlas;
 if(!a?.root.isConnected)return;
 const panel=$('district');
 a.reset();a.focus=i??null;
 panel.hidden=i==null;a.root.classList.toggle('zoomed',i!=null);music.cue('tap');
 if(i==null){panel.replaceChildren();return}
 const v=a.places[i],rail=a.rail,b=railBook(),here=i===a.current,ok=a.enabled(i);
 const art=rail?v.art:v.bg,back=markup('atlasBack','‹　返回全图','','atlasBack');
 let body='',action='';
 if(rail){
  body='<p>'+v.era+'　 /　'+v.role+' · '+v.guide+'<br>'+v.gap+'　 /　'+v.skill+'</p><div class="localItems">'+[2*i,2*i+1].map(j=>'<span>'+(b.parts.includes(j)?'✓ '+railParts[j][0]:j%2?'回溯零件':'现世零件')+'</span>').join('')+'</div>';
  action=!ok?'收齐'+railStops[i-1].name+'的零件后，从站台尽头出发':here?cta('close','返回现场'):cta('railEnter','前往'+v.name,i)
 }else{
  const info=i===6?'已签收 '+countMail()+' / 3':i===3?'广播 '+state.stations.length+' / 3':i>3?(sideDone(i)?sideName(i):'支线待调查'):'遗物 '+items.filter(o=>o.zone===i&&has(o.id)).length+' / 3';
  body='<p>'+v.chapter+'　 /　'+info+'</p>';
  if(ok){
   body+='<canvas id="chart" width="720" height="440" aria-label="区域地图"></canvas>';
   if(i<3)body+='<div class="localItems">'+items.filter(o=>o.zone===i).map(o=>markup(has(o.id)?'bag':'locate',has(o.id)?'✓ '+o.name:'⌖ '+o.name,o.id)).join('')+'</div>';
   else if(here)body+='<p>'+objective()+'</p>';
  }
  action=!ok?(i===6?'获得回溯透镜':i===3?'完成一次发信':'完成'+areas[i>3?i-4:i-1].name+'的推理')+'后开放':here?cta('guide','跟随当前目标'):cta('travel','前往'+v.name,i)
 }
 panel.innerHTML=back+'<div class="atlasPhoto"><img alt="" hidden><div><span>'+pad(i+1)+'　/　'+v.en+'</span><h2>'+v.name+'</h2></div></div><article>'+body+
  (ok?action:'<div class="needs">'+icon('lock',16)+' '+action+'</div>')+'</article>';
 panel.scrollTop=0;
 const photo=panel.querySelector('img');
 loadImage(art).then(()=>{if(photo.isConnected){photo.src=img[art].src;photo.hidden=false}}).catch(()=>{});
 const chart=$('chart');
 if(!chart)return;
 plot(chart.getContext('2d'),i);
 chart.onclick=e=>{
  const bounds=chart.getBoundingClientRect(),x=(e.clientX-bounds.left)*720/bounds.width,y=(e.clientY-bounds.top)*440/bounds.height;
  const ps=mappedSignals(i);
  const dist=p=>{const [u,v]=loc(p);return Math.hypot(x-u,y-v)};
  const pick=ps.slice().sort((a,b)=>dist(a)-dist(b))[0];
  if(!pick||dist(pick)>45)return;
  if(busy)return;
  if(here){closeUI();go(pick)}
  else if(pick.key)travel(i,()=>go(points.find(p=>p.key===pick.key)));
  else cmd('locate',pick.id)
 }
}
function atlasKey(k){
 if(!atlas?.root.isConnected)return false;
 if(k==='escape'&&atlas.focus!=null){focusDistrict();return true}
 if(k==='m'||k==='escape'||k==='j'&&atlas.rail){closeUI();return true}
 if(['+','=','-','0'].includes(k)){if(k==='0')atlas.reset();else atlas.magnify(k==='-'?-.24:.24);return true}
 return false
}
