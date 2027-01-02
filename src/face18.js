'use strict';
// Bind-space correctives, shared by the 24 witnesses and the night shift.
// Local coordinates are thousandths of the actor's standing height.
const crewFace18=[[0,912,22,882,27],[-1,893,21,862,24],[-1.9,914.5,21,884,72],[.4,904,22.5,872,44],[1,928,18,897,32]];
function expression16(id,mesh,unit){
 const [cx,eye,half,lip,depth]=id<24?features16[id]:crewFace18[id-24];
 const geo=mesh.geometry,p=geo.attributes.position,normal=geo.attributes.normal;
 const bell=v=>Math.exp(-v*v),ramp=x=>Math.max(0,Math.min(x,1));
 // Weld UV splits for the smoothing stencil only. Keep lips, eyes and nose ridges.
 const weld=new Map(),links=new Map(),nodes=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)/unit-cx,y=p.getY(i)/unit,z=p.getZ(i)/unit;
  if(z<depth-4||Math.abs(x)>49||y<lip-42||y>eye+27)continue;
  const key=x+','+y+','+z;
  if(!weld.has(key))weld.set(key,{x,y,z,near:new Set()});
  const a=weld.get(key);nodes.push(i);links.set(i,a)
 }
 const index=geo.index.array;
 for(let i=0;i<index.length;i+=3){
  for(let j=0;j<3;j++){
   const a=links.get(index[i+j]),b=links.get(index[i+(j+1)%3]);
   if(a&&b&&a!==b){a.near.add(b);b.near.add(a)}
  }
 }
 const shapes=['Jaw','Blink','Concern','BrowLift','Smile','Round','Squint','Press'];
 const deltas=shapes.map(()=>new Float32Array(p.count*3));
 const [jaw,lid,worry,raise,smile,round,squint,press]=deltas;
 for(const i of nodes){
  const {x,y,z,near}=links.get(i),j=3*i,ax=Math.abs(x),dy=y-eye,dx=ax-half,side=Math.sign(x);
  const front=ramp((z-depth)/9)*ramp((45-ax)/9)*ramp((eye+24-y)/7);
  const cheek=bell((ax-24)/14)*bell((y-lip-10)/15);
  const skin=front*(.43*cheek+.23*bell((y-lip+15)/11)*bell(x/26));
  if(skin>.003&&near.size>2){
   let u=0,v=0,w=0,k=0;
   for(const a of near){
    const d=Math.hypot(a.x-x,a.y-y,a.z-z);if(d>8)continue;
    const f=1/Math.max(1,d);k+=f;u+=(a.x-x)*f;v+=(a.y-y)*f;w+=(a.z-z)*f
   }
   if(k>0){
    const f=unit*skin/k;
    p.setXYZ(i,p.getX(i)+u*f,p.getY(i)+v*f,p.getZ(i)+w*f)
   }
  }
  const m=unit*front,a=m*bell(x/20)*bell((y-lip+9)/17)*ramp((lip+4-y)/7);
  jaw[j]=-.035*x*a;jaw[j+1]=-4.15*a;jaw[j+2]=-1.2*a;
  const eyes=m*bell(dx/10)*bell(dy/8),brow=m*bell(dx/12)*bell((dy-10)/6);
  lid[j+1]=-eyes*(dy+1.2)*([1,5,7,10,14,19,22].includes(id)?.47:.88);
  worry[j]=-side*brow*1.45;worry[j+1]=brow*(.25-.34*dx);
  raise[j+1]=brow*(side>0?2.95:2.28);
  const corner=m*bell((ax-12)/7)*bell((y-lip)/6);
  smile[j]=side*1.9*corner;smile[j+1]=2.47*corner+1.15*m*cheek;smile[j+2]=.84*m*cheek;
  const mouth=m*bell(x/14)*bell((y-lip)/7);
  round[j]=-.23*x*mouth;round[j+2]=2.4*mouth;
  squint[j+1]=-.51*eyes*dy+.88*m*cheek;
  press[j+1]=-.48*(y-lip)*mouth-1.51*corner;
 }
 // Blend only local normals. Replacing the complete artist normal field would expose UV seams.
 const save=normal.array.slice();geo.computeVertexNormals();
 const local=new THREE.Vector3(),old=new THREE.Vector3();
 for(const i of nodes){
  const {x,y,z}=links.get(i),blend=.45*ramp((z-depth)/10)*bell(x/38)*bell((y-eye+23)/37);
  local.fromBufferAttribute(normal,i);old.fromArray(save,3*i);
  if(local.dot(old)>.5)old.lerp(local,blend).normalize().toArray(save,3*i)
 }
 normal.array.set(save);normal.needsUpdate=p.needsUpdate=true;
 geo.morphTargetsRelative=true;
 geo.morphAttributes.position=deltas.map((a,i)=>{const v=new THREE.BufferAttribute(a,3);v.name=shapes[i];return v});
 mesh.updateMorphTargets();
 const mat=mesh.material;
 mat.customProgramCacheKey=()=>'portrait18';
 mat.onBeforeCompile=s=>{
  s.uniforms.centre16={value:new THREE.Vector3(cx,(eye+lip)*.5,depth)};
  s.uniforms.unit16={value:unit};
  s.vertexShader='varying vec3 bind16; uniform float unit16;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbind16=position/unit16;');
  s.fragmentShader='varying vec3 bind16; uniform vec3 centre16;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec3 local16=bind16-centre16;
   float face16=smoothstep(-7.,6.,local16.z)*(1.-smoothstep(.72,1.12,length(local16.xy/vec2(48.,60.))));
   roughnessFactor=mix(roughnessFactor,max(.78,roughnessFactor),face16);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.075,1.055,1.048)+vec3(.009,.005,.004),face16);
  `).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-face16;')
  .replace('#include <normal_fragment_maps>',`vec3 baseN18=normal;
   #include <normal_fragment_maps>
   normal=normalize(mix(normal,baseN18,.61*face16));`)
 }
 let last=-1;
 return (t,words,blink,voice,still)=>{
  const a=mesh.morphTargetInfluences,dt=clamp(t-last,0,.1),f=last<0||t<last||still?1:1-Math.exp(-dt*19);last=t;
  const ask=/[？?]/.test(words),sorrow=/死|失|最后|救|没能|怕|病|错|不在|饿|走了|焊死/.test(words);
  const warm=!sorrow&&/孩子|谢谢|太阳|回家|等你|明天|见到|救出/.test(words);
  const accent=.65+.35*Math.sin(t*2.34+id),pulse=still?0:voice;
  const goal=[pulse,blink,sorrow?.42+.51*accent:ask?.26:.07,ask?.42+.55*accent:.13*accent,warm?.54+.32*accent:.04,pulse*(.49+.48*Math.sin(22*t+id)),warm?.41:sorrow?.24:.055,sorrow?.57*(1-pulse):.03];
  for(let i=0;i<8;i++)a[i]+=(goal[i]-a[i])*(i===1?1:f)
 }
}
