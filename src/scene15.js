'use strict';
const lively15=()=>state.fx&&!gentleMotion();
function arrival15(host,kind){
 if(!lively15())return;
 const el=host.querySelector('article, .menu, .desk14 section, .book13, .mapTitle12, .dDetail')||host.firstElementChild;
 if(!el)return;
 el.animate([{opacity:.08,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:285,easing:'cubic-bezier(.16,.8,.3,1)'});
}
function depart15(el){
 if(el.hidden||!lively15())return;
 const shade=document.createElement('div');shade.className='wipe15';document.body.append(shade);
 shade.animate([{opacity:.68,clipPath:'inset(0)'},{opacity:0,clipPath:'inset(50% 0)'}],{duration:315,easing:'ease-out'}).onfinish=()=>shade.remove()
}
function loading15(active){
 $('wait15')?.remove();
 if(active){
  const el=document.createElement('div');el.id='wait15';el.setAttribute('role','status');el.textContent='正在同步现场';document.body.append(el)
 }
}
// Recognition is a state change. The sweep never intercepts pointer input.
function ping15(node){
 if(!node||!lively15())return;
 node.animate([{filter:'brightness(1.55)'},{filter:'brightness(1)'}],{duration:360,easing:'ease-out'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b&&!b.disabled)ping15(b)
},true);
function inspect15(id,back){
 const clue=clue13[id],T=window.THREE;
 const target=180,low=!lively15();
 let angle=found15(id)?target:((id%3)-1)*30,shown=angle,drag=null;
 const body='<article><header><span>物证室　/　'+pad(ledger15().step+1)+'</span>'+btn8('back','返回　Esc')+'</header><h1>'+clue[0]+'</h1><div id="object15"><span></span></div><div id="dial15"><i></i></div><p id="read15" role="status"></p><footer>'+btn8('turn','←　左转',-1)+btn8('turn','右转　→',1)+btn8('read','识别　E')+'</footer></article>';
 const scope=panel8('card15 evidence15',body,act,k=>{
  if(k==='escape')back();
  if(k==='arrowleft'||k==='a')act('turn',-1);
  if(k==='arrowright'||k==='d')act('turn',1);
  if(k==='e'||k==='enter')act('read')
 });
 const holder=$('object15'),msg=$('read15'),dial=$('dial15');
 const delta=()=>((angle-target)%360+540)%360-180;
 let locked18=false;
 scope.end(()=>music.hush17());
 function refresh(){
   const d=delta(),lock=Math.abs(d)<=14;
   dial.style.setProperty('--turn',50+d/3.75+'%');dial.classList.toggle('aligned',lock);
   if(lock&&!locked18)music.speak17(29,clue[1],holder);
   if(!lock&&locked18)music.hush17();
   locked18=lock;
   msg.textContent=lock?clue[1]+'　按 E 记录。':'拖动旋转，找到背面的刻痕。'+(d<0?'向右':'向左')+'转 '+Math.round(Math.abs(d))+'°';
   holder.querySelector('span').textContent=lock?'痕迹吻合':Math.round((angle%360+360)%360)+'°'
 }
 function act(a,n){
   if(a==='back')return back();
   if(a==='turn'){angle=Math.round(angle/30)*30+n*30;music.cue('tap');refresh()}
   if(a!=='read')return;
   if(Math.abs(delta())>14){music.cue('error');ping15(dial);msg.textContent='刻痕尚未对齐。'+(delta()<0?'向右':'向左')+'转 '+Math.round(Math.abs(delta()))+'°';return}
   ledger15().found|=1<<id;links13().fuses[id]|=1;
   save();music.cue('find');back();trace12('cloud')
 }
 refresh();
 scope.add(holder,'pointerdown',e=>{holder.setPointerCapture(e.pointerId);drag=[angle,e.clientX]});
 scope.add(holder,'pointermove',e=>{if(drag){angle=drag[0]+(e.clientX-drag[1])*360/holder.clientWidth;refresh()}});
 scope.add(holder,'lostpointercapture',()=>{drag=null;if(Math.abs(delta())<15)angle-=delta();refresh()});
 if(!rig){holder.classList.add('noRig15');holder.insertAdjacentHTML('beforeend','<strong>'+clue[0]+'</strong>');return}
 const scene=new T.Scene(),lens=new T.PerspectiveCamera(29,1,.02,30),prop=new T.Group(),r=rig.renderer;
 const mats=[0x323c42,0xe6b673,0xf0ddbc,0xd35837,0x325968,0x86e8d6].map((c,i)=>new T.MeshStandardMaterial({color:c,metalness:i===1?.7:.22,roughness:i===2?.86:.38}));
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,24,16),drum=new T.CylinderGeometry(1,1,1,40),loop=new T.TorusGeometry(1,.11,12,54);
 function add(g,m,x,y,z,w,h,d,rz=0){
  const o=new T.Mesh(g,mats[m]);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=rz;prop.add(o);return o
 }
 const box=(...a)=>add(cube,...a),ring=(m,x,y,z,s)=>add(loop,m,x,y,z,s,s,s);
 const disc=(m,x,y,z,s,h)=>{const o=add(drum,m,x,y,z,s,h,s);o.rotation.x=Math.PI/2};
 if([0,2,6,9].includes(id)){
  box(2,0,0,0,2.5,1.43,.068);box(3,-1.07,0,.04,.22,1.43,.02);
  if(id===2)for(let i=-1;i<2;i++)add(ball,0,i*.61,.07,.042,.19,.32,.015,.24*i);
  else if(id===6){for(let i of [-1,1])box(1,i*.57,.24,.042,1.34,.037,.014,i*.51);disc(3,0,-.07,.05,.19,.06)}
  else{
   ring(3,.76,.1,.06,.285);
   for(let i=0;i<9;i++)box(0,-.75+i*.087,-.3,.05,i%3?.046:.02,.31,.014);
   for(let i=0;i<4;i++)box(4,-.31,.47-i*.103,.05,.99-i*.092,.039,.012);
   if(id===0)for(let i=0;i<9;i++)disc(0,-1.08,i*.142-.58,.065,.033,.016)
  }
 }else if(id===1){
  add(ball,4,0,-.18,0,.54,.61,.18);box(0,0,-.81,0,.9,.31,.39);
  for(let i=-2;i<=2;i++)add(ball,4,i*.218,i===-2?.02:.47,0,.138,i===-2?.38:.56-.04*i*i,.15,-.15*i);
  for(let j=0;j<5;j++)box(1,-.27+j*.12,-.47,.158,.075,.023,.03,.25)
 }else if(id===3||id===8){
  box(id===3?1:4,0,0,0,2.61,.61,.22);
  for(let i=0;i<25;i++)box(id===3?0:2,i*.1-1.2,.16,.12,.019,i%5?.14:.31,.03);
  for(let i of [-1,1])disc(0,i*1.12,-.12,.13,.055,.05)
 }else if(id===4||id===5){
  ring(1,0,.79,0,.18);add(drum,1,0,.21,0,.42,.88,.42);
  if(id===5)add(ball,1,0,-.23,0,.71,.62,.71);else add(drum,3,0,-.34,0,.61,.94,.61);
  add(drum,0,0,-.59,0,.72,.13,.72);add(ball,3,0,-.79,0,.16,.16,.16)
 }else if(id===10){
  add(drum,4,0,-.59,0,.61,.57,.61);add(drum,1,0,-.31,0,.67,.12,.67);
  box(1,0,.3,0,.045,1.24,.045);
  for(let i=0;i<6;i++)add(ball,5,(i%2?1:-1)*.21,i*.17-.03,0,.14,.38,.064,i%2?-.95:.95)
 }else{
  disc(0,0,0,0,.94,.17);ring(1,0,0,.1,.9);disc(1,0,0,.13,.17,.14);
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12;
   box(2,.75*Math.sin(a),.75*Math.cos(a),.11,.028,j%3?.083:.19,.038,-a);
   if(id===7)box(4,Math.sin(a),Math.cos(a),0,.14,.18,.25,-a)
  }
  box(3,.15,.31,.22,.064,.81,.04,-.47)
 }
 prop.updateMatrixWorld(true);
 const z=new T.Box3().setFromObject(prop).min.z-.025;
 box(0,0,0,z,1.02,.36,.065);box(1,0,.185,z,.99,.03,.06);
 const lengths={'单长':[.68],'长短':[.44,.2],'双短':[.22,.22]}[clue[2]];
 lengths.forEach((w,i)=>box(5,lengths.length===1?0:i?-.29:.14,0,z-.04,w,.063,.018));
 scene.add(prop,new T.HemisphereLight(0xfff4eb,0xa2bccf,1.85));
 for(const [x,y,h,c] of [[-3,5,4,0xffddaf],[3,2,-2,0x92f5ff]]){
  const l=new T.DirectionalLight(c,3.2);l.position.set(x,y,h);scene.add(l)
 }
 holder.append(rig.canvas);
 let w,h,last=-1;
 scope.animate((t,dt)=>{
  if(t-last<1/30)return;
  if(w!==holder.clientWidth||h!==holder.clientHeight){
   w=holder.clientWidth;h=holder.clientHeight;
   lens.aspect=w/h;lens.position.z=Math.max(5.53,6.5/lens.aspect);lens.updateProjectionMatrix();r.setSize(Math.round(w*1.42),Math.round(h*1.42),false)
  }else if(low&&shown===angle&&last>0)return;
  shown+=(angle-shown)*(low?1:1-Math.exp(-15*(last<0?dt:t-last)));last=t;
  prop.rotation.set(.12,shown*Math.PI/180,-.06);prop.position.y=low?0:.029*Math.sin(1.4*t);
  r.render(scene,lens)
 });
 scope.end(()=>{for(const o of [cube,ball,drum,loop,...mats])o.dispose();rig.canvas.remove();r.setSize(640,640,false);lastRigFrame=-1})
}

// A single physical lens for the interviewer and the witness, in the actual district.
function shoot15(scope,id,person,beat,words){
 if(!rig||effect13(id).code===3)return false;
 const actor=castMember11(person);
 if(!actor)return false;
 const T=THREE,shot=archive8.querySelector('.stage10'),env=buildDistrict13(id,true),{scene,camera}=env;
 const [x,z]=points13(id)[3],r=rig.renderer,subject=actor.group,hero=rig.root;
 const key=new T.DirectionalLight(0xffefdc,1.02);key.position.set(-3,4,5);scene.add(key);
 subject.visible=true;subject.scale.setScalar(.001);subject.position.set(x,0,z);
 scene.add(hero,subject);hero.visible=true;
 const rim=new T.PointLight(0xffc596,3.2,3);rim.position.set(x-.65,2.21,z-.75);scene.add(rim);
 play10(archive8,true);
 shot.prepend(rig.canvas);shot.classList.add('live15');
 let start,last=-1,w,h;
 const calm=!lively15();
 actor.ready.then(()=>{last=-1});
 if(calm)actor.complete.then(()=>{last=-1});
 scope.end(()=>{
  subject.position.set(0,0,0);subject.rotation.y=0;subject.scale.setScalar(1);actor.set.add(subject);
  hero.visible=true;hero.position.set(0,0,0);rig.scene.add(hero);rig.canvas.remove();env.dispose();r.setSize(640,640,false);lastRigFrame=-1
 });
 scope.animate(now=>{
  if(now-last<1/26)return;
  if(w!==innerWidth||h!==innerHeight){
    w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,1.32,1680/w,1060/h);
    r.setSize(Math.round(w*d),Math.round(h*d),false);camera.aspect=w/h
  }else if(calm&&last>0)return;
  last=now;start??=now;const t=calm?1.5:now-start;
  const dolly=motionEase(t/3.65),a=camera.aspect;
  const span=(beat===1?1.15:1.24)-.07*dolly;
  const narrow=a<1,dist=span*(narrow?2.19:1.79),offset=span*Math.min(a,2.2)*(narrow?.025:.172);
  hero.visible=!narrow;
  camera.position.set(x+offset+.33-.15*dolly,1.59+.035*beat,z+dist);
  camera.fov=31.2;camera.lookAt(x+offset,narrow?1.39:1.505,z);camera.updateProjectionMatrix();
  subject.rotation.y=.28+.032*Math.sin(t*.71);
  const answer=calm?0:motionEase((t-.18)*1.8)*(1-motionEase((t-1.24)*1.4));
  actor.perform(t,beat,words,calm,0,beat===1?.74*answer:0);
  hero.position.set(x+offset*2.09,0,z+.59);
  rig.move(t,0,0,.92,0,0,{listen:.36*motionEase(t*1.56),lean:.14*Math.sin(t*1.5),read:beat===1?.38:0,reach:beat===1?.45*answer:0,hold:.16*answer});
  scene.userData.guide15.visible=false;
  env.cinema17(r,t,{x,z,hero17:hero})
 });
 return true
}

// Hold on a live establishing shot while the player reads. No fixed wait to advance.
function establishing15(scope,id,last){
 if(!rig)return;
 const env=buildDistrict13(id,true),{scene,camera}=env,r=rig.renderer,hero=rig.root,drone=rig.drone;
 const calm=!lively15();
 archive8.classList.add('opening15');archive8.prepend(rig.canvas);
 scene.add(hero,drone);hero.visible=drone.visible=true;
 scene.userData.guide15.visible=false;
 const sun=new THREE.PointLight(0xffd498,5,5);sun.position.set(-1,2.9,5);scene.add(sun);
 const light=new THREE.PointLight(0x73e9fb,1.12,2);scene.add(light);
 let w,h,start,stamp=-1;
 scope.end(()=>{
  rig.scene.add(hero,drone);hero.position.set(0,0,0);drone.position.set(0,0,0);drone.visible=false;
  rig.canvas.remove();r.setSize(640,640,false);lastRigFrame=-1;env.dispose()
 });
 scope.animate((now,dt)=>{
  if(now-stamp<1/24)return;
  if(w!==innerWidth||h!==innerHeight){
   w=innerWidth;h=innerHeight;
   const d=Math.min(devicePixelRatio,1.28,1570/w,1000/h);
   r.setSize(Math.round(w*d),Math.round(h*d),false)
  }else if(calm&&stamp>0)return;
  stamp=now;start??=now;
  const t=calm?5:now-start,u=motionEase(t/5.2),listen=motionEase((t-.65)/1.25)*(1-.58*motionEase((t-3.7)/1.28));
  hero.position.set(0,0,2.4);
  rig.move(t,0,0,(last?Math.PI+.48:1.85)+u*.2,0,0,{listen,read:last?.35:0});
  drone.position.set(-.72,1.52+.054*Math.sin(t*2.1),2.8+.25*u);
  drone.rotation.set(.045,.7-.52*u,.13*Math.cos(t));light.position.copy(drone.position);
  const a=camera.aspect=w/h,dist=4.5-1.62*u;
  camera.fov=36;
  camera.position.set(-.6+u*.74,1.11+.55*u,2.4+dist);
  camera.lookAt(-.17*dist*Math.min(2.35,a),a<1?1:1.24,2.4);
  camera.updateProjectionMatrix();env.cinema17(r,t,{x:0,z:2.4,hero17:hero})
 })
}
