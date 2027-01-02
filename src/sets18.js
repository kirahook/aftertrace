'use strict';
// Capture the dialogue set independently of the shared actor renderer.
// Use a real camera move so the foreground and skyline travel at different speeds.
function backdrop18(shot){
 const art=shot.dataset.set,place=shot.querySelector('.place10');
 if(!place)return;
 let id=names13.findIndex((_,i)=>art13(i)===art||art13(i)+'Echo'===art);
 if(id<0)id=({well9:4,city10:1,seedbay:10,reunion:3})[art]??street13();
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.className='place10';canvas.style.animation='none';
 let raf,env,start,last=-1,w,h,closed=false;
 function clean(){closed=true;cancelAnimationFrame(raf);env?.dispose();env=null;window.removeEventListener('resize',resize)}
 function resize(){last=-1;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
 function tick(now){
  if(closed||!shot.isConnected)return clean();
  try{
   env??=buildDistrict13(id,false);
   start??=now;
   const t=(now-start)/1000;
   if(last<0||now-last>100){
    last=now;
    const r=rig.renderer,ow=r.domElement.width,oh=r.domElement.height;
    if(w!==innerWidth||h!==innerHeight){
     w=innerWidth;h=innerHeight;const s=Math.min(1,920/w,710/h);canvas.width=Math.round(w*s);canvas.height=Math.round(h*s)
    }
    const {scene,camera}=env,a=lively15()?motionEase(t/6):.5;
    camera.position.set(-1.7+.72*a,1.76+.14*a,id<7?-.52-a:4.2-a);
    camera.fov=44;camera.aspect=w/h;camera.lookAt(.72,1.63,-9);camera.updateProjectionMatrix();
    try{
     r.setSize(canvas.width,canvas.height,false);r.render(scene,camera);
     ctx.drawImage(r.domElement,0,0);if(place.isConnected)place.replaceWith(canvas)
    }finally{r.setSize(ow,oh,false);lastRigFrame=-1}
   }
   if(lively15()&&t<6)raf=requestAnimationFrame(tick)
  }catch(e){console.warn('Dialogue set',e);clean()}
 }
 window.addEventListener('resize',resize);raf=requestAnimationFrame(tick);
 return clean
}

// Side-on traversal shares the district architecture. The camera tracks the
// platform coordinates independently from the touch and collision layer.
function trackSet18(scope,id,levels){
 if(!rig)return;
 const T=THREE,env=buildDistrict13(id,false),{scene,camera}=env;
 const cv=document.createElement('canvas'),c=cv.getContext('2d');
 const parts=[],mats=[],cube=new T.BoxGeometry();
 if(levels){
  const colors=[0x243741,0x91613a,0x495057,0xcaa774,0x466273];
  for(const color of colors)mats.push(new T.MeshStandardMaterial({color,roughness:.63,metalness:.36}));
  mats.push(new T.MeshBasicMaterial({color:0xffcd77}));
  const box=(i,x,y,z,w,h,d,angle=0)=>{
   const o=new T.Mesh(cube,mats[i]);parts.push(o);
   o.position.set((x-768)/90,(512-y)/90+3,z);o.scale.set(w/90,h/90,d/90);o.rotation.z=angle;scene.add(o)
  };
  for(const y of levels){
   box(0,768,y+17,-.24,1740,31,81);box(3,768,y+2,0,1740,5,12);
   for(let i=0;i<=12;i++){
    const x=i*128;box(1,x,y+65,-.35,15,98,21);box(2,x+64,y+51,-.36,153,12,18,i%2?.46:-.46);
    box(4,x,y-49,-.54,8,98,8);box(5,x,y-99,-.54,13,8,13);box(2,x+64,y-91,-.54,128,6,6);
    for(let j=0;j<3;j++)box(5,x+21+j*18,y+19,-.04,12,5,5)
   }
  }
  for(let j=0;j<6;j++){box(0,32+j*294,550,-.78,37,1250,41);box(1,32+j*294,550,-.62,21,1250,16)}
 }
 let last='';
 scope.end(()=>{env.dispose();cube.dispose();mats.forEach(m=>m.dispose())});
 return function draw(dest,x,y,w,h){
  const ratio=w/h,key=[Math.round(x/23),Math.round(y/23),ratio].join('/');
  if(last!==key){
   last=key;
   const r=baseRenderer13??=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
   const a=levels?(x-768)/330:(x-760)/148;
   if(levels){
    camera.position.set(a,3,14);camera.rotation.set(0,0,0);
    camera.aspect=1.5;camera.fov=2*Math.atan(512/(14*90))*180/Math.PI;camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]=-a*90/768;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
   }else{
    camera.position.set(a,5.8-y*.004,5.6);camera.fov=50;camera.aspect=ratio;
    camera.lookAt(a*.48,4.3-y*.003,-14);camera.updateProjectionMatrix()
   }
   cv.width=levels?1440:1024;cv.height=Math.round(cv.width/ratio);
   r.setSize(cv.width,cv.height,false);r.render(scene,camera);stamp13=-10;
   c.drawImage(r.domElement,0,0)
  }
  dest.drawImage(cv,0,0,w,h)
 }
}
// Reconstruct the two archival reels in their original districts.
function reel18(z){
 const env=buildDistrict13(z,false),actor=witness16(z?9:11);
 const {scene,camera}=env,light=new THREE.DirectionalLight(0xffe1bf,1.43);
 actor.group.position.set(.15,0,-6);
 actor.group.scale.setScalar(.001);actor.group.rotation.y=-.21;
 light.position.set(-2,3,4);scene.add(actor.group,light);
 return {dispose(){actor.dispose();env.dispose()},draw(t,shot,text){
  const r=baseRenderer13??=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
  const d=Math.min(1.36,devicePixelRatio,1440/W,980/H);
  if(r.domElement.width!==Math.round(W*d)||r.domElement.height!==Math.round(H*d))r.setSize(Math.round(W*d),Math.round(H*d),false);
  const f=gentleMotion()?0:motionEase(t/17.5);
  const close=shot>0&&actor.source;
  camera.aspect=W/H;camera.fov=close?32:46;
  camera.position.set(close?shot===1?-1.25:.79:-2+f,close?1.55:2.27,close?-3.6-f*.46:1.5-f);
  camera.lookAt(close?.15:.4,close?1.405:1.26,-6);camera.updateProjectionMatrix();
  actor.perform(t,shot,text,gentleMotion()||!state.fx,0,0,31);
  r.render(scene,camera);stamp13=-10;
  ctx.drawImage(r.domElement,0,0,W,H)
 }}
}
