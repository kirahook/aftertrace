'use strict';
// Rig dimensions are expressed in coordinates of the supplied front view.
// Local +Z is forward. A joint's baseline is its rest height in that view.
const portraitAtlas=document.createElement('canvas');
portraitAtlas.width=196;portraitAtlas.height=228;
portraitAtlas.getContext('2d').putImageData(new ImageData(Uint8ClampedArray.from(atob(sourcePortrait),b=>b.charCodeAt(0)),196,228),0,0);
function makeLin(parent,{T,mat,group,obj,box,tube,label}){
 const pi=Math.PI,S=Math.sin,C=Math.cos;
 const root=group(parent);root.scale.setScalar(1/630);root.name='K-07 Rin';root.base=1301;
 function joint(p,name,x,y,z=0){
   const n=group(p,x,p.base-y,z);n.name=name;n.base=y;return n
 }
 const waist=joint(root,'Pelvis',0,609),spine=joint(waist,'Spine',0,511),head=joint(spine,'Head',0,279);
 function B(p,m,x,y,z,a,b,c,r=1){return box(p,m,x,p.base-y,z,a,b,c,r)}
 function L(p,m,w,...pts){return tube(p,m,pts.map(([x,y,z])=>[x,p.base-y,z]),w)}
 function surface(p,m,n,h,at,flip=false){
  const vertices=[],uv=[],indices=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const [x,y,z,u=i/n,v=1-j/h]=at(i/n,j/h,i,j);
   vertices.push(x,p.base-y,z);uv.push(u,v);
   if(i&&j){
    const d=j*(n+1)+i,c=d-1,b=d-n-1,a=b-1;
    if(flip)indices.push(a,b,c,c,b,d);else indices.push(a,c,b,c,d,b)
   }
  }
  const mesh=new T.BufferGeometry();
  mesh.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  mesh.setIndex(indices);mesh.computeVertexNormals();
  const normals=mesh.attributes.normal,point=mesh.attributes.position;
  for(let i=0;i<=h*(n+1);i+=n+1){
   const a=new T.Vector3().fromBufferAttribute(point,i),b=new T.Vector3().fromBufferAttribute(point,i+n);
   if(a.distanceTo(b)>.01)continue;
   a.fromBufferAttribute(normals,i).add(b.fromBufferAttribute(normals,i+n)).normalize();
   normals.setXYZ(i,a.x,a.y,a.z);normals.setXYZ(i+n,a.x,a.y,a.z)
  }
  return obj(p,mesh,m,0,0,0)
 }
 function loft(p,m,rows,n=44,tweak=null){
  return surface(p,m,n,rows.length-1,(u,v,i,j)=>{
   const [y,w,d,x=0,z=0]=rows[j],a=u*2*pi;
   let point=[x+w*S(a),y,z+d*C(a)];
   return tweak?tweak(point,a,j,i):point
  })
 }
 function ribbon(p,m,rows,twist=0){
  return surface(p,m,6,rows.length-1,(u,v,i,j)=>{
   const [x,y,z,width]=rows[j],q=u*2-1;
   return [x+q*width,y,z+(1-q*q)*Math.min(3,width*.25)+twist*q]
  })
 }
 const skin=mat(0xd9a795,0,.84),shirt=mat(0xb9bec7,.12,.46),cuff=mat(0x999da7,.08,.51),
 cloth=mat(0x1c1c26,.08,.74),seam=mat(0x535562,.22,.44),coal=mat(0x111119,.1,.68),
 boot=mat(0x12131a,.31,.3),metal=mat(0x979da2,.68,.25),buckle=mat(0xb99955,.57,.32),
 web=mat(0x2b2d32,.25,.54),pack=mat(0x34383b,.2,.47),ink=mat(0x0c0b16,.09,.42),
 lock=mat(0x131323,.1,.42),bright=mat(0x26243b,.1,.45),tights=mat(0x241f23,.04,.71),
 violet=mat(0x4047a0,.25,.31),blue=mat(0x34487b,.14,.53),light=new T.MeshBasicMaterial({color:0x5cffbd});
 for(const m of [cloth,cuff,shirt,web,lock,ink,bright,coal,boot,seam])m.side=T.DoubleSide;
 // Head loft with UVs following the original eyes, cheeks and mouth.
 const faceMap=new T.CanvasTexture(portraitAtlas);faceMap.colorSpace=T.SRGBColorSpace;
 const face=new T.MeshStandardMaterial({map:faceMap,roughness:.92,emissiveMap:faceMap,emissive:0x8a7b75});
 const profile=[[126,15,18,0,-6],[141,39,43,0,-8],[166,51,54,0,-5],[186,53,57,0,-1],[204,51,59],[216,49,59],[224,47,60],[232,45,61],[240,42,57],[248,38,54],[255,31,51],[262,22,48],[268,13,46],[272,6,42],[273,.4,39]];
 loft(head,face,profile,72,([x,y,z],a)=>{
    z+=5.7*Math.exp(-x*x/33-((y-232)**2)/29)*Math.max(C(a),0);
    const px=(x+97.5)/196,py=1-(y-108)/228;
    return [x,y,z,px,py]
 });
 loft(spine,skin,[[243,20,25],[274,19,22],[296,23,27],[329,43,49],[341,25,27]]);
 loft(spine,coal,[[281,21,24],[283,22,24],[291,22,24],[293,21,24]]);
 // Crown, fringe and layered locks. Each rear lock pivots independently.
 const hair=[];
 const cap=[[116,.15,.15],[118,21,22],[124,35,38],[134,46,50],[150,56,60],[168,61,66],[189,64,68],[193,64,68]];
 loft(head,ink,cap,96,([x,y,z],a)=>[x,y,z-4]);
 for(let i=0;i<35;i++){
   const a=(i-17)*2*pi/35;
   const fringe=Math.abs(a)<.81;
   const rows=[...cap.slice(0,7),[fringe?196+(i*13%8):207,64,69]];
   const m=[ink,lock,ink,lock,ink][i%5];
   surface(head,m,6,rows.length-1,(u,v,k,j)=>{
    const [y,x,z]=rows[j],b=a+(u-.5)*.19+.14*(1-v)+.05*S(i*6.1+v*3)*(1-v);
    const ridge=1.3*S(u*pi)*v;
    return [(x+ridge)*S(b),y+(fringe&&j===7?1.7*S(u*pi):0),(z+ridge)*C(b)-3]
   })
 }
 const fall=joint(head,'Hair lining',0,188,-3);
 hair.push({pivot:fall,i:12,front:false});
 surface(fall,ink,42,6,(u,v,i,j)=>{
   const [y,w,d,z]=[[192,62,66,-4],[214,64,65,-6],[241,64,65,-10],[275,66,58,-26],[315,68,55,-55],[408,70,45,-70],[467+S(u*40)*12,69,38,-79]][j];
   const a=1.5+u*(2*pi-3);
   return [w*S(a),y,z+d*C(a)]
 });
 for(let i=0;i<25;i++){
   const angle=.86+i*(2*pi-1.72)/24,front=i<2||i>22,side=i<12?1:-1;
   const tip=(front?355:498)+21*S(47*i+7);
   const pivot=joint(head,'Hair.'+i,0,188,-3);hair.push({pivot,i,front});
   const rows=[[185,64,68,0],[205,66,70,-2],[235,67,70,-7],[275,69,front?71:62,front?-2:-26],[306,70,front?88:57,front?0:-53],[tip-18,76,front?100:42,front?1:-80],[tip,76,front?105:42,front?2:-80]];
   surface(pivot,i%3?ink:lock,7,6,(u,v,k,j)=>{
    const [y,x,z,offset]=rows[j],taper=j===6?.02:j===5?.55:1;
    const a=angle+(u-.5)*(front?.229:.28)*taper+.05*S(i+v*6)*v;
    const d=1.7*S(u*pi);
    const dx=front?v*v*side*5:0;
    return [(x+d)*S(a)+dx,y,offset+(z+d)*C(a)]
   });
   if(!front&&i%3===0){
     const path=rows.slice(1).map(([y,x,z,o],j)=>[(x+2)*S(angle),y,o+(z+2)*C(angle)]);
     L(pivot,bright,.62,...path)
   }
 }
 // Dress shirt and folded collar.
 const shirtRows=[[293,27,22],[303,62,40],[313,83,49],[333,94,59],[363,91,67,0,4],[389,88,72,0,7],[407,84,71,0,8],[430,79,63,0,6],[459,70,54,0,3],[477,70,54],[486,74,56],[493,66,53],[499,72,55],[512,65,51]];
 loft(spine,shirt,shirtRows,88,([x,y,z],a,j)=>{
   const d=S(11*a+j*.17)*2+S(7*a-j*.32)*2.8;
   const amp=j>=8?1.38:j>4?.54:.26;
   return [x+d*amp*S(a),y+amp*2*S(a*8+j*.22),z+amp*d*C(a)]
 });
 ribbon(spine,skin,[[0,294,26,22],[0,305,48,17],[0,322,61,.6]]);
 for(const s of [-1,1]){
   ribbon(spine,cuff,[[24*s,282,14,3],[25*s,304,47,12],[19*s,322,62,19],[25*s,333,66,13],[31*s,350,68,.3]],-s*4);
   L(spine,cuff,.61,[s*53,370,60],[s*52,405,67],[s*50,449,50],[s*48,482,42])
 }
 ribbon(spine,coal,[[0,323,64,6],[0,333,71,13],[0,343,73,6],[0,348,75,6]]);
 const tie=joint(spine,'Tie',0,342,0);
 ribbon(tie,boot,[[0,340,74,7],[0,381,85,12],[0,411,85,14],[0,485,71,18],[0,505,70,.5]]);
 B(tie,metal,1,366,86,21,3,4,.7);
 B(spine,blue,-40,411,73,14,6,3,.5);B(spine,blue,-27,411,77,5,6,2,.4);
 L(spine,web,7,[56,498,50],[68,436,61],[70,355,48],[63,307,4],[60,331,-55],[24,477,-65]);
 const radio=joint(spine,'Comms',68,350,54);radio.rotation.z=.15;
 B(radio,web,0,350,0,23,47,15,3);B(radio,metal,-6,314,-2,3,34,3);
 for(let i=0;i<5;i++)B(radio,seam,0,339+i*4,9,20,2,4,.4);
 B(radio,light,5,363,9,5,3,3);

 // Belt, fasteners, insignia, two utility cases and an ID lanyard.
 loft(waist,web,[[502,67,55],[507,72,58],[541,81,61],[566,87,65]]);
 loft(waist,boot,[[550,88,67],[570,91,71],[578,90,71]],56,([x,y,z])=>[x,y+6*S(2*x/100),z]);
 B(waist,buckle,0,532,65,6,46,4);B(waist,buckle,0,524,66,28,6,4);
 B(waist,metal,-11,565,72,30,17,4);B(waist,web,-11,565,75,17,10,4);
 for(const s of [-1,1]){
   const panel=joint(waist,'Belt.'+s,s*62,544,49);panel.rotation.y=s*.69;
   for(let i=-1;i<=1;i++){
    const x=i*28;
    B(panel,web,x,540,0,26,53,19,2);B(panel,pack,x,529,10,25,26,5,2);
    B(panel,seam,x,542,15,7,19,3);B(panel,metal,x,544,18,5,4,3)
   }
   B(waist,web,s*51,543,-57,43,55,30,4);B(waist,seam,s*51,535,-74,36,3,3,.3);
   B(waist,web,s*93,564,0,27,68,58,5)
 }
 B(waist,web,0,542,-69,65,60,28,4);
 label(waist,0,65,-84,55,21,'K-07','#eeeae1').rotation.y=pi;
 B(waist,light,0,558,-84,37,3,2);B(waist,light,91,524,37,8,11,6);
 L(waist,web,5,[-69,556,51],[-112,610,66],[-119,665,70],[-66,627,88],[-54,563,66]);
 const badge=joint(waist,'Badge',-111,666,68);
 B(badge,metal,0,707,0,31,62,5);B(badge,shirt,0,707,4,26,53,1);
 B(badge,blue,-3,701,5,15,18,1);B(badge,buckle,0,718,5,27,6,1);
 const tab=joint(waist,'Tab',-31,572,79);
 ribbon(tab,violet,[[0,573,0,5],[0,632,20,6],[-4,693,28,6]]);
 const skirt=joint(waist,'Pleats',0,564);
 function pleats(m,rows){
  return loft(skirt,m,rows,120,([x,y,z],a,j,i)=>{
   const amp=[4,4,3,2,1,-5][i%6]*Math.min(1,(y-538)/97);
   return [x+S(a)*amp,y+1.3*S(6*a),z+C(a)*amp]
  })
 }
 pleats(cloth,[[558,80,65],[581,94,74],[647,107,93],[701,122,103],[728,128,108],[731,127,106]]);
 pleats(seam,[[717,127,108],[721,128,109]]);
 pleats(coal,[[729,128,108],[734,127,107],[732,60,40],[729,.1,.1]]);
 const limbs=[];
 for(let s of [-1,1]){
  const hip=joint(waist,'Thigh.'+s,51*s,617),knee=joint(hip,'Knee.'+s,0,928,4),ankle=joint(knee,'Boot.'+s,0,1191,-5);
  const arm=joint(spine,'Shoulder.'+s,s*83,337),elbow=joint(arm,'Elbow.'+s,0,508,-3),hand=joint(elbow,'Hand.'+s,0,696);
  limbs.push({hip,knee,ankle,arm,elbow,hand,s});
  loft(hip,tights,[[615,38,36],[662,47,53],[709,48,53],[748,46,49],[790,40,42],[848,32,34],[887,29,31],[918,29,31,0,3],[937,28,26,0,4],[950,12,12]]);
  for(const [y,r,h] of [[733,49,11],[765,46,19],[795,43,7]]){
   loft(hip,boot,[[y,r,r+5],[y+h,r-2,r+3]]);
   B(hip,metal,s*(r-1),y+h*.5,10,7,h+2,21)
  }
  B(hip,pack,s*52,769,2,26,65,52,5);
  B(hip,web,s*65,763,1,5,47,50,2);B(hip,seam,s*68,763,11,2,4,20);
  if(s===1)B(hip,web,s*55,817,-13,7,59,17);
  loft(knee,tights,[[900,13,13],[914,26,26],[929,29,31],[945,28,30],[972,31,32,0,-4],[1001,33,38,0,-9],[1040,30,35,0,-12],[1118,19,20,0,-8],[1156,16,18,0,-4],[1208,18,21,0,-5],[1226,14,13]]);
  loft(knee,boot,[[1160,18,21,0,-4],[1174,19,22,0,-5]]);
  B(knee,metal,s*17,1168,4,5,12,10);
  B(ankle,coal,0,1288,26,57,26,136,7);
  B(ankle,boot,0,1262,26,56,43,134,18);
  B(ankle,boot,0,1237,-10,48,61,60,13);
  loft(ankle,boot,[[1196,16,20],[1204,19,22],[1220,22,35,0,7],[1238,26,50,0,16],[1260,28,54,0,30]]);
  for(let y of [1224,1240])L(ankle,seam,3,[-24,y+13,22],[0,y,43],[24,y+13,22]);
  const rumple=([x,y,z],a,j)=>{
   const h=(S(5*a+j*.89)*1.8+S(a*9+j*.44)*1.1);
   return [x+h*S(a),y+S(2*a+j*.77)*4.4,z+h*C(a)]
  };
  loft(arm,shirt,[[312,4,5],[318,20,21],[333,29,30],[357,33,36],[379,31,34],[399,35,35],[409,31,32],[417,35,34],[449,31,32],[471,31,33],[489,26,27],[501,30,32],[519,24,23]],42,rumple);
  loft(elbow,shirt,[[489,20,21],[498,29,29],[516,31,34],[528,27,29],[543,36,35],[551,31,33],[566,36,36],[592,31,32],[603,33,32],[614,28,29],[622,31,30],[632,22,23],[641,22,22]],42,rumple);
  loft(elbow,cuff,[[629,23,24],[641,23,23],[660,18,19]]);
  loft(elbow,skin,[[654,15,17],[684,13,15],[702,15,16]]);
  loft(hand,web,[[688,14,16],[695,15,17],[716,14,20],[733,12,20]]);
  for(let i=0;i<4;i++)L(hand,skin,4.5,[0,730,-14+i*9],[0,748,-14+i*9],[-6*s,763-Math.abs(i-1)*4,-14+i*9]);
  L(hand,skin,6,[-7*s,713,12],[-13*s,728,23],[-13*s,735,23]);
 }
 function move(t,phase,walk,yaw,scan,pose=0){
  const f=S(phase),breathe=S(t*1.7),flow=S(t*2.3);
  root.rotation.y=pi+yaw;
  waist.position.y=692+1.25*breathe+walk*(17*Math.abs(f)-18);
  waist.rotation.set(0,.1*f*walk,.025*C(phase)*walk);
  spine.rotation.set(.014+walk*.13,-.19*f*walk,-.01*flow);
  head.rotation.set(-.026+.025*flow-walk*.07+.19*scan, .11*S(t*.71)-.39*scan,.018*breathe);
  skirt.rotation.set(.029*flow+.038*f*walk,.047*S(phase)*walk,0);
  skirt.scale.z=1+walk*.23;tab.rotation.x=-walk*.21+.047*breathe;
  badge.rotation.x=.046*flow+.22*walk*S(phase+.25);tie.rotation.x=-.03-.21*walk*Math.abs(f);
  for(const {pivot,i,front} of hair){
    pivot.rotation.x=front?-.006+.022*flow:.02+walk*(.26+.08*S(phase+i*.2))+.047*S(i*.2+t*2);
    pivot.rotation.z=.026*S(i*.23+t*2)+walk*.056*S(phase+.72)
  }
  for(const {hip,knee,ankle,arm,elbow,hand,s} of limbs){
   const step=s*f,up=Math.max(0,s*C(phase));
   hip.rotation.set(-.025-walk*(step*.425+up*.28),0,s*.02);
   knee.rotation.x=.046+walk*(.83*up+.044);
   ankle.rotation.set(-hip.rotation.x-knee.rotation.x+walk*up*.45,s*.09,0);
   arm.rotation.set(.052+walk*step*.49,0,s*(pose?.805:.178+.013*flow+.028*walk));
   elbow.rotation.set(pose?0:-.132-.27*walk-(s===1?1.41*scan:0),0,-s*(pose?-.01:.061));
   hand.rotation.x=.066*S(t*1.4+s)
  }
 }
 move(0,0,0,pi,0);
 return {root,move}
}
