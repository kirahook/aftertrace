'use strict';
// Four operators from the last night shift. The signal flags live beside, but never overwrite, witness signatures.
const rescue13=[
 {id:7,name:'沈砺',role:'破拆班长',color:'#ff8e79',tool:'红色液压钳',line:'先掀车顶',alt:'先捞黑匣子',
  opening:'你听到的第四声敲击，是我砸的。里面已经没人答话了。栗羽每隔一小时就把最早那段呼救播一遍，怕救援班听见安静，就去拆下一列。',
  extra:'液压油只够顶一次。把屋顶撑起来，底下的记录仪就会被水泡坏。那上面存着每个下命令的人，排在第一个的是我。'},
 {id:0,name:'栗羽',role:'短波通信员',color:'#ffce79',tool:'猫耳短波机',line:'保留呼救频率',alt:'切到证据频道',
  opening:'左边这只耳朵收现场，右边收的是十一分钟前。衡嫌两路重复，替我关了左边。等我拆开机器，沈砺的手都敲破了。',
  extra:'她是我姐。旧线的人不知道。我能把她的声音送回车厢，也能让整座城听到停救令。接收器一热，另一条轨就消磁了。'},
 {id:8,name:'岑原',role:'水位测绘员',color:'#ffc655',tool:'蓝色水尺',line:'标出逃生梯',alt:'封存原始水位',
  opening:'白苓教我量水位，先在墙上画个小人。那年她画的个子特别矮。我后来才明白，她量的是病床离地多高。',
  extra:'衡收走了纸图，理由是船只不需要知道水下有几层楼。我只剩一条发光带，钉在梯子上，还是留在墙上，等调查员来量这场水？'},
 {id:1,name:'白苓',role:'巡回医护员',color:'#c2e4ff',tool:'双联呼吸阀',line:'把床改成浮筏',alt:'留在原处作证',
  opening:'岑原上次来看我，叫我一声老师，又把结业证撕了。证上写着，学生已熟练掌握如何在没有空床时，劝病人回家。',
  extra:'要做浮筏，就得把这里拆干净。可我向家属发过誓，谁也不能动那些被拔掉的氧气管。她要是还在水渠那头，就问问她，愿不愿意再跟我上一堂课。'}
];
const shift13=()=>links13().crew??=[-1,-1,-1,-1];
const member13=id=>rescue13.findIndex(v=>v.id===id);
function rescueResult13(k){
 const a=shift13(),i=k&2;
 if(a[i]<0||a[i+1]<0)return -1;
 return a[i]*2+a[i+1]
}
const endingsCrew13=[
 ['栗羽听到了第五下。沈砺把活着的报务员抱下来，第一次在公频里叫她妹妹。','沈砺救出报务员。停救令也播了出去，可录音缺了最后一行。栗羽替姐姐背下了伪造指令的罪名。','栗羽喊了一夜。沈砺带回滴水的黑匣子，此后没再戴过耳机。','停救令和签名逐字吻合。两姐妹一起走进听证室，赎回了死者的姓名，没能赎回时间。'],
 ['浮筏沿着光带出了地下室。岑原在筏上重新画了一个小人，这次是站着的。','岑原沿梯子爬回来，陪老师坐在床边。水退后，墙上多了两份按过指印的证词。','浮筏在黑暗里打转。岑原拿水尺当桨，最后一个人爬上来时，老师的手已经松了。','病床留在原位。衡无法再用“设备搬迁”解释拔管记录，白苓与岑原却没能等到复审。']
];
function crewNote13(k){
 const mate=rescue13[k^1],r=rescueResult13(k);
 return r<0?'另一端在'+fullName13(mate.id)+'，找'+mate.name+'。':endingsCrew13[k>>1][r]
}
const crewBenefit13=r=>['两地亮起引路灯，可直接开启闸门。','对方寄来节拍记录，可直接校准。','回收到备用电芯，重返现场即充满。','调阅封存证据，可远程询问闸后的证人。'][r]||'';
function crewReport13(){
 return [0,2].flatMap(k=>rescueResult13(k)<0?[]:[[rescue13[k].name+' 与 '+rescue13[k+1].name,crewNote13(k)]]).concat(signalReport14())
}

// Source GLBs stay in Tripo13. One lazy file per operator, no network dependency in the standalone edition.
window.nightMesh13??=[];
const pendingCrew13=new Map();
let lastCrew13;
const dataLoads13=new Map();
function meshData13(i){
 if(dataLoads13.has(i))return dataLoads13.get(i);
 const promise=(async()=>{
  if(!window.nightMesh13[i]){
   await new Promise((ok,bad)=>{
     const sc=document.createElement('script');
     sc.src=window.packedCrew13?.[i]||'assets/shift0'+(i+1)+'.js?v=14';
     sc.onload=()=>{sc.remove();ok()};sc.onerror=()=>{sc.remove();bad(Error('模型包不可用'))};document.head.append(sc)
   })
  }
  return window.nightMesh13[i]
 })().finally(()=>dataLoads13.delete(i));
 dataLoads13.set(i,promise);return promise
}
function actor13(i){
 if(lastCrew13?.id===i)return Promise.resolve(lastCrew13);
 if(pendingCrew13.has(i))return pendingCrew13.get(i);
 const action=meshData13(i).then(data=>buildShift13(i,data)).finally(()=>pendingCrew13.delete(i));
 pendingCrew13.set(i,action);return action
}
function keepCrew13(o){
 if(lastCrew13&&lastCrew13!==o)lastCrew13.dispose();
 lastCrew13=o
}
async function buildShift13(id,data){
 const T=THREE,group=new T.Group(),geo=new T.BufferGeometry(),bones=[],b={},unit=[1.85,1.69,1.78,1.81,1.69][id]/1000;
 const maps=await Promise.all(data.textures.map(async(src,i)=>{
   const im=new Image();im.src=src;await im.decode();const tex=new T.Texture(im);tex.flipY=false;tex.anisotropy=4;
   if(!i)tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;return tex
 }));
 function arr(key,type){const raw=atob(data[key]),bytes=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j);return new type(bytes.buffer)}
 const v=arr('vertices',Int16Array),n=v.length/8;
 for(const [key,stride,start] of [['position',3,0],['normal',3,3],['uv',2,6]]){
  const a=new Float32Array(n*stride);
  for(let j=0;j<n;j++)for(let k=0;k<stride;k++){
   const q=v[j*8+start+k];a[j*stride+k]=start===6?(q&65535)/65535:q*(start===0?unit/30:1/30000)
  }
  geo.setAttribute(key,new T.BufferAttribute(a,stride))
 }
 geo.setIndex(new T.BufferAttribute(arr('indices',Uint32Array),1));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(arr('joints',Uint8Array),4));
 geo.setAttribute('skinWeight',new T.Uint8BufferAttribute(arr('weights',Uint8Array),4,true));
 const [map,rm,normalMap]=maps;
 const material=new T.MeshStandardMaterial({map,metalnessMap:rm,roughnessMap:rm,normalMap,normalScale:new T.Vector2(.62,.62),metalness:.44,roughness:1.38,side:T.DoubleSide});
 group.name=['Shen','Li','Cen','Bai','Wen'][id];const mesh=new T.SkinnedMesh(geo,material);mesh.castShadow=true;mesh.name='Uniform';mesh.frustumCulled=false;
 const axis=new T.Vector3(0,0,1);group.add(mesh);
 for(const [name,parent,x,y,z,roll] of data.bones){
   const j=new T.Bone(),[, ,px,py,pz,r]=data.bones[parent]||['',0,0,0,0,0];
   j.position.set((x-px)*unit,(y-py)*unit,(z-pz)*unit).applyAxisAngle(axis,-r);
   j.rotation.z=roll-r;j.name=name.replace('.','_').replace('-1','R').replace('_1','_L');
   (bones[parent]||group).add(j);b[name]=j;bones.push(j)
 }
 group.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones);mesh.bind(skeleton);
 if(Number.isInteger(data.cast))return talk16(data.cast,group,mesh,bones,b,unit,maps,skeleton);
 const mood={value:new T.Vector2()};
 faceCrew13(material,mood,unit,id);
 const motion=operatorMotion14(T,b,id);
 function animate(t,beat=0,low=false,pose='',signal=0){
   if(low)t=1.35;
   const phase=t+id*1.35,s=Math.sin(phase*1.79),look=Math.sin(.81*phase),response=beat===2||beat===3;
   const active=beat===0?0:motionEase(t*1.36)*(.78+.19*Math.sin(2.2*t+id));
   const nod=response?Math.sin(Math.min(t*4,Math.PI)):0;
   const refuse=beat===3;
   const blink=low?0:Math.max(0,1-Math.abs((t+.43*id+1.7)%3.89-3.6)/.115);
   const talk=beat&&!low&&t<6.3&&Math.sin(4.9*t)>-.73?.61*Math.pow(Math.sin(t*12.6+.66*Math.sin(t*7.3)),2):0;
   mood.value.set(blink,talk);
   b.Spine.rotation.set(.014*s+.021*active,look*.024,.009*s);
   b.Chest.rotation.set(-.011*s,active*(id%2?.09:-.085),-.013*s);
   b.Neck.rotation.set(.025*s,look*.04,.01*s);
   b.Head.rotation.set(.018*s+.08*nod+.035*refuse,.08*look+(refuse?.17*Math.sin(t*5)*Math.exp(-t):0),[.04,-.048,.036,-.014,-.025][id]+.019*s+.043*active);
   b.Hair.rotation.set(.038+.033*Math.sin(phase*1.55),0,.023*s);
   b.HairTips.rotation.set(.033*Math.sin(phase*1.6-.56),.01*s,.039*look);
   for(const sign of [-1,1]){
     const j=key=>b[key+'.'+sign],lead=sign===[1,-1,-1,1,-1][id];
     const reach=active*(lead?(beat===3?1:0):id===3?.58:.11),bend=[.95,1.66,1.02,1.24,1.28][id];
     j('Clavicle').rotation.set(-.048*reach,0,.042*sign*reach);
     j('Shoulder').rotation.set(.052*s-.46*reach,-sign*reach*(refuse?.48:.21),sign*(.19+.019*look+.055*(id===1)+.042*(id===4)+reach*(id===1?.44:.14)));
     j('Elbow').rotation.set(-.17-.04*s-reach*bend,-sign*.14*reach,-sign*(.045+reach*(refuse?.39:.11)));
     j('Hand').rotation.set(.045*s+.15*reach,sign*.32*reach,sign*.12*Math.sin(3*t)*reach);
     j('Fingers').rotation.x=-.12-.13*reach
   }
   motion.mix(performance.now()*.001,pose||(beat===1?'receive':beat===2?'pass':''),low,signal)
 }
 return {id,group,mesh,bones,animate,mood,dispose(){motion.dispose();group.removeFromParent();for(const v of [...maps,skeleton,geo,material])v.dispose()}}
}
// Correctives in bind coordinates follow the head through every camera and every pose.
function faceCrew13(material,mood,unit,id){
 const [eye,half,lip,z,cx,w]=[[912,22,882,27,0,13],[893,21,862,24,-1,12],[914.5,21,884,72,-1.9,12.5],[904,22.5,872,44,.4,12.2],[928,18,897,32,1,10]][id];
 material.customProgramCacheKey=()=> 'night-watch-13';
 material.onBeforeCompile=s=>{
  s.uniforms.emotion13=mood;
  s.uniforms.unit13={value:unit};
  s.uniforms.features13={value:new THREE.Vector4(eye,half,lip,z)};
  s.uniforms.origin13={value:new THREE.Vector2(cx,w)};
  s.vertexShader='varying vec3 local13; uniform float unit13;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal13=position/unit13;');
  s.fragmentShader='varying vec3 local13; uniform vec2 emotion13,origin13; uniform vec4 features13;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 p13=local13.xy-vec2(origin13.x,0.);
   float area13=smoothstep(features13.w-4.,features13.w+3.,local13.z)*(1.-smoothstep(36.,47.,abs(p13.x)))*smoothstep(features13.z-14.,features13.z-6.,p13.y)*(1.-smoothstep(features13.x+8.,features13.x+16.,p13.y));
   vec4 lid13=vec4(0.); if(area13>0. && emotion13.x>0.001){
     float x=(abs(p13.x)-features13.y)/origin13.y;
     float y=p13.y-features13.x-1.1*x;
     float lineY=9.-13.*emotion13.x+(3.-5.*emotion13.x)*(1.-x*x);
     float lid=1.-smoothstep(1.,1.24,length(vec2(.93*x,y/6.3)));
     float line=(1.-smoothstep(.48,1.55,abs(y-lineY)))*(1.-smoothstep(.79,1.14,abs(x)));
     vec3 skin=mix(diffuseColor.rgb, vec3(.82,.504,.432),.62)*(1.-.18*max(0.,1.-abs(y-lineY)*.13));
     lid13=vec4(mix(skin*.75,vec3(.026,.009,.018),line),area13*lid*smoothstep(.006,.073,diffuseColor.r)*smoothstep(lineY-1.5,lineY+.2,y)*smoothstep(.03,.36,emotion13.x));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.024,.04),line*area13*.64*smoothstep(.04,.32,emotion13.x));
   }
   if(area13>0. && emotion13.y>.001){
     vec2 a=vec2(p13.x/(7.2-emotion13.y), (p13.y-features13.z+emotion13.y*1.3)/(.62+emotion13.y*2.7));
     float openLip=(1.-smoothstep(.81,1.16,length(a)))*smoothstep(.05,.3,emotion13.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.129,.028,.035),vec3(.64,.21,.19),smoothstep(.26,.83,-a.y)),area13*openLip);
   }`).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-area13;').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,lid13.rgb,lid13.a);\n#include <opaque_fragment>')
 }
}

function playShift13(scope,k,beat){
 const parent=archive8.querySelector('.duty13');
 if(!rig)return;
 const still=gentleMotion()||!state.fx,T=THREE;
 actor13(k).then(actor=>{
   if(!parent.isConnected){if(lastCrew13!==actor)actor.dispose();return}
   keepCrew13(actor);
   const camera=new T.PerspectiveCamera(25,1,.045,8),scene=new T.Scene();
   const light=(c,p,x,y,z)=>{const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)};
   scene.add(actor.group,new T.HemisphereLight(0xfffaff,0xefe2ee,1.84));
   light(0xfff6ec,2.25,-2,4,5);light(0x98d4ff,.75,4,3,2);light(0xd7eaff,3.12,3,3,-3);
   const height=[1.85,1.69,1.78,1.81,1.69][k];
   const cv=document.createElement('canvas'),ctx=cv.getContext('2d');cv.width=cv.height=940;
   let start,last=-1;
   scope.end(()=>{actor.group.removeFromParent();actor.group.rotation.y=0;lastRigFrame=-1});
   scope.animate(now=>{
     if(!parent.isConnected||last>=0&&(now-last<1/30||still))return;
     start??=now;last=now;
     const t=still?1.25:now-start,u=motionEase(t/2.7),y=(beat===2?.815:.787)*height;
     const z=height*([1.135,1.071,.982][beat]-.041*u);
     actor.animate(t,beat===2&&shift13()[k]===1?3:beat+1,still);
     actor.group.rotation.y=[.26,.085,.32][beat]-.044*u;
     camera.position.set((beat===1?.125:-.08)*z,y+.042+Math.sin(t*.58)*.009,z);camera.lookAt(0,y,0);
     if(rig.canvas.width<880||rig.canvas.width!==rig.canvas.height)rig.renderer.setSize(1024,1024,false);
     rig.renderer.render(scene,camera);ctx.clearRect(0,0,940,940);ctx.drawImage(rig.canvas,0,0,940,940);lastRigFrame=-1;
     if(!cv.isConnected){parent.append(cv);parent.classList.add('cast11');parent.dataset.joints=actor.bones.length}
   })
 }).catch(e=>console.warn('夜班影像读取失败',e))
}
function meetCrew13(k,beat=0,returnToRadio=null){
 const a=rescue13[k],mate=rescue13[k^1],id=a.id,v=shift13(),r=rescueResult13(k),i=v[k],m=v[k^1];
 const reply=m<0?mate.name+'在'+fullName13(mate.id)+'等待回音。':mate.name+'已选择「'+(m?mate.alt:mate.line)+'」。';
 const hint=beat===2?crewBenefit13(r)||'已存入共命档案。':reply+(i<0?'':'　上次选择「'+(i?a.alt:a.line)+'」。');
 const words=beat===0?(returnToRadio?['温栀，听见了。你把录音往后放一秒。','听筒里这个声音……温栀，你还记得我姐吗？','温栀，替我看一眼水尺，最下面有字。','温栀，交班簿上还有你的空格。'][k]:'')+a.opening:beat===1?a.extra:r<0?'好，我记下了。'+crewNote13(k):crewNote13(k);
 const actions=beat===1?btn8('order',a.line,0)+btn8('order',a.alt,1)+btn8('close','先别接通'):beat===2?btn8('close',returnToRadio?'回到电台':'回到现场',0,'primary'):btn8('more','检查'+a.tool,0,'primary')+btn8('close','暂别');
 const body=scene10({art:art13(id),who:a.name,detail:a.role+'　/　'+names13[id],words,actions,shot:beat,tag:k<2?'第四声敲击':'水尺上的人',hint})
  .replace('<div class="rin10"','<div class="actor10 duty13" style="--call:'+a.color+'"><div><img alt="'+a.name+'" src="'+source9('night'+k)+'"></div></div><div class="rin10"');
 const click=(act,n)=>{
   if(act==='order'){v[k]=n;music.cue('find');save();trace12('cloud');return meetCrew13(k,2,returnToRadio)}
   if(act==='more')return meetCrew13(k,1,returnToRadio);
   if(returnToRadio)return returnToRadio();
   openWalk13(id)
 };
 const scope=panel8('talk9',body,click,key=>{
  if(key==='escape')click('close');
  if(beat===1&&(key==='1'||key==='2'))click('order',+key-1);
  if(beat!==1&&(key==='e'||key==='enter'))click(beat===2?'close':'more')
 });
 play10(archive8);playShift13(scope,k,beat);
 const stop17=music.speak17(24+k,words,archive8.querySelector('.stage10'));
 if(stop17)scope.end(stop17)
}
function crewBook13(){
 return [0,2].map(k=>{
  const r=rescueResult13(k);
  return '<section><header><i>0'+(7+k/2)+'</i><b>'+(k?'水尺上的人':'第四声敲击')+'</b><small>夜班　'+[k,k+1].filter(i=>shift13()[i]>=0).length+' / 2</small></header><div>'+[k,k+1].map(i=>{
    const a=rescue13[i],v=shift13()[i],active=links13().visits.includes(a.id);
    return btn8('visit','<strong>'+a.name+'</strong>　'+fullName13(a.id)+'<small>'+(v<0?active?'返回现场 ↗':'尚未到访':v?a.alt:a.line)+'</small>',a.id,active?'':'inactive13')
   }).join('')+'</div><p>'+(r<0?'进入两地现场，沿入口处夜班信号寻找值班员。可在升闸前交谈。':crewNote13(k))+'</p><div class="benefit13">'+(crewBenefit13(r)||'两端接通后，现场会随回执改变。')+'</div></section>'
 }).join('')
}

const crewSpot13=id=>[[1,7].includes(id)?-2.28:2.28,2.25];
