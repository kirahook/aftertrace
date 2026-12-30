'use strict';
// The flooded observatory is rendered in metres. Its floor is also the camera's
// reflection plane. Static architecture/vegetation is batched by surface.
function buildObservatory(){
 const T=THREE,V=T.Vector3,pi=Math.PI,s=Math.sin,c=Math.cos;
 const {renderer:r,root,drone}=rig,scene=new T.Scene(),eye=new T.PerspectiveCamera(48,1,.055,160);
 const mirror=eye.clone(),reflection=new T.WebGLRenderTarget(768,432);
 const pickRay=new T.Raycaster(),plane=new T.Plane(new V(0,1,0),0);
 let seed=1718;const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const choose=a=>a[Math.floor(random()*a.length)];
 function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...q)=>add(p,new T.Group(),...q);
 const plain=color=>new T.MeshBasicMaterial({color});
 function mesh(p,geo,mat,...q){return add(p,new T.Mesh(geo,mat),...q)}
 function canvasTexture(w,h,paint){
  const a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;return tex
 }
 const soft=canvasTexture(128,128,g=>{
  const a=g.createRadialGradient(64,64,0,64,64,64);
  for(const [n,v] of [[0,1],[.08,.83],[.21,.45],[.48,.124],[1,0]])a.addColorStop(n,'rgba(255,255,255,'+v+')');
  g.fillStyle=a;g.fillRect(0,0,128,128)
 });
 function halo(p,x,y,z,size,color,opacity){
  const o=add(p,new T.Sprite(new T.SpriteMaterial({map:soft,color,blending:T.AdditiveBlending,depthWrite:false,opacity,transparent:true,fog:false})),x,y,z);
  o.scale.set(size,size,1);return o
 }
 const fog=scene.fog=new T.FogExp2(0x366681,.024);
 scene.background=new T.Color(0x113453);
 const sky=mesh(scene,new T.SphereGeometry(110,48,32),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;
  void main(){
    vec3 d=normalize(dir);float k=clamp(d.y,0.,1.);
    vec3 col=mix(vec3(.155,.415,.58),vec3(.006,.028,.115),smoothstep(.0,.46,k));
    col=mix(col,vec3(.003,.008,.045),smoothstep(.42,1.,k));
    float m=sin(d.x*15.+d.y*11.+sin(d.z*9.))*sin(d.z*19.+sin(d.y*42.+sin(d.x*24.)));
    col+=vec3(.018,.03,.08)*m*m;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`}));
 const sun=add(scene,new T.DirectionalLight(0xffe2b7,2.36),5,8,-8);
 add(scene,new T.HemisphereLight(0xb8deff,0x4b7693,1.68));
 add(scene,new T.DirectionalLight(0x9ccfff,1.05),-5,5,4);
 const key=add(scene,new T.PointLight(0xffbf70,15,9,1.8),0,1.6,0);
 const lattice=new T.MeshLambertMaterial({side:T.DoubleSide});
 const chalk=new T.MeshLambertMaterial({flatShading:true});
 const enamel=new T.MeshStandardMaterial({metalness:.26,roughness:.36,side:T.DoubleSide});
 const ember=new T.MeshBasicMaterial({side:T.DoubleSide});
 const stoneMap=canvasTexture(512,512,(g,w,h)=>{
  g.fillStyle='#f5f6f6';g.fillRect(0,0,w,h);
  for(let i=0;i<12000;i++){
   g.fillStyle='rgba(13,41,51,'+(random()*.075)+')';
   g.fillRect(random()*w,random()*h,1+random()*6,random()*10)
  }
  for(let i=0;i<100;i++){g.fillStyle='#42545c0d';g.fillRect(random()*w,0,random()*11,h)}
  g.strokeStyle='#486c758c';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6)
 });
 const travertine=new T.MeshLambertMaterial({map:stoneMap});
 const floorMaterial=travertine.clone(),under=[];
 const geo={block:new T.BoxGeometry(),column:new T.CylinderGeometry(.5,.5,1,20),
  point:new T.ConeGeometry(.5,1,8),ball:new T.IcosahedronGeometry(.5,0),gem:new T.OctahedronGeometry(.5),
  leaf:new T.PlaneGeometry(),ring:new T.TorusGeometry(1,.019,6,52),band:new T.TorusGeometry(1,.053,8,64),
  arch:new T.TorusGeometry(1,.042,7,54,pi),slim:new T.TorusGeometry(1,.008,5,56,pi)};
 const dummy=new T.Object3D(),batches=new Map();
 function put(type,m,q,x,y,z,w,h,d,ax=0,ay=0,az=0){
  if(!batches.has(m))batches.set(m,{});
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(ax,ay,az);dummy.updateMatrix();
  (batches.get(m)[type]??=[]).push([dummy.matrix.clone(),q])
 }
 const cube=(...p)=>put('block',...p),rod=(...p)=>put('column',...p);
 const gold=0xd39f59,pearl=0xa3bdbe,ivory=0xd5d1ba,patina=0x395d65,deep=0x183943,ice=0x8cefea,warm=0xffd58a;
 function bar(m,col,x1,y1,z1,x2,y2,z2,radius){
   const dir=new V(x2-x1,y2-y1,z2-z1);
   const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.clone().normalize()));
   cube(m,col,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,radius,dir.length(),radius,e.x,e.y,e.z)
 }
 function tower(x,z,h,width){
  cube(travertine,choose([0x456074,0x21495c,0x376375]),x,h*.5-.32,z,width,h,width);
  cube(enamel,patina,x,h-.31,z,width*1.02,.23,width*1.02);
  if(random()<.5)put('point',chalk,patina,x,h+.95,z,width,2.6,width);
  for(let i=0;i<h*1.4;i++){
   const a=Math.floor(random()*4)*pi/2;
   cube(ember,random()<.47?warm:0x95d9ea,x+c(a)*width*.503+s(a)*(random()-.5)*width*.83,random()*(h-.8)+.16,z+s(a)*width*.504,.075,.31,.075)
  }
 }
 for(let i=0;i<142;i++){
  const a=random()*TAU,r=33+random()*33;tower(r*c(a),r*s(a)-7,3+random()**2*22,1.5+random()*3.6)
 }
 // Long axes of the nave and a ring of ribs open to the night.
 function pier(x,z,y,w){
  rod(travertine,patina,x,y*.5,z,w,y,w);
  for(let j=0;j<9;j++){
   const a=j*TAU/9;rod(lattice,pearl,x+w*.47*c(a),y*.5,z+w*.47*s(a),w*.17,y-.36,w*.17)
  }
  for(let j=0;j<7;j++){
   const r=[1.77,1.55,1.34,1.15,1.21,1.35,1.62][j]*w;
   rod(j%2?enamel:travertine,j%2?gold:ivory,x,[.12,.3,.46,.74,y-.47,y-.21,y][j],z,r,[.36,.1,.2,.07,.12,.25,.17][j],r)
  }
  rod(ember,ice,x,.68,z,w*1.17,.031,w*1.17)
 }
 const hanging=[];
 function vine(x,y,z,long,n=1){
  for(let b=0;b<n;b++){
   const dx=x+random()*1.9-1,dz=z+random()*.65,weight=long*(.28+random()*.82);
   bar(lattice,deep,dx,y,dz,dx-.1,y-weight,dz+.2,.019);
   for(let j=0;j<weight*9;j++){
    const k=j/(weight*9),a=j*2.41,bud=k>.62&&b%2;
    put('gem',bud?ember:chalk,bud?choose([0x90b6fd,0xd9a6ff,0x7c87da]):choose([0x143638,0x458767,0x286655,0x729356]),dx+c(a)*.12,y-k*weight,dz+s(a)*.14+k*.18,bud?.095:.22,bud?.23:.37,.12,.58*s(a),a,.66*c(a))
   }
  }
 }
 for(let i=0;i<9;i++){
  const z=14-6*i;
  for(const d of [-1,1]){
   const x=10.2*d;
   pier(x,z,5.68,1.03);
   if(i<8){
    for(let j=0;j<3;j++)put(j?'slim':'arch',j?enamel:travertine,j?gold:pearl,x,5.65,z-3,3-j*.17,4.82-j*.23,6,0,pi/2);
    for(const h of [5.48,10.56,10.8])cube(enamel,h===10.56?deep:gold,x,h,z-3,.55,.14,6.06);
    cube(travertine,patina,x,.3,z-3,1.7,.72,6);
    for(let j=1;j<10;j++)rod(lattice,pearl,x,1,z-.6*j,.11,1,.11);
    cube(enamel,gold,x,1.5,z-3,.34,.105,6);
    for(let j=0;j<6;j++)vine(x-d*.7,6.1,z-j,2.4,3)
   }
   for(let j=0;j<4;j++){
    const px=x*.88,py=1.85+j*.075;
    rod(j===2?ember:enamel,j===2?warm:gold,px,py,z,j===2?.44:.56,.08,j===2?.44:.56)
   }
   rod(enamel,patina,x*.88,1,z,.19,2,.19);
   put('gem',ember,warm,x*.88,2.41,z,.35,.73,.35);halo(scene,x*.88,2.43,z,3.5,0xff9c3b,.72);
   if(i%2===0){
    for(let j=0;j<4;j++){
     const ax=d*(7.1-random()*1.7),ay=4.7+random()*3.2,az=z+random()*1.8;
     rod(lattice,deep,ax,(ay+13)*.5,az,.016,13-ay,.016);
     put('gem',ember,j%2?warm:ice,ax,ay,az,.17,.64,.17);
     for(const k of [-1,1])put('point',enamel,gold,ax,ay+k*.29,az,.19,.29,.19,k===1?0:pi);
     hanging.push([ax,ay,az])
    }
   }
  }
  for(const [type,m,col,delta] of [['arch',travertine,patina,.32],['slim',enamel,gold,.02],['slim',enamel,gold,-.32],['slim',ember,0x8edad3,-.6]])put(type,m,col,0,5.72,z,10.2+delta,8+delta,6);
  for(let k=1;k<18;k++){
   const a=k*pi/18;
   cube(enamel,k%3===0?gold:patina,10.19*c(a),5.7+7.97*s(a),z,.43,.42,.85,0,0,a);
   if(i!==8&&k%2)bar(enamel,patina,10.37*c(a),5.7+8.11*s(a),z,10.37*c(a),5.7+8.11*s(a),z-6,.085);
   if(k<5||k>13)vine(10*c(a),5.7+7.85*s(a),z,2.7,3)
  }
 }
 // Shallow, polished causeway with brass inlay. Turquoise pools run between slabs.
 for(let i=-4;i<=4;i++)for(let j=-14;j<=7;j++){
  const x=2*i,z=2*j;
  if(Math.abs(i)>=2&&Math.abs(z+17)>3&&Math.abs(z+6)>2&&Math.abs(z-4)>2)continue;
  cube(floorMaterial,choose([0x335565,0x486573,0x2d495a,0x274452]),x,-.106,z,1.98,.256,1.98);
  for(const k of [-1,1]){
   cube(enamel,gold,x+k*.93,.028,z,.018,.008,1.82);
   cube(enamel,gold,x,.029,z+k*.91,1.87,.011,.018)
  }
  cube(enamel,0xad925f,x,.029,z,.22,.01,.22,0,pi/4)
 }
 for(let j=-28;j<15;j++){
  for(const d of [-1,1]){
   cube(enamel,gold,2.58*d,.04,j,.066,.04,1.02);
   cube(ember,j%3?0x8ab3ae:warm,2.68*d,.045,j,.025,.04,j%3?.69:.96)
  }
 }
 for(const [x,z] of [...chimes.map(a=>[a.x,a.z]),[0,8],[0,-20]]){
  for(let j=0;j<4;j++){
   const a=1.42+j*.17;
   put('ring',j===2?ember:enamel,j===2?0xaadcd5:gold,x,.049,z,a,a,.36,pi/2)
  }
  for(let j=0;j<48;j++){
   const a=j*TAU/48;
   cube(enamel,gold,x+s(a)*1.7,.059,z+c(a)*1.7,.047,.017,j%4?.15:.44,0,a)
  }
 }
 // Each flower is a stem with a radial crown of petals, interspersed with reeds.
 for(let i=0;i<2050;i++){
  const z=random()*42-28,x=(random()<.5?-1:1)*(3.25+random()*6.7);
  if(Math.abs(z+17)<2.63||Math.abs(z+6)<2.29||Math.abs(z-4)<2.35)continue;
  const h=.07+random()**3*.61;
  if(i%4===0)put('ball',chalk,0x1e434d,x,-.09,z,.78,.32,.61);
  for(let j=0;j<5;j++){
   put('gem',chalk,choose([0x57af88,0x268071,0x26685c,0x456f53]),x+random()*.32,h*.41,z+random()*.32,.07,h*1.54,.15,random()-.5,j*2,random()-.5)
  }
  if(i%3===0){
   const tone=choose([0xd7eee1,0x67cdeb,0xf1ce83,0xbca3fd]);
   rod(lattice,0x487e72,x,h*.6,z,.015,h*1.2,.015);
   for(let j=0;j<5;j++)put('gem',ember,tone,x+s(j*1.257)*.065,h*1.25,z+c(j*1.257)*.065,.085,.135,.05,1.14,j*1.257);
   put('ball',ember,warm,x,h*1.25,z,.083,.09,.083)
  }
 }


 // 3D orrery. The illuminated face uses nested noise at several spatial scales.
 const astrum=group(scene,0,6.42,-27.7);
 const moon=mesh(astrum,new T.SphereGeometry(3.55,96,64),new T.ShaderMaterial({
  vertexShader:`varying vec3 p;varying vec3 n;
  void main(){p=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;varying vec3 n;
   float hash(vec3 v){v=fract(v*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
   float noise(vec3 v){
    vec3 a=floor(v),f=fract(v); f=f*f*(3.-2.*f);vec2 b=vec2(0,1);
    return mix(mix(mix(hash(a),hash(a+b.yxx),f.x),mix(hash(a+b.xyx),hash(a+b.yyx),f.x),f.y),
    mix(mix(hash(a+b.xxy),hash(a+b.yxy),f.x),mix(hash(a+b.xyy),hash(a+b.yyy),f.x),f.y),f.z);
   }
   void main(){
    vec3 d=p*1.4;float m=0.,w=.6;
    for(int i=0;i<6;i++){m+=noise(d)*w;d=2.46*d+1.61;w*=.55;}
    float q=smoothstep(.41,.79,m);
    float fres=pow(1.-max(0.,normalize(n).z),2.);
    vec3 col=mix(vec3(.34,.65,.83),vec3(1.5,1.34,.95),q);
    col+=vec3(.5,.9,.98)*fres+.11*noise(p*68.);
    col*=.85+.18*dot(normalize(n),normalize(vec3(.4,.78,.75)));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }));
 const hoops=[];
 const brass=new T.MeshStandardMaterial({color:0xfac479,roughness:.32,metalness:.41}),flare=plain(0xffdf99),mint=plain(0x9effff);
 const torus=(p,radius,tube,m)=>mesh(p,new T.TorusGeometry(radius,tube,7,128),m);
 for(let j=0;j<5;j++){
  const rad=[3.95,4.55,5.19,5.8,6.58][j],o=group(astrum);
  const ring=torus(o,rad,[.028,.077,.105,.041,.063][j],brass);
  torus(o,rad-.153,.018,j%2?mint:flare);hoops.push(o);
  if(j<3){
   const nn=j===1?72:144,minute=new T.InstancedMesh(geo.block,j?flare:mint,nn);
   for(let k=0;k<nn;k++){
    const a=TAU*k/nn;dummy.position.set(c(a)*rad,s(a)*rad,.061);dummy.rotation.set(0,0,a);
    dummy.scale.set(k%6?.126:.41,k%6?.028:.071,.043);dummy.updateMatrix();minute.setMatrixAt(k,dummy.matrix)
   }
   o.add(minute)
  }
  for(let i=0;i<4;i++){
   const a=i*pi/2;
   const q=mesh(o,new T.OctahedronGeometry(.23),flare,c(a)*rad,s(a)*rad,.1);q.rotation.z=a;q.scale.x=2.5
  }
 }
 halo(astrum,0,0,-1,32,0x93dcff,.93);
 const dais=group(scene,0,.05,-21.3);
 for(let j=0;j<6;j++){
  const size=2.12-j*.217;
  mesh(dais,new T.CylinderGeometry(size,size+.11,.26,72),j%2?brass:enamel,0,j*.261,0);
  torus(dais,size+.032,.024,j%2?flare:mint).rotation.x=pi/2;dais.children.at(-1).position.y=.261*j+.12
 }
 const pendants=[];
 for(const [i,node] of chimes.entries()){
  const base=group(scene,node.x,0,node.z);
  const stone=group(base,0,1.51,0);
  const crystal=new T.MeshStandardMaterial({metalness:.35,roughness:.19,flatShading:true,color:node.tint,emissive:node.tint,emissiveIntensity:.44});
  const bell=mesh(stone,new T.OctahedronGeometry(.39),crystal);bell.scale.set(1,2.1,1);
  const bright=mesh(stone,new T.OctahedronGeometry(.455),new T.MeshBasicMaterial({color:node.tint,wireframe:true}));bright.scale.y=2.06;
  for(let j=0;j<2;j++)torus(stone,.72+j*.16,j?.013:.024,j?brass:flare);
  const orb=halo(stone,0,0,.19,4.1,node.tint,.59);
  const glyph=group(base,0,.19,0);
  for(let i=0;i<12;i++){
   const a=TAU*i/12;
   const o=mesh(glyph,new T.OctahedronGeometry(.084),mint,c(a)*1.17,0,s(a)*1.17);o.scale.set(.5,2,.5)
  }
  pendants.push({stone,crystal,orb,glyph});
 }
 for(const [m,sets] of batches)for(const [kind,records] of Object.entries(sets)){
   const obj=new T.InstancedMesh(geo[kind],m,records.length);
   records.forEach(([mx,color],j)=>{obj.setMatrixAt(j,mx);obj.setColorAt(j,new T.Color(color))});
   if(m===floorMaterial)under.push(obj);
   scene.add(obj)
 }
 batches.clear();
 // World-space dust, lost watch notes and sparks orbiting the astronomical clock.
 function field(count,style){
  const geometry=new T.BufferGeometry(),pos=[],tones=[],data=[];
  const end=style===1;
  for(let j=0;j<count;j++){
   const a=random()*TAU,d=end?4+random()*5:26+random()*46;
   const y=random(),k=random();
   if(end)pos.push(c(a)*d,s(a)*d*.39,k*6-3);
   else if(style===2)pos.push(d*c(a),6+y*54,d*s(a));
   else pos.push(random()*19-9.5,y*y*8,-25+k*38);
   const col=new T.Color(choose(style===2?[0x93d9f8,0xe8ffff,0xfff4cc]:[0x7efaff,0x52bbd9,0xffe192,0xffb45e,0xfffdbc]));
   tones.push(col.r,col.g,col.b);data.push(random(),random(),random())
  }
  for(const [key,list] of [['position',pos],['hue',tones],['data',data]])geometry.setAttribute(key,new T.Float32BufferAttribute(list,3));
  const mat=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   uniforms:{clock:{value:0},size:{value:1},pulse:{value:0}},
   vertexShader:`uniform float clock,size,pulse;attribute vec3 hue,data; varying vec3 tint;varying float alpha;
    void main(){
     vec3 p=position;float t=clock*(.35+data.x*.4);
     ${style===0?'p+=vec3(.31*sin(t*2.+p.z),.27*cos(t+p.x),.35*sin(t+p.y));p.y=abs(p.y)+.07;':end?'p.xy*=1.+.06*sin(t+data.z*34.)+.22*pulse;':''}
     vec4 pt=modelViewMatrix*vec4(p,1.);
     float a=.64+.36*sin(t*3.+data.y*90.);
     gl_Position=projectionMatrix*pt;
     gl_PointSize=clamp(size*(.22+data.x*.87)*a/max(1.,-pt.z),1.3,44.);
     alpha=a*smoothstep(.5,2.,-pt.z);tint=hue;
    }`,
   fragmentShader:`varying vec3 tint;varying float alpha;void main(){
     vec2 u=gl_PointCoord-.5; float d=length(u);
     float glow=exp(-d*d*20.)*.64+exp(-d*d*210.);
     gl_FragColor=vec4(tint,alpha*glow);
     #include <colorspace_fragment>
    }`
  });
  const points=new T.Points(geometry,mat);points.frustumCulled=false;scene.add(points);return points
 }
 const dust=field(1720,0),belt=field(3500,1),stars=field(4200,2);
 belt.position.copy(astrum.position);belt.rotation.z=.36;
 // A second, mirrored camera provides real parallax. The water normals refract
 // the reflected image and ripple out from the last four foot contacts.
 const sea=new T.ShaderMaterial({transparent:true,
  uniforms:{ref:{value:reflection.texture},mat:{value:new T.Matrix4()},clock:{value:0},contact:{value:Array.from({length:4},()=>new T.Vector4(0,0,-20,0))}},
  vertexShader:`uniform mat4 mat;varying vec4 m;varying vec3 p;
   void main(){vec4 wp=modelMatrix*vec4(position,1.);p=wp.xyz;m=mat*wp;gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`uniform sampler2D ref;uniform float clock;uniform vec4 contact[4];varying vec4 m;varying vec3 p;
   void main(){
    vec2 uv=m.xy/m.w*.5+.5;vec2 d=p.xz;float t=clock;
    float n=sin(d.x*4.+sin(d.y*4.+t))*sin(d.y*13.-t*1.9)+.35*sin(d.y*41.+d.x*2.+t);
    float ripple=0.;
    for(int i=0;i<4;i++){
     vec4 pt=contact[i];float age=t-pt.z,dist=length(pt.xy-d);
     float phase=dist-age*2.36;
     ripple+=exp(-phase*phase*12.-age*1.72)*sin(phase*22.)*pt.w;
    }
    vec2 bend=vec2(n*.002,(n+ripple*2.)*.006);
    vec3 echo=texture2D(ref,clamp(uv+bend,.001,.999)).rgb;
    float fr=pow(1.-clamp(normalize(cameraPosition-p).y,0.,1.),3.);
    vec3 col=mix(vec3(.008,.054,.069),echo,.35+fr*.55)+vec3(.1,.62,.76)*max(ripple,0.)*.6;
    col+=.032*smoothstep(1.,1.4,n)*vec3(.35,.86,1.);
    gl_FragColor=vec4(col,.72);
    #include <colorspace_fragment>
   }`
 });
 const water=mesh(scene,new T.PlaneGeometry(154,154),sea,0,.034,0);water.rotation.x=-pi/2;
 // A floodlight beam is densest near its axis and dissolves toward the water.
 const rays=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;void main(){float f=pow(max(0.,sin(v.x*3.14159)),2.)*sin(v.y*3.14159);
    gl_FragColor=vec4(.38,.76,1.,.074*f*f);}`});
 for(let j=0;j<24;j++){
  const z=-29+random()*37;const beam=mesh(scene,new T.PlaneGeometry(random()**2*3.4+.15,19),rays,random()*18-7,6.4,z);
  beam.rotation.z=-.46
 }
 const groundShadow=mesh(scene,new T.PlaneGeometry(1.68,1.11),new T.MeshBasicMaterial({color:0x010609,map:soft,transparent:true,opacity:.96,depthWrite:false}));
 groundShadow.rotation.x=-pi/2;
 const trail=group(scene);
 const links=Array.from({length:32},(_,i)=>{
  const o=mesh(trail,new T.OctahedronGeometry(1),i%2?flare:mint);o.visible=false;return o
 });
 const shards=tideMotes.map(([x,z])=>{
   const holder=group(scene,x,.9,z);
   const note=mesh(holder,geo.gem,flare);note.scale.set(.17,.46,.19);torus(holder,.223,.013,brass);
   halo(holder,0,0,.06,1.9,0xffd682,.78);return holder
 });
 const visitor=group(scene),host=group(scene);
 const actorGlow=halo(host,0,-.2,0,1.04,0x67eaff,.51);
 const reward=group(host);const wing=torus(reward,.41,.008,flare);wing.scale.y=.52;
 const satellite=mesh(reward,geo.gem,flare);satellite.scale.set(.05,.105,.05);
 const tmp=new V(),vec=new V(),target=new V(),aim=new V();
 let width=0,height=0,before=-1,reflectionTick=-1;
 function project(x,y,z){
  tmp.set(x,y,z).project(eye);return [(tmp.x+1)*W*.5,(1-tmp.y)*H*.5,tmp.z>1||tmp.z<0]
 }
 function ground(x,y){
  pickRay.setFromCamera({x:x*2/W-1,y:1-y*2/H},eye);
  const point=pickRay.ray.intersectPlane(plane,vec);
  return point?[point.x,point.z]:null
 }
 function draw(a,time,dt){
  const quality=a.quality,pixel=Math.min(1.5,devicePixelRatio,1920/W)*quality;
  const w=Math.floor(W*pixel),h=Math.floor(H*pixel);
  if(width!==w||height!==h){
    width=w;height=h;r.setSize(w,h,false);reflection.setSize(Math.floor(w*.55),Math.floor(h*.55));
    eye.aspect=mirror.aspect=W/H;reflectionTick=-1
  }
  const WIDE=eye.aspect>1.18,reduce=gentleMotion(),fx=state.fx&&!reduce;
  const beat=a.song?1:0;
  const lift=a.fly,opening=reduce?0:1-ease(a.elapsed/2.1),over=a.book?1:0;
  a.focus=mix(a.focus,beat*.83+over*.48,1-Math.exp(-dt*4.3));
  const az=a.azimuth+opening*.34;
  const portrait=clamp((1.38-eye.aspect)/.9,0,1);
  const D=5.38+portrait*1.54+a.dist+opening*1.75-a.focus*.64;
  eye.fov=46+portrait*6;eye.updateProjectionMatrix();
  eye.position.set(a.x+D*s(az),2.03+D*s(a.pitch)+lift*.41+opening*2.8,a.z+D*c(az));
  target.set(a.x-s(az)*2.1,1.52+lift*.42+opening*.72,a.z-c(az)*2.1);
  eye.lookAt(target);eye.updateMatrixWorld();
  sky.position.copy(eye.position);
  const pulse=a.flash;
  for(let j=0;j<hoops.length;j++){
   const o=hoops[j];o.rotation.z=time*(.032+.017*j)*(j%2?1:-1)+j*.74;
   o.rotation.x=[0,.12,.21,1.22,-.67][j]+s(time*.21+j)*.08;
   o.rotation.y=[0,.18,-.22,.13,.74][j];o.scale.setScalar(1+pulse*.062)
  }
  moon.rotation.y=time*.014;belt.rotation.y=.14*s(time*.14);belt.rotation.z=.37+.18*s(time*.12);
  for(const [i,f] of [dust,belt,stars].entries()){
   f.visible=i===2||state.fx;
   const u=f.material.uniforms;u.clock.value=time;u.pulse.value=pulse;u.size.value=h*[.118,.28,.32][i]
  }
  pendants.forEach(({stone,orb,crystal,glyph},i)=>{
   const done=a.won[i],near=a.nearest===i;
   stone.position.y=1.49+.14*s(time*1.33+i);stone.rotation.y=time*.74;
   stone.rotation.z=.2*s(time*.52);stone.children[2].rotation.x=.41*s(time);
   stone.children[3].rotation.y=1.21*c(time*.5);
   stone.scale.setScalar((done?.74:1)+(near?.19*pulse:0));
   glyph.rotation.y=time*(done?.7:.23);glyph.position.y=.21+(near?pulse*.22:0);
   crystal.emissiveIntensity=done?.81:near?.66+pulse:.29;orb.material.opacity=done?.86:.49
  });
  shards.forEach((o,j)=>{o.visible=!a.collected[j];o.scale.setScalar(a.race?(j===a.race.next?1.7:.45):1);o.position.y=.82+s(time*1.7+j)*.11;o.rotation.y=time*1.63+j});
  visitor.position.set(a.x,.057+lift,a.z);
  groundShadow.position.set(a.x,.078,a.z);groundShadow.material.opacity=.94-lift*.53;
  rig.move(time,a.phase,a.walk,a.yaw,0,0,{run:a.run,pick:0,leap:0,land:a.land,lean:a.lean,burst:a.dash,conduct:a.tap,rest:a.focus});
  host.position.set(a.x+.89*c(az)+.13*s(time*1.13),1.49+.148*s(time*2.82)+lift*.52,a.z-.89*s(az)-.31);
  drone.rotation.set(.12*s(time),az-.38+.19*s(time*1.28),.15*s(time*2.1));actorGlow.material.opacity=.37+pulse*.61;
  reward.visible=state.tide?.end>=0;reward.rotation.z=.21+.21*s(time);
  satellite.position.set(.41*c(time*2),.214*s(time*2),0);wing.material=satellite.material=state.tide?.end?mint:flare;
  key.position.set(a.x-2.2,2.95,a.z+1.7);key.intensity=12+9*pulse;
  for(const [i,b] of links.entries()){
   const u=(time*(.72+i*.013)+i*.192)%1,br=a.dash;
   b.visible=fx&&(br>.02||a.wake>.03||i<7);
   const f=br+.56*a.wake;
   if(!b.visible)continue;
   const sz=(.017+.047*f)*(1-u);
   b.scale.set(sz,sz*(1+f*1.8),sz);
   b.position.set(mix(host.position.x,a.x+s(a.yaw)*u*3.4,Math.min(1,f*.62))+s(i*67+time)*(.21+f*.6),
    mix(host.position.y-.17-u*.5,a.fly+u*1.3,f*.74),mix(host.position.z,a.z+c(a.yaw)*u*3.5,f*.69)+.34*c(i*35+time))
  }
  sea.uniforms.clock.value=time;
  for(let j=0;j<4;j++){
   const f=a.splashes[j];if(f)sea.uniforms.contact.value[j].set(f.x,f.z,f.t,f.hit)
  }
  if(reflectionTick<0||time-reflectionTick>(quality<.76?.059:.029)){
   reflectionTick=time;mirror.fov=eye.fov;mirror.updateProjectionMatrix();
   mirror.position.copy(eye.position);mirror.position.y=.068-eye.position.y;aim.copy(target);aim.y=.068-target.y;
   mirror.up.set(0,-1,0);mirror.lookAt(aim);mirror.updateMatrixWorld();
   sea.uniforms.mat.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   under.forEach(o=>o.visible=false);water.visible=false;groundShadow.visible=false;visitor.visible=quality>.82;sky.position.copy(mirror.position);
   r.setRenderTarget(reflection);r.render(scene,mirror);r.setRenderTarget(null);
   sky.position.copy(eye.position);under.forEach(o=>o.visible=true);water.visible=true;visitor.visible=true;groundShadow.visible=true
  }
  r.render(scene,eye)
 }
 return {project,ground,draw,
  enter(node){
   visitor.add(root);host.add(drone);root.visible=drone.visible=true;
   rig.upgrades.forEach((o,i)=>o.visible=i<railLevel());node.append(r.domElement);
   width=height=0;reflectionTick=-1
  },
  exit(){
   r.domElement.remove();rig.scene.add(root,drone);drone.visible=false;root.visible=true;
   r.setSize(640,640,false);lastRigFrame=-1;firstDraw=true
  }
 }
}
