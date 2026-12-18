'use strict';
// Parcel tower. Render only while the title is visible, then release its GL resources.
function originalIntro(){
 const gate=document.getElementById('loading'),cv=document.getElementById('freight');
 const start=document.getElementById('startRide'),skip=document.getElementById('unstack');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const abort=new AbortController(),listen=(node,k,f,opts)=>node.addEventListener(k,f,{...opts,signal:abort.signal});
 let first=0,cleared=false,callback=null,queued=false,leaving=false,scene,renderer,camera,blocks=[],hoverX=0,hoverY=0;
 let frame=0,auto=0;
 function stamp(kind){
  const a=document.createElement('canvas');a.width=512;a.height=512;const c=a.getContext('2d');
  let seed=883;const rand=()=>((seed=seed*48271%2147483647)/2147483647);
  c.fillStyle=['#e59856','#d98641','#efad6b','#df9048','#cd7937'][kind];c.fillRect(0,0,512,512);
  for(let i=0;i<72000;i++){c.fillStyle=rand()<.49?'#34180513':'#ffe2ad1a';c.fillRect(rand()*512,rand()*512,rand()*3,1)}
  c.fillStyle='#5c271f32';c.fillRect(190,0,119,512);c.fillStyle='#ffd29d66';c.fillRect(193,0,111,512);
  c.fillStyle='#261d17';c.font='bold 21px Arial';c.fillText('A F T E R T R A C E',29,50);
  c.fillRect(29,65,450,3);
  c.font='bold 89px Arial';c.fillText('07',29,170);c.font='bold 22px Arial';c.fillText('夜 班 邮 件',334,160);
  if(kind===0||kind===2){
   c.fillStyle='#211e19';c.beginPath();c.roundRect(45,214,420,236,32);c.fill();
   c.fillStyle='#f4ac66';for(const x of [189,284])c.fillRect(x,277,38,110);
   c.fillStyle='#f6edd7';c.font='bold 15px Arial';c.fillText('FIELD UNIT     /     K–07',165,488)
  }else if(kind===4){
   c.fillStyle='#40251666';c.fillRect(0,254,512,6);c.fillStyle='#e6ac6fcc';c.fillRect(0,196,512,119);
   c.fillStyle='#251e16';c.font='bold 118px Arial';c.fillText('↑↑',149,407)
  }else{
   c.fillStyle='#f5efe2';c.fillRect(44,199,420,237);
   c.fillStyle=kind===1?'#b83d1f':'#197167';c.fillRect(44,199,420,48);
   c.fillStyle='#fffcee';c.font='bold 23px Arial';c.fillText(kind===1?'FRAGILE   /   易 碎':'ARCHIVE   /   记 忆',65,232);
   c.fillStyle='#21211d';c.font='bold 24px Arial';c.fillText('穹顶车站    →    海风月台',68,292);
   for(let x=68;x<439;x+=3+Math.floor(rand()*5))c.fillRect(x,325,1+Math.floor(rand()*4),58);
   c.font='18px monospace';c.fillText('2118   07    004   K07   ×   01',68,414)
  }
  const tx=new THREE.CanvasTexture(a);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx
 }
 // Low-power path projects the same moving parcel faces onto a 2D canvas.
 function softStack(){
  const g=cv.getContext('2d'),T=THREE;
  let density=1;
  return {
   setPixelRatio(d){density=d},
   setSize(w,h){cv.width=w*density;cv.height=h*density},
   dispose(){},forceContextLoss(){},
   render(scene,camera){
    const w=cv.width/2,h=cv.height/2,list=[];
    g.clearRect(0,0,w*2,h*2);
    scene.updateMatrixWorld();camera.updateMatrixWorld();
    const project=p=>{p.project(camera);p.x=(1+p.x)*w;p.y=(1-p.y)*h;return p};
    for(const {mesh:o} of blocks){
     if(!o.visible)continue;
     const base=project(new T.Vector3(o.position.x,0,o.position.z));
     g.fillStyle='rgba(46,26,14,'+(.13/(1+o.position.y*1.6))+')';
     g.beginPath();g.ellipse(base.x-h*.11,base.y,h*.29,h*.035,0,0,Math.PI*2);g.fill();
     for(let j=0;j<6;j++){
      const axis=new T.Vector3().setComponent(j>>1,j%2?-1:1);
      const right=Math.abs(axis.x)?new T.Vector3(0,0,-axis.x):new T.Vector3(axis.y?1:axis.z,0,0);
      const up=new T.Vector3().crossVectors(axis,right);
      const vertices=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([x,y])=>project(axis.clone().addScaledVector(right,x).addScaledVector(up,y).multiplyScalar(.5).applyMatrix4(o.matrixWorld)));
      const [a,b,c]=vertices;
      if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0)list.push({vertices,j,img:o.material[j].map.image,depth:vertices.reduce((s,p)=>s+p.z,0)})
     }
    }
    list.sort((a,b)=>b.depth-a.depth);
    for(const {vertices:[a,b,c,d],j,img} of list){
     for(const [p,q,r,s] of [[a,b,c,1],[d,c,b,-1]]){
      g.save();g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.lineTo(r.x,r.y);g.closePath();
      g.strokeStyle='#c68240';g.lineWidth=1;g.stroke();g.clip();
      g.transform((q.x-p.x)*s,(q.y-p.y)*s,(r.x-p.x)*s,(r.y-p.y)*s,p.x,p.y);
      if(s<0)g.translate(-1,-1);
      g.drawImage(img,0,0,1,1);g.fillStyle=j===2?'#fff2':j===4?'#24140920':'#2c1c0f65';g.fillRect(0,0,1,1);g.restore()
     }
    }
   }
  }
 }
 function build(){
  if(reduce)return;
  const T=THREE;
  const gl=cv.getContext('webgl2',{alpha:true,antialias:true});
  if(gl){
   renderer=new T.WebGLRenderer({canvas:cv,context:gl,alpha:true,antialias:true});
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  }else renderer=softStack();
  scene=new T.Scene();camera=new T.PerspectiveCamera(31,1,.1,70);
  const sun=new T.DirectionalLight(0xfff3db,2.47);sun.position.set(5,8,5);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-5,near:.1,far:25});sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;
  scene.add(sun,new T.HemisphereLight(0xfffdfa,0xf0cdb8,1.52));
  const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({color:0x37271e,opacity:.24}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const mats=[0,1,2,3,4].map(k=>new T.MeshStandardMaterial({map:stamp(k),roughness:.91}));
  const geo=new T.RoundedBoxGeometry(1,1,1,3,.024);
  for(let row=0;row<4;row++)for(let col=0;col<4-row;col++){
   const id=blocks.length,mesh=new T.Mesh(geo,[mats[1],mats[3],mats[4],mats[4],mats[[0,2,1,0,3,1,2,1,0,2][id]],mats[0]]);
   const x=col-(3-row)/2;
   blocks.push({mesh,x,row,id,birth:.055*id+row*.081,release:3.0+(9-id)*.235,exit:null});mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)
  }
  const rc=new T.Raycaster();
  listen(cv,'pointermove',e=>{
   hoverX=e.clientX/innerWidth-.5;hoverY=e.clientY/innerHeight-.5;
   if(!auto||leaving)return;
   rc.setFromCamera({x:hoverX*2,y:-hoverY*2},camera);
   const item=rc.intersectObjects(blocks.map(b=>b.mesh),false)[0];if(item){const b=blocks.find(b=>b.mesh===item.object);if(first-b.birth>.85&&b.exit===null)b.release=Math.min(b.release,first)}
  });
  listen(cv,'pointerdown',()=>clear(false));listen(window,'resize',size);size()
 }
 function size(){
  const w=innerWidth,h=innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix()
 }
 function clear(fast){
  if(cleared)return;cv.style.pointerEvents='none';
  cleared=true;gate.classList.add('reveal');
  for(const b of blocks)b.release=Math.min(b.release,first+(9-b.id)*(fast?.012:.044));
  skip.hidden=true
 }
 function dispose(){
  cancelAnimationFrame(frame);abort.abort();
  release();cv.remove()
 }
 function release(){
  if(renderer){
   scene?.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of [].concat(o.material)){m.map?.dispose();m.dispose()}o.shadow?.dispose()});
   renderer.dispose();renderer.forceContextLoss()
  }
  blocks=[];scene=renderer=camera=null
 }
 function tick(ms){
  if(!renderer)return;
  if(!auto)auto=ms;
  const elapsed=(ms-auto)*.001;first=elapsed;
  const z=Math.max(9.24,8.46/camera.aspect);
  camera.position.set(hoverX*.55,3.06+hoverY*.25,z);camera.lookAt(0,2.23,0);
  for(const b of blocks){
   const t=elapsed-b.birth;
   if(t<0){b.mesh.visible=false;continue}
   const o=b.mesh;o.visible=true;
   const k=Math.min(1,t/.66),h=t<.66?6.1*(1-k*k):.185*Math.abs(Math.sin((t-.66)*17))*Math.exp(-6.2*(t-.66));
   if(b.exit===null&&elapsed>=b.release)b.exit=elapsed;
   const s=b.exit===null?0:Math.min(1.45,(elapsed-b.exit)*1.45),dir=b.x?Math.sign(b.x):1;
   o.position.set(b.x*1.022+dir*(1-k)*.31+dir*(2.25*s+2*s*s),b.row*1.007+.5+h+1.62*s-4.33*s*s,.039*Math.sin(b.id*74)+1.86*s);
   o.rotation.set((1-k)*.85-1.51*s,(b.id%2?1:-1)*(.023+(1-k)*.48+1.51*s),dir*((1-k)*.35-2.5*s));
   if(s>1.05)o.visible=false
  }
  if(elapsed>2.86&&!cleared)gate.classList.add('reveal');
  if(cleared||elapsed>5.6){skip.hidden=true;cv.style.pointerEvents='none'}
  renderer.render(scene,camera);
  if(elapsed<7.22&&!blocks.every(b=>b.exit!==null&&elapsed-b.exit>1))frame=requestAnimationFrame(tick);
  else if(!leaving)disposeVisual()
 }
 function disposeVisual(){
  if(!renderer)return;
  release();cv.hidden=true
 }
 function enter(){
  if(leaving)return;clear(true);queued=true;
  if(!callback){start.textContent='正在接通线路…';return}
  leaving=true;start.disabled=true;gate.classList.add('loaded');
  callback();setTimeout(()=>{dispose();gate.hidden=true},reduce?40:610)
 }
 const moon=document.getElementById('launchMoon');
 listen(moon,'click',e=>{e.stopPropagation();moon.dataset.play='yes';enter()});
 listen(start,'click',enter);listen(skip,'click',()=>clear(true));
 listen(window,'keydown',e=>{if(leaving||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(e.target===moon)moon.dataset.play='yes';enter()}
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();clear(true)}
 },{capture:true});
 try{build()}catch{disposeVisual()}
 if(renderer)frame=requestAnimationFrame(tick);else clear(true);
 return {prepare(play,site,returning){
   callback=play;gate.classList.add('prepared');
   document.getElementById('bootRetry').hidden=true;
   document.getElementById('routeStart').textContent=site;
   start.innerHTML=(returning?'继续调查':'开始探索')+'　<span aria-hidden="true">⟶</span>';
   if(queued)enter()
 }}
}
const parcelIntro=new URLSearchParams(location.search).get("intro")==="post"?originalIntro():null;
