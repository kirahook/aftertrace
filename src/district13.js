'use strict';
// World metres, Y up, Z towards the viewer. District geometry is shared by the field cameras and inspection walks.
const street13=()=>onLine()?7+railBook().at:state.area;
const colors13=[
 [0xd9f4b6,0xf6e4a1,0x456447,0x637663],[0x77cfff,0xf64b73,0x202e49,0x344054],
 [0xa6cec2,0xffbb62,0x243a38,0x6b6953],[0xf0bb92,0xff9365,0x42444d,0x825440],
 [0xbbdec7,0xffc873,0x33554d,0x98613c],[0x87cee6,0xff6655,0x243f5b,0xb6af96],
 [0xffda91,0xff8738,0x31282b,0x73512f],[0xd1d2ca,0xfc9658,0x3c645d,0x93513a],
 [0x9bebac,0xedf6b6,0x294130,0x566855],[0x83caff,0xffbf8d,0x354258,0x786154],
 [0xffeaac,0xffbd79,0x586653,0xb2ab84],[0xbfedc1,0xf4d391,0x3a4539,0x927041]
];
function buildDistrict13(id,deep){
 const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(46,1,.07,148);
 const [sky,warm,steel,rust]=colors13[id],rail=id>6,wet=id===1||id===5,green=[0,4,8,10,11].includes(id);
 const {cos:C,sin:S,PI}=Math,hash=n=>{let x=S(n*34.76+7)*45835.21;return x-Math.floor(x)};
 let localBay=null;
 const cache=new Map(),batches=new Map(),trash=new Set(),spin=[],blink=[],temp=new T.Object3D(),panels=[],traffic=[];
 function keep(o){trash.add(o);return o}
 function get(k,f){if(!cache.has(k))cache.set(k,keep(f()));return cache.get(k)}
 const cube=get('b',()=>new T.BoxGeometry()),barrel=get('c',()=>new T.CylinderGeometry(.5,.5,1,18)),ball=get('o',()=>new T.SphereGeometry(.5,12,9));
 const lamp=c=>get('l'+c,()=>new T.MeshBasicMaterial({color:c})),dark=0x1c242b,brass=0xbb8a49;
 const metal=c=>get('m'+c,()=>new T.MeshStandardMaterial({color:c,metalness:.34,roughness:.61}));
 function material(c){return typeof c==='object'?c:metal(c)}
 function paint(key,w,h,fn){
   return get('img'+key,()=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})
 }
 function painted(c,kind=0){
  return get('p'+c+':'+kind,()=>{
    const map=paint('skin'+c+':'+kind,512,256,(g,w,h)=>{
     const hex='#'+c.toString(16).padStart(6,'0');g.fillStyle=hex;g.fillRect(0,0,w,h);
     const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#030907a1');grad.addColorStop(.062,'#ffffff22');grad.addColorStop(.19,'#ffffff0a');grad.addColorStop(1,'#0b0c128e');g.fillStyle=grad;g.fillRect(0,0,w,h);
     for(let i=0;i<6500;i++){
       const x=hash(i)*w,y=hash(i+98)*h;
       g.fillStyle=['#03040924','#ffe5af18','#fff9e712','#1c211426','#5b351b36'][i%5];
       g.fillRect(x,y,.5+hash(i*8)*3,i%39?1:3+hash(i)*38)
     }
     if(kind!==2){
      for(let j=0;j<134;j++){
       const x=hash(9*j)*w,y=hash(7*j)>.5?hash(j+42)*47:h-hash(j+42)*48;
       g.fillStyle=j%3?'#914b2636':'#36140b54';g.beginPath();
       for(let a=0;a<12;a++){
         const r=(.13+hash(a+j*7))*(j%4?6:17);
         g.lineTo(x+r*C(a*PI/6),y+r*S(a*PI/6))
       }
       g.fill()
      }
     }
     if(kind!==2)for(let k=0;k<=4;k++){
       g.fillStyle='#08101a88';g.fillRect(k*128,0,2,h);g.fillStyle='#ffecca52';g.fillRect(k*128+2,0,1,h);
       for(let r=0;r<3;r++){g.fillStyle='#040712aa';g.fillRect(k*128+6,9+r*110,5,6);g.fillStyle='#cabf9b';g.fillRect(k*128+6,9+r*110,4,3)}
     }
     if(kind===1)for(let k=0;k<7;k++){
      g.fillStyle='#0e1b26';g.fillRect(48,24+29*k,416,11);g.fillStyle='#eafafa62';g.fillRect(49,35+29*k,414,2)
     }
    });
    return new T.MeshStandardMaterial({map,metalness:.23,roughness:.64})
  })
 }
 const shell=painted(steel),iron=painted(rust),frame=painted(0x647074),stone=painted(0x908f7a,2);
 function sign(str,col=warm,bg=0x19232c){
  return get('letter'+str+col,()=>new T.MeshBasicMaterial({map:paint(str+col,512,116,(g,w,h)=>{
    const hex=n=>'#'+n.toString(16).padStart(6,'0');g.fillStyle=hex(bg);g.fillRect(0,0,w,h);
    g.fillStyle=g.strokeStyle=hex(col);g.strokeRect(6,6,500,104);g.font='bold 58px Microsoft YaHei';g.textBaseline='middle';g.textAlign='center';g.fillText(str,256,60,466);
    g.fillStyle='#050a182c';for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1)
  })}))
 }
 function put(geo,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,parent=null){
   const m=material(c);
   if(parent){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz);parent.add(o);return o}
   const k=m.uuid+geo.uuid;
   if(!batches.has(k))batches.set(k,[geo,m,[]]);
   temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,d);temp.updateMatrix();const mx=temp.matrix.clone();if(localBay)mx.premultiply(localBay);batches.get(k)[2].push(mx)
 }
 const box=(...a)=>put(cube,...a),cyl=(...a)=>put(barrel,...a),orb=(...a)=>put(ball,...a);
 function tube(points,r,m){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  const geo=keep(new T.TubeGeometry(path,24,r,6,false));scene.add(new T.Mesh(geo,material(m)))
 }
 function ring(m,x,y,z,r,wire=.03,arc=2*PI,parent=null){
   const geo=get('tor'+wire/r+arc,()=>new T.TorusGeometry(1,wire/r,8,58,arc));
   return put(geo,m,x,y,z,r,r,r,0,0,0,parent)
 }
 const glow=paint('aura',128,128,(g,w,h)=>{
  const f=g.createRadialGradient(64,64,1,64,64,64);['#ffffff','#ffffff76','#ffffff23','#ffffff00'].forEach((c,i)=>f.addColorStop([0,.12,.44,1][i],c));g.fillStyle=f;g.fillRect(0,0,w,h)
 });
 function halo(c,x,y,z,w,h=w,a=.67){
  const m=get('halo'+c+a,()=>new T.SpriteMaterial({map:glow,transparent:true,color:c,opacity:a,blending:T.AdditiveBlending,depthWrite:false}));
  const sprite=new T.Sprite(m);sprite.position.set(x,y,z);sprite.scale.set(w,h,1);scene.add(sprite);return sprite
 }
 const shade=get('ao',()=>new T.MeshBasicMaterial({map:glow,color:0x020812,opacity:.97,transparent:true,depthWrite:false}));
 const plane=get('plane',()=>new T.PlaneGeometry());
 const shadow=(x,y,z,w,d,p)=>put(plane,shade,x,y+.018,z,w,d,1,-PI/2,0,0,p);
 const leafMat=[0x496328,0x758438,0x98ad4a,0x7daa57,0xa9b75b,0x9da233].map((c,j)=>{
   const m=keep(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.64,color:c,alphaTest:.43,map:paint('leaf'+j,96,192,(g,w,h)=>{
    for(let k=0;k<13;k++){
      const t=k/13,y=185-13*k,dx=4+Math.sin(Math.PI*t)**.7*38;
      for(const s of [-1,1]){
       g.beginPath();g.moveTo(48,y-14);g.quadraticCurveTo(48+s*dx*.4,y-12,48+dx*s,y-30);g.quadraticCurveTo(48+dx*s*.67,y-7,48,y);g.fillStyle=s>0?'#9fb09a':'#e1ebc7';g.fill();
       g.strokeStyle='#ffffed66';g.beginPath();g.moveTo(48,y-6);g.lineTo(48+dx*s*.85,y-26);g.stroke()
      }
    }
    g.fillStyle='#adaf95';g.fillRect(47,5,3,187)
   })}));return m
 });
 const frond=get('fern',()=>{
   const g=new T.PlaneGeometry(1,1,4,10),pos=g.attributes.position;
   for(let n=0;n<pos.count;n++){
     const t=pos.getY(n)+.5;
     pos.setXYZ(n,pos.getX(n),.81*t+.2*S(PI*t),.84*t*t-.27*pos.getX(n)**2)
   }
   g.computeVertexNormals();return g
 });
 function plant(x,y,z,r,seed,drop=false){
   const count=deep?33:20;
   for(let n=0;n<count;n++){
    const a=n*2.4+seed,l=r*(.3+.8*hash(seed+n*2.718)),b=drop?-1:1;
    const X=x+C(a)*l*.48,Z=z+S(a)*l*.37,Y=y+b*l*.55;
    put(frond,leafMat[n%6],x+C(a)*.22*r,y,z+S(a)*.28*r,r*.38,l,l,.39*hash(n*seed),a,.28*S(a));
    if(n%5===1)for(let k=0;k<5;k++)orb(n%3?0xf7f5f1:0xf4d57e,X+.04*S(k*1.257),Y+b*l*.26,Z+.04*C(k*1.257),.052,.046,.094,0,k*1.257)
   }
   if(!drop)shadow(x,y,z,r*2.1,r*1.7)
 }
 function vines(x,y,z,r,n=7){
  for(let j=0;j<n;j++){
    const d=r*(.29+.83*hash(j+33*z)),b=x+(j-n/2)*.21;
    cyl(0x2c4836,b,y-d*.5,z,.021,d,.021);
    for(let m=0;m<d*7;m++){
     const a=b+S(m*.78+j)*.088;put(frond,leafMat[(m+j)%6],a,y-m*.146,z+.08*C(m),.264,.369,.24,PI-.48,m,-.62*S(m+j))
    }
  }
 }
 function girder(x,y,z,h,s=1){
  box(shell,x,y+h/2,z,.29*s,h,.26*s);
  for(let d of [-1,1])box(iron,x+d*.14*s,y+h/2,z,.05*s,h,.47*s);
  for(let j=0;j<h;j+=1.7){
   box(frame,x,y+j+.19,z,.45*s,.21,.52*s);
   for(let d of [-1,1])orb(brass,x+d*.15*s,y+j+.19,z+.267*s,.054,.054,.043)
  }
  box(stone,x,y+.18,z,.68*s,.36,.71*s);shadow(x,y,z,2.4*s,1.9*s)
 }
 function lantern(x,y,z,on=true){
   cyl(dark,x,y+1.6,z,.079,3.2,.079);cyl(shell,x,y+.43,z,.18,.86,.18);cyl(brass,x,y+.84,z,.205,.058,.205);
   cyl(dark,x,y+3.27,z,.53,.14,.53);orb(on?lamp(warm):steel,x,y+3.1,z,.29,.31,.29);
   if(on)halo(warm,x,y+3.05,z,1.44);
   shadow(x,y,z,.96,.71)
 }
 function seat(x,y,z){
   for(let k=0;k<5;k++)box(iron,x,y+.51,z-.21+k*.105,2.1,.06,.093);
   for(let k=0;k<3;k++)box(iron,x,y+.67+k*.117,z-.245,2.1,.098,.054);
   for(const s of [-1,1]){
    box(dark,x+s*.86,y+.49,z-.21,.072,.97,.085);box(dark,x+s*.86,y+.236,z+.18,.072,.47,.085);
    box(brass,x+s*.86,y+.64,z,.058,.077,.55)
   }
   shadow(x,y,z,3.4,1.22)
 }
 function machine(x,y,z,lit,type=0){
   box(shell,x,y+.61,z,1,1.21,.73);box(iron,x,y+1.23,z,1.08,.075,.8);
   box(painted(0x647074,1),x,y+.39,z+.369,.78,.5,.032);
   box(dark,x,y+.92,z+.386,.8,.35,.092);
   box(lit?sign(['在线  /  07','接收  11.7','名单  271'][type],0xa9ffe4):sign('无 信 号',0xff997a),x,y+.936,z+.441,.675,.229,.014);
   for(let k=0;k<4;k++)orb(k===0?lamp(lit?0x87fbed:0xff3623):brass,x-.27+.18*k,y+.714,z+.408,.048,.061,.081);
   if(type===1){
     cyl(metal(0x868883),x,y+1.77,z,.036,1.17,.036);ring(brass,x,y+2.1,z,.31,.02);
     for(let l=0;l<3;l++)box(metal(0xbdbaa9),x,y+1.67+.2*l,z,.88-l*.14,.027,.06)
   }
   if(type===2)for(let j=0;j<3;j++)box(j===1?iron:stone,x-.04*j,y+1.33+.11*j,z,.74,.108,.52,0,.1*j);
   if(lit)halo(0x58fff6,x,y+.94,z+.5,1,.55,.48);
   shadow(x,y,z,2.14,1.72)
 }
 function wheel(x,y,z,r,teeth=16,active=false){
   const oldFrame=localBay;let g=null;
   if(active&&spin.length<2){
     g=new T.Group();g.position.set(x,y,z);scene.add(g);
     if(localBay){g.applyMatrix4(localBay);g.rotation.reorder('YXZ')}
     spin.push(g)
   }else localBay=(oldFrame?.clone()||new T.Matrix4()).multiply(new T.Matrix4().makeTranslation(x,y,z));
   ring(iron,0,0,0,r,.095*r,2*PI,g);ring(brass,0,0,.03,r*.74,.03*r,2*PI,g);
   cyl(metal(0xa27646),0,0,0,.43*r,.24*r,.43*r,PI/2,0,0,g);
   for(let j=0;j<teeth;j++){
    const a=j*PI*2/teeth;
    box(iron,S(a)*r,C(a)*r,0,.15*r,.32*r,.13*r,0,0,-a,g);
    if(j%3===0)box(shell,S(a)*r*.5,C(a)*r*.5,0,.103*r,.86*r,.089*r,0,0,-a,g)
   }
   localBay=oldFrame;
 }
 function arch(x,y,z,r,h,greenery){
  for(const s of [-1,1]){
   girder(x+s*r,y,z,h,1.02);
   if(greenery)vines(x+s*(r-.6),y+h+r*.35,z,r*.86);
   box(iron,x+s*(r-.41),y+h-.22,z,.125,1.74,.18,0,0,-s*.61)
  }
  ring(shell,x,y+h,z,r,.188,PI);ring(iron,x,y+h,z+.12,r-.27,.045,PI);
  for(let i=0;i<15;i++){
    const a=i*PI/14;box(frame,x+C(a)*r,y+h+S(a)*r,z,.33,.38,.45,0,0,a)
  }
 }

 function railCar(x,y,z,n){
   box(iron,x,y+.57,z,6.13,.58,1.8);box(shell,x,y+1.78,z,6.07,2.14,1.87);
   box(frame,x,y+2.98,z,6.22,.21,2.04);box(painted(0xcab486),x,y+2.41,z+.94,6.02,.21,.027);
   for(let j=-3;j<=3;j++){
     const u=x+j*.8;
     if(j===1){
       box(dark,u,y+1.56,z+.961,.706,2.04,.042);box(iron,u,y+1.49,z+.994,.63,1.92,.05);
       box(0x1e2e34,u,y+1.97,z+1.03,.46,.57,.03);box(brass,u+.19,y+1.28,z+1.05,.164,.041,.064)
     }else{
       box(dark,u,y+1.98,z+.981,.716,.816,.082);
       box((n+j)%3?0x283f47:lamp(0xeac694),u,y+1.98,z+1.04,.608,.655,.018);
       box(steel,u,y+2.11,z+1.063,.623,.048,.023)
     }
     box(iron,u,y+2.77,z+.91,.06,.091,.117)
   }
   for(const s of [-1,1]){
    for(let b=0;b<2;b++)cyl(dark,x+s*(1.64+b*.63),y+.37,z+.69,.65,.46,.65,PI/2);
    for(let j=0;j<3;j++)box(steel,x+3.064*s,y+1.77,z-.38+j*.38,.097,.73,.33)
   }
   for(let j=-3;j<=3;j++){
    const u=x+j*.8;
    box(steel,u,y+1.64,z+1.05,.73,.063,.124);
    box(metal(0x472f25),u-.374,y+1.58,z+.98,.022,1.91,.024);
    box(iron,u,y+2.61,z+.98,.6,.052,.05);
    for(let k=0;k<4;k++)box(metal(0x362f29),u-.24+k*.135,y+2.75,z+.98,.099,.042,.041);
    if(j!==1)box(steel,u,y+1.94,z+1.063,.028,.623,.034);
    if(j===-3||j===2)box(painted(0x52432c,1),u,y+1.14,z+1.008,.66,.36,.094)
   }
   for(let j=0;j<2;j++)box(iron,x,y+.38+j*.196,z+1.06,6.09,.075,.12);
   box(painted(0x645d4b,1),x+1.3,y+3.21,z,1.8,.42,1.21);
   for(let j=0;j<3;j++)box(steel,x-2.1+j*.33,y+3.1,z,.16,.37,1.83);
   box(sign('07  /  夜行'),x-1.35,y+1.22,z+1.04,1,.239,.074);shadow(x,y,z,8.3,3.94)
 }
 function panelWall(x,y,z,k){
   if(id===7||id===3||id===0){railCar(x,y,z,k);return}
   if(id===11||id===4||id===2){
    box(shell,x,y+2,z,5.6,4,.52);
    for(let j=-1;j<=1;j++){cyl(iron,x+j*2,y+2,z+.49,.32,4,.32);for(let b=0;b<3;b++)cyl(brass,x+j*2,y+.5+1.33*b,z+.49,.44,.093,.44)}
    wheel(x,y+2,z+.76,1.54,24,true);
    wheel(x+1.78,y+.87,z+.71,.6,12);
    return
   }
   if(id===6){
    box(shell,x,y+2.37,z,5.9,4.68,.32);
    for(let i=-4;i<=4;i++)for(let j=0;j<6;j++){
     const v=x+i*.6,h=y+.65+.614*j;
     box(iron,v,h,z+.25,.565,.59,.19);box(brass,v,h+.12,z+.36,.25,.07,.035);box(dark,v,h-.014,z+.36,.146,.038,.064)
    }
    return
   }
   if(id===8||id===9||id===10){
    for(let j=-1;j<=1;j++){
     const p=x+1.63*j;
     box(stone,p,y+.37,z,1.56,.75,.94);cyl(shell,p,y+2.87,z,.321,4.84,.321);
     for(let n=0;n<4;n++)cyl(iron,p,y+1+n*1.31,z,.41,.139,.41);
     if(id===9){for(let q=0;q<5;q++)cyl(metal(0xb49d72),p+.176*q,y+2,z+.07,.154,1.22+.55*q,.154)}
     else plant(p,y+.76,z+.4,1+hash(p),j)
    }
    vines(x,y+4.81,z+.22,3.3,13);return
   }
   box(shell,x,y+2,z,5.85,4,.33);
   for(let j=-3;j<=3;j++){
    box(j%2?0x2c4556:0x425b68,x+j*.72,y+1.39,z+.19,.688,2.65,.08);
    box(brass,x+j*.72,y+1.4,z+.27,.703,.04,.05)
   }
   box(iron,x,y+2.92,z+.33,6,.16,.84);box(lamp(warm),x,y+2.91,z+.79,5.91,.07,.07);
   box(sign(id===5?'急 诊   +   急 救':'衡   /   NIGHT',warm),x,y+3.49,z+.22,3.27,.77,.12)
 }
 const result=effect13(id),lit=result.power,regionName=names13[id];
 const activeColor=lit?0x9efeea:0xff955f;
 const main=new T.DirectionalLight(warm,wet?1.66:2.19);main.position.set(-4,10,-7);
 const fill=new T.DirectionalLight(0xfff1da,1.57);fill.position.set(6,7,6);scene.add(main,fill,new T.HemisphereLight(sky,wet?0x516884:0x98938e,wet?1.36:1.57));
 scene.fog=new T.FogExp2(sky,deep?.016:rail?.023:.017);
 let barriers,reflection,mirror,floor,foot;
 if(deep&&result.code===0){
   // Relief work leaves a permanent installation at both ends of each route.
   if(result.pair===0)railCar(-1,-.01,-28.68,3);
   if(result.pair===1)for(let k=0;k<5;k++){cyl(iron,4.81,.45,1-k*5,.5,.9,.5);wheel(4.81,1.07,1-k*5,.47,12,true)}
   if(result.pair===2)for(let j=0;j<6;j++)seat(j%2?4:-4,0,-17-Math.floor(j/2)*2.4);
   if(result.pair===3)for(let s of [-1,1])for(let n=0;n<29;n++){let x=s*4.89,z=5-n;plant(x,0,z,.93,n);for(let k=0;k<4;k++)orb(0xf9cf75,x+k*.11,.81+hash(k*n)*.31,z,.086,.49,.085,.18,.35,.1)}
   if(result.pair===4)for(let s of [-1,1])wheel(2*s,3.6,-29.1,1.7,27,true);
   if(result.pair===5)for(let s of [-1,1]){
     box(frame,4*s,.68,-18,1,.089,2);box(stone,4*s,.78,-18,1,.18,2);
     box(lamp(0xeb4634),4*s,1.05,-18,.21,.074,.98);box(lamp(0xeb4634),4*s,1.052,-18,.77,.078,.21);
     for(let j of [-1,1])for(let k of [-1,1])cyl(dark,4*s+j*.41,.3,-18+k*.83,.081,.66,.081)
   }
 }
 // A complete near, middle and far set for the field and the Old Line.
 if(!deep){
  scene.background=new T.Color(sky);
  const masonry=painted(new T.Color(steel).lerp(new T.Color(sky),.17).getHex(),2);
  const paving=painted(wet?0x303f50:id===6?0x634e3e:0x59605a,2);
  for(let row=0;row<3;row++)for(let k=-10;k<=10;k++){
   const v=hash(id*171+row*53+k*7),x=k*6.2+row*2,z=-30-row*15-v*4,y=7+v*23;
   box(row===2?iron:masonry,x,y/2-3,z,5.4,y,5.3);
   box(steel,x,y-3,z,4,.56,3.5);
   if(row>1)continue;
   for(let a=-1;a<=1;a++)for(let f=0;f<y-3;f+=2.35){
    const lit=hash(x*31+a*9+f*11)>.73;
    box(lit?lamp(warm):dark,x+a*1.57,f,z+2.69,1.08,.64,.11)
   }
   if(v>.42)cyl(iron,x,y-1,z,.09,5,.09)
  }
  box(steel,0,-.32,-23,82,.51,5);
  for(let k=-5;k<=5;k++){
   const x=k*6.32;
   if(rail||id===0||id===3||id===5)railCar(x,rail?-1.15:0,rail?-11:-22,k+5);
   else panelWall(x,0,-22,k+5);
   if(k%2===0){girder(x,0,-19,7.4);box(iron,x,6.24,-19,12.75,.26,.36)}
  }
  if(!rail){
   box(dark,0,-.14,-13,44,.215,32);
   for(let a=-9;a<=9;a++)for(let j=0;j<12;j++){
    const x=a*2.12,z=.4-j*2.12;
    box((a+j)%5?paving:frame,x,-.068,z,2.102,.121,2.102)
   }
   for(const side of [-1,1]){
    for(let k=0;k<4;k++){
     const z=-5.6-k*4.27,x=side*(7.4+k*1.45);
     girder(x,0,z,7.1,.92);
     localBay=new T.Matrix4().makeRotationY(-side*PI/2).setPosition(x+side*1.05,0,z);
     panelWall(0,0,0,k);localBay=null;
     if(green){plant(x-side*.84,0,z,2.15,k);vines(x,6.3,z,3.7)}
     box(iron,0,6.5,z,Math.abs(x)*2,.29,.38);
     box(lamp(warm),x*.6,6.28,z,2.56,.062,.079);
     if(k%2)lantern(x*.68,0,z,lit)
    }
    for(let j=0;j<15;j++){
     box(iron,side*2.6,.005,-2-j*1.45,.099,.024,1.37);
     box(lamp(j%4?warm:activeColor),side*2.73,.009,-2-j*1.45,.024,.022,.76)
    }
   }
   box(sign(regionName+'  /  '+pad(id+1),warm),0,4.37,-13.3,5,1.16,.27);
   for(const side of [-1,1])cyl(iron,side*1.54,5.47,-13.3,.04,2.07,.04);
   if(id===0||id===4)arch(0,0,-17,5.3,2.76,id===0);
   if(id===5)for(let side of [-1,1]){
    box(shell,side*3.71,1.62,-15,1.09,2.85,.46);
    for(const angle of [0,PI/2])box(lamp(0xfa4743),side*3.71,2.12,-14.73,.68,.18,.08,0,0,angle)
   }
   if(id===3)for(let side of [-1,1]){
    for(let n=0;n<4;n++)cyl(iron,side*(3.5+n*.27),2.6,-17,.19,4.1+n*.52,.19);
    ring(brass,side*3.86,2.44,-16.66,.82,.13);
    tube([[side*4,5,-17],[side*2,3.88,-17],[0,4.37,-17]],.037,iron)
   }
   if(id===3||id===5)for(let k=-2;k<=2;k++)seat(k*3,0,-16);
   if(wet)for(let k=0;k<6;k++){
    const l=keep(new T.PointLight(k%2?0xff4a58:0x49ccef,6,6));
    l.position.set((k%2?1:-1)*3.74,1.15,-5-Math.floor(k/2)*5);scene.add(l)
   }
  }else{
   // A loaded train needs a continuous bed and piers across the channel.
   box(shell,0,-1.42,-11,86,.51,3.48);
   for(const side of [-1,1])box(iron,0,-1.15,-11+side*.73,86,.12,.23);
   for(let n=-7;n<=7;n++){
    box(masonry,n*5,-4,-11,1.35,5.2,2.35);
    box(iron,n*5,-1.98,-11,3.82,.69,2.87);
    if(id===8||id===10){plant(n*5,-1.19,-9.51,1.5,n);vines(n*5,-1.28,-9.31,2.33)}
    if(id===9)for(let k=0;k<4;k++)cyl(brass,n*5+k*.32,-3.28,-9.5,.17,3.85,.17);
    if(id===11)wheel(n*5,-3.42,-9.28,1.23,12,true)
   }
   box(masonry,0,-6.39,-8,96,.34,41);
   for(let k=-7;k<=7;k++){
    const x=k*4.35;
    box(shell,x,-3.64,-5.6,.89,8,.87);
    box(lamp(k%3?warm:activeColor),x,-1.57,-5.12,.43,.13,.11);
    box(steel,x,5.61,-6,4.38,.27,.38);
    if(green)vines(x,5.6,-5.8,4,9)
   }
  }
 }
 if(!deep&&!rail){
   const [horizon,eye]=stageLens[id];
   const p=(u,v)=>[(u-.5)*1.77778*eye/(v-horizon),-eye*.86/(v-horizon)];
   for(let s of [-1,1]){
     const [x,z]=p(.5+s*.317,.733);
     if(id!==2&&id!==6)lantern(x,0,z,lit||s===1);
     else girder(x,0,z,6,.83);
     const [a,b]=p(.5+s*.36,.867);
     if(green||id===3)for(let k=0;k<4;k++)plant(a+.24*s*k,0,b-.39*k,.65+hash(k+id)*.78,k);
     else if(id===5||id===1)for(let j=0;j<4;j++){cyl(steel,a, .4,b-j*.57,.153,.8,.153);cyl(warm,a,.68,b-j*.57,.17,.083,.17)}
     else seat(a,0,b);
     const [u,v]=p(.5+s*.31,.612);
     girder(u,0,v,8,1.27);
     if(green)vines(u,6.8,v,3.9,14);
     tube([[u,5.84,v],[x,4.61,z],[a,4.5,b]],.023,dark)
   }
   const [X,Z]=p(id%2?.736:.266,.692);
   machine(X,0,Z,lit,id%3);
   box(sign(regionName,activeColor),X,1.43,Z-.13,1.09,.246,.1);
   if(id%3===1){cyl(dark,X-.43,1.52,Z-.19,.044,.61,.044);cyl(dark,X+.43,1.52,Z-.19,.044,.61,.044)}
   if(id===0||id===3||id===6)seat(p(.742,.658)[0],0,p(.742,.658)[1]);
   if(id===4||id===2){const [a,b]=p(.786,.641);wheel(a,1.69,b,.86,18,lit);cyl(iron,a,1.4,b-.33,.31,2.8,.31)}
   if(id===1||id===5)for(let j=-4;j<=4;j++){
     const [a,b]=p(.5+.048*j,.763);box(0x979687,a,0,b,.31,.013,1.53)
   }
   if(lit){
    const [a,b]=p(.485,.612);for(let j=-3;j<=3;j++){
     orb(lamp(activeColor),a+j*.48,.03,b,.097,.053,.097);halo(activeColor,a+j*.48,.03,b,.43,.25)
    }
   }
 }else if(!deep){
   // Old Line. Both sides of the break are at their actual platform heights.
   const step=railStops[id-7].step/.19;
   for(let s of [-1,1]){
     const y=s<0?0:step,start=s<0?-15:(landing-.5)*30,end=s<0?(ledge-.5)*30:15,len=end-start,x=(end+start)*.5;

     for(let j=0;j<2;j++){
       box(iron,x,y-.13,-.91-j*.31,len,.21,.22);
       box(frame,x,y+.011,-.91-j*.31,len,.045,.081)
     }
     for(let j=0;j<len;j+=.55)box(steel,start+j+.04,y-.04,-1.06,.21,.13,1.01);
     box(shell,x,y-.43,1.02,len,.76,.24);
     box(iron,x,y-.15,1.04,len,.08,.29);
     for(let j=0;j<len-.5;j+=1.35){
       const p=start+j+.3;cyl(steel,p,y+.51,-1.39,.069,1.04,.069);
       box(lamp(j%2<.61?warm:sky),p,y-.17,1.202,.29,.057,.014)
     }
     for(let h of [.4,.95])box(steel,x,y+h,-1.39,len,.056,.06);
     const xx=s<0?end-.35:start+.35;
     machine(xx,y,-1.18,lit,1);
     for(let q=0;q<3;q++){
      const u=xx+s*(2.15+q*4.2);girder(u,y,-2.56,6.71,.88);
      if(green){plant(u,y,-1.7,1,q);vines(u,4.7+y,-2.36,2.6)}
      if(id===11)wheel(u+1.84,y+2.41,-3.15,.96,18,lit);
      if(id===7&&q===1)railCar(u,y,-3.51,q);
      if(id===9)for(let j=0;j<6;j++)cyl(brass,u-.16*j,y+1.7,-2.78,.126,2+j*.35,.126);
      if(id===10)ring(iron,u,y+2.8,-2.48,1.68,.083,PI);
      if(q===1)box(sign(regionName,activeColor),u,y+3.09,-2.21,2,.48,.11)
     }
   }
   for(let k=-14;k<14;k+=4)tube([[k,4.6,-2.56],[k+2,4.27,-2.56],[k+4,4.6,-2.56]],.021,dark)
 }else{
   // Four bays, an inspection gate, alternating side structures and an axial view over the skyline.
   for(let j=0;j<=6;j++){
     const z=7-j*6;
     if(id!==1&&id!==5&&id!==7)arch(0,.01,z,6.61,4.26,green&&j%2===0);
     for(const s of [-1,1]){
      if(wet||id===7)girder(s*6.63,0,z,7.2);
      if(j>0){
       localBay=new T.Matrix4().makeRotationY(-s*PI/2).setPosition(7.68*s,0,z+2.98);
       panelWall(0,0,0,j);localBay=null
      }
      if(j>0&&j%2===0)lantern(s*5.73,0,z,lit||s===-1);
      if(j<6){
       box(steel,s*6.65,4.37,z-3,.248,.25,6.01);
       box(iron,s*6.19,.049,z-3,.86,.13,6);
       box(lamp(s>0?activeColor:warm),s*5.64,.023,z-3,.046,.026,5.92)
      }
      if(green||id===3)for(let n=0;n<4;n++)plant(s*(5.6+n*.23),.14,z+n*.71,1.04+hash(j*n+s)*.78,n+s*j);
      if(j>0&&j<6&&j%2===1)seat(s*4.79,0,z);
      if(j<5)tube([[s*6.62,4.1,z],[s*6.24,3.5,z-3],[s*6.62,4.1,z-6]],.028,dark)
     }
     if(j>0&&j%2===0){
       box(shell,0,5.45,z,13.21,.25,.4);
       for(let s of [-1,1])cyl(brass,s,4.91,z,.04,1.11,.04);
       box(sign(regionName+'　0'+j,lit?0xa6f9e8:warm),0,4.34,z,3.24,.754,.127)
     }
   }
   // Longitudinal rails and individually spaced sleepers.
   for(let k=-2;k<3;k++){
     if(rail){box(iron,k*1.44,.04,-10,.086,.08,42);box(frame,k*1.44,.095,-10,.051,.046,42)}
   }
   if(rail)for(let j=0;j<66;j++)box(steel,0,.011,10-j*.636,6.51,.034,.204);
   for(let j=0;j<3;j++){
    const [x,z]=points13(id)[j];machine(x,0,z,lit||j===1,j);
    if(j===0)lantern(x-.7,0,z-.5,true);
    if(j===2)box(sign('转 运  /  07',warm),x,1.92,z,2.11,.49,.08)
   }
   barriers=new T.Group();scene.add(barriers);if(links13().fuses[id]===3&&(!guided15(id)||found15(id))&&(links13().pos[id]?.[1]??8)<-10)barriers.position.y=6.35;
   for(let j=-5;j<=5;j++){
     box(shell,j*1.1,1.18,-12.6,1.1,2.32,.19,0,0,0,barriers);
     box(j%2===0?brass:dark,j*1.1,.8,-12.48,1.06,.34,.09,0,0,0,barriers)
   }
   box(sign('未 校 准　 /　 13'),0,1.65,-12.4,3.14,.64,.096,0,0,0,barriers);
   if(id===4||id===11)wheel(4.2,2.28,-25.4,1.88,24,lit);
   for(let s of [-1,1]){
     for(let k=0;k<2;k++){
      const light=new T.PointLight(s<0?warm:activeColor,lit?19:8,10);light.position.set(4.2*s,2.8,-k*15-1);scene.add(light)
     }
   }
 }

 let drops;
 if(deep){
   foot=shadow(0,.01,0,1.75,1.46,scene);
   for(const [x,z] of points13(id).slice(3))shadow(x,0,z,1.69,1.3);
   const crew=member13(id);
   if(crew>=0){
     const [x,z]=crewSpot13(id),out=rescueResult13(crew),c=parseInt(rescue13[crew].color.slice(1),16);
     shadow(x,.018,z,1.32,.83);
     const side=x<0?-1:1;
     for(const q of [-1,1]){
      box(dark,x+side*.95+q*.26,.36,z-.32,.12,.72,.43);
      box(lamp(c),x+side*.95+q*.26,.5,z-.10,.059,.24,.02)
     }
     box(steel,x+side*.95,.77,z-.32,.8,.18,.66);
     box(sign(['应急通联','引　路','收　讯','充　能','远程问询'][out+1],c),x+side*.95,.965,z-.26,.84,.23,.08,-.18);
     // The gear stays on its charging rack so the lowered hands never clip through it.
     const rack=x+side*1.63,base=z-.48;
     shadow(rack,0,base,.78,.59);
     if(crew===0){
       for(const hand of [-1,1]){
         const cx=rack+.174*hand;
         box(0x762833,cx,.92,base,.14,1.78,.102,0,0,-.096*hand);
         box(0xdb473a,cx+hand*.044,1.17,base+.038,.12,1.43,.078,0,0,-.096*hand);
         box(dark,cx,.69,base+.096,.089,1.16,.064,0,0,-.096*hand);
         for(let j=0;j<5;j++)box(j===3?lamp(c):brass,cx+hand*(j-2)*.022,.51+j*.234,base+.134,.119,.039,.034);
         cyl(steel,cx+hand*.081,1.54,base+.127,.065,.24,.065);
       }
       box(dark,rack,.19,base,.52,.27,.34)
     }else if(crew===1){
       const ox=rack-side*.1;
       box(dark,ox,.89,base,.32,1.73,.24,0,0,-side*.11);
       for(let j=0;j<9;j++)box(j%4?steel:brass,ox+side*(j-4)*.019,.23+j*.167,base+.13,.273,.051,.034,0,0,-side*.11);
       for(const s of [-1,1])box(steel,ox+side*.08+s*.088,1.93,base,.038,.58,.041,0,0,-s*.31);
       tube([[ox,1.36,base+.14],[ox-side*.16,.64,base+.29],[ox-side*.4,.34,base+.28],[x+side*.96,.68,z]],.014,0xc74932)
     }else if(crew===2){
       box(0xe6b52a,rack,1.21,base,.162,2.4,.08);
       for(let j=0;j<21;j++)box(j%5?dark:lamp(c),rack+.023,.17+j*.102,base+.049,j%5?.071:.14,.018,.014);
       box(0x24489e,rack,1.42,base,.235,.106,.157);
       box(0x273346,rack,2.43,base,.195,.12,.143)
     }else{
       for(const s of [-1,1]){
         const ox=rack+s*.137;
         cyl(0xb8d4db,ox,.62,base,.249,1.09,.249);
         for(const yy of [.27,1,1.15])cyl(yy===1?0xd43f28:steel,ox,yy,base,.255,.064,.255);
         cyl(brass,ox,1.26,base,.092,.22,.092);
         ring(0xa92a2b,ox,1.37,base+.065,.083,.017);
         tube([[ox,1.25,base],[ox+s*.19,1.19,base+.07],[ox+s*.24,.83,base+.07],[ox,.94,base+.06]],.018,dark)
       }
     }
     if(out===0){
       for(let i=0;i<22;i++)for(const s of [-1,1]){
         box(lamp(c),s*1.38,.048,1-i*.95,.08,.025,.61)
       }
     }
     if(out>0){
      cyl(steel,x+side*.95,1.29,z-.51,.13,.91,.13);
      for(let i=0;i<out;i++)cyl(lamp(c),x+side*.95,1.71+i*.109,z-.51,.14,.077,.14)
     }
   }
   // Individual bay landmarks, mechanically linked to the two witnesses.
   if(id===0||id===8){
    for(let j=0;j<7;j++){
     const z=6-5*j;
     vines(-4.4,6.7,z,3.84,11);vines(4.55,6.11,z,3.65,9);
     if(j%2===1)for(let k=-6;k<=6;k++){
      const x=.68*k,h=4.9+.039*x*x;
      cyl(brass,x,h+.47,z,.021,.94,.021);orb(lamp(0xfde4ac),x,h,z,.139,.224,.139);
      if(k%3===0)halo(0xffefb0,x,h,z,.94)
     }
    }
   }
   if(id===1||id===5){
    // Suspended signal arms and instrument bays.
    for(let j=0;j<5;j++){
     const z=4-j*7;
     for(let side of [-1,1]){
      box(metal(0x687485),side*4.36,4.12,z,4.89,.127,.153);
      box(shell,side*2.96,3.86,z,1.35,.48,.28);
      for(let l=-1;l<=1;l++)orb(l===(lit?1:-1)?lamp(activeColor):dark,side*2.96+l*.41,3.87,z+.158,.334,.334,.153);
      halo(activeColor,side*2.96+(lit?.41:-.41),3.87,z+.248,1.11);
      box(sign(id===5?'转运　+　04':'03:17　 避难',activeColor),side*5.16,3.67,z,2.22,.53,.106);
      if(id===5)for(const sign of [-1,1])box(lamp(warm),side*5.65,2.68,z,sign<0?.71:.21,sign<0?.21:.71,.141)
     }
    }
    for(let j=0;j<13;j++)box(painted(0xbad1de,2),j*.726-4.36,.028,1.92,.482,.023,2.36)
   }
   if(id===3||id===7){
     for(let j=0;j<4;j++){
       const z=2-8*j;
       tube([[-6.4,5.72,z],[0,4.08,z],[6.4,5.72,z]],.024,metal(0x5e5244));
       for(let k=-10;k<=10;k++){
        const x=k*.59,y=4.03+.037*x*x;
        orb(lamp(0xffdf99),x,y,z,.119,.189,.119);halo(0xffb665,x,y,z,.59)
       }
     }
   }
   if(id===4||id===6||id===2){
     for(const side of [-1,1]){
       for(let j=0;j<3;j++){
        const x=side*(5.56-.4*j);
        cyl(j%2?frame:iron,x,4.88,-9,.33,39,.33,PI/2);
        for(let k=0;k<7;k++)cyl(brass,x,4.88,8-k*6,.41,.092,.41,PI/2)
       }
       for(let j=0;j<6;j++){
        const z=4-j*5.46;
        if(id===6)for(let n=0;n<6;n++)box(n%2?shell:painted(0xab8456),side*(5.6+.43*(n%2)),.22+Math.floor(n/2)*.45,z+hash(n)*.7,.68,.43,.62,0,.03*n);
        else {cyl(iron,side*5.86,2.39,z,.38,4.76,.38);wheel(side*5.86,1.42,z+.31,.47,12)}
       }
     }
   }
   if(id===9){
    for(const side of [-1,1])for(let j=0;j<5;j++){
     const z=5-j*7.34;box(painted(0x823042,2),side*4.72,4.43,z,.96,4.74,.078);
     for(let k of [-1,1])box(brass,side*4.72+k*.38,4.43,z+.048,.037,4.74,.052);
     ring(brass,side*4.72,3.06,z+.087,.29,.019);
     box(brass,side*4.72,3.06,z+.094,.037,1.4,.023);seat(side*4.49,0,z);
    }
   }
   if(id===10)for(const side of [-1,1])for(let j=0;j<16;j++){
    const z=6-2*j;plant(side*4.98,1.18,z,2.67,j);cyl(iron,side*4.98,.63,z,.81,1.24,.81)
   }
   if(id===11){
    for(let j=0;j<4;j++){
     const z=5-9*j;
     ring(brass,0,5.81,z,1.48,.084);ring(iron,0,5.81,z,1.67,.21);
     for(let l=0;l<24;l++){const a=l*PI/12;box(brass,S(a)*1.31,5.81+C(a)*1.31,z,.039,.22,.09,0,0,-a)}
     box(lamp(warm),.36,6.19,z+.031,.05,1.19,.06,0,0,-.75);box(brass,-.25,5.61,z,.05,.73,.06,0,0,-.96);
    }
   }
   if(result.code===3){
     const [ax,az]=points13(id)[3];machine(ax,0,az,false,1);
     box(sign('留 声　/　断 联',0xf1977a),ax,1.47,az+.1,1.29,.33,.05)
   }
   // Distant districts sit in world space. Sky tint is independent of the orbit.
   scene.background=new T.Color(sky);
   const far=new T.Color(steel).lerp(new T.Color(sky),.08).getHex();
   for(let layer=0;layer<3;layer++){
    for(let n=-9;n<=9;n++){
     const seed=id*813+layer*67+n*17;
     const x=n*6.9+hash(seed)*3,z=-48-layer*16-hash(seed+2)*9;
     const h=(5+hash(seed+1)*24)*(n===0?.47:1)+layer*5;
     const wall=layer===2?iron:metal(far);
     box(wall,x,h*.5-2,z,6,h+4,6.5);
     box(shell,x,h-.28,z,6.28,.55,6.8);
     box(steel,x,h+.75,z,2.1,1.5,2.1);
     if(n%3===0)cyl(brass,x,h+2,z,.082,6,.082);
     if(layer<2)for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/2.1);b++){
      box(hash(seed+a+b*9)>.72?lamp(warm):dark,x+1.58*(a-1),1.2+b*2.04,z+3.31,1.14,.79,.1)
     }
    }
   }
   // A broken elevated line, supports and railings. Distinct silhouettes for each pair.
   for(let n=-5;n<=5;n++){
    const x=6*n;
    box(stone,x,2,-37,.92,11,1.46);box(iron,x,6.8,-37,6.05,.71,3.1);
    box(frame,x,8,-35.55,6.01,.11,.12);
    for(let k=-2;k<=2;k++)box(steel,x+k*1.2,7.56,-35.55,.07,.92,.08);
    if((rail||id===0)&&n>=-3&&n<1)railCar(x,7.17,-37,n+5);
    if(id===1||id===5||id===8)cyl(steel,x,3,-32,.69,10,.69);
    if(green&&n%2===0)plant(x,7.24,-35,3.3,n+6)
   }
   if([2,6,9,11].includes(id)){
    ring(iron,0,13,-41,6,.39);ring(brass,0,13,-41,5.5,.16);
    for(let i=0;i<24;i++){const a=i*PI/12;box(lamp(warm),5*S(a),13+5*C(a),-40,.16,.64,.16,0,0,-a)}
   }
   // Terminal window, maintenance deck and a gantry behind the witness.
   for(let m=-8;m<=8;m++){
    const x=m*1.42,alt=Math.abs(m)%3===0;
    box(shell,x,2.86,-29.62,alt?.19:.069,5.72,.22);
    if(alt){
     box(brass,x,1.25,-29.36,.063,2.55,.071);
     box(iron,x+.62,4.85,-29.56,1.57,.059,.12,0,0,.62)
    }
    box(lamp(activeColor),x,.54,-29.36,1.3,.023,.025)
   }
   for(const y of [.14,.69,1.02,3.84,5.08])box(iron,0,y,-29.57,22,.082,.16);
   for(let i=0;i<6;i++){
    const x=(i-3)*2.8;
    if(green)vines(x,4.98,-29.15,3.4,9);
    else {
      box(frame,x,2.9,-29.25,.041,1.97,.066);
      orb(lamp(warm),x,1.92,-29.25,.23,.36,.23);halo(warm,x,1.92,-29.14,.71)
    }
   }
   box(shell,0,.17,-29.54,24,.36,.7);
   // Runway lights and three-dimensional floor guides.
   for(const side of [-1,1])for(let n=0;n<18;n++){
    const z=7.2-n*2;
    box(frame,side*2.71,.021,z,.14,.035,1.84);
    box(lamp(n%4===0?warm:activeColor),side*2.71,.046,z,.08,.022,.38)
   }
   const guide15=new T.Group();scene.add(guide15);
   for(const k of [-1,1])box(lamp(0xffdf9e),k*.09,0,0,.232,.034,.05,0,0,k*.53,guide15);
   scene.userData.guide15=guide15;
   mirror=new T.PerspectiveCamera();reflection=keep(new T.WebGLRenderTarget(720,406));
   const surface=keep(new T.ShaderMaterial({
    uniforms:{rt:{value:reflection.texture},clock:{value:0},weather:{value:wet?1:0},base:{value:new T.Color(steel)},sun:{value:new T.Color(warm)}},
    vertexShader:`varying vec3 p;varying vec4 q;
     void main(){p=(modelMatrix*vec4(position,1.)).xyz;q=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=q;}`,
    fragmentShader:`varying vec3 p;varying vec4 q;uniform float clock,weather;uniform vec3 base,sun;uniform sampler2D rt,mask17;uniform float moss17,gain17;
     float rnd(vec2 v){return fract(sin(dot(v,vec2(98.03,76.1)))*7231.96);}
     float field(vec2 x){vec2 i=floor(x),f=smoothstep(vec2(0),vec2(1),fract(x));return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y);}
     void main(){
      vec2 v=p.xz; vec2 tile=v/vec2(1.5,1.);
      vec2 seam=smoothstep(vec2(0.),fwidth(tile)*1.8,abs(fract(tile+.5)-.5));
      float n=field(v*.87)*.52+field(v*6.)*.28+field(v*27.)*.2;
      float f=fract(rnd(floor(v*1.7))+clock*.82);
      float d=length(fract(v*1.7)-.5)-f*.55;
      vec3 layers17=texture2D(mask17,v/16.+.5/256.).rgb;
      float wet17=smoothstep(.48,.77,layers17.g+.22*weather+.12*(.5-layers17.r));
      float drops=gain17*wet17*weather*sin(85.*d)*(1.-smoothstep(0.,.085,abs(d)))*(1.-f);
      vec2 uv=q.xy/q.w*vec2(.5,-.5)+.5;
      uv.y+=.037*(n-.48)+.008*drops;
      vec3 r=texture2D(rt,uv).rgb*.5;
      for(int j=-1;j<2;j+=2)r+=texture2D(rt,uv+vec2(.002,.006)*float(j)).rgb*.25;
      float fres=1.-max(dot(normalize(cameraPosition-p),vec3(0,1,0)),0.);
      float rough=smoothstep(.31,.74,n);
      float bars=smoothstep(.34,.4,abs(fract(v.y*.33+.1*v.x)-.5));
      float lightmix=smoothstep(.44,.64,field(v*.62)+.09*field(v*6.))*(1.-bars*.73);
      vec3 color=mix(.013+base*.33,base*1.5,n)+sun*lightmix*(.13-.09*weather);
      float patina=moss17*smoothstep(.51,.8,layers17.b*.63+n*.37)*smoothstep(1.54,4.3,abs(v.x));
      color=mix(color,vec3(.09,.13,.051)*(.36+n),patina*.82);
      color*=1.-.25*wet17;
      vec3 high17=texture2D(mask17,v/16.+vec2(.007,0.)).rgb;
      color+=.055*(high17.r-layers17.r);
      float reflectance=mix(.048+.14*fres,.36+.54*fres,wet17)*(1.-.4*rough);
      color=mix(color,r,reflectance)+.038*drops;
      color*=.51+.49*min(seam.x,seam.y);color+=rnd(floor(132.*v))*.023;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
     }`
   }));
   floor=new T.Mesh(plane,surface);floor.scale.set(46,93,1);floor.rotation.x=-PI/2;floor.position.z=-16;scene.add(floor);
   const pos=new Float32Array((wet?2600:640)*3);
   for(let j=0;j<pos.length;j+=3){pos[j]=16*hash(j)-8;pos[j+1]=8*hash(j+1);pos[j+2]=43*hash(j+2)-31}
   const pg=keep(new T.BufferGeometry());pg.setAttribute('position',new T.BufferAttribute(pos,3));
   drops=new T.Points(pg,keep(new T.PointsMaterial({map:glow,color:wet?0xbfecff:0xffe6ad,transparent:true,opacity:.84,size:wet?.065:.098,depthWrite:false,blending:T.AdditiveBlending})));scene.add(drops)
 }
 for(const [geo,m,list] of batches.values()){
   const o=keep(new T.InstancedMesh(geo,m,list.length));list.forEach((a,i)=>o.setMatrixAt(i,a));scene.add(o)
 }
 const air17=deep?field17({T,id,scene,camera,main,floor,leafMat,drops,keep,hash,wet,green,warm,sky,glow}):null;
 let last=-5;
 const look17=new T.Vector3(),overview18=new T.OrthographicCamera(-1,1,1,-1,.1,120);
 function reflect17(r,t){
   if(t>=last&&t-last<1/20)return;
   last=t;mirror.copy(camera);mirror.position.y*=-1;
   camera.getWorldDirection(look17);look17.y*=-1;
   mirror.lookAt(look17.add(mirror.position));
   const bg=scene.background,prev=r.getRenderTarget();
   scene.background=new T.Color(sky).multiplyScalar(.38);
   try{floor.visible=false;r.setRenderTarget(reflection);r.render(scene,mirror)}
   finally{r.setRenderTarget(prev);floor.visible=true;scene.background=bg}
 }
 function cinema17(r,t,p){
   air17.update(t,p);floor.material.uniforms.clock.value=state.fx&&!gentleMotion()?t:0;
   if(camera.getWorldDirection(look17).y<-.1)reflect17(r,t);
   air17.draw(r,t)
 }
 function render(r,t,p=null){
   const ratio=r.domElement.width/r.domElement.height;
   if(deep){
     const {x,z,look,camX,camZ}=p;
     foot.position.set(x,.058,z);
     // One pivot for both aim and eye. Limit orbit near walls, keep the lens fixed.
     const intro=motionEase(p.intro||0);
     const gap=5.82+Math.max(0,1-ratio)*2.34-1.31*look+intro*1.7;
     const eyeX=clamp(camX-gap*S(p.angle),-5.1,5.1);
     const dx=camX-eyeX,dz=Math.sqrt(Math.max(.1,gap*gap-dx*dx));
     const focus=1.04+.12*look+.44*intro;
     const focusX=camX+dx*.25,focusZ=camZ-dz*.25;
     camera.position.set(eyeX,2.31+.47*Math.max(0,1-ratio)-.34*look+intro*1.05,camZ+dz);
     camera.aspect=ratio;camera.fov=clamp(41+Math.max(0,1-ratio)*11,38,48);
     camera.lookAt(focusX,focus,focusZ);camera.updateProjectionMatrix();camera.updateMatrixWorld();
     const marker=scene.userData.guide15;
     marker.visible=!!p.destination;
     if(marker.visible){
       const [mx,mz]=p.destination;
       marker.position.set(mx,2.37+(gentleMotion()?0:.085*S(t*3.4)),mz)
     }
     barriers.position.y+=(p.unlocked?6.35-barriers.position.y:-barriers.position.y)*p.blend;
     barriers.visible=barriers.position.y<5.52;
     air17.update(t,p);
     floor.material.uniforms.clock.value=state.fx&&!gentleMotion()?t:0;
     reflect17(r,t)
   }else{
     // Principal point and horizon exactly follow the existing field cameras.
     let fx,cx,cy;
     if(rail){
       const k=railFrame.w/30,d=5.59/railFrame.zoom;
       fx=d*k;cx=railX(track.pan);cy=railY(.1)-1.81*k;
       camera.position.set((track.pan-.5)*30,1.81,d);
       camera.rotation.set(0,0,0)
     }else{
       const pan=clamp((hero.x-.5)*1.96,-.84,.84),dz=(hero.y-.82)*1.69;
       fx=cam.focal;
       const k=groundScale(hero.y);
       cx=cam.l+cam.w*.5+pan*k;cy=cam.t+cam.horizon*cam.h;
       camera.position.set(pan,cam.eyeHeight,dz);
       camera.rotation.set(0,0,0)
     }
     camera.fov=Math.atan(.5*H/fx)*360/PI;camera.aspect=W/H;camera.updateProjectionMatrix();
     camera.projectionMatrix.elements[8]=1-2*cx/W;camera.projectionMatrix.elements[9]=2*cy/H-1;
     camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
   }
   spin.forEach((o,j)=>o.rotation.z=(state.fx?t:0)*(j%2?.21:-.18));
   if(deep)air17.draw(r,t);
   else if(!rail&&high()){
    const k=cam.h*.115,ox=cam.l+cam.w*.5,oy=cam.t+cam.h*.54;
    const v=overview18;
    v.left=-ox/k;v.right=(W-ox)/k;v.top=oy/k;v.bottom=(oy-H)/k;
    v.position.set(0,21,10);v.lookAt(0,0,-8.2);v.updateProjectionMatrix();r.render(scene,v)
   }else r.render(scene,camera)
 }
 return {scene,camera,render,cinema17,dispose(){for(const a of trash)a.dispose();trash.clear()},batches:batches.size}
}
let baseRenderer13,place13=null,placeKey13='',stamp13=-9,renew13=false;
function clear13(){
 place13?.dispose();place13=null;placeKey13='';stamp13=-9
}
function scenery13(t,id){
 if(!rig)return;
 try{
  if(!baseRenderer13){
    baseRenderer13=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    baseRenderer13.setClearColor(0,0)
  }
  const r=baseRenderer13,d=Math.min(1.25,dpr,1520/W,986/H);
  const key=effect13(id).key;
  if(key!==placeKey13){clear13();place13=buildDistrict13(id,false);placeKey13=key}
  const w=Math.round(W*d),h=Math.round(H*d);
  if(r.domElement.width!==w||r.domElement.height!==h){r.setSize(w,h,false);stamp13=-5}
  const moving=id<7?hero.moving>.005:Math.abs(track.v)>.001||track.flight;
  if(moving||t-stamp13>.057||t<stamp13||firstDraw){
    place13.render(r,t);stamp13=t
  }
  ctx.drawImage(r.domElement,0,0,W,H)
 }catch(e){
  clear13();if(!renew13){console.error('District renderer',e);renew13=true}
 }
}
