'use strict';
// V11. Millimetre rest coordinates, +Z to the camera. Each head has its own landmarks.
// Columns: nose x, pupil y, interpupillary half-distance, mouth y, chin, crown, hair & coat palette.
const citizens11=[
 [274,280,63,394,463,18,'582e29','df8620','342c27',0],
 [267,272,61,395,465,18,'332d32','dadbe0','435579',1],
 [267,275,57,389,460,13,'211d27','37425a','d68642',0],
 [267,240,58,364,498,12,'c6b7a6','c76028','384263',1],
 [271,268,65,397,467,14,'402622','282b36','e8dccd',1],
 [277,257,59,385,459,21,'c6bab5','c9b498','96292b',0],
 [261,258,59,374,458,18,'342a32','242d51','c49650',1],
 [258,286,65,394,457,27,'533731','e3d9cc','4d6347',0],
 [270,252,62,382,461,27,'45404b','252533','304274',1],
 [270,274,64,396,470,19,'422c2b','ad8261','7e4235',0],
 [259,274,66,403,467,19,'292a41','2e3858','a2adbf',1],
 [287,294,64,403,469,18,'492728','30395a','da6e27',0],
 [268,251,59,374,451,34,'daccc9','3e5864','fff0ce',1],
 [266,248,60,377,462,23,'3c3435','213c40','b58658',1],
 [270,256,59,375,450,27,'362739','384057','ccb399',0],
 [284,267,61,387,462,20,'d1b799','ede3ca','718252',0],
 [279,250,60,380,497,24,'ebd9ce','373952','c59d56',1],
 [283,254,60,383,463,18,'aca09e','303a57','b96634',0],
 [270,266,61,389,463,15,'7d3825','31484b','bd9a66',0],
 [264,257,61,389,466,15,'543126','433946','a78b7c',1],
 [257,251,61,380,476,9,'231f23','213650','ff5d2f',1],
 [271,263,62,393,469,8,'262238','283052','66bdd9',0],
 [263,255,62,393,469,9,'c5b6aa','445048','c4b89c',0],
 [268,261,63,395,462,26,'dbcfc8','d0d9d9','444650',0]
];
const headFiles11=['headsA11','headsB11','headsC11','headsD12'];
const faceId11=(s,i)=>i+(s==='residue'?18:s==='line'?12:['voices','city'].includes(s)?6:0);
function buildCitizen11(id,atlas){
 const T=THREE,[cx,ey,ip,my,chin,top,hair,coat,band,male]=citizens11[id];
 const {sin:S,cos:C,PI,abs:A,exp}=Math,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),gauss=x=>exp(-x*x);
 const elderly=[3,5,13,16,17,22].includes(id),tech=[0,2,4,10,11,17,20,21,23].includes(id);
 const skin=id===20?'b47a59':id===23?'efdfdc':elderly?'c88d70':male?'dc9f80':'f9c5a5';
 const group=new T.Group(),bones=[],coord=[],bind=[],rigid=[];
 group.name='Witness_'+id;
 const joint=(name,parent,x,y,z)=>{
   const j=new T.Bone(),v=new T.Vector3(x,y,z);
   j.name=name;j.position.copy(v);if(parent)j.position.sub(coord[parent.index11]);
   j.index11=bones.push(j)-1;coord.push(v);(parent||group).add(j);return j
 };
 const pelvis=joint('Pelvis',null,0,932,0),spine=joint('Spine',pelvis,0,1100,0),chest=joint('Chest',spine,0,1280,0);
 const neck=joint('Neck',chest,0,1450,0),head=joint('Head',neck,0,1554,0);
 const jaw=joint('Jaw',head,0,1610,12),brow=joint('Brow',head,0,1700,80);
 const cloth=new Map(),dye=(s,metal=0,r=.78)=>{
   const k=s+':'+metal+':'+r;
   if(!cloth.has(k))cloth.set(k,new T.MeshStandardMaterial({color:'#'+s,metalness:metal,roughness:r,side:T.DoubleSide}));
   const surf=cloth.get(k);
   if(!surf.userData.woven&&[coat,band,'1b2029'].includes(s)){
    surf.userData.woven=true;
    surf.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec3 vWeave;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWeave=position;');
     shader.fragmentShader='varying vec3 vWeave;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 yarn=vWeave.xy+vWeave.z*vec2(.71,.33);
      float thread=sin(yarn.x*1.4+yarn.y)*cos(yarn.y*1.61-yarn.x);
      float lint=fract(sin(dot(floor(yarn*.6),vec2(12.9898,78.233)))*4375.5453);
      diffuseColor.rgb*=.82+.14*thread+.16*lint+.05*sin(yarn.y*.05+sin(yarn.x*.06)*2.);
     `)
    }
   }
   return surf
 };
 const black=dye('1b2029'),fabric=dye(coat,id===8?.18:.03,id===8?.47:.72),accent=dye(band),trim=dye('836143',.27,.48),gold=dye('dfb369',.45,.37),metal=dye('afbfca',.48,.3),hands=dye(tech?'292635':skin),flesh=dye(new T.Color("#"+skin).multiplyScalar(.48).getHexString()),locks=dye(hair,.08,.63);
 function add(j,g,m,x,y,z){
   const o=new T.Mesh(g,m);o.position.set(x,y,z);j.add(o);rigid.push(o);return o
 }
 const box=(j,m,x,y,z,w,h,d,r=2)=>add(j,new T.RoundedBoxGeometry(w,h,d,2,r),m,x,y,z);
 const ell=(j,m,x,y,z,w,h,d)=>{const o=add(j,new T.SphereGeometry(1,22,14),m,x,y,z);o.scale.set(w,h,d);return o};
 const cord=(j,m,points,r)=>add(j,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,7),m,0,0,0);
 function surface(n,l,m,vertex,shapes){
   const len=(n+1)*(l+1),p=new Float32Array(3*len),u=new Float32Array(2*len),b=new Uint16Array(4*len),w=new Float32Array(4*len),ix=[];
   const delta=Array.from({length:shapes||0},()=>new Float32Array(len*3));
   for(let a=0,k=0;a<=l;a++)for(let i=0;i<=n;i++,k++){
     const [x,y,z,j,j2=j,f=0,s=i/n,t=a/l,ds]=vertex(i/n,a/l);
     p.set([x,y,z],k*3);u.set([s,t],k*2);b.set([j.index11,j2.index11],k*4);w.set([1-f,f],k*4);
     if(ds)for(let r=0;r<delta.length;r++)delta[r].set(ds[r],k*3);
     if(a*i)ix.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
   }
   const g=new T.BufferGeometry();
   for(const [q,d,v] of [['position',p,3],['uv',u,2],['skinIndex',b,4],['skinWeight',w,4]])g.setAttribute(q,new T.BufferAttribute(d,v));
   g.setIndex(ix);g.computeVertexNormals();
   if(shapes){g.morphTargetsRelative=true;g.morphAttributes.position=delta.map(d=>new T.BufferAttribute(d,3))}
   const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;group.add(o);bind.push(o);return o
 }
 // Smooth horizontal cross-sections. Sleeves and trousers share a continuous elbow/knee blend.
 const curve=(rows,t,i)=>{
   const f=cl(t)*(rows.length-1),a=Math.floor(f),v=f-a,V=n=>rows[cl(a+n,0,rows.length-1)][i]||0;
   return V(0)+v*.5*((V(1)-V(-1))+v*((2*V(-1)-5*V(0)+4*V(1)-V(2))+v*(3*(V(0)-V(1))+V(2)-V(-1))))
 };
 function suit(rows,material,weights,n=64,l=54,pleats=0){
   return surface(n,l,material,(u,t)=>{
     const a=(2*u-1)*PI,y=curve(rows,t,0),wr=pleats*(.018*S(a*9+t*14)+.031*S(t*57+3*S(a*3+6*t))+.014*C(125*t-4*a));
     const compression=pleats*(gauss((y-1112)/59)+.48*gauss((y-975)/51)+.35*gauss((y-1320)/28));
     const folds=.038*compression*S(.162*y+3.8*S(a*2.2+y*.028))+wr;
     return [curve(rows,t,3)+curve(rows,t,1)*S(a)*(1+folds),y,curve(rows,t,4)+curve(rows,t,2)*C(a)*(1+folds),...weights(y)]
   })
 }
 const wide=male?1.13:1,q=male?1.02:1,sw=wide*183,full=id===3||id===13;
 const torso=y=>y<1130?[pelvis,spine,cl((y-966)/164)]:[spine,chest,cl((y-1130)/135)];
 suit([[811,198,137],[879,193,136],[938,184,127],[1032,full?176:146,full?142:102],[1090,full?178:141,full?144:101],[1180,164,115],[1260,182,128],[1310,183,123],[1370,192,108],[1411,189,91],[1438,133,76],[1460,76,59],[1467,38,44]].map(([y,x,z])=>[y,x*wide,z*q]),fabric,torso,112,94,1);
 // Blend the throat into the skull behind the jaw. Shade it under the chin and at the collar.
 const throat=flesh.clone();throat.vertexColors=true;
 const nape=suit([[1405,76,58],[1455,65,57],[1499,52,49],[1526,49,47],[1554,55,54],[1581,63,60],[1602,64,62]].map(([y,w,d])=>[y,w*(male?1.08:1),d,0,-6]),throat,y=>[neck,head,cl((y-1490)/79)],56,30);
 const shade=[],points=nape.geometry.attributes.position;
 for(let i=0;i<points.count;i++){
   const h=points.getY(i),v=cl((h-1495)/55),a=1-.58*v-.27*gauss((h-1498)/9);
   shade.push(a,a*(.96-v*.18),a*(.99-v*.09))
 }
 nape.geometry.setAttribute('color',new T.Float32BufferAttribute(shade,3));
 suit([[1382,105,86],[1440,102,84],[1475,99,83],[1495,87,77],[1498,81,70],[1452,67,64]],accent,()=>[chest],76,26,.36);
 // Woven collars, flap pockets, copper clasps and a sewn harness.
 const sides=[-1,1],arms=[];
 for(const s of sides){
   const shoulder=joint('UpperArm'+s,chest,s*sw,1381,0),elbow=joint('Forearm'+s,shoulder,s*(sw+35),1112,0),wrist=joint('Wrist'+s,elbow,s*(sw+40),881,0);
   const leg=joint('Thigh'+s,pelvis,s*90,927,0),knee=joint('Shin'+s,leg,s*96,509,8),boot=joint('Ankle'+s,knee,s*99,94,4);
   suit([[74,40,52,98],[145,51,56,99],[311,64,77,98],[505,65,75,96],[541,69,76,95],[725,78,82,91],[860,76,82,83],[930,71,78,75]].map(([y,x,z,a])=>[y,x,z,s*a]),black,y=>[knee,leg,cl((y-447)/124)],48,64,1);
   box(boot,black,0,-50,42,119,84,229,28);box(boot,trim,0,-78,41,122,26,232,9);
   // Stitched boot cuffs, knee padding and utility pouches.
   for(const h of [28,66])box(boot,trim,0,h,2,106,18,124,7);
   for(let t=0;t<4;t++)box(boot,metal,0,-21-t*6,52+t*16,68,6,8,2);
   if(tech||id===13){
    box(knee,black,0,4,74,98,107,25,12);
    box(knee,trim,0,7,87,79,72,11,5);
    box(leg,black,s*72,-206,12,52,135,120,14);
    box(leg,trim,s*99,-182,13,13,64,116,6);
    box(leg,gold,s*107,-193,13,9,17,16,4)
   }
   const sleeve=[[890,39,42,40],[912,55,56,40],[938,59,60,40],[978,59,61,39],[1076,62,66,37],[1116,63,61,35],[1145,69,72,33],[1193,65,71,31],[1320,75,79,17],[1375,76,81,6],[1412,62,66,-7],[1430,31,38,-15],[1434,1,1,-16]];
   suit(sleeve.map(([y,x,z,a])=>[y,x*wide,z*wide,s*(sw+a)]),fabric,y=>[elbow,shoulder,cl((y-1048)/126)],72,80,1.36);
   for(const [v,m] of [[920,accent],[939,trim],[1254,accent],[1269,metal]]){
    const x=sw+(v>1100?23:40),r=(v>1100?76:61)*wide;
    suit([[v-7,r,r,s*x],[v,r+1,r+1,s*x],[v+9,r,r,s*x]],m,()=>[v>1100?shoulder:elbow],44,4)
   }
   // A fitted knit lining and articulated wrist keep the palm attached at full flexion.
   suit([[872,30,35],[879,38,41],[892,43,46],[900,43,46],[915,34,38]].map(([y,x,z])=>[y,x,z,s*(sw+40)]),black,y=>[elbow,wrist,cl((909-y)/42)],36,12);
   ell(wrist,hands,0,-15,1,26,36,32);
   ell(wrist,hands,0,-44,3,29,55,39);
   const fingers=[];
   for(let j=0;j<5;j++){
    const thumb=j===4,z=thumb?34:j*19-28,h=thumb?30:30+10*S(j*.94);
    const finger=joint('Finger'+s+'_'+j,wrist,s*(sw+40)-(thumb?22*s:0),thumb?851:802,z);
    const tip=joint('Tip'+s+'_'+j,finger,coord[finger.index11].x,coord[finger.index11].y-h,z);
    ell(finger,hands,0,-h/2,0,thumb?14:10,h*.77,10);ell(tip,hands,0,-13,0,9,22,9);fingers.push([finger,tip])
   }
   arms.push({shoulder,elbow,wrist,fingers,s});
   const strap=tech||[7,13,15].includes(id);
   const rail=strap?[[s*111,143,43],[s*128,102,86],[s*112,-3,110],[s*102,-95,106],[s*91,-217,99]]:
     [[s*64,177,69],[s*100,127,96],[s*75,50,121],[s*51,-9,133],[s*9,-119,129]];
   for(const p of rail)p[2]+=12;
   const ribbon=(m,width,rows)=>{const path=new T.CatmullRomCurve3(rows.map(v=>new T.Vector3(...v)));let last;
    for(let i=0;i<=20;i++){
     const v=path.getPoint(i/20);if(last){const a=v.clone().sub(last),p=v.clone().lerp(last,.5);
     const o=box(chest,m,p.x,p.y,p.z,width,a.length()+2,6,1);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),a.normalize())}
     last=v
    }};
   ribbon(black,strap?36:60,rail.map(([x,y,z])=>[x,y,z-4]));
   ribbon(strap?(id===0?black:accent):fabric,strap?32:54,rail);
   cord(chest,strap?trim:accent,rail.map(([x,y,z])=>[x+s*(strap?14:25),y,z+4]),1.9);
   if(strap){
    box(chest,metal,s*113,3,128,44,29,9);box(chest,black,s*113,3,134,33,16,7);
    box(chest,trim,s*123,61,115,36,8,9)
   }
   box(chest,fabric,s*61,-47,133,76,87,12,5).rotation.y=s*.22;
   box(chest,accent,s*61,-16,143,78,22,9).rotation.y=s*.22;
   ell(chest,gold,s*61,-20,150,5,5,3);
   for(let i=0;i<3;i++)ell(chest,gold,s*19,-42-i*55,134-i*6,6,6,4);
 }
 for(const s of sides){
   box(pelvis,trim,s*89,72,108,145,54,16).rotation.y=s*.34;
   box(pelvis,black,s*114,11,111,81,94,39,8).rotation.y=s*.32;
   box(pelvis,trim,s*112,29,131,86,39,10,6).rotation.y=s*.32;
   box(pelvis,gold,s*115,12,136,17,29,8,3)
 }
 box(pelvis,gold,0,72,116,69,48,15);box(pelvis,black,0,72,124,50,31,12);
 if([0,3,5,9,12,13,16].includes(id)){
  for(let i=0;i<4;i++){
   const ring=add(chest,new T.TorusGeometry(117-i*5,22,16,74),id===0?fabric:id===3?black:accent,0,119+i*14,1);
   ring.rotation.set(1.39+.035*i,.11*i,.08);ring.scale.x=1.17
  }
 }
 // Centre placket, stamped nameplate, lanyard, seam welts, lapel insignia.
 box(chest,black,0,-6,133,19,242,9);
 box(chest,metal,0,-6,139,3,236,4);
 for(const s of sides){
  cord(chest,accent,[[0,146,85],[s*44,124,97],[s*72,131,103],[s*38,58,133],[0,12,143]],6);
  cord(chest,trim,[[s*102,143,62],[s*158,128,68],[s*197,123,69]],3)
 }
 box(chest,black,64,22,131,71,32,11);
 box(chest,gold,64,23,137,64,27,4);
 for(let j=0;j<7;j++)box(chest,black,40+j*8,23,140,3+j%2*2,j%3?14:9,2,0);
 if([0,2,10,11,17].includes(id)){
   box(chest,black,-117,2,143,57,110,33,9);
   box(chest,trim,-117,25,160,42,29,5);
   for(let k=0;k<6;k++)box(chest,metal,-117,-k*7,161,38,2,3,0);
   box(chest,black,-138,104,143,6,126,8);
   for(let k=0;k<2;k++)ell(chest,k?gold:accent,-126+k*16,49,162,5,5,3)
 }
 if([1,4,6,8,14].includes(id))for(const s of sides){
   const c=box(chest,fabric,s*63,72,132,66,160,14,8);c.rotation.z=-s*.47;c.rotation.x=-.15;
   cord(chest,accent,[[s*79,146,123],[s*100,108,145],[s*31,-8,152]],3)
 }
 if(id===1)for(const s of sides){
  cord(chest,black,[[s*50,162,35],[s*106,99,103],[s*104,-40,133],[s*81,-112,128],[0,-124,120]],4);
  ell(chest,metal,s*81,-98,140,22,22,7)
 }
 if(id>=12&&id<17)for(const s of sides){
   const cape=dye(['679a9f','537675','667794','9bb489','6c6797'][id-12],.35,.39);
   surface(48,34,cape,(u,t)=>{
    const a=(u-.5)*2.75,r=81+(1-t)*169+19*C(u*23);
    return [s*r*C(a),1090+367*t+21*S(18*u)*(1-t),r*.66*S(a)-22,chest]
   })
 }

 // Department-specific equipment, sized in the same bind space as the hands.
 if(id>=18){
   const enamel=dye('eee5d1',.08,.52),glass=dye('34415d',.54,.28),scarlet=dye('e1463d',.3,.29);
   const rim=(j,m,x,y,z,r,t)=>add(j,new T.TorusGeometry(r,t,8,40),m,x,y,z);
   const light=new T.MeshBasicMaterial({color:id===23?0xff4037:0x86ffff});
   if(id===18||id===19){
    for(const s of sides)cord(chest,gold,[[s*62,157,94],[s*83,118,122],[s*56,50,157],[0,-42,163]],2.6);
    box(chest,trim,0,-72,156,72,92,12);box(chest,enamel,0,-72,164,64,82,3);
    box(chest,fabric,-12,-57,168,26,31,2);for(let n=0;n<7;n++)box(chest,black,8+n*3,-93,168,1+n%2,16,2,0);
    for(const s of sides)for(let j=0;j<3;j++)box(chest,gold,s*156,102-j*11,83,39,4,6).rotation.y=s*.47;
    const wrist=arms[id-18].wrist;
    if(id===18){
      rim(wrist,gold,-5,-115,51,39,5);ell(wrist,glass,-4,-115,51,34,34,4);
      // Etched registration marks on the hand lens distinguish its back from a hollow ring.
      for(const z of [46,56]){
       for(let k=0;k<12;k++){
        const a=k*PI/6;
        box(wrist,gold,-4+27*S(a),-115+27*C(a),z,2,k%3?5:10,1,.4).rotation.z=-a
       }
       ell(wrist,light,-4,-115,z,6,6,1)
      }
      box(wrist,trim,0,-51,54,13,82,14)
    }else{
      box(wrist,black,0,-61,51,114,149,21,4);
      box(wrist,enamel,0,-61,64,106,134,6);
      for(let n=0;n<9;n++)box(wrist,trim,0,-20-9*n,69,83,2,2,0);
      box(wrist,scarlet,0,-70,72,38,16,4)
    }
   }
   if(id===20){
     for(const s of sides){
      const jacket=box(chest,accent,118*s,5,110,82,324,52,12);jacket.rotation.y=s*.58;
      for(let j=0;j<2;j++)box(chest,metal,123*s,81-j*138,135,88,30,15).rotation.y=s*.58
     }
     box(chest,black,0,10,154,94,100,16);box(chest,scarlet,0,10,165,75,85,6);
     box(chest,enamel,0,10,172,62,12,4);box(chest,enamel,0,10,172,12,62,4);
     for(let n=0;n<4;n++)box(arms[0].shoulder,gold,-73,-41-11*n,3,9,5,94)
   }
   if(id===21){
     for(const s of sides){
      ell(head,glass,s*113,93,8,26,55,47);rim(head,light,s*135,93,8,27,3).rotation.y=1.57;
     }
     cord(head,metal,[[130,97,6],[136,62,67],[84,21,135],[43,12,152]],3);
     ell(head,glass,43,11,156,16,10,10);
     const w=arms[1].wrist;box(w,black,0,-51,42,66,141,35);box(w,light,0,-40,62,41,21,6);box(w,black,19,66,47,7,105,8);
     for(let j=0;j<6;j++)box(w,metal,0,-68-j*6,61,45,2,3,1)
   }
   if(id===22){
    for(const s of sides){
     for(let j=0;j<4;j++)cord(chest,accent,[[s*101,139,69],[s*164,108,98],[s*125,43-j*9,126],[s*85,38-j*12,142]],2);
     ell(head,gold,s*105,56,8,6,15,6);ell(head,enamel,s*105,35,8,10,10,10)
    }
    for(let d=0;d<8;d++)box(chest,gold,58+16*C(d*PI/4),39+16*S(d*PI/4),154,6,18,6).rotation.z=d*PI/4;
   }
   if(id===23){
     for(let j=0;j<4;j++)rim(chest,j%2?black:metal,0,165+j*10,0,83,4).rotation.x=PI*.5;
     rim(chest,black,0,36,153,42,10);rim(chest,light,0,36,162,24,3);ell(chest,glass,0,36,155,28,29,10);ell(chest,light,0,36,165,6,13,4);
     for(let s of sides)for(let j=0;j<6;j++)box(arms[s<0?0:1].shoulder,metal,75*s,-j*17,0,9,12,117,3)
   }
 }
 // Retopologised head. The front and occiput share skull sections. The two lip loops
 // are separate, so the mandible can expose the oral cavity without stretching the lip texture.
 const hairline=ey-top,scale=321/(chin-top),mouth=(chin-my)*scale;
 const section=[
 [0,0,3,4,6,4,6,5,5,8,8,6,4,8,6,4,7,4],
 [82,86,77,87,90,87,123,79,76,80,85,72,77,87,77,82,74,84],
 [158,155,141,149,150,154,182,128,129,140,148,130,139,141,138,131,135,129],
 [184,177,165,174,173,182,192,157,153,162,170,153,156,166,164,156,138,147],
 [191,182,181,178,183,199,177,177,164,181,173,157,170,163,173,160,149,156],
 [178,172,193,172,168,202,154,189,158,174,165,164,155,156,156,150,147,160],
 [153,152,190,184,143,205,148,188,154,166,152,162,150,154,150,147,146,157],
 [138,148,182,181,140,202,142,181,150,152,148,144,143,152,145,140,142,147],
 [126,123,119,146,123,135,121,120,123,120,119,120,117,124,116,119,122,128],
 [110,109,101,118,99,106,102,90,105,97,97,93,103,111,91,99,103,100],
 [58,60,48,65,52,63,57,47,54,46,61,47,65,61,48,53,49,56],
 [4,6,5,4,3,4,3,4,6,3,4,3,4,5,4,4,5,4]
 ].map((row,i)=>[row[id<18?id:[7,1,6,0,5,11][id-18]], [1,73,113,133,138,137,125,113,99,80,52,1][i],[0,0,0,1,4,4,6,7,11,31,58,92][i]]);
 const tex=new T.Texture(atlas);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 // The portrait atlas already contains soft occlusion. Do not light those shadows twice.
 const pigment=new T.MeshStandardMaterial({map:tex,roughness:.91,side:T.DoubleSide});
 pigment.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.94,.89,.86),.64);\n#include <opaque_fragment>')
 };
 // Smooth the jaw all the way into the neck. Keep UV registration independent of skull width.
 const profile=[1,70,112,132,138,139,138,134,128,119,101,73];
 const offset=[0,0,0,1,2,3,4,7,12,19,27,49];
 for(let i=0;i<section.length;i++){
   section[i][1]=profile[i]-offset[i];section[i][2]=offset[i]
 }
 tex.anisotropy=4;
 const half=(male?1.04:1)*scale,baseChin=1535,lipW=[1,3,6,12,13,16,17,19,20,22].includes(id)?48:36;
 const eyelids=[0,7,9,11].includes(id)?15:elderly?9:11;
 const face=[];
 function sculpt(py,u,back,lower){
   const f=(py-top)/(chin-top),a=(u-.5)*PI,rx=curve(section,f,0),x=S(a)*rx,zbase=curve(section,f,2);
   const dx=A(x)-ip,dy=py-ey;
   const nose=gauss(x/20)*gauss((dy-44)/51)*12+gauss(x/28)*gauss((dy-74)/16)*14;
   const orbit=gauss(dx/40)*gauss(dy/21)*8;
   const cheek=gauss(dx/56)*gauss((dy-46)/36)*5;
   const z=zbase+(back?-1:1)*curve(section,f,1)*Math.pow(Math.max(0,C(a)),back?.9:.74);
   const y=baseChin+(chin-py)*scale-12*Math.pow(1-f,37)+15*Math.pow(f,15);
   const width=1+.18*gauss((f-.893)/.105);
   const px=x*half*width;
   if(back)return [px,y,z+S(29*a+f*6)*1.35,head];
   const lift=cl(1-(x/lipW)**2),near=gauss((py-my)/28);
   const inside=cl((38-A(dx))/10);
   const close=inside*cl(1-(A(dy)-eyelids)/(22+(dy<0?5:0)));
   const raise=gauss(dx/32)*gauss((dy+31)/11);
   const corner=gauss((A(x)-lipW*.88)/18)*near;
   const rim=gauss((A(dy)-14)/6)*gauss(dx/29),lip=gauss((A(py-my)-5)/4)*gauss(x/32);
   const plane=gauss((py-my-22)/6)*gauss(x/25);
   const shaded=z+(nose*.89-orbit*.42+cheek*.95+rim*.54+lip*.87+near*gauss(x/44)*5-plane*1.53)*C(a);
   return [px,y,shaded,head,lower?jaw:brow,lower?cl((py-my)/53)*.35:raise*.25,
    (512*(id%3)+cx+x)/1536,(512*(Math.floor(id/3)%2)+py)/1024,
    [[0,close*(cl(dy,-eyelids-3,eyelids+3)-eyelids*.7)*scale,0],
     [0,raise*(6+dx*.18),1.2*raise],
     [0,corner*3.4,corner],
     [0,lift*near*(lower?-6:1),lift*near*2],
     [-Math.sign(x)*corner*5,corner*-2,lift*near*3]]]
 }
 for(const lower of [false,true]){
   const o=surface(204,lower?42:128,pigment,(u,t)=>sculpt(lower?chin-(chin-my)*t:my-(my-top)*t,u,false,lower),5);
   o.name=lower?'Mandible':'Cranium';o.morphTargetDictionary={Blink:0,Brow:1,Smile:2,Open:3,Round:4};face.push(o)
 }
 surface(96,65,locks,(u,t)=>sculpt(chin-(chin-top)*t,1-u,true,false));
 // Fitted eyelids and tear line. Reuse the face's exact deformation deltas.
 const eyeGlints=[],tresses=[],twill=dye('a9acaa',.24,.51),glint=new T.MeshBasicMaterial({color:0xfff4de});
 const lowerJaw=dye(id===23?'b6a4a1':male?'9f6f58':'cc9280',0,.89);
 ell(head,lowerJaw,0,21,18,58,39,57);
 for(const side of sides){
   const sample=(x,py)=>sculpt(py,.5+Math.asin(cl(x/curve(section,(py-top)/(chin-top),0),-.998,.998))/PI,false,false);
   const lash=surface(40,3,dye(elderly?'58443e':'321e21'),(u,t)=>{
    const s=u*2-1,y=ey+1-1.7*s-(eyelids*.86+2.3*t)*S(PI*u)**.78;
    const v=sample(side*(ip+29*s),y);v[2]+=1.05;return v
   },5);face.push(lash);lash.name='Eyelid.'+side;
   const pupil=sample(side*ip-4,ey-3);
   const pivot=joint('Gaze.'+side,head,pupil[0],pupil[1],pupil[2]-15);
   eyeGlints.push(ell(pivot,glint,0,0,16.6,1.68,1.8,.93));
   // Two-part temple chains with a thin outer specular ribbon following each clump.
   const long=[0,2,5,7,9,11,12,15,17,18,21,23].includes(id),silver=[3,5,13,16,17,22,23].includes(id);
   const root=joint('HairRoot.'+side,head,side*99,1756,-23),tip=joint('HairTip.'+side,root,side*109,1665,-44);
   tresses.push({root,tip,side,pivot});
   const factors=[.68,1.02,1.36,1.84].map(f=>dye(new T.Color('#'+hair).multiplyScalar(f).getHexString(),.07,silver?.39:.48));
   const ribbonGeo=(n,l,x,r,y,z,width,bend,d,material)=>{
     const o=surface(n,l,material,(u,t)=>{
       const f=(u-.5)*2,sw=width*(.015+.985*Math.max(0,S(t*PI))**.71);
       const px=x+side*(r*S(t*2.51)+bend*t*t+sw*f);
       const py=y-d*t+3*S(5.2*t)*f;
       const pz=z+12*S(t*PI)-29*t*t+.44*sw*(1-f*f);
       return [px,py,pz,root,tip,cl((t-.35)/.38)]
     });o.name='HairRibbon'
   };
   const bangs=[6,20].includes(id);
   for(let j=0;j<21;j++){
     const f=j/20,theta=f*2.8;
     const x=side*((long?89:82)+18*S(theta)),y=bangs?1732:1754+17*S(j*3.7),z=(long?78:65)-181*f;
     const r=15+6*C(j*2.4),bend=8*S(j*1.53),d=(long?216:male?86:102)+(long?29:16)*S(j*.87)+f*25;
     ribbonGeo(5,15,x,r,y,z,8+4*S(j),bend,d,factors[j%3]);
     if(j%2===1)ribbonGeo(2,16,x+side*1.6,r,y,z+4.24,.69,bend,d*.997,factors[3])
   }
   // Stitched yoke and collar, recessed snap fasteners.
   const seam=[[side*58,183,70],[side*91,156,49],[side*152,139,50],[side*205,113,63]];
   cord(chest,trim,seam,2.2);
   cord(chest,twill,seam.map(([x,y,z])=>[x,y-5,z+3]),.87);
   cord(chest,black,[[side*4,205,81],[side*47,207,70],[side*79,206,40],[side*91,203,1]],2.95);
   cord(chest,accent,[[side*7,208,81],[side*47,210,70],[side*79,209,40],[side*91,206,1]],1.22);
   const fastener=ell(chest,metal,side*125,137,64,8,7,4);
   ell(chest,black,side*125,137,68,3,3,2);
   const thread=new T.CatmullRomCurve3(seam.map(([x,y,z])=>new T.Vector3(x,y+4,z+2)));
   for(let j=0;j<13;j++){
    let v=thread.getPointAt((j+.5)/13);
    const st=box(chest,twill,v.x,v.y,v.z,6.8,1.4,1.38,.48);
    st.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),thread.getTangentAt((j+.5)/13))
   }
 }
 box(chest,black,0,177,89,12,53,7);
 for(let j=0;j<10;j++)box(chest,metal,(j%2-.5)*4,153+5*j,94,7,2.5,2);
 box(chest,gold,0,179,100,10,29,5).rotation.z=.16;
 box(chest,black,0,175,103,5,11,2).rotation.z=.16;
 const inner=surface(56,8,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),(u,t)=>{
   const x=cl((u*2-1)*lipW/curve(section,(my-top)/(chin-top),0),-.999,.999);
   const v=sculpt(my,.5+Math.asin(x)/PI,false,false);
   v[2]-=.8;v[8][3][1]*=t*7-6;return v
 },5);face.push(inner);
 const oral=[];
 for(let k=0;k<=8;k++)for(let u=0;u<=56;u++){
  const tint=k>=8&&u>8&&u<48?'a45846':k<2?'893938':'501d22';
  oral.push(...new T.Color('#'+tint).toArray())
 }
 inner.geometry.setAttribute('color',new T.Float32BufferAttribute(oral,3));
 if([2,11,15,17].includes(id)){
  const tail=joint('Ponytail',head,0,1758,-115);
  for(let j=-3;j<4;j++)cord(tail,locks,[[0,0,0],[6*j,3,-65],[10*j,-80,-92],[9*j+15,-225,-98],[j*13+38,-330,-118]],13-A(j));
 }
 if(id===2){
   cord(head,black,[[115,97,6],[135,63,77],[94,18,132],[50,1,139]],3);
   ell(head,black,47,1,139,15,10,11)
 }
 // Separate locks over the temples and behind the jaw. The strand tips
 // are tapered; the shape, length and colour are fitted to each haircut.
 for(const s of sides){
   const long=[5,7,9,12,15,17,18].includes(id),base=(id===6?123:156);
   const hairMat=[locks,dye(new T.Color('#'+hair).multiplyScalar(1.32).getHexString()),dye(new T.Color('#'+hair).multiplyScalar(.72).getHexString())];
   for(let i=0;i<18;i++){
    const r=i/17,x=s*(75+32*C(r*2.02-1)),z=44-r*149,dy=base+20*C(i);
    const tip=(long?(id===7?7:-21):[1,4,6,8,10,13,19,20,22].includes(id)?104:67)+18*S(i*.73+id)+(i<3?42:0);
    const p0=new T.Vector3(x*.6,dy+74,z*.7),p1=new T.Vector3(x*1.21,dy-4,z),p2=new T.Vector3(x*1.15,tip+43,z-20),p3=new T.Vector3(x*(long?1.09:.88)+s*13*S(i),tip,z-34);
    const path=new T.CubicBezierCurve3(p0,p1,p2,p3);
    const geo=new T.TubeGeometry(path,16,8,7,false);
    const pos=geo.attributes.position;
    for(let k=0;k<pos.count;k++){
      let t=Math.floor(k/8)/16,base=path.getPointAt(t);
      let v=new T.Vector3().fromBufferAttribute(pos,k).sub(base).multiplyScalar(.02+1.53*S(t*PI)**.68).add(base);
      pos.setXYZ(k,v.x,v.y,v.z)
    }
    geo.computeVertexNormals();add(head,geo,hairMat[i%3],0,0,0)
   }
 }
  group.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones);
 for(const mesh of bind)mesh.bind(skeleton);
 const tris=[...bind,...rigid].reduce((a,o)=>a+(o.geometry.index?.count||o.geometry.attributes.position.count)/3,0);
 // Dialogue beats are deterministic. Pauses and blinks are independent of the render rate.
 function perform(t,beat,words,still=false,proximity=0){
   if(still)t=1.4;
   const tone=/[？?]/.test(words)?1:/死|救|停|失|夜|等不到|最后|抹去|怕|病|错|碎/.test(words)?-1:0;
   const len=words.length,ph=Math.floor(t*5.05),syl=words[ph]||'。';
   const speak=still||/[，。？！、…：；\s]/.test(syl)?0:1;
   const voice=speak*(.06+.56*gauss(((t*5.05)%1-.44)/.32));
   const phase=(t+.16*(id%4))%(3.49+.13*(id%5)),blink=still?0:Math.min(1,gauss((phase-1.15)/.079)+(tone<0?.86*gauss((phase-1.39)/.074):0));
   const pause=gauss(((t+.1*id)%4-2.1)/.43),tilt=.045*S(1.8*t+id)+.033*pause;
   for(const {root,tip,side,pivot} of tresses){
    root.rotation.set(.034*S(t*2.21+.71*side)+tilt,.068*tilt,.017*S(t*2+side));
    tip.rotation.set(.065*S(t*2.21-.66+side*.47),.023*C(t*1.92),side*.05*C(t*1.61+side));
    pivot.rotation.y=.085*S(t*.76)+.141*pause;pivot.rotation.x=.08*blink-.08*tone
   }
   for(const e of eyeGlints)e.position.z=16.6-5*blink;
   for(const o of face){
    const a=o.morphTargetInfluences;
    a[0]=blink;a[1]=tone*.63+.2*S(t*2.87);a[2]=(tone<0?-.32:.05+.26*S(.56*t+.73*beat))*(1-.5*voice);a[3]=voice;a[4]=voice*(.5+.45*C(ph*1.82))
   }
   jaw.rotation.x=.041*voice;brow.rotation.z=.016*S(t*1.5);
   const emphasis=(.62+.29*S(1.85*t+.55)+.09*S(4.35*t))*motionEase(t*2.7)*cl((len/5+1.3-t)/1.2);
   chest.rotation.set(.019*S(t*1.7)+.083*proximity,.061*S(.97*t+id),.02*C(t));
   spine.rotation.y=.106+.02*S(.8*t);
   neck.rotation.x=.034*C(1.7*t)+.064*emphasis;
   head.position.y=76+1.75*S(t*1.5);head.rotation.set(.069*pause-.032*S(t*3.26)*speak+-.028-.037*C(1.5*t)+.015*S(8*t)*speak-.065*tone,.079+.073*S(1.33*t+.6*id),.048*S(t+beat)-tone*.061);
   for(const {s,shoulder,elbow,wrist,fingers} of arms){
    const gesture=(id+beat)%5,active=(id+beat)%2===(s>0?1:0);
    const recoil=motionEase((t-.14)/.54)*gauss((t-1.56-.14*gesture)/.95);
    const e=(active?emphasis:gesture===3?.6*emphasis:0)*(.64+.11*C(t*2.2+s))+.06*recoil;
    const handoff=beat===5?recoil:proximity*(active?.85:.12),guard=beat===6?recoil:0;
    shoulder.rotation.set(-.14-handoff*.78-guard*.36-e*(gesture===2?.88:.68),-.05*s,s*(.12+.14*e+.037*S(t+s)));
    elbow.rotation.set(-.48-.49*guard+.2*handoff-e*(gesture===2?1.11:1.63),-s*e*(gesture===4?.35:.68),-.02*s);
    wrist.rotation.set(-.11+.23*e*C(3*t),s*(e*.92+handoff*.64),s*(.2*S(t*2.6)+guard*.48));
    fingers.forEach(([base,tip],i)=>{
     const bend=(gesture===2&&i===3?.04:1-e*.74)*(.37+.04*i);
     base.rotation.z=-s*bend;tip.rotation.z=-s*bend*.96;
     base.rotation.x=i===4?-.75:(i-1.5)*.085*e
    })
   }
   const tail=bones.find(b=>b.name==='Ponytail');if(tail)tail.rotation.z=.085*C(2.1*t)
 }
 return {group,perform,bones,tris,bind,skeleton,face,dispose(){
   const sets=new Set();group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)sets.add(o.material)});
   sets.forEach(m=>m.dispose());skeleton.dispose();tex.dispose()
 }}
}

const cast11=new Map();
function castMember11(id){
 if(!Number.isInteger(id)||!citizens11[id])return;
 const cached=cast11.get(id);
 if(cached){cast11.delete(id);cast11.set(id,cached);return cached}
 while(cast11.size>=3){
  const cold=[...cast11].find(([,o])=>o.source&&o.group.parent===o.set);
  if(!cold)break;
  cold[1].dispose();cast11.delete(cold[0])
 }
 const actor=witness16(id);
 const set=new THREE.Scene(),camera=new THREE.PerspectiveCamera(26,1,10,6000);
 const light=(color,power,x,y,z)=>{let l=new THREE.DirectionalLight(color,power);l.position.set(x,y,z);set.add(l)};
 set.add(actor.group,new THREE.HemisphereLight(0xe4eeff,0xd8b8a8,1.43));
 light(0xffe4c6,1.91,2,3,4);light(0xa6cdff,.62,-4,2,3);light(0xffcb86,3.5,-4,3,-4);
 Object.assign(actor,{set,camera});cast11.set(id,actor);return actor
}
function film11(container,beat,words){
 const parent=container.querySelector('.actor10[data-cast]');if(!rig||!parent)return;
 const id=+parent.dataset.cast;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=846;
 const ctx=canvas.getContext('2d'),still=gentleMotion()||!state.fx;
 let last=-1,start;
 const render=now=>{
  if(!parent.isConnected||!parent.getClientRects().length)return;
  if(now-last>=1000/25||last<0){
   const actor=castMember11(id);if(!actor)return;
   start??=now;last=now;
   const t=still?1.27:(now-start)*.001;
   actor.perform(t,beat,words,still);
   const gap=motionEase(t/2.9),side=[-.037,.118,.063][beat%3],view=actor.camera;
   const z=[2020,1940,1960][beat%3]-39*gap,y=1462+(beat%3===1?36:0);
   view.position.set(z*(side-.072*gap),y+50+23*Math.sin(t*.4),z);view.lookAt(0,y,0);
   const r=rig.renderer;
   if(rig.canvas.width<800)r.setSize(1080,1080,false);
   r.render(actor.set,view);ctx.clearRect(0,0,846,846);ctx.drawImage(rig.canvas,0,0,846,846);lastRigFrame=-1;
   if(!canvas.isConnected){parent.append(canvas);parent.classList.add('cast11');parent.dataset.tri=actor.tris;parent.dataset.joints=actor.bones.length}
  }
  if(!still)requestAnimationFrame(render)
 };
 const speaker=castMember11(id);
 speaker?.ready.then(o=>{
  if(!o)return;
  requestAnimationFrame(render);
  if(still&&o.source==='legacy')speaker.complete.then(upgraded=>{
   if(upgraded&&parent.isConnected){last=-1;requestAnimationFrame(render)}
  })
 })
}

const holograms11=new Map();
// Draw the two speakers on the current floor live. Keep a render for distant floors.
function hologram11(id,t,near,flip){
 if(!rig)return;
 let item=holograms11.get(id);
 if(item&&(!near||Math.abs(t-item.t)<.115))return item.canvas;
 const o=castMember11(id);
 if(!o?.source)return item?.canvas;
 if(!item){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=320;
  item={canvas};holograms11.set(id,item)
 }
 item.t=t;
 const r=rig.renderer;
 const cam=item.cam??=new THREE.OrthographicCamera(-1030,1030,1030,-1030,10,6000);
 cam.position.set(flip?1870:-840,994,3200);cam.lookAt(0,956,0);
 o.perform(t+id,0,'');r.setViewport(0,0,320,320);r.render(o.set,cam);
 r.setViewport(0,0,rig.canvas.width,rig.canvas.height);
 const g=item.canvas.getContext('2d');g.clearRect(0,0,320,320);g.drawImage(rig.canvas,0,rig.canvas.height-320,320,320,0,0,320,320);
 lastRigFrame=-1;return item.canvas
}
