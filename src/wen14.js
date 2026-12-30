'use strict';
async function wen14(scope,view){
 if(!rig)return;
 const host=archive8.querySelector('.desk14 aside'),button=host.querySelector('.art14'),demo=host.querySelector('.demo14'),zoom=host.querySelector('.zoom14');
 let full=false,active=true,actor,portrait=false,angle=-.18,drag=null;
 scope.end(()=>{
  active=false;actor?.dispose();
  if(host.contains(rig.canvas)){rig.canvas.remove();rig.renderer.setSize(640,640,false);lastRigFrame=-1}
 });
 try{
  const data=await meshData13(4);
  if(!active)return;
  actor=await buildShift13(4,data);
  if(!active){actor.dispose();return}
  const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.04,10);
  scene.add(actor.group,new T.HemisphereLight(0xfffaff,0xd1d9ed,1.56));
  for(const [x,y,z,c,v] of [[-2,4,5,0xffefe2,2.6],[4,2,1,0xb1eaff,.9],[1,3,-3,0xffcc92,3.5]]){
   const l=new T.DirectionalLight(c,v);l.position.set(x,y,z);scene.add(l)
  }
  host.append(rig.canvas);host.classList.add('live14');button.hidden=false;
  zoom.hidden=demo.hidden=false;
  const syncLabel=()=>{demo.textContent=view.preview?'返回实时':view.pose==='pass'?'演示收听':'演示交接'};
  scope.add(demo,'click',e=>{
   e.stopPropagation();
   view.preview=view.preview?0:performance.now()/1000+3;
   syncLabel()
  });
  scope.add(zoom,'click',e=>{
   e.stopPropagation();full=!full;zoom.textContent=full?'半身':'全身';w=0
  });
  scope.add(button,'click',e=>{
   e.stopPropagation();portrait=!portrait;zoom.hidden=demo.hidden=portrait;button.textContent=portrait?'查看模型':'查看原画';
   host.classList.toggle('live14',!portrait)
  });
  scope.add(rig.canvas,'pointerdown',e=>{drag=[e.clientX,angle];rig.canvas.setPointerCapture(e.pointerId)});
  scope.add(rig.canvas,'pointermove',e=>{if(drag)angle=drag[1]+(e.clientX-drag[0])*.012});
  scope.add(rig.canvas,'lostpointercapture',()=>drag=null);
  let lastStatic, last=-1,w=0,h=0,start=performance.now()/1000;
  scope.animate(now=>{
   if(portrait||now-last<1/30)return;
   last=now;
   if(view.preview&&now>=view.preview){view.preview=0;syncLabel()}
   const t=now-start,still=gentleMotion()||!state.fx;
   const pose=view.preview?(view.pose==='pass'?'receive':'pass'):view.pose;
   const staticKey=still?[angle,pose,view.power,w,h].join('/'):null;
   if(w!==host.clientWidth||h!==host.clientHeight){
    w=host.clientWidth;h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();
    const s=Math.min(1.65,1150/Math.max(w,h));rig.renderer.setSize(Math.round(w*s),Math.round(h*s),false);
    const mobile=matchMedia("(max-aspect-ratio:4/5)").matches,y=full?.83:mobile?1.335:1.15;
    camera.position.set(0,y+.02,full?Math.max(3.6,2.06/camera.aspect):mobile?1.53:Math.max(2.18,1.28/camera.aspect));camera.lookAt(0,y,0);
    actor.group.position.x=mobile?-(full?.39:.098)*camera.aspect:.05
   }else if(still&&lastStatic===staticKey)return;
   lastStatic=staticKey;
   actor.group.rotation.y=angle+(still?0:.04*Math.sin(t*.68));
   actor.animate(t,0,still,pose,view.power);
   rig.renderer.render(scene,camera)
  })
 }catch(err){console.warn('温栀模型不可用，保留原画',err)}
}
