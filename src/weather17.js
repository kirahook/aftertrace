'use strict';
// Periodic lattice. R is elevation, G collects water, B is absolute multi-octave turbulence.
let terrain17;
function atlas17(){
 if(terrain17)return terrain17;
 const data=new Uint8Array(256*256*4);
 let seed=6173;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const table=Float32Array.from({length:65536},rand);
 function sample(u,v,n){
  const x=u*n,y=v*n,i=x|0,j=y|0;
  const a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b);
  const at=(k,l)=>table[(l%n)*256+k%n];
  return (at(i,j)*(1-s)+at(i+1,j)*s)*(1-t)+(at(i,j+1)*(1-s)+at(i+1,j+1)*s)*t
 }
 for(let k=0;k<65536;k++){
  const u=(k%256)/256,v=(k>>8)/256;
  let h=0,t=0;
  for(let j=0;j<6;j++){
   const f=sample(u,v,4<<j),w=.5/(1<<j);
   h+=w*f;t+=w*Math.abs(2*f-1)
  }
  data.set([255*h,255*(1-.73*h-.27*sample(u,v,8)),255*t,255],4*k)
 }
 return terrain17=data
}
function gust17(x,z,t){
 const a=.55*x+.31*z-1.32*t;
 return .63+.39*Math.sin(a)+.23*Math.sin(2.11*a+.57*z)+.13*Math.sin(4.5*a+.35*x)
}

// Pinned fabric, structural, shear and bending constraints. Positions are local to the anchor.
function webbing17(T,wet=false){
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=512;
 const g=canvas.getContext('2d');
 g.fillStyle=wet?'#ae3927':'#b55427';g.fillRect(0,0,96,512);
 g.fillStyle='#171c21';g.fillRect(0,0,96,46);g.fillRect(0,482,96,30);
 g.fillStyle='#f8deb0';
 for(const y of [65,395,431])g.fillRect(0,y,96,23);
 for(let i=0;i<4;i++){
  const y=274+i*27;
  g.beginPath();g.moveTo(16,y);g.lineTo(48,y+12);g.lineTo(80,y);g.lineTo(80,y+12);g.lineTo(48,y+24);g.lineTo(16,y+12);g.fill()
 }
 g.font='bold 62px monospace';g.textAlign='center';g.fillText('07',48,190);
 for(let y=4;y<510;y+=9){for(const x of [6,88])g.fillRect(x,y,2,4)}
 for(let y=0;y<512;y+=3){g.fillStyle='#16141328';g.fillRect(0,y,96,1)}
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshStandardMaterial({map,roughness:.8,side:T.DoubleSide})
}

function fabric17(T,w,h,material){
 const cols=5,rows=11,geo=new T.PlaneGeometry(w,h,cols-1,rows-1);
 geo.translate(0,-h/2,0);
 const mesh=new T.Mesh(geo,material),pos=geo.attributes.position;
 const cur=pos.array,old=cur.slice(),rest=cur.slice(),links=[];
 mesh.frustumCulled=false;mesh.castShadow=true;
 for(let i=0;i<cols*rows;i++){
  const x=i%cols,y=Math.floor(i/cols);
  for(const [dx,dy,k] of [[1,0,1],[0,1,1],[1,1,.56],[-1,1,.56],[0,2,.26],[2,0,.32]]){
   if(x+dx<0||x+dx>=cols||y+dy>=rows)continue;
   links.push([i*3,(i+dx+dy*cols)*3,Math.hypot(w*dx/(cols-1),h*dy/(rows-1)),k])
  }
 }
 let lag=0;
 function advance(dt,wind,t,drive=0){
  if(dt<0){cur.set(rest);old.set(rest);lag=0}
  const step=1/60;
  lag+=Math.max(0,Math.min(dt,.075));
  while(lag>=step){
   lag-=step;
   for(let i=cols*3;i<cur.length;i+=3){
    const x=cur[i],y=cur[i+1],z=cur[i+2],phase=8*(t-lag)+y*5+x;
    cur[i]+=(x-old[i])*.969+step*step*(wind*3.2+.76*Math.sin(phase));
    cur[i+1]+=(y-old[i+1])*.967-step*step*9.8;
    cur[i+2]+=(z-old[i+2])*.974+step*step*(-wind*(3.4+2.1*Math.sin(phase))-drive*9);
    old[i]=x;old[i+1]=y;old[i+2]=z
   }
   for(let pass=0;pass<5;pass++)for(const [i,j,d,k] of links){
    const dx=cur[j]-cur[i],dy=cur[j+1]-cur[i+1],dz=cur[j+2]-cur[i+2];
    const a=(1-d/Math.max(.0001,Math.sqrt(dx*dx+dy*dy+dz*dz)))*k*(i<cols*3?1:.5);
    if(i>=cols*3){cur[i]+=dx*a;cur[i+1]+=dy*a;cur[i+2]+=dz*a}
    if(j>=cols*3){cur[j]-=dx*a;cur[j+1]-=dy*a;cur[j+2]-=dz*a}
   }
  }
  pos.needsUpdate=true;geo.computeVertexNormals()
 }
 return {mesh,advance}
}

// Reconstruct a world-space ray and stop at the first opaque surface.
// Integrate extinction and in-scattering front to back through moving banks of mist.
function mist17(T,keep,noise,sky,warm,wet,beam17,tint17){
 const depth=keep(new T.DepthTexture(1,1,T.UnsignedIntType));
 const target=keep(new T.WebGLRenderTarget(1,1,{depthTexture:depth,samples:2}));
 const stage=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const u={beam17,tint17,image17:{value:target.texture},z17:{value:depth},turb17:{value:noise},time17:{value:0},
  inverse17:{value:null},world17:{value:null},sun17:{value:new T.Color(warm)},sky17:{value:new T.Color(sky)},
  haze17:{value:wet?.029:.012},steps17:{value:9}};
 const quad=new T.Mesh(keep(new T.PlaneGeometry(2,2)),keep(new T.ShaderMaterial({
  uniforms:u,depthWrite:false,depthTest:false,
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 st;
  uniform mat4 inverse17,world17;uniform sampler2D image17,z17,turb17;
  uniform vec4 beam17;uniform vec3 tint17;
  uniform float time17,haze17;uniform int steps17;uniform vec3 sky17,sun17;
  void main(){
    float depth=texture2D(z17,st).r;
    vec4 v=inverse17*vec4(st*2.-1.,depth*2.-1.,1.);
    vec3 ray=mat3(world17)*(v.xyz/v.w);
    float dist=min(length(ray),38.);
    vec3 dir=normalize(ray),origin=world17[3].xyz;
    float stride=dist/float(steps17),trans=1.;
    vec3 scatter=vec3(0.);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    for(int i=0;i<9;i++){
      if(i>=steps17)break;
      vec3 p=origin+dir*(float(i)+.3+.4*jitter)*stride;
      vec2 drift=vec2(-.26,.066)*time17;
      float billow=texture2D(turb17,(p.xz+drift+p.y*.58)*.057).b;
      float bank=texture2D(turb17,(p.zy+drift.yx)*.096+billow*.14).r;
      float density=(.11+.89*exp(-max(0.,p.y-.27)*.96))*(.12+1.3*smoothstep(.13,.86,billow*.58+bank*.58));
      float shaft=pow(max(0.,cos(1.88*(p.x+.42*p.y)+.62*p.z)),6.)*smoothstep(.35,.88,bank);
      float extinction=1.-exp(-haze17*stride*(density+.55*shaft));
      scatter+=trans*extinction*(sky17*.48+sun17*(.13+shaft*.87));
      if(beam17.w>0.){
        vec3 offset=p-beam17.xyz;
        float reach=max(.0,1.-dot(offset,offset)*.35);
        scatter+=trans*extinction*beam17.w*reach*reach*tint17*5.;
      }
      trans*=1.-extinction;
    }
    gl_FragColor=vec4(texture2D(image17,st).rgb*trans+scatter,1.);
    #include <colorspace_fragment>
  }`
 })));
 stage.add(quad);
 return (r,scene,camera,t)=>{
  const w=r.domElement.width,h=r.domElement.height;
  target.setSize(w,h);u.steps17.value=w<820||innerWidth<700?5:9;
  u.inverse17.value=camera.projectionMatrixInverse;u.world17.value=camera.matrixWorld;u.time17.value=t;
  const prev=r.getRenderTarget();
  try{r.setRenderTarget(target);r.render(scene,camera)}finally{r.setRenderTarget(prev)}
  r.render(stage,lens)
 }
}


// One shared field for the walk, establishing shot and witness camera.
function field17({T,id,scene,camera,main,floor,leafMat,drops,keep,hash,wet,green,warm,sky,glow}){
 const pixels=atlas17(),tex=keep(new T.DataTexture(pixels,256,256));
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
 const beam={value:new T.Vector4(0,0,0,0)},tint={value:new T.Color(0xffc163)};
 const clock={value:0},power={value:0},haze=mist17(T,keep,tex,sky,warm,wet,beam,tint);
 for(const m of leafMat){
  m.onBeforeCompile=s=>{
   s.uniforms.windTime=clock;s.uniforms.windPower=power;
   s.vertexShader='uniform float windTime,windPower;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     vec3 base17=instanceMatrix[3].xyz;
     float a17=.55*base17.x+.31*base17.z-1.32*windTime;
     float breeze17=.63+.39*sin(a17)+.23*sin(2.11*a17+.57*base17.z)+.13*sin(4.5*a17+.35*base17.x);
     transformed.x+=windPower*uv.y*uv.y*.22*breeze17;
     transformed.z+=windPower*uv.y*.06*sin(3.*a17+uv.x);`)
  }
 }
 // Bake vertex displacement from the height channel, then use this exact triangulation for contacts.
 const grid=keep(new T.PlaneGeometry(46,93,184,372)),v=grid.attributes.position;
 const pixel=(x,z)=>4*(((Math.floor(z*16)&255)<<8)+(Math.floor(x*16)&255));
 const moisture=(x,z)=>pixels[pixel(x,z)+1]/255;
 for(let i=0;i<v.count;i++){
  const x=v.getX(i),z=-16-v.getY(i);
  v.setZ(i,(pixels[pixel(x,z)]/255-.55)*.032)
 }
 grid.computeVertexNormals();floor.geometry=grid;
 function height(x,z){
  const u=(x+23)*4,b=(z+62.5)*4,i=Math.floor(u),j=Math.floor(b),k=j*185+i;
  const a=u-i,c=b-j;
  return a+c<1?v.getZ(k)*(1-a-c)+v.getZ(k+1)*a+v.getZ(k+185)*c:
    v.getZ(k+186)*(a+c-1)+v.getZ(k+1)*(1-c)+v.getZ(k+185)*(1-a)
 }
 Object.assign(floor.material.uniforms,{mask17:{value:tex},moss17:{value:green?1:0},gain17:power});
 const shadow=new T.Mesh(grid,keep(new T.ShadowMaterial({color:0x111421,opacity:.48,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})));
 shadow.rotation.copy(floor.rotation);shadow.position.copy(floor.position);shadow.receiveShadow=true;shadow.renderOrder=-2;scene.add(shadow);
 main.castShadow=true;scene.add(main.target);
 const cam=main.shadow.camera;
 Object.assign(cam,{left:-8,right:8,top:9,bottom:-9,near:.2,far:35});
 cam.updateProjectionMatrix();main.shadow.mapSize.set(1024,1024);
 main.shadow.bias=-.00047;main.shadow.normalBias=.018;keep(main.shadow);
 const lamp=new T.PointLight(wet?0x96dfff:0xffdca1,0,5.4);
 scene.add(lamp);
 // Reflective boundary tapes tied to overhead hangers.
 const tape=keep(webbing17(T,wet));keep(tape.map);
 const cord=keep(new T.MeshStandardMaterial({color:0x474139,roughness:.83}));
 const strips=[];
 for(let k=0;k<6;k++){
  const s=k%2?1:-1,x=3.57*s,z=2-k*4.8;
  const cloth=fabric17(T,.21,1.03+.44*hash(k),tape);
  keep(cloth.mesh.geometry);cloth.mesh.position.set(x,3.59,z);cloth.mesh.rotation.y=-s*.48;scene.add(cloth.mesh);
  const wire=new T.Mesh(keep(new T.CylinderGeometry(.016,.016,4.2,6)),cord);
  wire.position.set(x,5.69,z);scene.add(wire);strips.push(cloth)
 }
 const ringGeo=keep(new T.RingGeometry(.86,1,24)),ringMat=keep(new T.MeshBasicMaterial({color:wet?0xb5e8ff:0xffe4b3,transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide}));
 const rings=keep(new T.InstancedMesh(ringGeo,ringMat,48)),temp=new T.Object3D();
 rings.frustumCulled=false;scene.add(rings);
 // A visible path follows the same destination as the automatic walk.
 const trailMat=keep(new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));
 const arrows=keep(new T.InstancedMesh(keep(new T.PlaneGeometry(.215,.047)),trailMat,64));
 arrows.frustumCulled=false;arrows.visible=false;scene.add(arrows);
 const guideLight=new T.PointLight(0xffcf70,0,3.2);
 scene.add(guideLight);
 const ink=new T.Color(),white=new T.Color(1,1,1);
 function trace(p,t,live){
  beam.value.w=0;arrows.visible=false;guideLight.intensity=0;
  if(!live||!p.route17)return;
  const [tx,tz]=p.route17,dx=tx-p.x,dz=tz-p.z,dist=Math.hypot(dx,dz);
  if(dist<1.15)return;
  const ax=dx/dist,az=dz/dist,yaw=Math.atan2(ax,az);
  const col=tint.value.setHex(p.private17?0x62eddc:0xffbe5d);
  const radius=Math.min(dist-.55,2.7+.56*Math.sin(t*2.6));
  guideLight.position.set(p.x+ax*radius,.42,p.z+az*radius);
  guideLight.color.copy(col);guideLight.intensity=1.25+.7*(p.scan17||0);
  beam.value.set(guideLight.position.x,.53,guideLight.position.z,1);
  let n=0;
  for(let d=1;d<Math.min(dist-.53,16);d+=.75){
   const x=p.x+d*ax,z=p.z+d*az;
   const pulse=Math.pow(Math.max(0,Math.cos(d*1.9-t*5.7)),4);
   ink.copy(col).lerp(white,pulse*.34).multiplyScalar(.39+pulse*.69);
   for(const s of [-1,1]){
    const px=x+.088*az*s,pz=z-.088*ax*s;
    temp.position.set(px,top(px,pz)+.017,pz);
    temp.rotation.set(-Math.PI/2,yaw,.56*s,'YXZ');
    temp.scale.setScalar(1);temp.updateMatrix();
    arrows.setMatrixAt(n,temp.matrix);arrows.setColorAt(n,ink);n++
   }
  }
  arrows.visible=n>0;arrows.count=n;arrows.instanceMatrix.needsUpdate=true;
  if(arrows.instanceColor)arrows.instanceColor.needsUpdate=true
 }
 const marks=[],foam=new T.Color();
 const sole=new T.Vector3();
 // Crosswalk stripes are separate raised meshes. At their edges the contact
 // model uses the upper surface, avoiding rings buried underneath the paint.
 function top(x,z){
  const u=(x+4.36)/.726;
  if(wet&&Math.abs(z-1.92)<1.18&&u>-.33&&u<12.33&&Math.abs(u-Math.round(u))<.33)return .0395;
  return height(x,z)
 }
 function attach(x,z,r){
  if(Math.abs(x)>9||z>13||z< -33)return;
  if(marks.length>=48)marks.shift();
  const h=top(x,z);
  const dx=h>.03?0:(height(x+.08,z)-height(x-.08,z))/.16;
  const dz=h>.03?0:(height(x,z+.08)-height(x,z-.08))/.16;
  marks.push({x,z,h,dx,dz,r,age:0})
 }
 const pos=drops.geometry.attributes.position;
 const ribbon=keep(new T.BufferGeometry()),trail=new Float32Array(pos.count*6);
 ribbon.setAttribute('position',new T.BufferAttribute(trail,3));
 const rain=new T.LineSegments(ribbon,keep(new T.LineBasicMaterial({color:0xb3e4ff,opacity:.28,transparent:true,depthWrite:false})));
 rain.frustumCulled=false;scene.add(rain);drops.frustumCulled=false;
 let last=null,contact=-1;
 function update(t,p){
  const live=state.fx&&!gentleMotion(),dt=last==null?1/60:Math.min(.075,Math.max(0,t-last));
  last=t;clock.value=live?t:0;power.value=live?1:0;
  const x=p.x,z=p.z,wind=live?gust17(x,z,t):0;
  main.target.position.set(x,0,z-2);
  main.position.set(x-4+wind,10,z-9);
  main.intensity=(wet?1.66:2.19)*(1+.069*wind);
  lamp.position.set(x+.69,1.91+.18*wind,z+.3);lamp.intensity=state.fx?1.8+wind*.26+(p.scan17||0)*5:0;
  shadow.visible=main.castShadow=!!state.fx;
  for(const cloth of strips){
   const at=cloth.mesh.position;
   cloth.advance(live?dt:-1,gust17(at.x,at.z,t),t)
  }
  if(p.hero17){
   p.hero17.position.y=top(p.hero17.position.x,p.hero17.position.z);
   const tag=p.hero17.userData.tag17;
   if(tag){tag.mesh.visible=!!state.fx;tag.advance(live?dt:-1,wind,t,p.gait17||0)}
  }
  trace(p,t,live);
  music.breeze17(wind,wet);
  drops.visible=live&&!wet;rain.visible=live&&wet;rings.visible=live;
  if(!live){marks.length=0;return}
  const count=pos.count,xyz=pos.array;
  for(let i=0;i<count;i++){
   const k=i*3,px=xyz[k],py=xyz[k+1],pz=xyz[k+2],gust=gust17(px,pz,t);
   let nx=px+dt*gust*(wet?1.8:.46),ny=py-dt*(wet?8.6:.22+.16*Math.cos(1.3*px+t)),nz=pz+dt*(.14+.13*Math.sin(px+t));
   if(ny<.05&&ny<=top(nx,nz)){
    if(wet&&i%10===0&&Math.abs(nz-z)<8)attach(nx,nz,.14);
    ny+=8
   }
   if(nx>8)nx-=16;if(nx< -8)nx+=16;if(nz>12)nz-=43;
   xyz[k]=nx;xyz[k+1]=ny;xyz[k+2]=nz;
   if(wet){
    const b=k*2;trail[b]=nx;trail[b+1]=ny;trail[b+2]=nz;
    trail[b+3]=nx-.046*gust;trail[b+4]=ny+.235;trail[b+5]=nz-.006
   }
  }
  if(wet)ribbon.attributes.position.needsUpdate=true;else pos.needsUpdate=true;
  if(p.step17!=null&&p.step17!==contact){
   contact=p.step17;
   if(p.gait17>.14&&(wet||moisture(x,z)>.5)){
    const boot=p.hero17?.getObjectByName('Boot.'+(contact%2?1:-1));
    if(boot){
     boot.updateWorldMatrix(true,false);
     sole.set(0,-.171,.016).applyMatrix4(boot.matrixWorld);
     attach(sole.x,sole.z,.32)
    }else attach(x,z,.3)
   }
  }
  let n=0;
  for(let j=marks.length-1;j>=0;j--){
   const m=marks[j];m.age+=dt;
   if(m.age>.56){marks.splice(j,1);continue}
   const a=m.age/.56,rad=m.r*Math.sqrt(a);
   temp.position.set(m.x,m.h+.009,m.z);
   temp.rotation.set(-Math.PI/2-m.dz,0,m.dx,'ZXY');
   temp.scale.setScalar(rad);temp.updateMatrix();
   rings.setMatrixAt(n,temp.matrix);rings.setColorAt(n,foam.setScalar((1-a)*(1-a)));n++
  }
  rings.count=n;rings.instanceMatrix.needsUpdate=true;
  if(rings.instanceColor)rings.instanceColor.needsUpdate=true
 }
 function draw(r,t){
  const old=r.shadowMap.enabled;
  r.shadowMap.enabled=!!state.fx;
  try{
   if(state.fx&&r.capabilities.isWebGL2)haze(r,scene,camera,clock.value);
   else r.render(scene,camera)
  }finally{r.shadowMap.enabled=old}
 }
 return {update,draw,height,attach}
}
