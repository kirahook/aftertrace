'use strict';
// Tripo exports share a +Z bind pose in metres. The scene graph uses millimetres.
async function loadWitness16(id){
 const script=document.createElement('script');
 script.src='assets/cast16/'+id+'.js';
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('Witness timeout '+id)),180000);
   script.onload=()=>{clearTimeout(timer);resolve()};
   script.onerror=()=>{clearTimeout(timer);reject(Error('Missing witness '+id))};
   document.head.append(script)
  });
  const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(script.payload):Uint8Array.from(atob(script.payload),ch=>ch.charCodeAt(0));
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const data=await new Response(stream).json();
  if(data.cast!==id)throw Error('Unexpected witness '+id);
  return await buildShift13(4,data)
 }finally{script.remove();script.payload=null}
}

// Let slow connections enter the scene while retaining the in-flight Tripo download.
// The outer group is shared with the camera, so changing bodies never resets framing.
function witness16(id){
 const group=new THREE.Group();
 group.name='Witness_'+id;
 let gone=false,body,timer,resolveFirst,pose;
 const actor={group,bones:[],ready:new Promise(done=>resolveFirst=done),
  perform(...args){pose=args;body?.perform(...args)},
  dispose(){
   gone=true;clearTimeout(timer);group.removeFromParent();body?.dispose();resolveFirst()
  }
 };
 function install(next,source){
  if(gone||source==='legacy'&&body){next.dispose();return}
  if(body){body.group.removeFromParent();body.dispose()}
  body=next;
  if(source==='Tripo')body.group.scale.setScalar(1800/1.69);
  actor.source=source;actor.bones=body.bones;actor.tris=body.tris??body.mesh.geometry.index.count/3;
  if(pose)body.perform(...pose);
  group.add(body.group);holograms11.delete(id);resolveFirst(actor);
  return actor
 }
 let backup;
 function fallback(){
  return backup??=(async()=>{
   if(gone||body)return;
   const key=headFiles11[Math.floor(id/6)];
   if(!img[key])await loadImage(key);
   if(!gone&&!body)return install(buildCitizen11(id,img[key]),'legacy')
  })().catch(e=>{console.warn('NPC portrait',id,e);resolveFirst()})
 }
 timer=setTimeout(fallback,3200);
 actor.complete=loadWitness16(id).then(model=>{
  clearTimeout(timer);return install(model,'Tripo')
 },e=>{
  clearTimeout(timer);if(gone)return;
  console.warn('NPC '+id+' fallback',e);return fallback()
 });
 return actor
}

function talk16(id,group,mesh,bones,b,unit,maps,skeleton){
 group.name='Cast_'+id;
 const restX17=b.Pelvis.position.x;
 expression16(id,mesh,unit);
 const {sin,cos,exp}=Math,gauss=x=>exp(-x*x);
 function perform(t,beat=0,words='',still=false,proximity=0){
  if(still)t=1.42;
  const pace=.93+.04*(id%5),phase=pace*t+id*.77;
  const breath=sin(1.71*phase),look=sin(.78*phase),pause=gauss(((phase+3)%4.7-2.4)/.52);
  const tone=/[？?]/.test(words)?1:/死|救|停|失|夜|等不到|最后|抹去|怕|病|错|碎/.test(words)?-1:0;
  const tick=t*5.07*pace,syl=words[Math.floor(tick)]||'。';
  const voice=still||/[，。？！、…：；\s]/.test(syl)?0:gauss((tick%1-.47)/.29);
  const lift=words.length?motionEase(t*2.4)*motionEase((words.length/5.07/pace+.87-t)*1.45):0;
  const weight=(.57+.28*sin(2.21*t+.8*beat)+.14*sin(3.71*t))*lift;
  const blink=still?0:gauss(((phase+1.9)%3.89-1.47)/.085);
  if(mesh.morphTargetInfluences){
   mesh.morphTargetInfluences[0]=voice;
   mesh.morphTargetInfluences[1]=blink
  }
  // Move pelvis over the supporting leg. Counter-rotate legs to keep the boots planted.
  const load17=.017*sin(.68*phase)+.014*weight*(id%2?1:-1);
  b.Pelvis.position.x=restX17+load17;
  for(const s of [-1,1]){
   b['Thigh.'+s].rotation.z=-load17/.775;
   b['Boot.'+s].rotation.z=load17/.775
  }
  b.Spine.rotation.set(.014*breath+.025*proximity,.032*look,.012*sin(phase));
  b.Chest.rotation.set(-.021*breath+.049*proximity,.081*weight*(id%2?1:-1),-.014*sin(phase));
  b.Neck.rotation.set(.024*breath+.029*weight,.03*look,.01*breath);
  b.Head.rotation.set(.05*pause-.032*cos(1.51*phase)-tone*.045+.014*voice+.025*blink,.073*sin(phase*1.13)-.059*weight,.038*sin(phase+beat)-tone*.034);
  b.Hair.rotation.z=.025*sin(phase-.25);
  b.HairTips.rotation.x=.034*sin(1.62*phase-.62);
  for(const s of [-1,1]){
   const j=k=>b[k+'.'+s],lead=(id+beat)%2===(s>0?1:0),kind=(id+beat)%4;
   const e=weight*(lead?1:kind===2?.68:.06);
   const handoff=beat===5?gauss((t-1.38)/.75):proximity*.46;
   const reach=lead?handoff:0;
   j('Clavicle').rotation.set(-.046*e,0,.043*s*e);
   j('Shoulder').rotation.set(-.045-.021*breath-.39*e-.54*reach,-s*(.18*e+.14*reach),s*(-.076+.018*look+.074*e));
   j('Elbow').rotation.set(-.22-.046*look-(kind===1?.86:1.26)*e-.23*reach,-s*(.08+.32*e),-s*(.03+.15*e));
   j('Hand').rotation.set(.053*breath+.16*e*cos(3*t),s*(.48*e+.2*reach),s*.125*sin(2.4*t)*e);
   j('Fingers').rotation.x=-.093-.065*e
  }
 }
 return {id,group,mesh,bones,perform,dispose(){group.removeFromParent();for(const v of [...maps,skeleton,mesh.geometry,mesh.material])v.dispose()}}
}

// Eye centre, mouth and face depth sampled in the rest pose of each mesh.
// Values are in thousandths of height. Hair, glasses and the rear of the head
// must stay out of the jaw deformation.
const features16=[
 [10,907,20,874,42],[-1,916,17,882,44],[3,890,17,854,91],[1,927,19,892,57],
 [0,913,19,878,36],[-2,920,20,885,48],[1,918,19,886,34],[0,909,21,876,37],
 [0,920,20,884,37],[5,923,19,888,30],[3,916,18,881,43],[4,890,20,860,64],
 [0,919,19,887,31],[0,927,19,890,49],[1,924,20,887,40],[8,907,19,874,36],
 [0,910,18,875,29],[-3,913,20,878,70],[10,920,20,881,32],[3,929,18,893,37],
 [10,930,18,894,32],[7,928,19,886,25],[4,930,19,886,30],[4,930,21,887,31]
];
function expression16(id,mesh,unit){
 const [cx,eye,half,lip,depth]=features16[id];
 const geo=mesh.geometry,src=geo.attributes.position;
 const jaw=new Float32Array(src.count*3),lid=new Float32Array(src.count*3);
 const bell=v=>Math.exp(-v*v),ramp=x=>Math.max(0,Math.min(x,1));
 for(let i=0;i<src.count;i++){
  const x=src.getX(i)/unit-cx,y=src.getY(i)/unit,z=src.getZ(i)/unit;
  if(z<depth||Math.abs(x)>43||y<lip-39||y>eye+18)continue;
  const front=ramp((z-depth)/8),a=front*bell(x/20)*bell((y-lip+9)/17)*ramp((lip+4-y)/7);
  jaw[3*i]=-unit*.04*x*a;
  jaw[3*i+1]=-unit*3.6*a;
  jaw[3*i+2]=-unit*1.24*a;
  const dy=y-eye,dx=Math.abs(x)-half;
  const emphasis=[1,5,7,10,14,19,22].includes(id)?.37:.83;
  lid[3*i+1]=-unit*front*emphasis*bell(dx/10)*bell(dy/9)*(dy+1.3)
 }
 geo.morphTargetsRelative=true;
 geo.morphAttributes.position=[jaw,lid].map(a=>new THREE.BufferAttribute(a,3));
 mesh.updateMorphTargets();
 const m=mesh.material;
 m.customProgramCacheKey=()=>'witness16';
 m.onBeforeCompile=s=>{
  s.uniforms.centre16={value:new THREE.Vector3(cx,(eye+lip)*.5,depth)};
  s.uniforms.unit16={value:unit};
  s.vertexShader='varying vec3 bind16; uniform float unit16;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbind16=position/unit16;');
  s.fragmentShader='varying vec3 bind16; uniform vec3 centre16;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec3 local16=bind16-centre16;
   float face16=smoothstep(-7.,6.,local16.z)*(1.-smoothstep(.78,1.16,length(local16.xy/vec2(53.,72.))));
   roughnessFactor=mix(roughnessFactor,max(.79,roughnessFactor),face16);
   diffuseColor.rgb*=1.+face16*.08;
  `).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-face16;')
 }
}
