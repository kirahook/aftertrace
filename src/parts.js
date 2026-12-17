'use strict';
// Salvage meshes are shared by the field, the rotating inventory and the GLB.
function makeComponent(id){
 const T=THREE,p=new T.Group();p.name='Salvage_'+(id+1);
 const metal=(c,m=.64,r=.33)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const brass=metal(0xe5aa5b),steel=metal(0xc9d6db),black=metal(0x26343d),ceramic=metal([0x648a88,0xf3eee1,0x217779,0xd16732,0x637ea2,0x905438,0x8fd9d4,0x9daf6c,0xd89845,0x6d838d][id],.26,.34);
 const cyan=new T.MeshBasicMaterial({color:0x89ffee});
 function put(g,m,x,y,z){const a=new T.Mesh(g,m);p.add(a);a.position.set(x,y,z);return a}
 const box=(m,x,y,z,w,h,d)=>put(new T.RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.18),m,x,y,z);
 const spindle=(m,r,d,z)=>{const o=put(new T.CylinderGeometry(r,r,d,48),m,0,0,z);o.rotation.x=Math.PI/2;return o};
 const ring=(m,r,w,z)=>put(new T.TorusGeometry(r,w,10,60),m,0,0,z);
 function radial(n,r,m,z,w,h,l){for(let i=0;i<n;i++){const a=i*Math.PI*2/n;box(m,r*Math.sin(a),r*Math.cos(a),z,w,h,l).rotation.z=-a}}
 if(id===0||id===1){
  spindle(black,.49,1,0);
  for(let i=-5;i<=5;i++)ring(id?steel:brass,.507,.037,i*.068);
  for(let s of [-1,1]){spindle(ceramic,.759,.13,s*.455);ring(brass,.711,.04,s*.522);spindle(steel,.32,.22,s*.51)}
  radial(id?4:8,.5,black,.539,.08,.18,.033);spindle(black,.17,.19,.554);
  if(!id){box(brass,0,.33,.642,.105,.676,.08);box(black,0,.64,.79,.12,.16,.32)}
 }else if(id===2||id===8||id===9){
  ring(black,.743,.08,0);ring(brass,.754,.038,.085);spindle(steel,.244,.415,0);spindle(black,.13,.45,0);
  radial(id===2?8:6,.46,ceramic,0,id===2?.215:.088,.60,.09);
  if(id===8)radial(24,.827,brass,0,.096,.16,.14);
  if(id===2)p.children.slice(-8).forEach(m=>m.rotateY(.62));
  if(id===9){ring(cyan,.611,.025,0);ring(steel,.648,.028,.16);radial(12,.755,steel,.1,.06,.093,.092);ring(brass,.335,.032,.1)}
 }else if(id===4){
  for(let s of [-1,1]){box(steel,s*.242,.267,0,.105,1.1,.13);box(brass,s*.24,.644,0,.16,.282,.17)}
  box(steel,0,-.31,0,.58,.123,.13);box(black,0,-.623,0,.18,.597,.21);box(cyan,0,-.302,.08,.25,.04,.023)
 }else if(id===6){
  spindle(brass,.674,.135,-.08);
  const lens=put(new T.SphereGeometry(.62,36,24),ceramic,0,0,0);lens.scale.z=.27;ring(steel,.62,.052,.025);ring(cyan,.515,.014,.096);
  radial(12,.715,brass,0,.061,.15,.054);box(black,0,-.723,-.15,.17,.514,.18)
 }else{
  const long=id===5;
  for(let i=-1;i<=1;i++){
   box(i===0?ceramic:black,.32*i,0,0,.30,long?1.38:1.15,.51);
   for(let s of [-1,1])box(brass,.32*i,s*.574,0,.29,.08,.55);
   box(steel,.32*i,.69,0,.144,.245,.27)
  }
  box(ceramic,0,-.112,.24,1,.68,.142);box(black,0,-.112,.323,.75,.32,.047);
  for(let j=0;j<6;j++)box(j<id-1?cyan:brass,(j-2.5)*.109,-.11,.36,.056,.193,.021);
  if(id===7)ring(brass,.354,.048,.379)
 }
 return p
}
let stockroom;
function component(id,angle=null){
 if(!rig)return null;
 if(!stockroom){
  const T=THREE,r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),s=new T.Scene();
  const c=new T.OrthographicCamera(-1.38,1.38,1.08,-1.08,.1,12);c.position.z=4;r.setSize(500,390,false);
  const d=new T.DirectionalLight(0xfff2d4,4.3);d.position.set(2,3,4);
  const e=new T.DirectionalLight(0x8edfff,3.75);e.position.set(-3,2,-3);
  s.add(new T.HemisphereLight(0xf3fffc,0x637b87,2.45),d,e);
  stockroom={r,s,c,models:[],icons:[]}
 }
 const {r,s,c,models,icons}=stockroom;
 if(angle==null&&icons[id])return icons[id];
 const p=models[id]??=makeComponent(id);s.add(p);p.rotation.set(.25,angle??-.55,-.3);r.render(s,c);s.remove(p);
 if(angle!=null)return r.domElement;
 const cv=document.createElement('canvas');cv.width=250;cv.height=195;cv.getContext('2d').drawImage(r.domElement,0,0,250,195);return icons[id]=cv
}
function drawMechanism(id,known){
 const cv=$('mechanism'),g=cv.getContext('2d');let a=-.64,last=-100,hold=null;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);hold=e.clientX};
 cv.onpointermove=e=>{if(hold!==null){a+=(e.clientX-hold)*.028;hold=e.clientX}};
 cv.onpointerup=cv.onpointercancel=()=>hold=null;
 function spin(t){
  if(!cv.isConnected)return;
  if(t-last>40){
   if(hold==null&&!gentleMotion())a+=.015;
   g.clearRect(0,0,500,380);const src=known&&component(id,a);
   if(src)g.drawImage(src,0,0,500,380);
   else if(known&&img.parts)g.drawImage(img.parts,id%5*250,Math.floor(id/5)*195,250,195,0,0,500,380);
   else{g.fillStyle='#ffe6ae';g.font='100px serif';g.fillText(known?'✧':'?',213,215)}
   last=t
  }
  requestAnimationFrame(spin)
 }
 spin(0)
}
