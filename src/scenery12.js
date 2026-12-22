'use strict';
// Local geometry and a planar reflection pass. The web renderer is borrowed from the field rig.
function diorama12(host,index,stations){
 const T=THREE,room=new T.Scene(),lens=new T.PerspectiveCamera(49,1,.08,180);
 const iso=new T.OrthographicCamera(-11,11,7,-7,.1,170),mirror=new T.PerspectiveCamera(),r=rig.renderer;
 const {sin:S,cos:C,PI}=Math,rand=k=>{const f=S(173.67*k+7.11)*48745;return f-Math.floor(f)};
 const testimony=ledger12().answers;
 const rain=index===1,white=index===2,tones=[0xbdd5df,0x83a8c7,0xececf1],ice=tones[index];
 room.background=new T.Color(white?0xececf1:rain?0x527799:0x0b1219);
 room.fog=new T.FogExp2(white?0xececf1:rain?0x5280aa:0x476578,white?.016:rain?.026:.015);
 const actors=[],dispose=[],materials=new Map(),batches=new Map(),geometry=new Map();
 const marker=[],moving=[],bridges=[],glows=[],signals=[];
 function tex(w,h,fn){
   const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);
   const a=new T.CanvasTexture(cv);a.colorSpace=T.SRGBColorSpace;a.anisotropy=4;dispose.push(a);return a
 }
 function mat(col,lit=false){
   if(typeof col==='object')return col;
   const k=col+'-'+lit;
   if(!materials.has(k))materials.set(k,lit?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.59,metalness:.17}));
   return materials.get(k)
 }
 function g(k,f){if(!geometry.has(k))geometry.set(k,f());return geometry.get(k)}
 const cube=g('box',()=>new T.BoxGeometry()),cyl=g('tube',()=>new T.CylinderGeometry(.5,.5,1,18)),ball=g('orb',()=>new T.SphereGeometry(.5,16,12)),tmp=new T.Object3D();
 function put(geo,col,x,y,z,w,h,d,rot=0,tilt=0,parent=null){
  const m=mat(col),k=m.uuid+geo.uuid;
  if(parent){
    const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.set(0,rot,tilt);parent.add(mesh);return mesh
  }
  if(!batches.has(k))batches.set(k,[geo,m,[]]);
  tmp.position.set(x,y,z);tmp.rotation.set(0,rot,tilt);tmp.scale.set(w,h,d);tmp.updateMatrix();batches.get(k)[2].push(tmp.matrix.clone())
 }
 const box=(...a)=>put(cube,...a),pipe=(...a)=>put(cyl,...a),orb=(...a)=>put(ball,...a);
 const light=col=>mat(col,true),metal=0x26313a,gold=light(0xffc97c),cold=light(0xadebff),paper=light(0xf2f6f3);
 function group(x,y,z,parent=room){const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
 function point(col,x,y,z,k,d){
  const a=new T.PointLight(col,k,d);a.position.set(x,y,z);room.add(a);return a
 }
 const glowMap=tex(96,96,c=>{const f=c.createRadialGradient(48,48,0,48,48,48);f.addColorStop(0,'#fffffff0');f.addColorStop(.25,'#ffffff50');f.addColorStop(1,'#ffffff00');c.fillStyle=f;c.fillRect(0,0,96,96)});
 function glow(col,x,y,z,size,opacity=.65){
  const m=new T.SpriteMaterial({map:glowMap,color:col,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
  const o=new T.Sprite(m);o.position.set(x,y,z);o.scale.setScalar(size);room.add(o);glows.push(o);return o
 }
 function lettering(text,bg,color,vertical=false){
  const map=tex(vertical?216:768,vertical?850:214,(c,w,h)=>{
   c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';
   if(vertical){c.font='bold 125px serif';[...text].forEach((q,i)=>c.fillText(q,w/2,110+155*i))}
   else {c.font='600 107px sans-serif';c.fillText(text,w/2,105,711)}
   for(let j=0;j<h;j+=6){c.fillStyle='#0002';c.fillRect(0,j,w,1)}
  });
  return new T.MeshBasicMaterial({map})
 }
 const env=new T.HemisphereLight(white?0xfffdff:0xe7f4ff,white?0xa6acb8:0x787895,white?2.1:1.3);room.add(env);
 const key=new T.DirectionalLight(rain?0x9fcbff:0xfff6ea,white?2.28:rain?2:2.45);key.position.set(6,12,6);room.add(key);
 const sun=new T.DirectionalLight(rain?0xffafa7:0x91d2fc,1.94);sun.position.set(-7,5,-12);room.add(sun);
 // Reflected camera samples the same instances, with separate roughness for rain and polished slate.
 const rt=new T.WebGLRenderTarget(760,440,{depthBuffer:true});dispose.push(rt);
 let ground=null,cam=lens,w=0,h=0,viewW=0,viewH=0,lastReflection=-2;
 if(!white){
  const glsl=new T.ShaderMaterial({
   uniforms:{shine:{value:rt.texture},weather:{value:+rain},t:{value:0}},
   vertexShader:`varying vec3 p;varying vec4 clip;
    void main(){p=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=clip;}`,
   fragmentShader:`uniform sampler2D shine;uniform float t,weather;varying vec3 p;varying vec4 clip;
    float hash(vec2 v){return fract(sin(dot(v,vec2(122.23,64.721)))*7631.94);}
    float n(vec2 v){vec2 a=floor(v),s=smoothstep(0.,1.,fract(v));return mix(mix(hash(a),hash(a+vec2(1,0)),s.x),mix(hash(a+vec2(0,1)),hash(a+1.),s.x),s.y);}
    void main(){
      vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
      float h=n(p.xz*3.)*.65+n(p.xz*15.)*.35;
      vec2 r=fract(p.xz*1.25)-.5;float phase=fract(t*.93+hash(floor(p.xz*1.25)));
      float rings=sin((length(r)-phase*.54)*88.)*(1.-smoothstep(0.,.1,abs(length(r)-phase*.48)))*(1.-phase);
      uv.y+=weather*((h-.5)*.092+.008*rings);
      vec3 c=texture2D(shine,uv).rgb*.5;
      vec2 dv=vec2(0,.002+weather*.006);
      c+=(texture2D(shine,uv+dv).rgb+texture2D(shine,uv-dv).rgb)*.25;
      vec2 v=p.xz/1.55;vec2 lines=smoothstep(vec2(.0),fwidth(v)*1.8,abs(fract(v+.5)-.5));
      float grid=min(lines.x,lines.y);
      float fres=pow(1.-max(dot(normalize(cameraPosition-p),vec3(0,1,0)),0.),2.);
      vec3 base=vec3(.015,.025,.041)*(1.+h);
      vec3 reflected=base+c*mix(.22+.36*fres,.19+h*.26,weather);
      reflected*=mix(.27+.73*grid,.97,weather);
      reflected+=weather*(.012*rings+.019*hash(floor(p.xz*97.)));
      gl_FragColor=vec4(reflected,1.);
      #include <colorspace_fragment>
    }`
  });
  ground=new T.Mesh(new T.PlaneGeometry(154,154),glsl);ground.rotation.x=-PI/2;room.add(ground)
 }
 // Curved inventory wall. Every shelf and artifact has real depth and casts its own reflection.
 if(index===0){
   const tile=tex(256,256,(c,w,h)=>{
    let a=c.createRadialGradient(130,115,5,128,128,204);a.addColorStop(0,'#f6f8ef');a.addColorStop(.58,'#c7d4d4');a.addColorStop(1,'#728488');c.fillStyle=a;c.fillRect(0,0,w,h);
    for(let j=0;j<2100;j++){c.fillStyle='#1421270e';c.fillRect(rand(j)*256,rand(j*2.1)*256,1,1)}
    c.fillStyle='#758981';c.fillRect(12,235,52,3);c.fillRect(12,240,29,2)
   });
   const whiteWall=new T.MeshBasicMaterial({map:tile}),pale=light(0xc0c9c7),lightOff=light(0x34424b),dark=0x20282e;
   const palette=[0x252932,0x757e76,0x2e3633,0x151a20,0x434a51,0x875f4d,0x52666a];
   for(let i=-13;i<=13;i++){
    const theta=i*.086,R=15,X=-S(theta)*R,Z=8.5-C(theta)*R;
    const part=(m,x,y,z,a,b,d,tilt=0,geo=cube)=>put(geo,m,X+C(theta)*x+S(theta)*z,y,Z-S(theta)*x+C(theta)*z,a,b,d,theta,tilt);
    for(let j=0;j<10;j++){
     const v=100+11*i+j,base=j*1.105+.13,sel=Math.floor(rand(v)*12),ink=palette[Math.floor(rand(v+83)*palette.length)];
     part(rand(13*v)<.04?lightOff:rand(6*v)<.16?pale:whiteWall,0,base+.55,-.26,1.308,1.09,.12);
     part(metal,0,base,0,1.302,.035,.76);
     part(dark,.64,base+.55,0,.034,1.13,.75);
     const ghost=rand(v*82)<.09;if(ghost)continue;
     const p=base+.023;
     if(rand(4*v+3)<.07){
       // The children's shelf. Two spoked wheels and the little repair stand.
       for(let n of [-1,1]){
        part(ink,.3*n,p+.19,0,.34,.34,.065,0,ball);
        part(0xc4cccc,.3*n,p+.19,.032,.26,.26,.045,0,ball);
        part(ink,.2*n,p+.32,.1,.059,.47,.06,-n*.64)
       }
       part(ink,0,p+.42,.1,.53,.05,.054,.14);
       part(ink,-.177,p+.522,.12,.18,.057,.054);
       part(ink,.215,p+.53,.1,.04,.21,.073,.16)
     }else if(rand(17*v+2)<.15){
       part(ink,0,p+.18,.052,.63,.36,.34);
       part(ink,-.11,p+.39,.052,.22,.09,.33);
       part(0x151b25,.072,p+.175,.25,.285,.285,.15,0,ball);
       part(0x566e71,.072,p+.175,.31,.162,.162,.05,0,ball);
       part(0xe9d8b7,-.19,p+.29,.23,.124,.063,.045)
     }else if(sel<3){
       for(let k=0;k<2+Math.floor(rand(v*.23)*4);k++){
        const height=.21+.41*rand(v+k*8);
        part(palette[Math.floor(rand(v+k*1.12)*7)],-.29+k*.141,p+height/2,.054,.12,height,.26,k===0?.1:0);
        part(0xab9875,-.29+k*.141,p+.09,.19,.09,.015,.012)
       }
     }else if(sel<5){
       part(ink,0,p+.14,.07,.55,.27,.33);
       part(0x59626b,0,p+.24,.085,.579,.03,.35);
       part(0xa49466,0,p+.18,.25,.106,.071,.02);
       part(ink,0,p+.31,.05,.275,.06,.09)
     }else if(sel<8){
       const f=rand(v*.4);
       for(const d of [-1,1]){
         part(ink,.119*d,p+.17,0,.18,.34,.18,0,cyl);
         part(ink,.119*d,p+.39,0,.08,.16+f*.17,.08,0,cyl)
       }
     }else if(sel<10){
       part(ink,0,p+.25,0,.073,.51,.076);
       part(ink,0,p+.061,0,.36,.08,.26);
       part(ink,0,p+.51,.03,.42,.24,.4,.39,ball)
     }else{
       part(ink,0,p+.025,.04,.45,.07,.32);
       part(ink,0,p+.313,.04,.49,.49,.43,0,ball);
       part(0x9a8164,0,p+.31,.243,.29,.29,.049,0,ball)
     }
    }
    part(0x122027,0,11.32,0,1.318,.46,.94);part(paper,0,10.97,.34,1.2,.027,.09)
   }
   for(const s of [-1,1]){
    for(let k=0;k<6;k++){
     box(0x252d34,s*13,6,1+k*3,.91,12,2.83);box(cold,s*12.51,5.6,1+k*3,.05,10,.034)
    }
    point(0xeafaff,5*s,4,-1,15,13)
   }
   box(0x141c23,11,11,4,.08,1,.06);
   for(let i=0;i<28;i++)box(0x171d20,0,12.8,i-9,40,.3,.61);
   box(lettering(testimony[0]===0?'苏照　与　母亲':'0 0   /   保 管 室','#0a1115','#cbdfde'),0,11.27,-6,4.6,.72,.16);
   for(let k=0;k<3;k++){
    let [x,z]=stations[k];
    pipe(0x18242b,x,.51,z,.57,1.02,.57);pipe(cold,x,1,z,.56,.034,.56);
    const art=group(x,1.4,z);moving.push(art);
    if(!k){
      box(0xb69c74,0,0,0,.52,.36,.09,0,0,art);
      for(let j=0;j<5;j++)box(0x594331,.101,.1-.04*j,.05,.23,.02,.01,0,0,art);
      box(0x293331,-.11,0,.06,.156,.21,.025,0,0,art)
    }else if(k===1){
      const hoop=new T.Mesh(new T.TorusGeometry(.31,.041,12,42),mat(0x934331));art.add(hoop);
      for(let j=0;j<3;j++)box(0xc26653,0,0,0,.59,.028,.029,0,j*1.047,art);
      orb(0xd58e53,0,0,0,.125,.125,.16,0,0,art)
    }else{
      box(metal,0,0,0,.53,.26,.16,0,0,art);for(const s of [-1,1])orb(0xe4c89f,.127*s,0,.099,.174,.174,.04,0,0,art)
    }
    glow(0x95e3ff,x,1.34,z,.96,.4)
   }
 }
 let drops,beacon,beam;
 if(rain){
  const markers=[['夜 班','夜班车','#ff8879'],['晚 安','灯未灭','#67e1ff'],['人 人','人人平等','#dabaff'],['03:17','急诊','#ff557f'],['均 衡','衡','#7affd8']];
  const towers=markers.map(([_,__,color],i)=>{
   const map=tex(512,1024,(c,w,h)=>{
    c.fillStyle=['#1a2b3c','#263f54','#1f3046'][i%3];c.fillRect(0,0,w,h);
    for(let k=0;k<12;k++)for(let l=0;l<35;l++){
     const v=rand(i*137+k*31+l);
     c.fillStyle=v<.12?'#f8e7ca':v<.22?color:v<.39?'#41657c':'#172735';
     c.fillRect(k*42+7,l*29+3,36,21);c.fillStyle='#12263988';c.fillRect(k*42+21,l*29+3,2,21);
    }
   });return new T.MeshBasicMaterial({map})
  });
  for(const s of [-1,1]){
   for(let j=-1;j<8;j++){
    if(j===1)continue;
    const id=(j+4+s)%5,x=s*(14+rand(j*s)),z=6-j*8.6,H=16+rand(8.1*j+s)*26;
    const [a,b,c]=markers[id];
    const noPower=testimony[2]===1&&s===-1||testimony[2]===0&&s===1;
    if(!noPower&&j>=0&&j<6){
      // Extruded panels, AC fins and buses suspended from the tram cables.
      for(let k=0;k<7;k++)box(0x263442,x-4.48*s,7+k*3.35,z,.16,.18,8.29);
      const screen=tex(416,624,(c2,w,h)=>{
       const color=['#ff3e68','#32b3fa','#674fc4','#d41f4a','#0e967f'][id];
       const grad=c2.createLinearGradient(0,0,300,580);grad.addColorStop(0,color);grad.addColorStop(1,'#081d39');
       c2.fillStyle=grad;c2.fillRect(0,0,w,h);
       c2.fillStyle='#fafbff';c2.font='bold 20px Arial';c2.fillText('0'+id+'    |    24 H    /    07',31,51);
       c2.textAlign='center';c2.font='600 85px serif';c2.fillText(a.replaceAll(' ',''),210,518,346);
       c2.font='bold 20px Arial';c2.fillText(['NIGHT EXPRESS','SLEEP WELL','NO DIVIDE','MEDICAL','THE BALANCE'][id],204,562);
       for(let k=0;k<14;k++){
        c2.strokeStyle='#f4e9eab3';c2.lineWidth=k%4?2:7;c2.beginPath();c2.ellipse(210,258,70+k*5,80+k*6,j+k*.26,0,5.08);c2.stroke()
       }
       for(let k=0;k<h;k+=4){c2.fillStyle='#08162544';c2.fillRect(0,k,w,1)}
      });
      const neon=new T.MeshBasicMaterial({map:screen});
      box(neon,x-s*5.35,9.4+1.35*(j%3),z-1.3,4.68,7.1,.17,-s*.98);
      box(light(c),x-s*5.57,5.78+1.35*(j%3),z-1.3,4.83,.05,.28,-s*.98);
      glow(c,x-s*6.66,8.2,z-.45,5,.27)
    }
    box(noPower?0x213244:towers[id],x,H/2,z,9,H,8.2);
    box(metal,x,2.1,z,9.2,4.25,8.45);
    box(noPower?metal:lettering(b,'#172239',c,true),x-s*4.72,8+id*1.3,z+3,2,7.2,.29,-s*.72);
    box(noPower?metal:lettering(a,'#17243a',c),x-s*4.72,4.39,z,6.8,1.16,.18,-s*PI/2);
    box(noPower?metal:light(c),x-s*4.86,3.65,z,.12,.14,8);
    box(0x171e2a,x-s*5,3.45,z,1.3,.16,8);
    for(let k=-3;k<4;k++)box(k%3===0?0x142734:light(k%2?0x94bdce:0x496479),x-s*4.69,1.52,z+k,.1,2.7,.9);
    if(!noPower)glow(c,x-s*5.1,4.3,z,4.4,.36)
   }
   for(let j=0;j<9;j++){
    const x=s*7,z=8-j*6;
    if(j===2)continue;
    pipe(metal,x,2.61,z,.097,5.22,.097);pipe(metal,x,.44,z,.215,.88,.215);
    box(metal,x-.66*s,5.18,z,1.5,.098,.11);
    box(gold,x-1.3*s,5.08,z,.68,.1,.38);
    glow(0xffd9ae,x-1.3*s,5,z,1.65);
    for(let k=0;k<4;k++)pipe(0x2b363f,x,.39,z-k*1.52,.152,.78,.152)
   }
   for(let j=0;j<6;j++)box(towers[j%5],s*(4+j*8),13,-57+rand(j*s)*9,9,24+rand(j+1)*18,10);
   for(let j=0;j<14;j++)box(0x9ba9af,s*3.3,.008,12-j*4,.1,.011,1.8);
   box(0x182532,s*9,.067,-20,4.6,.135,70);
   box(0x75818a,s*6.72,.103,-20,.092,.184,70)
  }
  // Zebra stripes leave broken gaps for the wet mirror to show through.
  for(let j=0;j<18;j++)for(let k=0;k<12;k++)if(rand(j*87+k)>.07)
    box(0x78899b,j*.73-6.27,.009,1-k*.31,.44,.009,.29+rand(k)*.02);
  function cab(x,z,a,body){
   const block=(col,X,Y,Z,w,h,d)=>box(col,x+X*C(a)+Z*S(a),Y,z-X*S(a)+Z*C(a),w,h,d,a);
   block(body,0,.57,0,1.8,.73,4.32);block(0x22354a,0,1.12,-.16,1.59,.57,2.59);
   block(body,0,1.44,-.16,1.62,.079,2.63);block(paper,0,1.56,0,.57,.18,.23);
   for(const s of [-1,1]){
    block(0x343735,0,.39,s*2.18,1.79,.143,.063);
    block(gold,s*.61,.76,2.169,.42,.17,.06);block(light(0xed3d5b),s*.61,.76,-2.169,.42,.17,.06);
    block(0xdab857,s*.91,.81,0,.018,.144,4.07);
    block(body,s*.81,1.136,-.16,.05,.54,.098);
    for(const t of [-1,1]){
     const X=s*.89,Z=t*1.32;
     put(cyl,0x181f27,x+X*C(a)+Z*S(a),.32,z-X*S(a)+Z*C(a),.66,.29,.66,a,PI/2);
     put(cyl,0x626875,x+X*C(a)+Z*S(a),.32,z-X*S(a)+Z*C(a),.36,.31,.36,a,PI/2)
    }
   }
  }
  // Two traffic bridges frame the vanishing point. Each lens shows the actual relay state.
  for(let j=0;j<4;j++){
   let z=-7-j*10;
   for(const s of [-1,1]){
    pipe(metal,s*6.6,3.09,z,.14,6.18,.14);
    box(metal,s*3.36,6.05,z,6.68,.16,.15);
    box(0x122437,3.26*s,5.71,z,1.92,.6,.31);
    for(let k=0;k<3;k++){
     const x=s*3.26+(k-1)*.53;
     orb(0x202532,x,5.7,z+.14,.4,.4,.29)
    }
    const o=orb(cold,s*3.26,5.7,z+.31,.34,.34,.15,0,0,room);
    const halo=glow(0x5dffed,s*3.26,5.7,z+.34,2.03,.7);
    signals.push([o,halo,s*3.26])
   }
  }
  beacon=point(0x12ffff,0,2,-.1,20,8);
  beam=box(light(0xff304d),0,.065,0,13,.016,.083,0,0,room);
  for(let l=-1;l<=1;l+=2){
    for(let j=0;j<4;j++){
      let z=-1-j*9;
      for(let k=0;k<10;k++){
        const t=(k-4.5)*1.34;
        box(metal,t,7.79+t*t*.021,z+l*.4,1.39,.038,.03,0,.042*t)
      }
    }
  }
  cab(4.6,-5.8,-1.24,0x307e75);cab(-4.55,-9,.57,0xa53148);cab(.13,-17,-.33,0x4c6c79);
  for(let k=0;k<140;k++){
    const x=(rand(k)>.49?1:-1)*(5.57+rand(k*11)*1.08),z=10-rand(k*9)*21;
    if(z<1&&z>-3)continue;
    box(k%2?0x475163:0x6d7478,x,.045,z,.08+.32*rand(k*31),rand(k*3)*.133,.25,rand(k)*6)
  }
  for(let j=0;j<3;j++){
   const [x,z]=stations[j];pipe(metal,x,.71,z,.117,1.42,.117);
   box(0x263243,x,1.39,z,.49,.68,.36);
   box(lettering(['03:21','03:15','03:17'][j],'#142337','#bbfadb'),x,1.4,z+.19,.46,.24,.015);
   const lamp=orb(cold,x,1.79,z,.18,.14,.18,0,0,room);marker.push(lamp);glow(0x80efff,x,1.81,z,.75)
  }
  point(0xff3847,4,2,-3,12,7);point(0x65eaff,-4,3,1,16,9);
  const p=new Float32Array(1800*6);
  for(let k=0;k<p.length;k+=6){p[k]=rand(k)*32-16;p[k+1]=rand(k+1)*14;p[k+2]=p[k+5]=rand(71-k)*35-21}
  const lines=new T.BufferGeometry();lines.setAttribute('position',new T.BufferAttribute(p,3));
  drops=new T.LineSegments(lines,new T.LineBasicMaterial({color:0xcce7ff,transparent:true,opacity:.24,depthWrite:false}));
  drops.frustumCulled=false;room.add(drops)
 }
 if(white){
   const swatches=['#00ac6c','#1762e7','#ff6445','#ffb012','#596169','#ed2164'];
   const symbols=Array.from('×⌁Γ∀∩○+♯⊕│↗∴◇⊿');
   const inks=Array.from({length:28},(_,i)=>{
    const night=i>=14;
    return new T.MeshStandardMaterial({roughness:.76,map:tex(160,160,c=>{
      c.fillStyle=night?'#1f2329':'#fafafa';c.fillRect(0,0,160,160);
      c.fillStyle=night?'#ffffff47':'#30354261';
      for(let y=0;y<160;y+=6)for(let x=0;x<160;x+=6)c.fillRect(x,y,2,2);
      c.font='bold 88px Arial';c.fillStyle=swatches[(i*17)%6];c.textAlign='center';c.textBaseline='middle';c.fillText(symbols[i%14],80,83);
      c.fillStyle=night?'#ffffff66':'#0004';c.fillRect(14,146,26,3);c.fillRect(112,146,8,3)
    })})
   });
   const stamp=i=>inks[Math.floor(rand(17*i)*inks.length)];
   for(let i=0;i<96;i++){
     let x=~~(rand(i)*40)-25,z=~~(rand(i*61)*44)-32,y=~~(rand(i+9)*9)-6;
     if(Math.abs(x)<8&&Math.abs(z)<10||x>-7&&z>0)continue;
     for(let j=0;j<6;j++){
       if(j<3)x--;else if(i%2)z--;else y-=1;
       box(stamp(i*6+j),x,y,z,.996,.996,.996)
     }
   }
   for(let i=0;i<4;i++){
    const z=6-4*i;
    for(let u=-5;u<=5;u++)for(let j=-1;j<=1;j++){
      box(stamp(366+u+20*j+100*i),u,-.504,z+j,.997,.998,.997);
      if(j===1&&rand(u*i+2)<.47)box(stamp(153+u+i),u,-1.504,z+j,.997,.998,.997)
    }
    if(i===3)break;
    const off=[0xff3f30,0x05bd82,0x207cfe][i],b=group(0,-2,z-2);bridges.push(b);
    for(let u=-5;u<=5;u++)box(Math.abs(u)<2?off:stamp(u+79*i),u,-.504,0,.996,.998,.997,0,0,b);
    const [x,v]=stations[i],art=group(x,.75,v);moving.push(art);
    for(let j=0;j<8;j++)box(j===3?0x24272d:j===4?0xf9a816:off,(j%2-.5)*.44,((j>>1)%2-.5)*.44,((j>>2)-.5)*.44,.43,.43,.43,0,0,art);
    box(0x333743,x,.018,v,1.12,.046,1.12)
   }
 }
 for(const [geo,m,list] of batches.values()){
   const o=new T.InstancedMesh(geo,m,list.length);list.forEach((a,j)=>o.setMatrixAt(j,a));room.add(o);dispose.push(o)
 }
 const dim=new T.MeshBasicMaterial({map:glowMap,color:0x02050a,opacity:.95,transparent:true,depthWrite:false});
 function shadow(x,z){const a=new T.Mesh(g('floor',()=>new T.PlaneGeometry(1.52,1.13)),dim);a.position.set(x,.038,z);a.rotation.x=-PI/2;room.add(a);return a}
 const ownShade=shadow(0,0);
 room.add(rig.root,rig.drone);rig.root.visible=rig.drone.visible=true;
 for(let i=0;i<2;i++){
   const [x,z]=stations[i+3],actor=castMember11(18+index*2+i);
   if(actor){const a=actor.group;a.scale.setScalar(.001);a.position.set(x,0,z);room.add(a);actors.push(actor);shadow(x,z)}
 }
 host.append(rig.canvas);
 const aim=new T.Vector3(),ray=new T.Raycaster(),flat=new T.Plane(new T.Vector3(0,1,0),0),vec=new T.Vector3();
 let followX,followZ,angle;
 function draw(t,dt,p,mask,focus,scan,phase){
  const width=host.clientWidth,height=host.clientHeight;if(!width||!height)return;
  if(viewW!==width||viewH!==height){
    viewW=width;viewH=height;
    const d=Math.min(devicePixelRatio,1600/width,980/height);
    w=Math.floor(width*d);h=Math.floor(height*d);r.setSize(w,h,false);rt.setSize(Math.floor(w*.56),Math.floor(h*.56))
  }
  const ratio=w/h,k=1-Math.exp(-dt*5);
  followX??=p.x;followZ??=p.z;angle??=+focus;
  followX+=(p.x-followX)*k;followZ+=(p.z-followZ)*k;angle+=(+focus-angle)*k;
  const a=followX,b=followZ;
  if(white){
    cam=iso;
    const dy=Math.max(6.42,7.16/ratio)*(1-.27*angle);
    Object.assign(iso,{left:-dy*ratio,right:dy*ratio,top:dy,bottom:-dy});
    iso.position.set(a*.46+11,16,b+15);aim.set(a*.46,0,b-1.7);
    bridges.forEach((o,i)=>{o.position.y+=((mask&1<<i?0:-2.5)-o.position.y)*k})
  }else{
    const step=rain?8.4:8.05;
    lens.position.set(a*.85+angle*.78, (rain?2.88:2.33)-.66*angle, b+step-3.45*angle+Math.max(0,1-ratio)*3);
    aim.set(a,(rain?3.44:2.99)-1.28*angle,b-6);lens.aspect=ratio;lens.fov=47+Math.max(0,1-ratio)*14
  }
  cam.lookAt(aim);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  rig.move(t,p.cycle,p.gait,p.yaw,scan?1:0,0,{run:p.fast});
  rig.root.position.set(p.x,0,p.z);ownShade.position.set(p.x,.038,p.z);
  rig.drone.position.set(p.x+.68,1.57+.08*S(t*2.12)+.28*scan,p.z+.21);
  rig.drone.rotation.set(.06,S(t*.94)*.65,.14*C(t*2.22));
  for(const actor of actors){
    actor.group.rotation.y=clamp(Math.atan2(p.x-actor.group.position.x,Math.max(.32,p.z-actor.group.position.z)),-.98,.98);
    actor.perform(t,0,'')
  }
  marker.forEach((o,i)=>o.material=mask&1<<i?gold:cold);
  moving.forEach((o,i)=>{o.rotation.y=t*.72;o.position.y=(white?.78:1.41)+.095*S(2*t+i);o.scale.setScalar(mask&1<<i?.69:1)});
  if(drops){
    const red=phase>3.6;
    signals.forEach(([m,h,x])=>{
     h.position.x=m.position.x=x+(red?.53:-.53);m.material=light(red?0xff293f:0x60ffdf);
     h.material.color.copy(m.material.color)
    });
    beam.visible=red;beam.position.z=7.9-(phase-3.6)*5.5;
    beacon.color.setHex(red?0xff2237:0x28c0ff);beacon.position.z=red?beam.position.z:-1;
    const a=drops.geometry.attributes.position,u=a.array;drops.visible=state.fx&&!gentleMotion();
    for(let i=0;i<u.length;i+=6){
     u[i+1]=(u[i+1]+14-dt*(10+i%7))%14;u[i+3]=u[i]-.032;u[i+4]=u[i+1]+.22
    }
    a.needsUpdate=true
  }
  if(ground){
   ground.material.uniforms.t.value=t;
   if(t-lastReflection>1/24){
    ground.visible=false;mirror.copy(lens);mirror.position.y*=-1;mirror.lookAt(aim.x,-aim.y,aim.z);
    r.setRenderTarget(rt);r.render(room,mirror);r.setRenderTarget(null);ground.visible=true;lastReflection=t
   }
  }
  r.render(room,cam)
 }
 return {draw,project(x,z,y=2.16){
   vec.set(x,y,z).project(cam);return [(vec.x+1)*viewW/2,(1-vec.y)*viewH/2,vec.z]
 },hit(x,y){
   ray.setFromCamera({x:x/viewW*2-1,y:1-y/viewH*2},cam);const o=ray.ray.intersectPlane(flat,vec);return o?[o.x,o.z]:null
 },end(){
    rig.scene.add(rig.root,rig.drone);rig.root.position.set(0,0,0);rig.drone.position.set(0,0,0);
    rig.drone.visible=false;rig.canvas.remove();r.setSize(640,640,false);lastRigFrame=-1;
    for(const a of actors){a.group.position.set(0,0,0);a.group.rotation.set(0,0,0);a.group.scale.setScalar(1);a.set.add(a.group)}
    const all=new Set([...dispose,...materials.values(),...geometry.values()]);
    room.traverse(o=>{if(o.material)all.add(o.material);if(o.geometry)all.add(o.geometry)});for(const a of all)a.dispose()
 }}
}
