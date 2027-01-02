'use strict';
// +Z is forward. Bind positions use the unscaled Tripo rest mesh in millimetres.
const maps9=skin9.textures.map(src=>{const im=new Image();im.src=src;return im});
const readySkin9=()=>Promise.all(maps9.map(im=>im.decode()));
function makeLin(parent,{T,mat,group,box}){
 const root=group(parent);root.name='Rin K07';
 const unit=.00191,pi=Math.PI,S=Math.sin,C=Math.cos,limit=(x,a,b)=>Math.max(a,Math.min(b,x));
 function decode(key,type){const str=atob(skin9[key]),arr=new Uint8Array(str.length);for(let i=0;i<str.length;i++)arr[i]=str.charCodeAt(i);return new type(arr.buffer)}
 const verts=decode('vertices',Float32Array),n=verts.length/8,geo=new T.BufferGeometry();
 for(const [name,size,off] of [['position',3,0],['normal',3,3],['uv',2,6]]){
  const a=new Float32Array(n*size);for(let i=0;i<n;i++)for(let j=0;j<size;j++)a[i*size+j]=verts[8*i+off+j]*(off===0?unit*1000:1);
  geo.setAttribute(name,new T.BufferAttribute(a,size))
 }
 geo.setIndex(new T.BufferAttribute(decode('indices',Uint32Array),1));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(decode('joints',Uint8Array),4));
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(Float32Array.from(decode('weights',Uint8Array),v=>v/255),4));
 const [map,orm,normalMap]=maps9.map((im,i)=>{
  const m=new T.Texture(im);m.flipY=false;m.anisotropy=4;if(!i)m.colorSpace=T.SRGBColorSpace;
  if(im.complete)m.needsUpdate=true;else im.addEventListener('load',()=>m.needsUpdate=true,{once:true});return m
 });
 const surface=new T.MeshStandardMaterial({map,metalnessMap:orm,roughnessMap:orm,normalMap,normalScale:new T.Vector2(.74,.74),metalness:.36,roughness:1.66,side:T.DoubleSide});
 const hero=new T.SkinnedMesh(geo,surface);hero.castShadow=true;hero.name='Rin_PBR';hero.frustumCulled=false;root.add(hero);
 const b={},bones=[],rest=[];
 for(const [name,parentId,x,y,z,roll] of skin9.bones){
  const joint=new T.Bone(),p=parentId<0?root:bones[parentId];
  const [, ,px,py,pz,r]=skin9.bones[parentId]||['',0,0,0,0,0];
  joint.name=name;p.add(joint);
  joint.position.set((x-px)*unit,(y-py)*unit,(z-pz)*unit).applyAxisAngle(new T.Vector3(0,0,1),-r);
  joint.rotation.z=roll-r;b[name]=joint;bones.push(joint);rest.push([joint.position.clone(),joint.quaternion.clone()])
 }
 root.updateMatrixWorld(true);hero.bind(new T.Skeleton(bones));
 const drape=tailor18(hero,bones,unit,31);
 const bag=group(b.Chest,0,-.042,-.234);bag.name='Satchel';
 const cloth=mat(0x494b3c,.09,.85),trim=mat(0x171d25),brass=mat(0xc9a456,.6);
 box(bag,cloth,0,0,0,.279,.322,.119,.023);box(bag,trim,0,.09,-.062,.292,.11,.032);
 for(const s of [-1,1]){
   box(bag,cloth,s*.067,-.056,-.074,.119,.132,.05);box(bag,trim,s*.071,.009,-.096,.03,.23,.012);
   box(bag,brass,s*.071,.015,-.104,.037,.041,.009)
 }
 // Waist-mounted rescue streamer. Its pin follows the pelvis, not the camera.
 const tag17=fabric17(T,.055,.33,webbing17(T));
 tag17.mesh.position.set(.153,.036,-.165);tag17.mesh.material.map.repeat.x=-1;tag17.mesh.material.map.offset.x=1;tag17.mesh.visible=false;
 b.Pelvis.add(tag17.mesh);root.userData.tag17=tag17;
 const pelvis=b.Pelvis,legs=[-1,1].map(s=>['Shoulder','Elbow','Hand','Fingers','Clavicle','Thigh','Knee','Boot','Toe','Skirt'].map(k=>b[k+'.'+s]));
 function move(t,p,w,yaw,scan,pose=0,a={}){
  const {hang=0,jump=0,land=0,run=0,pick=0,read=0,wave=0,carry=0,brace=0,reach=0,listen=0,lean=0,burst=0,conduct=0,rest:attune=0,twist=0,climb=0,patch=0,hold=0}=a;
  tag17.mesh.visible=false;root.rotation.y=pi+yaw;bag.scale.setScalar(carry?.999:.00001);
  if(pose){drape(t,0,true);bones.forEach((o,i)=>{o.position.copy(rest[i][0]);o.quaternion.copy(rest[i][1])});return}
  const pulse=S(t*1.77),rush=run*w,air=jump+hang+burst,sway=S(p-.24)*w,turn=C(p-.18)*w;
  const down=pick*171+land*82+brace*44+hold*66+burst*33+w*(8+14*S(p)**2)+rush*(14+17*C(p*2-.64));
  const support17=-C(p)*w*(1-air),transfer17=12*support17+7*lean+5*reach;
  pelvis.position.set((transfer17-turn*10+1.3*S(t*1.2)-10*pick)*unit,(532+1.2*pulse-down)*unit,(14-pick*81-land*38+climb*19)*unit);
  pelvis.rotation.set(.04*jump+.085*burst,.113*sway-.085*pick+.24*twist,.041*turn+.096*lean);
  const bow=.015+w*.075+.2*rush+.81*pick+.18*brace+.15*carry+.24*land+.28*burst+.21*hold+.13*patch;
  b.Spine.rotation.set(.6*bow,-.135*sway-.18*twist,.051*lean);
  b.Chest.rotation.set(.4*bow+.012*pulse,-.09*sway+.15*pick-.22*reach-.16*conduct-.22*twist,-.04*turn-.08*wave+.038*pick);
  b.Neck.rotation.set(-bow*.18+.11*read-.12*climb,.04*S(t*.83),0);
  b.Head.rotation.set(-.025+.018*S(2*t)-.23*bow+.22*scan+.17*read+.29*patch+.1*hold,.074*S(t*.71)-.35*scan-.27*listen+.34*lean,.024*pulse+.14*listen);
  b.Hair.rotation.set(.056+.082*w+.064*rush+.26*air+.23*carry+.035*C(p)*w+.23*bow,-.043*sway,.045*sway+.016*S(t*2));
  b.HairTips.rotation.set(.053*w+.075*rush+.014*S(2.7*t)+.041*S(p*2-.43)*w,.03*turn,.061*turn+.081*lean);
  for(let k=0;k<2;k++){
   const s=2*k-1,[arm,elbow,hand,fingers,clav,thigh,knee,foot,toe,hem]=legs[k];
   const step=s*Math.asin(.923*S(p))/1.177,lift=Math.max(0,s*C(p)),h=climb*(.5+.5*s*S(p));
   const footYaw=w*(-.127*Math.max(0,step)**3+.31*Math.max(0,-step)**3+lift*(.18+.39*run))+.28*air;
   const up=w*((46+run*61)*lift**2+run*64*Math.max(0,s*C(p+.74))**3+22*Math.abs(footYaw))+hang*(72-s*33)+jump*(82+s*42)+burst*(80-38*s)+h*117;
   const front=w*(step*(126+42*run)-lift*run*42)+pick*(81+s*45)+brace*44*s+hang*(77*s-81)+jump*(121*s-44)+burst*(98*s-84)+attune*s*58+climb*98+land*(46*s+33)+hold*37;
   const length=441-down-up,d=limit(Math.hypot(front,length),26,441.65);
   const A=-Math.atan2(front,length)-Math.acos(limit((d*d+229*229-212*212)/(458*d),-1,1)),B=pi-Math.acos(limit((229*229+212*212-d*d)/(2*229*212),-1,1));
   thigh.rotation.set(A-.037,0,s*(.018+.131*pick+.05*brace-.027*w*lift)-.05*lean-transfer17/441);
   knee.rotation.set(B-.05,0,0);foot.rotation.set(-A-B+.087+footYaw,.065*s,0);
   toe.rotation.x=-.22*Math.max(0,-step)*w;
   hem.rotation.set(A*.61-.05*pick,.048*sway,s*(.026+.098*pick+.027*w));
   let raise=.037+s*sway*(.48+.36*run)+.19*run-2.29*hang-jump*(.32+s*1.08)-.5*land-.32*read-.32*brace-.54*hold;
   let bend=-.08-.24*w-.94*run+.18*run*s*sway-.29*hang-.34*jump-1.35*read-.91*brace-.82*hold;
   let side=.181+.02*S(t*2.1)+.04*w+.2*hang+.55*jump+.21*land;
   raise+=burst*(.4-.37*s)-attune*(.27+.16*s)-conduct*(.72+.21*s)-climb*(1.76+.83*s*S(p));
   bend-=.27*burst+attune*(.58+.29*s)+.28*conduct+climb*(.61-.38*s*S(p));
   side+=burst*(.4+.13*s)+.39*conduct+.15*attune+.19*climb;
   if(s>0){raise-=.46*scan+1.02*wave+.91*pick+1.2*reach+patch*(.96+.07*S(8*t));bend-=1.11*scan+1.13*wave+.19*pick+.3*reach+.37*patch;side+=.73*wave+.22*scan}
   else{raise-=.28*pick+.26*listen+.35*reach+.35*patch;bend-=.98*pick+1.93*listen+.62*reach+1.24*patch;side+=.49*listen}
   clav.rotation.set(.038*raise,-.047*s*sway,s*(.12*hang+.17*wave*(s>0)+.12*climb));
   arm.rotation.set(raise,0,s*side,'XYZ');elbow.rotation.set(bend,0,-s*(.024+.19*read+.17*reach+.11*run));
   hand.rotation.set(.056*S(t*1.4+s)-.34*read+.21*scan+.13*sway*s-.24*conduct,read*s*.63,s*(.12+wave*.31*S(t*9)));
   fingers.rotation.set(-.05-.24*run-.37*brace-.25*pick-.28*hang,0,-.035*s)
  }
  drape(t,w*(1+run)+pick+land+reach)
 }
 move(0,0,0,pi,0);
 return {root,move}
}
