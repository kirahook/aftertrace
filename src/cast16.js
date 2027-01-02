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
  actor.mesh=body.mesh;actor.source=source;actor.bones=body.bones;actor.tris=body.tris??body.mesh.geometry.index.count/3;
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
 const face=expression16(id,mesh,unit),drape=tailor18(mesh,bones,unit,id);
 const {sin,cos,exp}=Math,gauss=x=>exp(-x*x);
 function perform(t,beat=0,words='',still=false,proximity=0,exchange=0,channel=id){
  if(still)t=1.42;
  const pace=.93+.04*(id%5),phase=pace*t+id*.77;
  const breath=sin(1.71*phase),look=sin(.78*phase),pause=gauss(((phase+3)%4.7-2.4)/.52);
  const tone=/[？?]/.test(words)?1:/死|救|停|失|夜|等不到|最后|抹去|怕|病|错|碎/.test(words)?-1:0;
  const voice=still||!words?0:music.level18(channel);
  const lift=words.length?motionEase(t*2.4)*(.21+.79*voice):0;
  const weight=(.56+.26*sin(2.21*t+.8*beat)+.14*sin(3.71*t))*lift;
  const blink=still?0:Math.max(gauss(((phase+1.9)%3.89-1.47)/.092),.91*gauss((t-.73-(id%5)*.31)/.079));
  face(t,words,blink,voice,still);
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
   const reach=lead?Math.max(handoff,exchange):0;
   j('Clavicle').rotation.set(-.046*e,0,.043*s*e);
   j('Shoulder').rotation.set(-.045-.021*breath-.39*e-.54*reach,-s*(.18*e+.14*reach),s*(-.076+.018*look+.074*e));
   j('Elbow').rotation.set(-.22-.046*look-(kind===1?.86:1.26)*e-.23*reach,-s*(.08+.32*e),-s*(.03+.15*e));
   j('Hand').rotation.set(.053*breath+.16*e*cos(3*t),s*(.48*e+.5*reach),s*.125*sin(2.4*t)*e);
   j('Fingers').rotation.x=-.093-.065*e-.26*reach
  }
  drape(t,weight+exchange,still)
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
