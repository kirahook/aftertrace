'use strict';
const gentleMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// The outgoing world stays on its own layer while the incoming camera is live.
let wipeId=0;
function passage(kind='station',cx=.5,cy=.52){
 trace12(kind==='station'?'fold':'cloud',cx,cy);
 const layer=$('crossing'),n=++wipeId;
 const prev=document.createElement('canvas');prev.width=world.width;prev.height=world.height;
 prev.getContext('2d').drawImage(world,0,0);
 layer.width=prev.width;layer.height=prev.height;layer.hidden=false;
 const g=layer.getContext('2d'),w=layer.width,h=layer.height,x=w*cx,y=h*cy;
 const radial=kind==='time',reduce=gentleMotion()||!state.fx,span=reduce?180:980;
 if(radial&&!reduce){drawPortalTravel(layer,prev,n,cx,cy);return}
 const begin=performance.now();
 function step(ms){
  if(n!==wipeId)return;
  const u=clamp((ms-begin)/span,0,1),q=ease(u);
  g.clearRect(0,0,w,h);
  if(u===1){layer.hidden=true;return}
  g.save();
  const s=reduce?1:1+.081*q;
  g.globalAlpha=1-q;
  g.drawImage(prev,x*(1-s),y*(1-s),w*s,h*s);g.restore();
  if(!reduce){
   const glow=g.createLinearGradient(w*(q-.55),0,w*(q+.55),0);
   glow.addColorStop(0,'#8afbeb00');glow.addColorStop(.45,'#9cffeb34');glow.addColorStop(.5,'#ffeacc6a');glow.addColorStop(1,'#aceaff00');
   g.save();g.globalAlpha=Math.sin(Math.PI*u);g.fillStyle=glow;g.fillRect(0,0,w,h);
   g.restore()
  }
  requestAnimationFrame(step)
 }
 step(begin)
}
// Albedo, haze, shaft source, optical density and foreground falloff.
const lightProfiles=[
 ['#ffefa8','#cbe3bf',.28,.55,.14],['#99dfff','#6a9ace',.63,.64,.15],['#ffeab4','#789595',.15,.43,.28],
 ['#ffc088','#fab999',.55,.42,.115],['#ffe486','#bdd8ad',.23,.70,.22],['#b6dfff','#8fa7bf',.77,.56,.22],['#ffba57','#e8b47d',.61,.52,.25],
 ['#fff1c4','#ccdbe3',.38,.44,.21],['#fffcc0','#96d9b8',.27,.72,.22],['#b7eaff','#a4bce2',.62,.78,.24],['#ffedce','#e0d7c0',.69,.51,.17],['#fcffc3','#b8d2c7',.4,.59,.235]
];
let vapour,weatherTick=-10,fogScene=-1;
function volumePass(){
 const canvas=document.createElement('canvas');canvas.width=320;canvas.height=172;
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,`#version 300 es
 void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}`);
 shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 uniform vec4 env;
 uniform vec3 sun;
 out vec4 color;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec2 n=vec2(0.,1.);
   return mix(mix(mix(hash(i),hash(i+n.yxx),f.x),mix(hash(i+n.xyx),hash(i+n.yyx),f.x),f.y),
    mix(mix(hash(i+n.xxy),hash(i+n.yxy),f.x),mix(hash(i+n.xyy),hash(i+n.yyy),f.x),f.y),f.z);
 }
 void main(){
  vec2 uv=gl_FragCoord.xy/vec2(320.,172.);float t=env.x;
  vec3 ray=normalize(vec3((uv.x-.5)*1.8,uv.y-.5,1.));float optical=0.,shaft=0.;
  float reach=1.0/max(.21, .58-uv.y);
  for(int i=0;i<8;i++){
    float z=(float(i)+.5)*reach*.125;
    vec3 p=ray*z+vec3(env.z,0.,0.);
    float den=noise(p*vec3(1.5,3.6,.85)+vec3(t*.049,env.w,t*.025));
    float cut=(uv.x-env.y+.31*(.9-uv.y)+p.z*.014);
    float band=exp(-18.*cut*cut)*(.24+.76*smoothstep(.3,.66,noise(vec3(cut*38.,env.w,p.z*.17+t*.025))));
    float cloud=den*den*exp(-abs(p.y+.17)*4.4);
    optical+=cloud*.16;shaft+=band*den*.26;
  }
  color=vec4(sun,min(.55,shaft*.42+optical*.87));
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;gl.useProgram(program);
 const e=gl.getUniformLocation(program,'env'),s=gl.getUniformLocation(program,'sun');
 return {canvas,render(t,light,x,pan,z){gl.uniform4f(e,t,x,pan,z*3.57);gl.uniform3f(s,...[1,3,5].map(i=>parseInt(light.slice(i,i+2),16)/255));gl.drawArrays(gl.TRIANGLES,0,3)}}
}
function layers(t,z,drift=0){
 if(!state.fx)return;
 const [sun,haze,x,density,edge]=lightProfiles[z];
 const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#0a141e33');g.addColorStop(.28,'#121c2400');g.addColorStop(.48,haze+'1d');g.addColorStop(.66,'#12243700');g.addColorStop(1,'rgba(3,12,22,'+edge+')');
 ctx.save();ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='screen';
 if(vapour===undefined){try{vapour=rig?volumePass():null}catch{vapour=null}}
 if(vapour){
  if(t<weatherTick||t-weatherTick>.083||fogScene!==z){weatherTick=t;fogScene=z;vapour.render(t,sun,x-.13*drift,drift*2,z)}
  ctx.globalAlpha=density;ctx.drawImage(vapour.canvas,0,0,W,H);ctx.globalAlpha=1
 }
 for(let i=0;i<6;i++){
  const q=(i*.253+t*.009+.87-drift*.23)%1.38;
  glow((q-.21)*W,H*(.54+.035*Math.sin(i*32+t*.37)),W*(.27+.09*Math.sin(i)),H*(.047+.026*Math.cos(t*.26+i)),haze,.089*density)
 }
 ctx.restore()
}

// Trail particles are stored in floor coordinates. They follow the scene camera
// when the player turns or changes focal length, rather than drifting with the HUD.
const traces={zone:-1,time:0,pool:[],next:0};
function fieldTraces(t){
 if(!state.fx||gentleMotion())return;
 const z=state.area,g=ctx,f=traces;
 if(f.zone!==z||t<f.time||t-f.time>.35){f.pool=[];f.next=t;f.zone=z}
 f.time=t;
 if(hero.moving>.14&&t>=f.next){
  f.next=t+.023;
  for(let j=0;j<(hero.run>.32?4:2);j++){
   const q=Math.random(),d=(q-.5)*.019;
   f.pool.push({x:hero.x+d,y:hero.y+.006*(Math.random()-.5),dx:d*2,dy:Math.random()*.02-.01,t,duration:.32+q*.69,seed:q})
  }
 }
 g.save();g.globalCompositeOperation='lighter';
 const tone=[0xa4efff,0x79c7fb,0xfed992,0x87ebfe,0x72fce9,0xadaeff,0xffde96][z];
 const tint='#'+tone.toString(16);
 f.pool=f.pool.filter(p=>{
   const u=(t-p.t)/p.duration;
   if(u>=1)return false;
   const k=groundScale(p.y),y=p.y+p.dy*u;
   const x=X(p.x+p.dx*u),py=Y(y)-k*(.03+u*(.064+p.seed*.21)+Math.sin(u*Math.PI)*.115);
   const r=Math.max(.54,k*.011)*(1-u*.63);
   g.fillStyle=tint;g.globalAlpha=(1-u)*.87;g.fillRect(x-r,py-r,r*2,r*2);
   glow(x,py,r*6,r*5,tint,.64*(1-u));return true
 });
 // The marked relic sheds a stream of gold sparks into the open hand.
 if(gesture?.tag==='pick'){
  const b=gesture.p,k=groundScale(hero.y),a=clamp((gesture.elapsed-.34)/.89,0,1);
  for(let j=0;j<79;j++){
   const [q,w,d]=sparkleSeeds[j+30],u=clamp((a-q*.47)*1.95,0,1),fade=Math.sin(u*Math.PI);
   if(!fade)continue;
   const dx=Math.cos(j*23+u*5)*k*.28*fade;
   const x=mix(X(b.x),X(hero.x),u)+dx;
   const y=mix(Y(b.y),Y(hero.y)-k*.8,u)-k*fade*(.12+d*.47);
   glow(x,y,3+6*w,4+8*w,'#ffce63',fade*.62);
   g.fillStyle='#fff3b6';g.globalAlpha=fade;g.fillRect(x-1,y-1,1+w*1.8,1+w*1.8)
  }
 }
 const u=(t-scanStart)/2.45;
 if(u>=0&&u<=1&&target){
  const ax=X(hero.x),ay=Y(hero.y)-groundScale(hero.y)*1.28,bx=X(target.x),by=Y(target.y)-12;
  const fade=Math.sin(Math.PI*u);
  for(let j=0;j<145;j++){
   const [q,w,h]=sparkleSeeds[j];
   const v=(q+u*1.32)%1,phase=TAU*(v*1.7-u*2+w*.17)+Math.PI*(j%2);
   const r=(17+16*h)*Math.sin(Math.PI*v);
   const x=mix(ax,bx,v)+Math.cos(phase)*r,y=mix(ay,by,v)+r*Math.sin(phase)-47*Math.sin(v*Math.PI);
   glow(x,y,6,6,tint,fade*.53);
   g.globalAlpha=fade;g.fillStyle=j%2?tint:'#ffedb1';g.fillRect(x,y,w*2+1,w*2+1)
  }
  for(const p of points){
   const x=X(p.x),y=Y(p.y);
   for(let j=0;j<30;j++){
    const angle=j*TAU/30+t*.71,r=14+12*(1-u);
    const xx=x+r*Math.cos(angle),yy=y+r*.32*Math.sin(angle);
    g.fillStyle=tint;g.globalAlpha=fade;g.fillRect(xx,yy,1.6,2+(j%5?0:6))
   }
  }
 }
 g.restore()
}
function moonOrbit(size,t){
 const color=state.tide.end?'#a7ffec':'#ffda8e',g=ctx;
 g.save();g.globalCompositeOperation='lighter';g.rotate(-.24+.17*Math.sin(t*.53));
 g.strokeStyle=color;g.globalAlpha=.79;
 for(let i=0;i<2;i++){
  const r=size*(.57+i*.046);
  g.beginPath();g.ellipse(0,0,r,r*.34,0,t*.34+i*3,t*.34+i*3+4.8);g.lineWidth=i?.62:1.23;g.stroke();
  const a=t*1.6+i*Math.PI,x=r*Math.cos(a),y=r*.34*Math.sin(a);
  glow(x,y,size*.25,size*.25,color,.82);star(x,y,size*.067,color,.89)
 }
 g.restore()
}
