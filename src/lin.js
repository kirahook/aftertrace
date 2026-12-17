'use strict';
// Anticipation, settle, contact hold and slower recovery. Shared with live pickups.
function motionEase(t){t=Math.max(0,Math.min(t,1));return t*t*t*(10+t*(-15+6*t))}
function gather(u){return motionEase((u-.022)/.428)*(1-motionEase((u-.535)/.465))}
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
 // Reproject the source fabric in rest coordinates. Back folds sample
 // adjacent unmarked panels so there is no mirrored necktie on the back.
 const swatch=new T.Texture(weave);swatch.colorSpace=T.SRGBColorSpace;
 swatch.anisotropy=4;
 if(weave.complete)swatch.needsUpdate=true;
 else weave.addEventListener('load',()=>swatch.needsUpdate=true,{once:true});
 const satin=new T.MeshStandardMaterial({map:swatch,roughness:.46,metalness:.04,emissive:0x58565a,emissiveMap:swatch,side:T.DoubleSide});
 const skirtMat=satin.clone();skirtMat.roughness=.59;skirtMat.metalness=.16;
 const tex=(a,x,y)=>[...a,(x-136)/566,1-(y-110)/636];
 const skin=mat(0xd9a795,0,.84),shirt=mat(0xb9bec7,.12,.46),cuff=mat(0x999da7,.08,.51),
 cloth=mat(0x1c1c26,.08,.74),seam=mat(0x535562,.22,.44),coal=mat(0x111119,.1,.68),
 boot=mat(0x12131a,.31,.3),metal=mat(0x979da2,.68,.25),buckle=mat(0xb99955,.57,.32),
 web=mat(0x2b2d32,.25,.54),pack=mat(0x34383b,.2,.47),ink=mat(0x0c0b16,.09,.42),
 lock=mat(0x131323,.1,.42),bright=mat(0x26243b,.1,.45),tights=mat(0x241f23,.04,.71),
 violet=mat(0x4047a0,.25,.31),blue=mat(0x34487b,.14,.53),light=new T.MeshBasicMaterial({color:0x5cffbd});
 for(const m of [cloth,cuff,shirt,web,lock,ink,bright,coal,boot,seam])m.side=T.DoubleSide;
 // Head loft with UVs following the original eyes, cheeks and mouth.
 const faceMap=new T.CanvasTexture(portraitAtlas);faceMap.colorSpace=T.SRGBColorSpace;
 faceMap.anisotropy=8;
 const face=new T.MeshStandardMaterial({map:faceMap,roughness:.88,emissiveMap:faceMap,emissive:0xb3a49f});
 const profile=[[126,15,18,0,-6],[141,39,43,0,-8],[166,51,54,0,-5],[186,53,57,0,-1],[204,51,59],[216,49,59],[224,47,60],[232,45,61],[240,42,57],[248,38,54],[255,31,51],[262,22,48],[268,13,46],[272,6,42],[273,.4,39]];
 loft(head,face,profile,112,([x,y,z],a)=>{
    z+=5.7*Math.exp(-x*x/33-((y-232)**2)/29)*Math.max(C(a),0);
    const px=(x*.994+97.8)/196,py=1-(y-108)/228;
    return [x,y,z,px,py]
 });
 // Curved cornea, painted amber irises and upper lids. Eyelids close on
 // separate pivots so the projected face and silhouette stay registered.
 const lids=[],lashInk=mat(0x1a0f1c,0,.76);
 const silk=mat(0x292b40,.16,.42);silk.side=T.DoubleSide;
 for(const s of [-1,1]){
   const a=document.createElement('canvas');a.width=320;a.height=180;
   const g=a.getContext('2d');
   const grad=g.createLinearGradient(0,32,0,138);
   grad.addColorStop(0,'#946866');grad.addColorStop(1,'#dcb7a8');g.fillStyle=grad;g.fillRect(0,0,320,180);
   g.save();g.translate(150,79);g.scale(.88,1.07);
   const iris=g.createLinearGradient(0,-62,0,60);iris.addColorStop(0,'#170e28');iris.addColorStop(.45,'#74271a');iris.addColorStop(.85,'#ef8028');iris.addColorStop(1,'#ffd991');
   const spot=(x,y,r,q)=>{g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=q;g.fill()};
   spot(0,0,78,'#311325');spot(0,0,70,iris);
   for(let j=0;j<46;j++){
    const b=pi*j/23;g.strokeStyle=j%2?'#ffd08851':'#4d120d40';g.lineWidth=1.8;
    g.beginPath();g.moveTo(S(b)*41,C(b)*41);g.lineTo(S(b)*(53+j%13),C(b)*(53+j%13));g.stroke()
   }
   spot(0,-6,35,'#210e1e');spot(s*-34,-27,14,'#fff7db');spot(s*43,22,6,'#ffecb0');spot(s*31,38,3.5,'#fff');g.restore();
   const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   const spec=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide});
   const eyeDepth=x=>60*Math.sqrt(1-(x/50)**2)+1.04;
   const arc=(u,v)=>{const x=14.1+24.7*u,k=S(pi*u)**.66;
    return [s*x,215.7-3.9*u-4.5*k+10.42*k*v,eyeDepth(x)+.97*k, u,1-v]};
   surface(head,spec,38,12,arc);
   const pivot=joint(head,'Lid.'+s,0,207);

   const shade=mat(0xcc998a,0,.81);shade.side=T.DoubleSide;
   surface(pivot,shade,34,6,(u,v)=>{
    const [x,y,z]=arc(u,1);return [x,207+v*(y-205.8),z+.64]
   });
   const fringe=joint(head,'Lash.'+s,0,207);
   lids.push([pivot,fringe]);
   surface(fringe,lashInk,36,4,(u,v)=>{
    const [x,y,z]=arc(u,0);return [x,y+(v-.72)*(.61+S(u*pi)*2.1+u),z+1.61]
   });
   for(let k=0;k<3;k++)L(fringe,lashInk,.57,[s*(33+k*1.4),211,eyeDepth(33+k*1.4)+1.3],[s*(37+k*1.2),209-k*.8,eyeDepth(37+k*1.2)+1],[s*(41+k),208-k,eyeDepth(41+k)]);
   if(s<0)continue;
   const lip=mat(0x995852,0,.8);
   ribbon(head,lip,[[0,250.7,53,2],[0,251.2,53.26,8.3],[0,251.75,53,5],[0,252.3,53,1]])
 }
 loft(spine,skin,[[243,20,25],[274,19,22],[296,23,27],[329,43,49],[341,25,27]]);
 loft(spine,coal,[[282,23,27],[283,24,29],[292,24,29],[293,23,28]]);
 // Crown, fringe and layered locks. Each rear lock pivots independently.
 const hair=[];
 const graphite=mat(0x0d0e1b,.17,.35);graphite.side=T.DoubleSide;
 const cap=[[116,.15,.15],[118,18,20],[124,32,35],[134,44,49],[150,54,58],[168,59,63],[189,62,67],[193,62,67]];
 loft(head,ink,cap,96,([x,y,z],a)=>[x,y,z-4]);
 for(let i=0;i<57;i++){
   const a=(i-28)*2*pi/57;
   const fringe=Math.abs(a)<.81;
   const rows=[...cap.slice(0,7),[fringe?199+(i*11%7):207,62,68]];
   const m=[graphite,lock,ink,graphite,ink][i%5];
   surface(head,m,6,rows.length-1,(u,v,k,j)=>{
    const [y,x,z]=rows[j],b=a+(u-.5)*.124+.096*(1-v)+.05*S(i*6.1+v*3)*(1-v);
    const ridge=(.25+.31*C(i*2.7))*S(u*pi)*v+.79+.36*C(i*.81);
    return [(x+ridge)*S(b),y+(fringe&&j===7?.79*S(u*pi):0),(z+ridge)*C(b)-3]
   })
 }
 // Short specular filaments break up the broad crown and part at the fringe.
 for(let j=0;j<118;j++){
   const a=pi*2*j/118,b=.62*S(j*362.13),w=.126+.13*Math.abs(S(j*3.73));
   const path=cap.slice(1,7).map(([y,x,z],k)=>{
    const q=a+.083*(1-k/6)+.027*S(j*.3+k*.74);
    return [(x+1.63)*S(q),y+b,(z+1.38)*C(q)-3,w*(1-Math.abs(k-2.5)*.34)]
   });
   ribbon(head,j%7?silk:lock,path)
 }
 const fall=joint(head,'Hair lining',0,188,-3);
 hair.push({pivot:fall,i:12,front:false});
 surface(fall,ink,42,6,(u,v,i,j)=>{
   const [y,w,d,z]=[[192,62,66,-4],[214,64,65,-6],[241,64,65,-10],[275,66,58,-26],[315,64,50,-49],[408,65,38,-64],[467+S(u*40)*12,64,31,-72]][j];
   const a=1.5+u*(2*pi-3);
   return [w*S(a),y,z+d*C(a)]
 });
 for(let i=0;i<43;i++){
   const angle=.789+i*(2*pi-1.578)/42,front=i<4||i>38,side=i<21?1:-1;
   const tip=(front?361:484)+19*S(47*i+7);
   const pivot=joint(head,'Hair.'+i,0,188,-3);hair.push({pivot,i,front});
   const rows=[[185,62,66,0],[205,63,69,-2],[235,64,69,-7],[275,65,front?71:62,front?-2:-26],[306,70,front?88:57,front?0:-53],[tip-18,76,front?100:42,front?1:-80],[tip,76,front?105:42,front?2:-80]];
   surface(pivot,i%3?ink:lock,7,6,(u,v,k,j)=>{
    const [y,x,z,offset]=rows[j],taper=j===6?.02:j===5?.55:1;
    const a=angle+(u-.5)*(front?.154:.176)*taper+.05*S(i+v*6)*v;
    const d=.81*S(u*pi);
    const dx=front?v*v*side*(.4+i%4):0;
    return [(x+d)*S(a)+dx,y,offset+(z+d)*C(a)]
   });
   if(front||i%2===0){
     const points=rows.slice(1).map(([y,x,z,o],j)=>[(x+2.3)*S(angle+.018*j)+side*(j===5?1:2),y+1.25*j,o+(z+3)*C(angle+.018*j)]);
     L(pivot,i%3?lock:graphite,.45,...points);
   }
   if(!front&&i%4===0){
     const path=rows.slice(1).map(([y,x,z,o],j)=>[(x+2)*S(angle),y,o+(z+2)*C(angle)]);
     L(pivot,bright,.62,...path)
   }
 }
 // Fine tapered temple hair, ear helix, collar stitching and buckle.
 for(const s of [-1,1]){
   loft(head,skin,[[201,1,2,s*49,0],[207,6,8,s*48,0],[222,6,8,s*47,1],[232,2,4,s*46,0]]);
   L(head,skin,1.5,[s*51,224,6],[s*53,218,7],[s*52,207,4],[s*49,207,3]);
   for(let j=0;j<6;j++){
    const x=s*(45+j*1.6),z=42-j*3;
    ribbon(head,j%3?lock:graphite,[[x,168,z,1.8],[x+s*3,199,z+3,1.5],[x+s*2,232,z-2,1.1],[x+s*(5-j),256+13*j,z+8,.7],[x+s*(j-5),275+16*j,z+18,.055]]);
   }

   for(let i=0;i<8;i++)B(spine,seam,s*(3+i*2.3),290,29-i*i*.116,.88,.54,.84,.2)
 }
 B(spine,metal,17,288,23,5,8,2,.6);B(spine,coal,17,288,24,3,5,1,.35);
 // Dress shirt and folded collar.
 const shirtRows=[[293,27,22],[303,62,40],[313,79,49],[333,87,59],[363,83,67,0,4],[389,83,72,0,7],[407,77,71,0,8],[430,72,63,0,6],[459,65,54,0,3],[477,64,54],[486,68,56],[493,62,53],[499,66,55],[512,64,51]];
 loft(spine,satin,shirtRows,88,([x,y,z],a,j)=>{
   const d=S(11*a+j*.17)*2+S(7*a-j*.32)*2.8;
   const amp=j>=8?1.38:j>4?.54:.26;
   const pt=[x+d*amp*S(a),y+amp*2*S(a*8+j*.22),z+amp*d*C(a)];
   const u=C(a)>.27?420+Math.max(-65,Math.min(56,x*.89)):385+S(a)*20;
   return tex(pt,u,Math.min(500,Math.max(327,y)))
 });
 ribbon(spine,skin,[[0,294,31,22],[0,305,48,17],[0,322,61,.6]]);
 for(const s of [-1,1]){
   ribbon(spine,cuff,[[24*s,287,14,3],[25*s,304,47,12],[19*s,322,62,19],[25*s,333,66,13],[31*s,350,68,.3]],-s*4);
   L(spine,cuff,.61,[s*53,370,60],[s*52,405,67],[s*50,449,50],[s*48,482,42])
 }
 ribbon(spine,coal,[[0,323,64,6],[0,333,71,13],[0,343,73,6],[0,348,75,6]]);
 const tie=joint(spine,'Tie',0,342,0);
 surface(tie,satin,10,8,(u,v,i,j)=>{
   const [y,z,w]=[[340,75,7],[365,81,9],[381,86,12],[411,87,14],[442,81,15],[463,74,17],[484,71,18],[493,70,11],[505,70,.6]][j];
   return tex([(2*u-1)*w,y,z+2*S(u*pi)],419+(u-.5)*w*1.6,y)
 });
 B(tie,metal,1,366,86,21,3,4,.7);
 B(spine,blue,-40,411,73,14,6,3,.5);B(spine,blue,-27,411,77,5,6,2,.4);
 L(spine,web,7,[56,498,50],[68,436,61],[70,355,48],[63,307,4],[60,331,-55],[24,477,-65]);
 for(let s of [-1,1]){
  L(spine,shirt,.72,[s*26,292,22],[s*39,321,45],[s*33,347,63]);
  L(spine,cuff,.76,[s*85,330,29],[s*79,351,37],[s*73,379,45]);
  for(let j=0;j<8;j++)B(spine,web,64+j*.27,365+j*9,55+j*.93,2,3,1,.4)
 }
 L(spine,cuff,.64,[32,386,76],[34,433,65],[57,428,55],[61,383,60],[32,386,76]);
 B(spine,shirt,46,395,69,3,3,2,1.2);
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
 const badge=joint(waist,'Badge',-118,666,68);
 B(badge,metal,0,707,0,31,62,5);B(badge,shirt,0,707,4,26,53,1);
 B(badge,blue,-3,701,5,15,18,1);B(badge,buckle,0,718,5,27,6,1);
 const tab=joint(waist,'Tab',-31,572,79);
 ribbon(tab,violet,[[0,573,0,5],[0,632,20,6],[-4,693,28,6]]);
 const skirt=joint(waist,'Pleats',0,564);
 function pleats(m,rows){
  return loft(skirt,m,rows,120,([x,y,z],a,j,i)=>{
   const amp=[4,4,3,2,1,-5][i%6]*Math.min(1,(y-538)/97);
   const point=[x+S(a)*amp,y+1.7*S(6*a)-8*S(a)**4,z+C(a)*amp];
   return m===skirtMat?tex(point,423+S(a)*33,Math.min(726,Math.max(y,578))):point
  })
 }
 pleats(skirtMat,[[558,80,65],[581,94,74],[647,107,93],[701,119,103],[728,125,108],[731,125,106]]);
 pleats(seam,[[717,127,108],[721,128,109]]);
 pleats(coal,[[729,128,108],[734,127,107],[732,60,40],[729,.1,.1]]);
 // Utility belt, radio cable, dual sensor case, stitching and articulated lanyard.
 const jade=new T.MeshBasicMaterial({color:0x6cffe0});
 B(waist,web,-55,558,73,43,69,23,6);
 B(waist,coal,-55,562,86,38,51,5,3);
 B(waist,pack,-55,542,90,40,25,5,3);
 B(waist,seam,-55,558,94,8,31,5,2);
 B(waist,metal,-55,564,97,11,6,3);
 for(let i=-2;i<3;i++){
   B(waist,metal,-55+6*i,536,94,3,.8,.6,.2);
   B(waist,seam,i*9,560,-85,4,2,1,.5)
 }
 for(let s of [-1,1]){
   L(waist,web,4,[s*73,528,-45],[s*93,568,-61],[s*96,604,-75],[s*66,619,-88],[s*41,564,-69]);
   B(waist,metal,s*61,565,-69,6,14,6);
   B(waist,web,s*33,541,-81,6,47,6);
   for(let i=0;i<4;i++)B(waist,seam,s*(38+i*8),548,-72,4,17,6);
 }
 const meter=joint(waist,'Spectrometer',96,530,24);
 B(meter,web,0,597,0,29,143,44,6);B(meter,coal,0,600,21,23,117,12,4);
 B(meter,seam,0,616,29,18,78,4);B(meter,boot,0,616,32,13,69,5);
 B(meter,violet,-5,596,35,3,36,3);
 for(let i=0;i<5;i++)B(meter,metal,0,629+i*5,36,11,1.5,2,.6);
 for(let y of [548,574,660])B(meter,pack,0,y,0,32,8,55,3);
 B(meter,light,0,559,29,13,3,2);
 L(spine,coal,2.5,[71,353,59],[82,381,44],[67,429,66],[64,473,57],[62,506,61]);
 L(spine,web,3,[67,355,48],[82,366,51],[82,427,58],[69,461,52],[71,503,37]);
 for(let i=0;i<5;i++)B(radio,metal,-7+3.5*i,331,10,2,8,4,.6);
 B(radio,coal,0,348,14,16,12,3);B(radio,jade,-3,346,16,6,1,1,.3);
 for(let i=0;i<4;i++)B(radio,cuff,i*4-6,354,16,2,2,1,.5);
 for(let i=0;i<5;i++)B(badge,coal,6,694+3*i,6,6,1,1,.2);
 L(waist,web,3,[-85,581,65],[-92,619,67],[-110,664,70]);
 B(badge,web,0,671,1,10,17,7);B(badge,metal,0,678,5,14,5,5);
 // Woven strap edges, snap fasteners and an articulated tag on the rear harness.
 const copper=mat(0xaf7842,.68,.32);
 const swingTag=joint(waist,'Key fob',-71,552,-78);
 B(swingTag,metal,0,555,0,15,15,5,3);
 B(swingTag,coal,0,556,-3,8,9,1,1);
 B(swingTag,web,0,590,-1,12,65,3,1);
 B(swingTag,violet,0,635,-2,11,58,2,1);
 B(swingTag,metal,0,660,-3,12,6,3,.4);
 for(let i=0;i<3;i++)B(swingTag,shirt,0,636+i*6,-4,6,2,1,.3);
 for(const d of [-1,1]){
  for(let j=0;j<12;j++){
   B(waist,seam,d*(32+j*3.9),504,-53+j*2,2.3,.87,1,.23);
   B(spine,seam,66+d*4-j*.65,383+j*8,61-j*.19,1.1,3.1,.97,.2)
  }
  L(waist,metal,1.4,[d*42,567,-86],[d*42,581,-87],[d*52,581,-87],[d*52,567,-83]);
  for(const y of [525,558]){
   B(waist,copper,d*27,y,-85,2.7,2.7,2.5,1);
   B(waist,metal,d*49,y,84,3,3,2,1)
  }
  B(waist,web,d*84,528,-15,20,44,35,3);
  B(waist,metal,d*83,531,-34,17,5,3,1);
  for(let i=0;i<3;i++)B(waist,jade,d*83,518+i*3,-34,14-i*4,.7,1,.16);
 }
 label(badge,0,1,6.6,19,5,'K07','#212c32');
 const limbs=[];
 for(let s of [-1,1]){
  const hip=joint(waist,'Thigh.'+s,51*s,617),knee=joint(hip,'Knee.'+s,0,928,4),ankle=joint(knee,'Boot.'+s,0,1191,-5);
  const arm=joint(spine,'Shoulder.'+s,s*83,337),elbow=joint(arm,'Elbow.'+s,0,508,-3),hand=joint(elbow,'Hand.'+s,0,696);
  limbs.push({hip,knee,ankle,arm,elbow,hand,s});
  loft(hip,tights,[[615,38,36],[662,46,51],[709,46,53],[748,45,48],[790,39,41],[820,35,38],[848,31,34],[873,28,31],[902,25,29],[918,25,28,0,3],[934,24,26,0,4],[944,21,22],[950,12,12]]);
  for(const [y,r,h] of (s===1?[[735,48,9],[757,46,15],[778,44,6],[813,39,6]]:[[734,48,11],[769,45,18]])){
   loft(hip,boot,[[y,r,r+5],[y+h,r-2,r+3]]);
   B(hip,metal,s*(r-1),y+h*.5,10,7,h+2,21)
  }
  B(hip,pack,s*52,769,2,26,65,52,5);
  B(hip,web,s*65,763,1,5,47,50,2);B(hip,seam,s*68,763,11,2,4,20);
  if(s===1)B(hip,web,s*55,817,-13,7,59,17);
  loft(knee,tights,[[900,12,13],[914,23,25],[929,25,29],[945,24,28],[960,25,28,1*s,-3],[982,27,31,2*s,-7],[1004,28,35,2*s,-10],[1025,27,34,2*s,-11],[1051,24,30,1*s,-10],[1091,19,23,0,-9],[1120,16,19,0,-7],[1156,15,17,0,-4],[1208,17,20,0,-5],[1226,13,13]]);
  loft(knee,boot,[[1160,19,22,0,-4],[1174,19,22,0,-5]]);
  B(knee,metal,s*17,1168,4,5,12,10);
  // Last and welt built around an asymmetric toe and an indented arch.
  function shoe(m,rows){
   loft(ankle,m,rows,56,([x,y,z],a)=>[x*(1-.14*Math.exp(-((z-2)**2)/260))+.035*z*s,y+Math.max(0,z-66)*-.16,z]);
  }
  shoe(coal,[[1270,27,65,0,25],[1275,29,68,0,25],[1281,29,69,0,25],[1296,28,69,0,25],[1299,27,68,0,25],[1300,1,1,0,25]]);
  shoe(boot,[[1194,15,16],[1206,18,21],[1217,21,27,0,2],[1224,23,32,0,6],[1233,24,40,0,9],[1242,26,54,0,17],[1250,26,62,0,23],[1263,27,66,0,25],[1275,27,67,0,25]]);
  shoe(seam,[[1274,28,68,0,25],[1277,28,68,0,25]]);
  for(let y of [1224,1242]){
   L(ankle,coal,5,[-24,y+13,20],[0,y+1,y===1224?41:76],[24,y+13,20]);
   L(ankle,seam,1,[-25,y+12,21],[0,y-3,y===1224?44:76],[25,y+12,21]);
   B(ankle,metal,s*24,y+12,21,4,9,12);
  }
  for(let a=0;a<9;a++)B(ankle,web,0,1299,-26+a*14,36,4,5);
  for(let k=0;k<9;k++){
    B(hip,seam,s*49,742+k*5,31,1.3,3,2,.3);
    B(hip,coal,s*66,748+k*5,-7,3,1.5,29,.34)
  }
  B(hip,web,s*58,794,-5,15,s===1?46:82,31,4);
  B(hip,metal,s*60,819,-5,16,4,32);
  B(hip,coal,s*60,831,-5,12,24,23);
  B(hip,seam,s*69,745,0,4,6,36);
  B(hip,metal,s*69,773,14,4,6,6);
  const rumple=([x,y,z],a,j)=>{
   const h=(S(5*a+j*.89)*1.8+S(a*9+j*.44)*1.1);
   const point=[x+h*S(a),y+S(2*a+j*.77)*4.4,z+h*C(a)];
   const len=Math.max(18,Math.min(305,y-334));
   const w=x*.67;
   return tex(point,419+s*(76+len*.55)+w*.64,346+len*.54-s*w*.65)
  };
  loft(arm,satin,[[313,4,5],[320,17,18],[333,27,29],[357,33,36],[379,31,34],[399,35,35],[409,31,32],[417,35,34],[449,31,32],[471,31,33],[489,26,27],[501,30,32],[519,24,23]],42,rumple);
  loft(elbow,satin,[[489,20,21],[498,29,29],[516,31,34],[528,27,29],[543,36,35],[551,31,33],[566,36,36],[592,31,32],[603,33,32],[614,28,29],[622,31,30],[632,22,23],[641,22,22]],42,rumple);
  loft(elbow,cuff,[[629,23,24],[641,23,23],[660,18,19]]);
  loft(elbow,skin,[[654,15,17],[684,13,15],[702,15,16]]);
  loft(hand,web,[[688,14,16],[695,15,17],[716,14,20],[733,12,20]]);
  for(let i=0;i<4;i++){
   const finger=joint(hand,'Finger.'+s+'.'+i,0,727,-14+i*9);
   limbs.at(-1).digits??=[];limbs.at(-1).digits.push(finger);
   const tip=767-[7,2,0,3][i];
   loft(finger,skin,[[727,4.7,4.9],[742,4.5,4.5],[tip-6,4,4,-3*s],[tip-2,3.2,3.6,-5*s],[tip,.7,.7,-6*s]],14);
   B(hand,seam,s*11,726,-14+i*9,4,9,6,2)
  }
  L(hand,skin,5.8,[-7*s,708,10],[-14*s,723,20],[-17*s,736,29]);
  L(hand,web,6.4,[-6*s,709,10],[-12*s,720,18],[-15*s,725,21]);
  loft(elbow,coal,[[680,15,17],[685,15,17]]);
  B(hand,cloth,s*14,706,1,3,16,25,1);
  for(let j=0;j<4;j++)B(hand,seam,s*14,718,-12+j*8,2.3,6,5,1);
  for(const y of [636,652])loft(elbow,seam,[[y,22-(y-636)*.18,23-(y-636)*.18],[y+1,22-(y-636)*.18,23-(y-636)*.18]]);
  B(elbow,metal,20*s,644,8,4,5,5,1);
  B(elbow,cuff,22*s,644,8,2,2,2,1);
 }
 const cargo=joint(spine,'Satchel',0,444,-137);
 const rust=mat(0xb14d2b,.18,.42);
 B(cargo,web,0,448,0,154,148,69,9);
 B(cargo,rust,0,444,-19,149,134,43,8);
 B(cargo,coal,0,445,-42,76,71,4);
 B(cargo,metal,0,444,-46,66,49,4);
 B(cargo,shirt,0,443,-48,57,40,3);
 label(cargo,0,2,-51,49,21,'13','#2d2625').rotation.y=pi;
 for(let s of [-1,1]){
  B(cargo,coal,s*57,447,-3,14,152,84,3);
  B(cargo,metal,s*57,466,-49,19,14,8,2);
  B(cargo,web,s*57,467,-53,11,7,5);
  B(cargo,seam,s*66,375,1,29,7,77,4);
  B(cargo,light,s*57,495,-48,5,16,3)
 }
 B(cargo,coal,0,369,0,52,9,14,3);
 // Raised hardware, engraved identification card and harness attachment.
 for(let s of [-1,1]){
  L(waist,metal,1.6,[s*9,552,69],[s*7,516,70],[s*14,514,68]);
  for(let n=0;n<5;n++)B(waist,metal,s*(20+6*n),519,64-n*2,1.5,1.5,1,.6);
  L(spine,web,3.1,[s*57,324,-42],[s*49,379,-65],[s*38,445,-65],[s*28,495,-59]);
  L(spine,metal,2.4,[s*36,391,-65],[s*38,403,-71],[s*53,404,-64],[s*55,393,-64],[s*36,391,-65]);
  for(let j=0;j<5;j++)B(badge,seam,s*9,716+j,6,1,.6,.7,.18);
 }
 B(badge,cuff,-3,701,6,8,8,1,2);B(badge,cloth,-4,698,6.5,9,5,1,1.2);
 for(let n=0;n<9;n++)B(badge,coal,-10+2.6*n,727,6,.66+(n%3)*.34,5,.6,.15);
 // Solve each leg to an ankle contact target. During a planted half-cycle
 // the contact moves at floor speed and during recovery it describes an arc.
 function move(t,phase,walk,yaw,scan,pose=0,act={}){
  const {hang=0,jump=0,land=0,run=0,pick=0,read=0,wave=0,carry=0,brace=0,reach=0,listen=0,lean=0}=act;
  const f=S(phase),breathe=pose?0:S(t*1.7),flow=pose?0:S(t*2.3);
  const {burst=0,conduct=0,rest=0,twist=0}=act;
  const air=hang+jump+burst;
  const cycle=((t+.77)%4.24),blink=pose?0:motionEase((cycle-.05)/.073)*(1-motionEase((cycle-.13)/.098));
  for(const [lid,lash] of lids){
    lid.scale.y=.0001+blink;
    lash.position.y=72-blink*8.25;lash.rotation.z=0
  }
  swingTag.rotation.x=.14+.07*flow+.36*walk+.2*S(phase-.98)*walk+.17*air;
  swingTag.rotation.z=-.15+.09*flow+.26*walk*C(phase-.64)+.32*lean;
  const scoop=pick*(.68+.32*pick);
  const arc=walk*(.52-.52*C(phase*2+.23));
  const rush=run*walk;
  const swing=walk*(1+run*.4),low=scoop*288+brace*57+land*97+burst*42+rest*11;
  const turn=S(phase-.22);
  const follow=S(phase-.63)*walk;
  root.rotation.y=pi+yaw;
  cargo.scale.setScalar(carry?1:.00001);
  const drop=walk*10+arc*26+rush*(31*C(2*phase-.61)+20)+low;
  waist.position.set(-C(phase-.27)*walk*(14-4*run)-pick*24+flow*2.4,692+1.17*breathe-drop,-pick*102-land*40+burst*22);
  waist.rotation.set(-.093*hang+.18*burst,.124*turn*walk-.14*pick+.27*twist,.039*C(phase-.48)*walk+.13*lean+.043*hang);
  spine.rotation.set(.012+walk*(.097+run*.156+.024*S(2*phase-.4))+pick*1.12+.08*read+.15*brace+.14*carry+land*.36-.08*hang+.1*jump,-.23*turn*walk+.23*pick-.21*reach,-.014*flow-.095*wave+.09*lean+.062*pick);
  head.rotation.set(-.031+.025*flow-walk*.075+.19*scan+.27*read-.48*pick-.15*carry+.105*hang+.15*land,.115*S(t*.71)-.38*scan-.39*listen+.12*reach,.024*breathe+.17*listen);
  spine.rotation.x+=.28*burst-.078*rest+.095*conduct+.029*rush*S(phase*2-.48);
  spine.rotation.y+=-.42*twist-.28*conduct+.085*rest+.04*S(t*.88)*breathe;
  spine.rotation.z+=-.065*walk*C(phase-.46)+.12*burst;
  head.rotation.x+=-.21*burst-.12*run-.06*rest+.075*conduct;
  head.rotation.y+=.37*lean-.055*C(phase-.29)*walk+.08*twist-.16*conduct;
  head.rotation.z-=.065*lean+.036*rest;
  skirt.rotation.set(.017*flow+.044*f*walk-pick*.43-.13*brace-.19*burst,.067*follow,.015*walk*C(phase));
  skirt.scale.z=1+swing*.22+.61*pick+.14*brace;tab.rotation.x=-swing*.21+.047*breathe-pick*.82;
  badge.rotation.x=.046*flow+.22*swing*S(phase+.25)-pick*.54;
  meter.rotation.z=.31+swing*.052*C(phase);meter.rotation.x=-pick*.76;
  tie.rotation.x=-.03-.16*swing*(1-C(phase*2-.51))-.16*burst+.15*pick;
  for(const {pivot,i,front} of hair){
    pivot.rotation.x=front?-.018+.022*flow+.07*pick:.024+walk*(.18+.085*S(phase-.65+i*.14))+.043*S(i*.12+t*2)+.12*carry+.109*run+.24*air-.12*land;
    pivot.rotation.z=.021*S(i*.13+t*2)+swing*.069*S(phase-i*.011)+lean*.21+.065*burst*C(i*.14+t*3);
    pivot.rotation.x+=front?-.075*run+.026*conduct:.33*burst+.026*S(phase*2-i*.16)*walk+.038*rest
  }
  for(const {hip,knee,ankle,arm,elbow,hand,s,digits} of limbs){
   const step=s*Math.asin(.925*f)/1.181,up=Math.max(0,s*C(phase));
   const heel=walk*(-.155*Math.max(0,step)**3+.34*Math.max(0,-step)**3);
   const tilt=heel+walk*up*(.24+.51*run)+.46*hang+.37*jump+.35*burst;
   const rise=walk*(heel>0?Math.max(0,76*heel-44*heel*heel):Math.abs(heel)*30);

   const lift=walk*((72+run*80)*up*up+run*97*Math.max(0,s*C(phase+.75))**3)
      +hang*(116-54*s)+jump*(137+51*s)+land*(s===1?5:17)+burst*(111-63*s)+rise;
   const front=walk*(step*(179+59*run)-up*run*72)+pick*(100+s*118)+brace*67*s+hang*(104*s-122)+jump*(174*s-51)+land*(59*s+26)+burst*(138*s-136)+rest*s*83;
   const height=574-drop-lift;
   const d=Math.max(46,Math.min(578.8,Math.hypot(front,height)));
   const thigh=-Math.atan2(front,height)-Math.acos((d*d+311**2-268**2)/(622*d));
   const shin=pi-Math.acos((311**2+268**2-d*d)/(2*311*268));
   hip.rotation.set(pose?0:thigh,0,s*((pose?.012:.021)+.16*pick+.077*brace-.038*walk*up)-lean*.11);
   knee.rotation.x=pose?0:shin;
   knee.rotation.z=pose?s*.027:0;
   ankle.rotation.set(pose?0:-thigh-shin+tilt,s*(pose?.014:.09),pose?-s*.04:0);
   let liftArm=.048+walk*s*turn*(.484+.35*run)+.17*run,bend=-.135-.24*walk-1.02*run+.2*run*s*follow,side=.169+.012*flow+.037*walk;
   liftArm+=burst*(.47-.42*s)-rest*(.32+.13*s)-conduct*(.65+.29*s);
   bend-=.27*burst+rest*(.62+.33*s)+.31*conduct;
   side+=burst*(.56+.14*s)+.49*conduct+.14*rest;
   liftArm-=hang*2.34+jump*(.34+s*1.06)+land*.64;
   side+=hang*.214+jump*.79+land*.29;
   bend-=.37*hang+.53*jump+.49*land;
   if(s===1){
    liftArm-=.38*scan+1.03*wave+1.085*pick+1.26*reach;
    bend-=1.18*scan+1.32*wave+.18*pick+.31*reach;
    side+=.87*wave+.25*scan-.16*pick
   }else{
    liftArm-=.42*pick+.35*listen+.35*reach;
    bend-=1.1*pick+2.12*listen+.7*reach;
    side+=.41*listen
   }
   liftArm-=.28*read+.26*brace;
   bend-=1.52*read+1.08*brace;
   arm.scale.set(.915,pose?.901:.975,.95);
   arm.position.set(s*(pose?73:80),511-(pose?350:335),0);
   hand.scale.set(pose?1.11:1,pose?1.225:1.05,1.02);
   arm.rotation.set(pose?0:liftArm,0,s*(pose?.733:side));
   elbow.rotation.set(pose?0:bend,0,-s*(pose?-.113:.055+.29*read+.21*reach+.14*run)+wave*S(t*9)*.28);
   hand.rotation.set(.06*S(t*1.4+s)-.49*read+.24*scan+.12*walk*s*S(phase-.96)-.33*conduct,read*s*.77,pose?0:.16*s+wave*.35*S(t*9));
   for(let j=0;j<digits.length;j++)digits[j].rotation.z=-s*(pose?0:.1+.04*j+.49*run+.62*pick+.43*read+.61*brace);
  }
 }
 // Merge only rigid siblings. Distinct pivots remain animated in game and GLB.
 function batch(p){
  const buckets=new Map();
  for(const m of p.children){
    if(m.isGroup){batch(m);continue}
    if(!m.isMesh||m.material.transparent)continue;
    if(!buckets.has(m.material))buckets.set(m.material,[]);
    buckets.get(m.material).push(m)
  }
  for(const [mat,meshes] of buckets)if(meshes.length>1){
    const merged=new T.BufferGeometry(),index=[],pos=[],norm=[],coords=[];
    for(const m of meshes){
      m.updateMatrix();
      const g=m.geometry.clone().applyMatrix4(m.matrix),off=pos.length/3;
      for(const v of g.attributes.position.array)pos.push(v);
      for(const v of g.attributes.normal.array)norm.push(v);
      for(const v of g.attributes.uv.array)coords.push(v);
      if(g.index)for(const i of g.index.array)index.push(i+off);
      else for(let i=0;i<g.attributes.position.count;i++)index.push(i+off);
      p.remove(m);g.dispose()
    }
    for(const [k,values,n] of [['position',pos,3],['normal',norm,3],['uv',coords,2]])merged.setAttribute(k,new T.Float32BufferAttribute(values,n));
    merged.setIndex(index);obj(p,merged,mat,0,0,0)
  }
 }
 batch(root);
 move(0,0,0,pi,0);
 return {root,move}
}

// Shared clip descriptions drive the model viewer and exported glTF tracks.
const linClips=[
 ['Idle','待机',5],['Walk','行走',1],['Scan','扫描',2],['Run','奔跑',.75],['Retrieve','拾取',1.65],
 ['Decode','读档',3],['Dispatch','投递',2],['Greet','致意',2.45],['Carry','负重',1.25],['Brace','稳住',2],['Listen','监听',2.6],['Leap','起跳',1.25],['Tow','悬索',2.5],['Land','落地',1.25],['Drift','滑翔',2.5],['Surge','踏浪',1.24],['Chime','击钟',1.5],['Attune','共鸣',3.2],['Pivot','转身',1.94]
];
function clipFrame(id,u){
 const q=Math.min(1,Math.sin(Math.PI*u)**2*1.64),walk=[1,3,8].includes(id)?1:0;
 const act={};if(id>2&&id<=10)act[['run','pick','read','reach','wave','carry','brace','listen'][id-3]]=walk||q;
 if(id===4)act.pick=gather(u);
 if(id===11){act.land=gather(u*2.35)*.52;act.jump=motionEase((u-.31)*3.7)*(1-motionEase((u-.72)*3.59))}
 if(id===12)act.hang=q;
 if(id===13)act.land=gather(u);
 if(id===14){act.hang=q*.47;act.jump=q*.53;act.lean=Math.sin(Math.PI*2*u)*.29*q}

 if(id===15){act.burst=motionEase(u*4)*(1-motionEase((u-.48)*3.1));act.land=.58*gather((u-.67)*3.1)}
 if(id===16){act.conduct=Math.sin(Math.PI*u)**2;act.rest=.65*q}
 if(id===17){act.rest=q;act.conduct=q*Math.max(0,Math.sin(6*Math.PI*u))}
 if(id===18){act.twist=Math.sin(Math.PI*2*u)*q;act.lean=act.twist*.56;act.listen=q*.5}
 return {t:(1-Math.cos(2*Math.PI*u))*linClips[id][2]*.5,phase:Math.PI*2*u,walk,scan:id===2?q:0,act}
}
