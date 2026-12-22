// A field unit and its companion, both modelled in metres. All surfaces are local.
function makeRig(){
  const T=THREE, pi=Math.PI;
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
  if(!gl) return null;
  const r=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true});
  r.setSize(640,640,false);
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1.32,1.32,1.32,-1.32,.1,30);
  function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
  const group=(p,...a)=>add(p,new T.Group,...a);
  const mat=(color,metalness=.2,roughness=.53)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const enamel=mat(0xeae7d9,.13,.39),rim=mat(0xaaa99e),white=mat(0xfffaf0,.12,.31),
    dark=mat(0x202830,.52),joint=mat(0x313c44,.43),steel=mat(0x798384,.65,.32),
    black=mat(0x0e171e,.18,.24),orange=mat(0xff6917,.15,.41),band=mat(0xea3f0c,0,.88),
    cloth=mat(0xff5311,.03,.81),rubber=mat(0x151c20,.02,.8),leather=mat(0x523e30,.08,.8),
    led=new T.MeshBasicMaterial({color:0x85ffff}),lamp=new T.MeshBasicMaterial({color:0xffbc51});
  const geom=new Map();
  function obj(p,g,m,x,y,z){return add(p,new T.Mesh(g,m),x,y,z)}
  function box(p,m,x,y,z,w,h,d,b=.015){
    const k=[w,h,d,b].join('/');if(!geom.has(k))geom.set(k,b?new T.RoundedBoxGeometry(w,h,d,b>.07?5:2,b):new T.BoxGeometry(w,h,d));
    return obj(p,geom.get(k),m,x,y,z)
  }
  function cyl(p,m,x,y,z,w,h,axis='y',w2=w){
    const k='c'+[w,w2,h].join('/'); if(!geom.has(k))geom.set(k,new T.CylinderGeometry(w,w2,h,32));
    const o=obj(p,geom.get(k),m,x,y,z);
    if(axis==='z')o.rotation.x=pi/2;if(axis==='x')o.rotation.z=pi/2;return o
  }
  function tube(p,m,pts,w){
    const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)));
    return obj(p,new T.TubeGeometry(path,20,w,7,false),m,0,0,0)
  }
  function label(p,x,y,z,w,h,str,color){
    const a=document.createElement('canvas');a.width=384;a.height=192;
    const c=a.getContext('2d');c.fillStyle=color;c.textBaseline='middle';c.textAlign='center';c.font='900 185px Arial';c.fillText(str,192,103,366);
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;
    return obj(p,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,transparent:true,alphaTest:.18,roughness:.66}),x,y,z)
  }
  const sky=add(scene,new T.HemisphereLight(0xf0f8ff,0xc7b59c,1.8));
  const sun=add(scene,new T.DirectionalLight(0xffefc9,3.65),-3,5,-3.6);
  const fill=add(scene,new T.DirectionalLight(0xe1f6ff,1.03),4,2,3);
  const edge=add(scene,new T.DirectionalLight(0xfff7de,2.45),2,3,-4);
  const {root,move}=makeLin(scene,{T,mat,group,obj,box,tube,label});
  // Hovering survey assistant, smooth ceramic housing with an optical iris
  const drone=group(scene);
  box(drone,enamel,0,0,0,.33,.28,.259,.112);
  box(drone,orange,0,.013,-.055,.365,.256,.195,.093);
  box(drone,dark,0,-.012,.085,.305,.213,.149,.071);
  box(drone,black,0,-.01,.112,.277,.179,.119,.058);
  for(let s of [-1,1]){
    box(drone,led,s*.052,-.01,.172,.023,.06,.009,.005);
    let fin=group(drone,s*.163,.03,0);fin.rotation.z=-s*.56;
    box(fin,dark,0,.038,0,.045,.2,.08);
    box(fin,white,0,.098,0,.061,.19,.099,.03);
    box(fin,orange,0,.178,0,.065,.044,.103,.014);
  }
  cyl(drone,dark,0,-.142,0,.087,.054);cyl(drone,led,0,-.172,0,.064,.012);
  const upgrades=Array.from({length:4},()=>group(drone));
  const discs=[];
  for(let sign of [-1,1]){
    const arm=group(upgrades[0],sign*.18,-.02,0);
    box(arm,steel,sign*.038,0,0,.115,.046,.05,.012);
    cyl(arm,orange,sign*.079,0,0,.055,.06);
    const disc=group(arm,sign*.079,.042,0);discs.push(disc);
    box(disc,steel,0,0,0,.182,.009,.031,.004);box(disc,led,0,.003,0,.027,.02,.023,.006);
    const wing=group(upgrades[1],sign*.184,.08,-.05);wing.rotation.z=sign*.32;
    box(wing,white,sign*.077,.008,0,.18,.075,.135,.021);box(wing,orange,sign*.138,.052,0,.054,.07,.12,.013);
    box(wing,led,sign*.07,.011,.068,.131,.013,.009,.004);
    tube(upgrades[2],led,[[sign*.14,-.09,.01],[sign*.186,-.14,.01],[sign*.156,-.18,.07],[sign*.12,-.22,.11]],.009);
    box(upgrades[2],steel,sign*.15,-.132,.006,.078,.107,.065);
  }
  obj(upgrades[3],new T.TorusGeometry(.236,.011,8,52),lamp,0,.012,-.14);
  obj(upgrades[3],new T.TorusGeometry(.26,.004,8,52),led,0,.012,-.14);
  // MOSS. Folding aerials, gimballed search head, paired navigation vanes and protection ring.
  const features11=Array.from({length:5},()=>group(drone)),turbines=[];
  const blue=new T.MeshBasicMaterial({color:0x82eaff});
  for(const s of [-1,1]){
    const nav=group(features11[0],s*.103,.119,-.08);nav.rotation.z=-s*.21;
    cyl(nav,steel,0,.06,0,.006,.117);box(nav,blue,0,.13,0,.022,.039,.024,.008);
    const wing=group(features11[1],s*.18,-.047,-.02);
    box(wing,orange,s*.069,0,0,.149,.026,.082,.008);
    const ring=group(wing,s*.159,.013,0);ring.rotation.x=pi*.5;
    obj(ring,new T.TorusGeometry(.083,.013,10,36),dark,0,0,0);
    obj(ring,new T.TorusGeometry(.07,.005,8,36),blue,0,0,.009);
    const rotor=group(ring);turbines.push(rotor);for(let k=0;k<3;k++){
     const blade=group(rotor);blade.rotation.z=2.094*k;
     box(blade,steel,.042,0,0,.054,.02,.007,.003)
    }
    for(let i=0;i<3;i++){
     const feather=group(features11[3],s*.18,.087,-.056);feather.rotation.z=-s*(.46+i*.38);
     box(feather,i===0?orange:enamel,0,.104,0,.057,.218-i*.028,.036,.017);
     box(feather,blue,0,.172-i*.019,.02,.018,.036,.011,.004)
    }
  }
  const optic=group(features11[2],0,-.174,.051);
  cyl(optic,steel,0,0,0,.052,.098,'z');cyl(optic,black,0,0,.055,.042,.024,'z');
  cyl(optic,lamp,0,0,.068,.031,.012,'z');
  const guard=group(features11[4],0,0,-.116);
  for(let j=0;j<3;j++){const o=obj(guard,new T.TorusGeometry(.311,.006,9,46,1.7),blue,0,0,0);o.rotation.z=j*pi*2/3}
  const fly11=(t,l)=>{
   features11.forEach((g,i)=>g.visible=i<l);
   turbines.forEach((o,i)=>o.rotation.z=t*19*(i?1:-1));
   guard.rotation.z=t*.24;optic.rotation.y=.58*Math.sin(1.76*t)
  };
  function showMoss11(t,l,keep=false){
   if(!keep&&canvas.width!==640)r.setSize(640,640,false);
   upgrades.forEach(o=>o.visible=false);fly11(t,l);
   sky.intensity=1.89;fill.intensity=1.81;fill.color.set(0xe3f8ff);edge.intensity=3.5;
   drone.visible=true;root.visible=false;
   drone.rotation.set(.06+.16*Math.sin(t*2),Math.sin(t*.97)*.82,.07*Math.sin(t*1.4));
   cam.zoom=1.32/(l>=2?.485:.33);cam.updateProjectionMatrix();cam.position.set(0,.08,6);cam.lookAt(0,0,0);
   r.render(scene,cam);lastDrone=-1
  }
  const aim=new T.Vector3();
  let lastDrone=-1,level=-1;
  // Field camera uses the same ground plane and image scale as the plate.
  // Keep the turntable and sprite bake on their original orthographic lens.
  const field=new T.PerspectiveCamera(30,1,.08,120),foot=new T.Vector3();
  const soles=[-1,1].map(s=>({joint:root.getObjectByName('Boot.'+s),x:0,y:0,lift:0}));
  let footOffset=.94;
  const hand=root.getObjectByName('Hand.1'),grip=new T.Vector3();
  function palm(){
    grip.set(0,-.079,.014).applyMatrix4(hand.matrixWorld).project(field);
    return [grip.x*1.32,-grip.y*1.32-footOffset]
  }
  function renderField(view){
    const {pitch,side,eye,depth}=view,half=1.32,mid=.94;
    field.fov=2*Math.atan(half/depth)*180/pi;
    field.updateProjectionMatrix();
    if(pitch){
      const c=Math.cos(pitch),s=Math.sin(pitch);
      field.position.set(0,mid+s*depth,c*depth);
      field.lookAt(0,mid,0);
      footOffset=mid*c*depth/(depth+mid*s);
    }else{
      // Asymmetric frustum, cropped to the square actor buffer. For z=0
      // the origin must project to (0,-mid/half) for all focal lengths.
      field.position.set(-side*depth,eye,depth);
      field.rotation.set(0,0,0);
      field.projectionMatrix.elements[8]=side*depth/half;
      field.projectionMatrix.elements[9]=(mid-eye)/half;
      field.projectionMatrixInverse.copy(field.projectionMatrix).invert();
      footOffset=mid;
    }
    r.render(scene,field);
    for(const contact of soles){
      foot.set(0,-.171,.016).applyMatrix4(contact.joint.matrixWorld);
      contact.lift=Math.max(0,foot.y);
      foot.y=0;foot.project(field);
      contact.x=foot.x*half;contact.y=-foot.y*half-footOffset;
    }
  }
  // The two actors are rendered on transparent layers for water reflections and depth sorting.
  const bot=document.createElement('canvas');bot.width=bot.height=240;
  function pose(t,phase,walk,yaw,zone,pitch,scan,light,studio=0,act={},view=null){
    if(canvas.width!==(studio?1080:640))r.setSize(studio?1080:640,studio?1080:640,false);
    const q=zone===1||zone===5,d=zone===2||zone===4;
    sky.color.set(q?0x75baff:d?0x9bbebd:0xe6f6ff);
    sky.groundColor.set(q?0x986fa2:d?0x89614e:0xccbda5);
    sun.color.set(q?0x88ddff:d?0x99fff5:0xffedbe);sun.intensity=(q?2.7:d?1.65:3.9)*light;
    fill.color.set(q?0xff7061:d?0xfbb57b:0xe1eeff);fill.intensity=d?.74:.87;
    edge.color.set(q?0x97eaff:d?0xffb473:0xfffcde);
    edge.intensity=d?1.5:2.53;sky.intensity=d?1.17:1.8;
    if(zone===3||zone===4){
      sky.color.set(0xffddcc);sky.groundColor.set(0xe19383);
      sun.color.set(0xff9b57);sun.intensity=4.4;
      fill.color.set(0x94afff);edge.color.set(0xffaa6a);edge.intensity=3.1
    }
    if(zone===6){edge.color.set(0xffbb5a);edge.intensity=4.1;sun.color.set(0xffda8f);fill.color.set(0x80bfcf)}
    if(zone===4)sun.intensity*=light;
    if(!studio){fill.intensity*=1.18;sky.intensity+=.18}
    if(studio){sky.intensity=1.61;sun.intensity=1.3;edge.intensity=2;fill.intensity=1.53;fill.color.set(0xfff4f0)}
    move(t,phase,walk,yaw,scan,studio===2,act);
    if(studio&&act.transition){
     const {bones,progress}=act.transition;
     for(const [bone,p,q,s] of bones){
      bone.quaternion.slerp(q,1-progress);
      bone.position.lerp(p,1-progress);bone.scale.lerp(s,1-progress)
     }
    }
    const c=Math.cos(pitch),sn=Math.sin(pitch);
    function render(size,y){cam.zoom=1.32/size;cam.updateProjectionMatrix();cam.position.set(0,y+sn*6,c*6);aim.set(0,y,0);cam.lookAt(aim);r.render(scene,cam)}
    if(studio){
      drone.visible=false;root.visible=true;
      const highReach=Math.max(act.hang||0,act.climb||0,(act.jump||0)*.62);
      render((studio===3?.38:1.025+.22*highReach)/(act.zoom||1),studio===3?1.65:.94+(act.elevation||0)+.17*highReach);return
    }
    if(t-lastDrone>1/25||lastDrone<0||lastDrone>t||level!==(act.level||0)){
      level=act.level||0;upgrades.forEach((g,i)=>g.visible=i<level);
      discs.forEach((o,i)=>o.rotation.y=t*(i?1:-1)*(act.hang?58:19));
      drone.visible=true;root.visible=false;
      drone.rotation.set(-.095+Math.sin(t*1.65)*.161,-.43+.36*Math.sin(.98*t),Math.sin(t*2.1)*.098);
      const rank=typeof rank11==='function'?rank11():0;fly11(t,rank);
      render(rank>=2?.472:level?.464:.397,0);
      const ctx=bot.getContext('2d');ctx.clearRect(0,0,240,240);ctx.drawImage(canvas,0,0,240,240);lastDrone=t;
    }
    drone.visible=false;root.visible=true;
    if(view)renderField(view);else render(1.32,.94);
  }
  // Edge-preserving shading for the five optical memories. The lens
  // shares the actor renderer and reuses the last processed plate.
  let lastEcho=null,echoCanvas;
  function memoryPlate(photo){
   if(location.protocol==='file:'&&!photo.src.startsWith('data:'))return photo;
   if(lastEcho===photo)return echoCanvas;
   const tex=new T.Texture(photo);tex.needsUpdate=true;
   tex.minFilter=T.LinearFilter;tex.generateMipmaps=false;
   const material=new T.ShaderMaterial({
    uniforms:{sceneTex:{value:tex},stepUV:{value:new T.Vector2(1/photo.width,1/photo.height)}},
    vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      varying vec2 p;
      uniform sampler2D sceneTex;
      uniform vec2 stepUV;
      float lum(vec3 c){return dot(c, vec3(.24,.62,.14));}
      void main(){
        vec3 mid=texture2D(sceneTex,p).rgb;
        vec2 dx=vec2(stepUV.x,0.), dy=vec2(0.,stepUV.y);
        vec3 a=texture2D(sceneTex,p-dx).rgb,b=texture2D(sceneTex,p+dx).rgb;
        vec3 c=texture2D(sceneTex,p-dy).rgb,d=texture2D(sceneTex,p+dy).rgb;
        float edge=length(vec2(lum(a-b),lum(c-d)));
        vec3 avg=mix(mid,(a+b+c+d)*.25, .42*(1.-smoothstep(.2,.48,edge)));
        float l=lum(avg), band=floor(l*9.+.5)/9.;
        vec3 tone=mix(vec3(l),avg,1.12)+.52*(band-l);
        tone+=mix(vec3(.012,.018,.041),vec3(.043,.018,.004),l);
        gl_FragColor=vec4(mix(tone,vec3(.028,.042,.076),.49*smoothstep(.26,.68,edge)),1.);
      }`
   });
   const plane=new T.PlaneGeometry(2,2),quad=new T.Mesh(plane,material);
   const view=new T.Scene();quad.frustumCulled=false;view.add(quad);
   try{
    r.setSize(photo.width,photo.height,false);r.render(view,cam);
    echoCanvas??=document.createElement('canvas');echoCanvas.width=photo.width;echoCanvas.height=photo.height;
    echoCanvas.getContext('2d').drawImage(canvas,0,0);lastEcho=photo;return echoCanvas;
   }finally{r.setSize(640,640,false);tex.dispose();plane.dispose();material.dispose()}
  }
  return {renderer:r,scene,drone,upgrades,pose,showMoss11,canvas,bot,root,move,memoryPlate,soles,palm,get footOffset(){return footOffset}};
}
