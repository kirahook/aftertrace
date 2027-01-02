'use strict';
// Five sewn panels (coat, two sleeves, two trouser legs). Each panel uses
// a closed 4 x 9 spring cage. Skinning carries the offset into articulated space.
function tailor18(mesh,bones,unit,seed){
 const T=THREE,g=mesh.geometry,{position:p,skinIndex:joints,skinWeight:weights}=g.attributes;
 const bind=new Float32Array(p.count*4),names=bones.map(b=>b.name);
 const size=5*36,cur=new Float32Array(size),vel=new Float32Array(size),force=new Float32Array(size);
 const zones=new Uint32Array(5),motion=new Float32Array(5);
 for(let i=0;i<p.count;i++){
  let k=0;for(let n=1;n<4;n++)if(weights.array[4*i+n]>weights.array[4*i+k])k=n;
  const name=names[joints.array[4*i+k]];
  if(!/Spine|Pelvis|Chest|Thigh|Knee|Skirt|Shoulder|Elbow|Clavicle/.test(name))continue;
  const x=p.getX(i)/unit,y=p.getY(i)/unit,z=p.getZ(i)/unit;
  const arm=/Shoulder|Elbow|Clavicle/.test(name),leg=/Thigh|Knee/.test(name);
  const zone=arm?(x<0?1:2):leg?(x<0?3:4):0;
  const v=arm?Math.hypot(Math.abs(x)-97,y-784,z*.48)/307:leg?(533-y)/399:(816-y)/393;
  if(v<=0||v>=1)continue;
  const u=2+Math.atan2(x-(arm?144:leg?52:0)*Math.sign(x),z)*2/Math.PI;
  const a=4*i;
  bind[a]=zone*36;bind[a+1]=Math.min(3.999,u);bind[a+2]=v*8;
  bind[a+3]=unit*motionEase(v*6)*motionEase((1-v)*9)*(arm?.78:leg?.65:1);
  zones[zone]++
 }
 g.setAttribute('weft18',new T.BufferAttribute(bind,4));
 const uniform={value:cur},mat=mesh.material,compile=mat.onBeforeCompile.bind(mat),key=mat.customProgramCacheKey();
 const head=`attribute vec4 weft18;
 uniform float panel18[180];
 float row18(int n,int c,float f){return mix(panel18[n+c],panel18[n+(c+1)%4],f);}
 `;
 const body=`#include <morphtarget_vertex>
 if(weft18.w>0.){
  int n18=int(weft18.x)+4*min(7,int(weft18.z)),c18=int(weft18.y);
  float a18=row18(n18,c18,fract(weft18.y)),b18=row18(n18+4,c18,fract(weft18.y));
  float ripple18=mix(a18,b18,fract(weft18.z));
  transformed+=normal*(ripple18+.19*(b18-a18)*sin(weft18.z*8.))*weft18.w;
 }`;
 function patch(s){
  s.uniforms.panel18=uniform;
  s.vertexShader=head+s.vertexShader.replace('#include <morphtarget_vertex>',body)
 }
 mat.onBeforeCompile=s=>{compile(s);patch(s)};
 mat.customProgramCacheKey=()=>key+'-drape18';
 const depth=mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
 depth.onBeforeCompile=patch;depth.customProgramCacheKey=()=>'drapeDepth18';
 g.addEventListener('dispose',()=>depth.dispose());
 mesh.userData.drape18={zones,cur};
 const drivers=['Chest','Shoulder_R','Shoulder_L','Thigh_R','Thigh_L'].map((n,k)=>bones.find(b=>b.name===n||k&&b.name===n.split('_')[0]+'.'+(k%2?-1:1)));
 let last=-1,rest=0;
 return function step(t,travel=0,still=false){
  const dt=t-last;last=t;
  if(still||!state.fx||gentleMotion()||dt<0||dt>.45){cur.fill(0);vel.fill(0);motion.fill(0);rest=0;return}
  if(!dt)return;
  const wind=gust17(seed*.53,seed*.71,t);
  const drive=drivers.map((b,i)=>{
   const x=b?.rotation.x||0,delta=clamp((x-motion[i])/Math.max(.016,dt),-6,6);
   motion[i]=x;return delta
  });
  rest+=Math.min(.1,dt);
  for(;rest>=1/60;rest-=1/60){
   for(let i=0;i<size;i++){
    const k=Math.floor(i/36),r=Math.floor(i%36/4),c=i%4;
    if(!r)continue;
    const side=cur[i-c+(c+1)%4]+cur[i-c+(c+3)%4];
    const lap=side+cur[i-4]+(r<8?cur[i+4]:cur[i])-4*cur[i];
    const wave=Math.sin(t*4.1-r*.78+k*2.6+c+seed)+.43*Math.sin(t*8.9-r*1.12+k);
    const target=(.4+r*.12)*(wind*(1.85+1.67*wave)+travel*wave*2.65-drive[k]*Math.cos(c*1.57)*1.44);
    force[i]=(Math.max(-.75,target)-cur[i])*96+lap*177-vel[i]*13
   }
   for(let i=0;i<size;i++){
    vel[i]+=force[i]/60;cur[i]=clamp(cur[i]+vel[i]/60,-.95,7.6)
   }
  }
 }
}
