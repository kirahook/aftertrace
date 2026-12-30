'use strict';
// Keep one reusable quaternion per joint. Existing clips supply the base pose.
function operatorMotion14(T,b,id){
 const joints=Object.values(b),previous=joints.map(j=>j.quaternion.clone());
 const side=[1,-1,-1,1,-1][id],arm=n=>b[n+'.'+side];
 let last,weight=0;
 // Handheld relay, assembled in wrist space. A tuning dial and live signal meter.
 const radio=new T.Group(),resources=new Set();
 const keep=o=>{resources.add(o);return o};
 const metal=keep(new T.MeshStandardMaterial({color:0x27313a,metalness:.54,roughness:.34}));
 const rim=keep(new T.MeshStandardMaterial({color:0xb9894b,metalness:.7,roughness:.31}));
 const lamp=keep(new T.MeshStandardMaterial({color:0x64fff2,emissive:0x13b7a2}));
 const box=keep(new T.BoxGeometry()),rod=keep(new T.CylinderGeometry(1,1,1,12));
 function piece(m,x,y,z,w,h,d,g=box){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(w,h,d);radio.add(o);return o
 }
 piece(metal,0,0,0,.063,.112,.035);
 piece(rim,0,.025,.018,.054,.033,.003);
 piece(lamp,0,.025,.021,.044,.023,.003);
 for(let i=0;i<5;i++)piece(rim,0,-.006-i*.008,.019,.037,.002,.004);
 piece(metal,0,.096,0,.004,.086,.004,rod);
 piece(rim,.02,.063,0,.008,.014,.008,rod);
 piece(lamp,0,.14,0,.005,.007,.005,rod);
 radio.position.set(-side*.021,-.065,.032);
 const palm=new T.Quaternion(),aim=new T.Quaternion(),tilt=new T.Euler();
 arm('Hand').add(radio);
 function mix(t,mode,still,amount){
  const dt=last===undefined?1/30:Math.min(.09,Math.max(0,t-last));last=t;
  const target=mode==='receive'?1:mode==='pass'?.68:0;
  weight=still?target:weight+(target-weight)*(1-Math.exp(-dt*9));
  const w=weight,offer=mode==='pass',reach=offer?1.14:.38;
  radio.visible=w>.07;
  lamp.emissiveIntensity=still?1:.7+amount*1.9;
  lamp.color.setHex(amount>=1?0x8cffee:amount>=.5?0xffc67c:0xff7758);
  lamp.emissive.setHex(amount>=1?0x13b7a2:amount>=.5?0xad6024:0xb72e13);
  b.Head.rotation.x+=w*(offer?.11:.16);
  b.Head.rotation.z-=side*w*.12;
  b.Chest.rotation.y+=side*w*.13;
  arm('Shoulder').rotation.x-=reach*w;
  arm('Shoulder').rotation.z+=side*w*(offer?.05:.34);
  if(offer)arm('Shoulder').rotation.y-=side*w*.53;
  arm('Elbow').rotation.x-=(offer?.61:1.72)*w;
  arm('Elbow').rotation.y-=side*(offer?.34:.25)*w;
  arm('Hand').rotation.x+=.31*w;
  arm('Fingers').rotation.x-=.55*w;
  const a=still?1:1-Math.exp(-dt*16);
  for(let i=0;i<joints.length;i++){
   const q=joints[i].quaternion;
   previous[i].slerp(q,a);q.copy(previous[i])
  }
  if(radio.visible){
   const hand=arm('Hand');
   hand.getWorldQuaternion(palm);
   b.Pelvis.parent.getWorldQuaternion(aim);
   tilt.set(-.08,.13*side,side*(offer?.24:.13));
   radio.quaternion.copy(palm.invert()).multiply(aim).multiply(aim.setFromEuler(tilt))
  }
 }
 return {mix,dispose(){radio.removeFromParent();for(const o of resources)o.dispose()}}
}
