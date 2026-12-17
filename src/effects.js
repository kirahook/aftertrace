'use strict';
const gentleMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// The outgoing world stays on its own layer while the incoming camera is live.
let wipeId=0;
function passage(kind='station',cx=.5,cy=.52){
 const layer=$('crossing'),n=++wipeId;
 const prev=document.createElement('canvas');prev.width=world.width;prev.height=world.height;
 prev.getContext('2d').drawImage(world,0,0);
 layer.width=prev.width;layer.height=prev.height;layer.hidden=false;
 const g=layer.getContext('2d'),w=layer.width,h=layer.height,x=w*cx,y=h*cy;
 const radial=kind==='time',reduce=gentleMotion()||!state.fx,span=reduce?180:radial?820:980;
 const begin=performance.now();const maxR=Math.hypot(Math.max(x,w-x),Math.max(y,h-y));
 function step(ms){
  if(n!==wipeId)return;
  const u=clamp((ms-begin)/span,0,1),q=ease(u),r=maxR*q;
  g.clearRect(0,0,w,h);
  if(u===1){layer.hidden=true;return}
  g.save();
  if(radial&&!reduce){g.beginPath();g.rect(0,0,w,h);g.arc(x,y,r,0,TAU);g.clip('evenodd')}
  const s=reduce?1:1+.081*q;
  g.globalAlpha=1-(radial&&!reduce?q*q:q);
  g.drawImage(prev,x*(1-s),y*(1-s),w*s,h*s);g.restore();
  if(!reduce){
   const glow=radial?g.createRadialGradient(x,y,Math.max(0,r-h*.09),x,y,r+h*.09):g.createLinearGradient(w*(q-.55),0,w*(q+.55),0);
   glow.addColorStop(0,'#8afbeb00');glow.addColorStop(.45,'#9cffeb34');glow.addColorStop(.5,radial?'#e6fffec7':'#ffeacc6a');glow.addColorStop(1,'#aceaff00');
   g.save();g.globalAlpha=Math.sin(Math.PI*u);g.fillStyle=glow;g.fillRect(0,0,w,h);
   if(radial){g.strokeStyle='#ffffea';g.lineWidth=1.4*dpr;for(const mul of [1,.98,1.045]){g.beginPath();g.arc(x,y,r*mul,0,TAU);g.stroke()}}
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
