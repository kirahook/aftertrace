'use strict';
const world=$('world'),ctx=world.getContext('2d',{alpha:false}),img={};
const cam={w:0,h:0,l:0,t:0}, TAU=2*Math.PI, ease=v=>(v=clamp(v,0,1),v*v*(3-2*v));
let W=0,H=0,dpr=1,rig=null,epoch=0,viewScale=1,firstDraw=true;
let lastRigFrame=-1;
// Positions are saved in the shared walkable plane. The overhead plate has its
// own vertical projection and inverse so switching cameras keeps the same route.
const high=()=>state.camera===2;
const projection=y=>high()?.245+(y-.56)*1.76:y;
const unproject=y=>high()?.56+(y-.245)/1.76:y;
const X=x=>cam.l+x*cam.w;
const floorX=px=>(px-cam.l)/cam.w;
const rawY=y=>cam.t+y*cam.h,Y=y=>rawY(projection(y));
const sceneArt=()=>img[region().bg+(high()?'High':'')];
const anchor=p=>high()?[p.x,p.y]:[p.ax??p.x,p.ay??p.y];
const sparkleSeeds=Array.from({length:460},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
const shade=document.createElement('canvas');shade.width=shade.height=160;
{
 let c=shade.getContext('2d'),g=c.createRadialGradient(80,80,0,80,80,80);
 g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffff8c');g.addColorStop(.5,'#ffffff30');g.addColorStop(1,'#fff0');
 c.fillStyle=g;c.fillRect(0,0,160,160)
}
const tintCache=new Map();
function glow(x,y,rx,ry,color,a){
 if(!tintCache.has(color)){
  let s=document.createElement('canvas');s.width=s.height=160;let g=s.getContext('2d');
  g.drawImage(shade,0,0);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,160,160);
  tintCache.set(color,s)
 }
 ctx.globalAlpha=clamp(a,0,1);ctx.drawImage(tintCache.get(color),x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=1;
}
function resize(){
 W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1,2600/W);
 world.width=Math.round(W*dpr);world.height=Math.round(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingQuality='high';
 viewScale=clamp(Math.min(W/1420,H/830),.74,1.5);
 initCompass();resetCamera();
}
// A level pinhole camera per location. The source image is already a perspective
// projection. Keep its verticals and rails straight with one crop, even at full zoom.
// Values are the measured horizon (plate UV) and eye height in model metres.
const stageLens=[
 [.461,2.24],[.478,2.16],[.451,2.27],[.447,2.32],
 [.506,2.08],[.516,2.02],[.508,2.08]
];
const plateFocal=.86;  // focal length in units of the full plate height
function cameraGoal(){
 const far=ease((.796-hero.y)/(.796-region().limit));
 const edge=ease((Math.abs(hero.x-.5)-.15)/.26);
 // Don't pull away when walking towards the viewer. Lateral travel uses a
 // gentler zoom than an approach to the horizon.
 const amount=high()||!state.dolly?0:far+(1-far)*edge*.74;
 return {focusX:hero.x,focusY:hero.y,follow:state.camera===1?1:0,pan:(mouse.x-.5)*.012,tilt:(mouse.y-.5)*.009,amount}
}
function frameCamera(){
 const {focusX:fx,focusY:fy,amount,follow}=cam;
 const base=48-9*follow;
 const fov=base+amount*(2.4+1.2*follow);
 const lens=Math.tan(base*Math.PI/360)/Math.tan(fov*Math.PI/360);
 const zoom=high()?1:1/(2*plateFocal*Math.tan(fov*Math.PI/360));
 const w=Math.max(W,H*16/9)*zoom,h=w*9/16;
 const [horizon,eye]=stageLens[state.area];
 // The optical zoom and the dolly travel share the same tangent ratio.
 // Lower the eye as the camera moves in, keeping the projected feet on
 // the source floor. Never blend the character towards a fixed screen size.
 const eyeHeight=eye*Math.max(1,W/H/1.91,Math.min(1.17,.65*H/W));
 const py=projection(fy);
 const drift=high()?.40:mix(.281,.165,follow);
 const screenX=.5+drift*Math.tanh((fx-.5)*2.6)-cam.pan;
 const screenY=high()?.5+(py-.5)*.7: mix(.832,.811,follow)+(fy-.813)*mix(.82,.63,follow)-cam.tilt;
 let l=W*screenX-fx*w,t=H*screenY-py*h;
 // Bound the actual foot, not just the smoothed target. This also covers
 // wide windows and portrait screens during a sprint or direction change.
 l=clamp(l,W*.092-hero.x*w,W*.908-hero.x*w);
 t=clamp(t,H*.29-projection(hero.y)*h,H*.925-projection(hero.y)*h);
 l=clamp(l,W-w,0);t=clamp(t,H-h,0);
 Object.assign(cam,{l,t,w,h,horizon,eyeHeight,fov,lens,focal:plateFocal*h});
}
function drawPlate(){plate12(sceneArt(),cam.l,cam.t,cam.w,cam.h,state.area)}
function resetCamera(){
 Object.assign(cam,cameraGoal());frameCamera();firstDraw=true;
}
function updateCamera(dt){
 const g=cameraGoal(),track=1-Math.exp(-dt*8.8),zoom=1-Math.exp(-dt*4.8);
 for(const key of ['focusX','focusY','pan','tilt'])cam[key]=mix(cam[key],g[key],track);
 cam.amount=mix(cam.amount,g.amount,zoom);
 cam.follow=mix(cam.follow,g.follow,track);
 frameCamera();
}
// A metre at the character's depth. At a fixed position dollying keeps
// subject magnification constant. Walking away still reduces it naturally.
function groundScale(y){
 if(high())return cam.h*(.094+.093*(y-.56))/Math.max(1,W/H/2.2);
 return (y-cam.horizon)*cam.h/cam.eyeHeight
}
function fieldView(x,y){
 const k=groundScale(y);
 if(high())return {k,pitch:.857,eye:.94,side:0,depth:15};
 // Decentre the film gate for edge framing, limiting the obliqueness of
 // the view of the face while maintaining a level camera.
 const side=.22*Math.tanh((x-W*.5)/(.22*cam.focal));
 return {k,pitch:0,eye:cam.eyeHeight,side,depth:cam.focal/k}
}
function ellipse(x,y,w,h,color,line=1){
 ctx.beginPath();ctx.ellipse(x,y,Math.abs(w),Math.abs(h),0,0,TAU);
 ctx.strokeStyle=color;ctx.lineWidth=line;ctx.stroke()
}
function star(x,y,s,c,a){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;ctx.fillStyle=c;
 ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.13,-s*.14);ctx.lineTo(s*.78,0);ctx.lineTo(s*.13,s*.14);
 ctx.lineTo(0,s);ctx.lineTo(-s*.13,s*.14);ctx.lineTo(-s*.78,0);ctx.lineTo(-s*.13,-s*.14);ctx.fill();ctx.restore();
}
function puddles(t,z){
 if(!state.fx)return;
 const bg=sceneArt(),w=bg.width,h=bg.height;
 for(let i=0;i<110;i++){
  let [a,b,c,d]=sparkleSeeds[i],x=.03+a*.93,y=high()?.21+.79*b:.597+.405*b;
  if(z===0&&!(x<.34||x>.547&&x<.9&&Math.sin(x*21-y*8)<.68))continue;
  const f=(t*(.25+c*.32)+d)%1,amp=Math.sin(Math.PI*f);
  if(z!==2){
    const len=.012+.041*c;
    ctx.globalAlpha=.34*amp;
    ctx.drawImage(bg,x*w,y*h,w*len,1.65,X(x,y)+Math.sin(d*60+t*2.4)*3,high()?rawY(y):Y(y),cam.w*len,1.9);
    ctx.globalAlpha=1
  }
  if(z===1||i%26===0){
    ctx.globalAlpha=(z===1?.54:.19)*amp;
    const r=(4+20*b)*f;
    ellipse(X(x,y),high()?rawY(y):Y(y),r,r*(high()?.59:.22),'#e4f8ff',.88);
    ctx.globalAlpha=1;
  }
  if(z===0&&i%4===0){const m=Math.pow(amp,9);star(X(x,y),high()?rawY(y):Y(y),7*m,'#fffdd9',m*.93)}
 }
 for(const p of ripples){
   const f=t-p.t;ctx.globalAlpha=Math.max(0,(1-f)*.54);
   ellipse(X(p.x,p.y),Y(p.y),cam.w*.03*f,cam.h*.013*f,'#e4ffe8',1.25);
   if(f>.16)ellipse(X(p.x,p.y),Y(p.y),cam.w*.023*(f-.16),cam.h*.01*(f-.16),'#fff',1);
   ctx.globalAlpha=1;
 }
 ripples=ripples.filter(p=>t-p.t<1);
}
function atmosphere(t,z,over=false){
 if(!state.fx)return;
 ctx.save();ctx.globalCompositeOperation='screen';
 if(!over){
  if(z===0){
   glow(X(.338),rawY(.112),cam.h*.33,cam.h*.31,'#ffe298',.22+.068*Math.sin(t));
   for(let i=0;i<6;i++){
     ctx.save();ctx.translate(X(.31+i*.015),rawY(.049));ctx.rotate(-.448-i*.057+.013*Math.sin(.29*t+i));
     glow(0,cam.h*.28,cam.h*(.02+i*.006),cam.h*.49,'#fff3c4',.047+.024*Math.cos(t*.53+i));
     ctx.restore();
   }
  }else if(z===4){
    for(let i=0;i<7;i++){
     ctx.save();ctx.translate(X(.246+i*.014),rawY(-.03));ctx.rotate(-.443-i*.056+.009*Math.sin(t*.29+i));
     glow(0,cam.h*.4,cam.h*(.021+i*.005),cam.h*.56,'#fff2bf',.07+.032*Math.sin(t*.54+i));ctx.restore()
    }
    if(!high())glow(X(.871),rawY(.503),cam.h*.137,cam.h*.101,state.piped?'#6afdc2':'#ffac39',.51+.21*Math.sin(4*t));
  }else if(z===5){
    const a=.42+.17*Math.sin(t*3)-.37*Math.pow(Math.max(0,Math.cos(t*1.92)),59);
    glow(X(high()?.846:.913),rawY(high()?.132:.128),cam.w*.12,cam.h*.22,'#ff2e1e',a);
    glow(X(.798),rawY(.822),cam.w*.16,cam.h*.19,'#ff6034',a*.37);
    glow(X(.199),rawY(.376),cam.w*.25,cam.h*.19,'#42bcff',.15+.1*Math.sin(t*2))
  }else if(z===1){
    glow(X(.723),rawY(.19),cam.w*.17,cam.h*.18,'#2ecfff',.118+.056*Math.sin(t*2));
    glow(X(.256),rawY(.743),cam.w*.36,cam.h*.038,'#ff3c30',.07+.045*Math.cos(t*2));
  }else if(z===3){
    glow(X(high()?.792:.78),rawY(high()?.085:.447),cam.w*.048,cam.h*.068,'#ffb441',.5+.28*Math.sin(t*3.4));
    if(!high()){
     glow(X(.49),rawY(.419),cam.w*.145,cam.h*.19,'#ffbc5c',.31+Math.sin(t*.62)*.06);
     for(let j=0;j<92;j++){
       const [a,b,c]=sparkleSeeds[j],s=.52+.47*Math.sin(t*2.5+a*26);
       glow(X(.49+(a-.5)*(.082+.04*c)),rawY(.45+.115*b),5+c*9,1.5,'#ffeb93',s*.89)
     }
    }
  }else{
    const f=lampIntensity(t);
    glow(X(.925),rawY(.329),cam.w*.115,cam.h*.111,'#ffe8aa',f*.57);
    glow(X(.919),rawY(.455),cam.w*.052,cam.h*.086,'#7aff87',f*.71);
    glow(X(.921),rawY(.617),cam.w*.086,cam.h*.049,'#f7ca7b',f*.28);
  }
 }
 const raining=z===1||z===5;
 const size=raining?420:136;
 for(let i=over?Math.floor(.8*size):0;i<(over?size:Math.floor(.8*size));i++){
   let [a,b,c,d]=sparkleSeeds[i];
   if(raining){
     let y=(b+t*(c*.71+.71))%1.1-.052,x=((a+2-(y+.1)*.10-t*.054%1)%1)*W;
     y*=H;
     ctx.strokeStyle='rgba(179,222,255,'+(.074+.22*d)+')';ctx.lineWidth=over?1.1:.64;
     const l=(over?39:21)*(.33+c);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-l*.174,y+l);ctx.stroke();
   }else{
     const x=X((a+t*(.003+c*.005)+.026*Math.sin(d*t))%1),y=rawY((b+1-t*(.011+d*.008)%1+Math.sin(t*.8+a*7)*.017)%1);
     const q=(.55+.45*Math.sin(t*1.8+a*964))*(over?.81:.64);
     if(x<0||x>W||y<0||y>H)continue;
     const s=(over?1.9:1.3)*(.49+c);
     ctx.globalAlpha=q;ctx.fillStyle='#fffedf';ctx.beginPath();ctx.arc(x,y,s,0,TAU);ctx.fill();
     if(i%4===1)glow(x,y,s*6,s*6,'#fff2ad',q*.55)
   }
 }
 ctx.restore();
 if(z===0&&over){
  for(let i=0;i<17;i++){
    const [a,b,c,d]=sparkleSeeds[i+15],y=rawY((b+t*(.025+.023*d))%1),x=X((a+t*.015+.058*Math.sin(d+t*.68))%1);
    ctx.save();ctx.translate(x,y);ctx.rotate(5*Math.sin(i+t*.86));ctx.fillStyle=['#cbd354','#edf8ac','#8baf32'][i%3];
    ctx.globalAlpha=.52+.37*c;ctx.beginPath();ctx.ellipse(0,0,1.8+c*4,1.6*Math.abs(Math.cos(t*2+i)),0,0,TAU);ctx.fill();ctx.restore()
  }
 }
}
function lampIntensity(t){
 const v=mouse.x>.79&&mouse.y<.59&&mouse.y>.19?7:1;
 return .62+.31*Math.sin(t*4)+.15*Math.sin(t*11*v)+(v===7?.32*Math.sin(t*36):0);
}
function portal(t){
 const a=region();if(!a.portal||!has(0)||high())return;
 const [x,y,rx,ry]=a.portal,cx=X(x),cy=Y(y),w=rx*cam.w,h=ry*cam.h,s=state.area;
 const frame=img[s?'past2':'past1'];if(!frame)return;
 ctx.save();ctx.beginPath();ctx.ellipse(cx,cy,w,h,0,0,TAU);ctx.clip();
 ctx.globalAlpha=watched()?.61:.92;
 ctx.drawImage(frame,s?140:174,40,574,s?808:743,cx-w,cy-h,w*2,h*2);
 ctx.globalAlpha=.155;ctx.fillStyle='#0c4039';
 for(let l=-h+t*18%4;l<h;l+=4)ctx.fillRect(cx-w,cy+l,w*2,1.5);
 ctx.restore();
 ctx.save();ctx.globalCompositeOperation='screen';
 for(let i=0;i<3;i++){
   const v=i*3+Math.sin(t*2);
   ctx.globalAlpha=.85-.24*i;
   ellipse(cx,cy,w+v,h+v,i?'#52ffeb':'#fffece',2+i*2)
 }
 for(let i=0;i<38;i++){
   const u=TAU*i/38+t*.23,k=(i%3)*.02+.957;
   glow(cx+w*k*Math.cos(u),cy+h*k*Math.sin(u),8,10,'#71fcde',.6+.38*Math.sin(u*7+t*4))
 }
 ctx.restore();
}
function drawObjects(t){
 for(const p of points){
   if(p.kind==='supply'){cacheMark9(p);continue}
   if(p.kind==='oldLine'){
     const x=X(p.x),y=Y(p.y),s=clamp(groundScale(p.y)*.31,22,78),part=component(p.id);
     glow(x,y,s*.73,s*.2,'#101918',.83);
     if(part)ctx.drawImage(part,x-s*.6,y-s*.82,s*1.2,s*.94);
     else if(img.parts)ctx.drawImage(img.parts,p.id%5*250,Math.floor(p.id/5)*195,250,195,x-s*.6,y-s*.82,s*1.2,s*.94);
     glow(x,y-s*.33,s*.78,s*.72,'#73ffea',.24+.11*Math.sin(t*3));continue
   }
   if(p.kind!=='item'||gesture?.p===p&&gesture.elapsed>.655)continue;
   const x=X(p.x),y=Y(p.y),s=clamp(groundScale(p.y)*(high()?.27:.185),13*viewScale,52*viewScale);
   glow(x,y,s,s*.32,'#0b1114',.88);
   ctx.drawImage(img.objects,p.id%3*418,Math.floor(p.id/3)*418,418,418,x-s*.5,y-s*.76,s,s*.85);
   const c=p===target?'#ffce58':'#ddfffc',a=.7+.27*Math.sin(p.id+t*2.67);
   ctx.save();ctx.globalCompositeOperation='lighter';
   glow(x,y-s*.48,s*.79,s*.8,c,a*.71);
   glow(x,y-s*.78,s*.119,s*1.1,c,a*.84);
   star(x,y-s*.59,s*.378,'#fff',a);
   for(let i=0;i<6;i++){
     const f=(t*.5+i*.168)%1;
     glow(x+Math.sin(i*17+t)*s*.38,y-s*(.43+f*1.52),3,3,c,1-f)
   }
   ctx.restore()
 }
}
function actors(t){
 const x=X(hero.x),y=Y(hero.y),z=state.area;
 const view=fieldView(x,hero.y),{k,pitch}=view;
 const scan=ease((t-scanStart)*5)*ease((1.43-t+scanStart)*2);
 const light=z===4?.55+.74*Math.exp(-(((hero.x-.41)*7)**2)):z===2?.8+lampIntensity(t)*.33:z===0?.78+.22*Math.sin(hero.x*35+hero.y*15):1;
 if(rig&&(firstDraw||t-lastRigFrame>1/(hero.moving>.01||gesture||scan>.01?90:41))){
  const facing=hero.yaw-Math.atan(view.side)*Math.cos(hero.yaw)**2*hero.moving;
  rig.pose(t,hero.stride,hero.moving,facing,z,pitch,scan,light,0,fieldPose(),view);lastRigFrame=t;firstDraw=false
 }
 const unit=rig?.canvas||img.unit,drone=rig?.bot||img.drone;
 const row=(Math.round(hero.yaw*4/Math.PI)%8+8)%8;
 const col=(carried()?9:0)+(hero.moving<.34?0:1+Math.floor(hero.stride*4/Math.PI)%8);
 const topView=high()&&!rig&&unit.naturalHeight>2592;
 const frame=topView?162:324;
 const normal=[col*frame,row*frame+(topView?2592:0),frame,frame];
 const crop=rig?[0,0,rig.canvas.width,rig.canvas.height]:topView||carried()?normal:fallbackFrame(row,hero.stride,fieldPose(),normal);
 const anchorY=rig?rig.footOffset:topView?.94*Math.cos(.857)*15/(15+.94*Math.sin(.857)):.94;
 const size=k*2.64,top=-(1.32+anchorY)*k;
 ctx.save();ctx.translate(x,y);
 // Project silhouette onto the ground and mirror it in wet pavement.
 ctx.save();ctx.transform(1,0,0,high()?-.36:-.63,0,-1);ctx.globalAlpha=(z===1||z===5)?.47:.225;
 if(state.fx&&!high()&&z!==2){
   // Sample bands of the reflected silhouette along ripples on the water plane.
   const rows=34,step=size/rows;
   for(let i=0;i<rows;i++){
     const yy=top+i*step,dist=Math.max(0,-yy/k);
     const bend=dist*(1.5*Math.sin(i*51+t*3.4)+1.22*Math.sin(i*19+t*6.3));
     ctx.drawImage(unit,crop[0],crop[1]+i*crop[3]/rows,crop[2],crop[3]/rows,bend-size/2,yy,size,step+.45)
   }
 }else ctx.drawImage(unit,...crop,-size/2,top,size,size);
 ctx.restore();
 ctx.save();ctx.transform(1,.04,z===1?.3:-.71,-.51,0,-3);ctx.globalAlpha=z===1?.2:.45;
 ctx.filter='brightness(0.08) blur(1.1px)';ctx.drawImage(unit,...crop,-size/2,top,size,size);ctx.restore();
 glow(0,1,k*.58,k*(high()?.24:.137),'#081320',.75);
 if(rig){
   for(const foot of rig.soles){
     const contact=Math.exp(-foot.lift*9);
     glow(foot.x*k,foot.y*k,k*.209,k*(high()?.128:.067),'#020506',.88*contact)
   }
 }else glow(0,0,k*.298,k*.103,'#040908',.94);
 ctx.restore();
 // Slide the companion in an arc over the shoulder instead of teleporting
 // from one side to the other when the framing reaches the boundary.
 const assistant=Math.min(k,.39*W,.302*H);
 const crossStart=W*.654-.26*assistant,crossEnd=W*.826-.12*assistant;
 const angle=Math.PI*ease((x-crossStart)/(crossEnd-crossStart));
 const bx=clamp(x+Math.cos(angle)*assistant*(.83+.049*Math.cos(t*1.27)),.31*assistant+6,W-.31*assistant-6);
 const by=Math.max(.35*assistant+6,y-k*(1.559*Math.cos(pitch)+.083*Math.sin(t*2.56)+scan*.13+.69*Math.sin(angle)));
 const moss=$('moss'),bubble=moss.firstElementChild;
 moss.style.transform='translate('+Math.round(bx)+'px,'+Math.round(by)+'px)';
 const elapsed=t-arrival;
 const hint=!onShift()&&elapsed>(z===0?5:1.6)&&elapsed<(z===0?12:7.6)&&need().length===2&&!hero.dest&&t-scanStart>6&&W>660&&H>480;
 const hintShift=onShift()&&elapsed>1.2&&elapsed<7.3&&!hero.dest&&t-scanStart>6&&W>660&&H>480;
 bubble.hidden=!hint&&!hintShift;
 if(hintShift){bubble.textContent=z===4?(signed()?'登记台记得你的选择。':'林遥每天都走这条路。\n听，手轮还在响。'):(sent()?'调度记录已经送到海边。':'那把红伞……\n我在广场见过它。');bubble.style.left=clamp(25,117-bx,W-75-bx)+'px'}
 if(hint){
   const phrase=['凛，人类失联五十七年了。\n刚才，我收到了一段人声。','听，雨声底下有一段录音。','那台老终端还在耗电。'][z];
   if(bubble.textContent!==phrase)bubble.textContent=phrase;
   bubble.style.left=clamp(25,117-bx,W-75-bx)+'px';
 }
 glow(bx,y,assistant*.278,assistant*.05,'#192327',.42);
 glow(bx,by+assistant*.176,assistant*.094,assistant*.126,'#44fff8',.72);
 drawCompanion(drone,bx,by,.794*assistant,t,railLevel(),0);
 // Moss crosses behind the operator. Keep the silhouette in front even
 // when there isn't room above the head on an ultrawide display.
 ctx.drawImage(unit,...crop,x-size/2,y+top,size,size);
 if(gesture?.p.kind==='item'&&gesture.elapsed>.655){
  const p=gesture.p,u=ease((gesture.elapsed-.655)/.186),s=clamp(groundScale(p.y)*.185,13*viewScale,52*viewScale);
  const [gx,gy]=rig?rig.palm():[0,-.16-.6*(1-gather(gesture.elapsed/1.45))];
  const px=mix(X(p.x),x+k*gx,u),py=mix(Y(p.y)-s*.33,y+k*gy,u);
  const size=s*(1-u*.3);glow(px,py,s,s,'#ffe496',.6);
  ctx.drawImage(img.objects,p.id%3*418,Math.floor(p.id/3)*418,418,418,px-size*.5,py-size*.49,size,size)
 }
 const crown=y-k*1.88*Math.cos(pitch);
 $('corner').classList.toggle('clearView',x+k*.23>W-Math.min(.24*W,.35*H)&&crown<.35*H);
 $('sector').classList.toggle('clearView',x-k*.23<Math.min(.32*W,260)&&crown<.34*H);
 if(scan>0&&target){
   ctx.save();ctx.globalAlpha=.55*scan;ctx.strokeStyle='#9efff2';ctx.lineWidth=1;
   ctx.setLineDash([2,6]);ctx.beginPath();ctx.moveTo(bx,by+assistant*.2);ctx.lineTo(X(target.x,target.y),Y(target.y));ctx.stroke();ctx.restore();
 }
}
function scanWave(t){
 const s=(t-scanStart)/1.52;
 if(s>0&&s<1){
   let r=(1-(1-s)**2)*cam.w*.91;
   ctx.save();ctx.translate(X(hero.x,hero.y),Y(hero.y));ctx.scale(1,.485);ctx.globalCompositeOperation='screen';
   const grad=ctx.createRadialGradient(0,0,r*.64,0,0,r);
   grad.addColorStop(0,'#61fbea00');grad.addColorStop(.94,'#61fbea57');grad.addColorStop(1,'#d0fffbe6');
   ctx.globalAlpha=(1-s)*.82;ctx.fillStyle=grad;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.restore()
 }
 if(hero.dest){const a=hero.dest;ellipse(X(a.x,a.y),Y(a.y),14+Math.sin(6*t)*3,5,'#d8fff4',1.4)}
}
function paint(t,dt){
 updateCamera(dt);const z=state.area;
 drawPlate();scenery13(t,z);layers(t,z,hero.x-.5);
 puddles(t,z===5?1:z);portal(t);atmosphere(t,z);paintHall(t);drawObjects(t);scanWave(t);fieldTraces(t);actors(t);atmosphere(t,z,true);
 if(mode==='film')paintFilm();
 if(!mode){syncMarkers(t);if(t-epoch>.067){drawCompass();drawMap();epoch=t}}
}

// P5 generates a local survey plan. The large route map and HUD share its coordinates.
const charts=[];
function buildCharts(p){
 p.noCanvas();p.noLoop();
 for(let z=0;z<areas.length;z++){
  const g=p.createGraphics(720,440);g.pixelDensity(1);p.randomSeed(951+z);p.noiseSeed(72);
  g.background(['#26362f','#1a313e','#263135','#163846','#293b35','#182e42','#453427'][z]);
  g.noStroke();
  for(let x=0;x<720;x+=5)for(let y=0;y<440;y+=5){
   let u=p.noise(x*.024,y*.024);
   g.fill(109+u*47,142+u*44,96+z*24,9+u*55);g.rect(x,y,5,5)
  }
  const poly=(fill,stroke,weight,coords)=>{
   g.fill(fill);g.stroke(stroke);g.strokeWeight(weight);g.beginShape();for(let i=0;i<coords.length;i+=2)g.vertex(coords[i],coords[i+1]);g.endShape(p.CLOSE);
  };
  const edge='#c4c9b19c',reed='#909e88',stone='#708076',water='#23393e',wall='#222e30';
  if(z===0){
    poly(water,'#93b5a2',2,[0,125,184,125,228,177,235,255,185,360,215,440,0,440]);
    poly(water,edge,2,[505,160,720,120,720,440,476,440,490,373,533,351,501,287,440,235]);
    poly(stone,edge,3,[323,-20,482,0,387,192,459,248,451,316,364,348,426,460,207,459,281,324,235,252,327,152]);
    g.push();g.translate(453,104);g.noFill();g.stroke(edge);g.strokeWeight(19);g.circle(0,0,165);
    g.stroke(wall);g.strokeWeight(10);g.circle(0,0,165);g.strokeWeight(1);g.circle(0,0,198);g.pop();
    g.push();g.translate(75,70);g.rotate(.4);g.stroke(reed);g.strokeWeight(2);
    for(let i=0;i<4;i++){g.line(-50,i*14,206,i*14);g.fill(wall);g.rect(8+i*48,4,42,25)}
    g.pop();
    for(let i=0;i<64;i++){let a=p.random(720),b=p.random(440);if((a>270&&a<494)||b>345&&a<400)continue;g.stroke('#879c6c66');g.fill('#526846c7');g.circle(a,b,8+p.random(27))}
  }else if(z===3){
    poly('#807e6b',edge,2,[107,88,558,88,710,144,720,440,83,440]);
    g.stroke('#dcdcbc88');g.noFill();g.strokeWeight(2);
    for(let x=0;x<720;x+=18){g.line(x,70,x+10,70);g.line(x,83,x+10,83)}
    for(let x=40;x<153;x+=19)g.line(x,0,x-50,440);
    g.fill(wall);
    for(let y=0;y<450;y+=103)g.rect(83-y*.115,y,62,96,6);
    g.rect(281,94,64,20);g.rect(490,91,73,36);
    g.fill('#415b42');g.rect(598,129,115,221);g.line(598,129,713,350);g.line(598,350,713,129);
  }else{
    if(z===6){
     g.fill(stone);g.rect(76,85,570,347);g.stroke(edge);g.strokeWeight(5);
     for(let x of [62,616])for(let y=0;y<381;y+=52){g.fill(wall);g.rect(x,y,41,32)}
     g.noFill();for(const r of [42,75,97])g.circle(360,105,r);
     g.fill('#b14a32');for(const x of [99,591])g.rect(x,170,31,31)
    }else if(z===4){
     g.fill(stone);g.stroke(edge);g.rect(72,96,582,317,9);
     for(const x of [123,335,554]){g.strokeWeight(5);g.fill(wall);g.circle(x,62,154);g.noFill();g.circle(x,62,129)}
     g.strokeWeight(7);for(let y=220;y<420;y+=52)g.line(0,y,178,y);
     g.fill(water);g.rect(522,124,127,84)
    }else if(z===5){
     g.stroke(edge);g.fill(stone);g.rect(61,106,621,321);g.fill(wall);g.rect(219,0,501,166);
     for(let x=242;x<683;x+=67)g.rect(x,86,48,67);
     g.rect(41,45,113,132);g.strokeWeight(9);g.line(480,23,480,71);g.line(456,47,504,47)
    }else{
    g.push();g.translate(350,193);g.rotate(z===1?-.22:0);g.fill(stone);g.noStroke();
    g.rect(-91,-450,182,900);g.rect(-600,-54,1200,135);
    for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
     if(!i||!j)continue;g.stroke(edge);g.strokeWeight(2);g.fill(wall);let x=i*96-44+Math.sign(i)*58,y=j*84-36+Math.sign(j)*39;
     g.rect(x,y,86,73);g.strokeWeight(1);g.rect(x+8,y+8,58,51);
    }
    g.stroke('#e7ddbf99');g.strokeWeight(3);
    for(let k=0;k<16;k++){g.line(-81+k*11,-65,-81+k*11,-95);g.line(-81+k*11,99,-81+k*11,127)}
    g.pop()}
  }
  g.stroke('#fff3cb30');g.strokeWeight(1);
  for(let x=0;x<720;x+=44)g.line(x,0,x,440);for(let y=0;y<440;y+=44)g.line(0,y,720,y);
  charts.push(g.canvas);
 }
}
function loc(a){return [a.x*720,90+(a.y-.525)*707]}
function mappedSignals(z){
 if(z===state.area)return points;
 if(!allowed(z))return [];
 if(z===6)return routePoints();
 if(z>3)return sidePoints(z);
 if(z===3)return havenPoints(areas[z]);
 return items.filter(a=>a.zone===z&&!has(a.id))
}
function plot(c,z,miniature=false){
 const sc=miniature?1.31:1;
 c.drawImage(charts[z],0,0);c.lineJoin='round';
 const group=mappedSignals(z);
 if(z===state.area){
  const [x,y]=loc(hero),[tx,ty]=loc(target);
  c.strokeStyle='#ffdc87';c.lineWidth=2.95*sc;c.setLineDash([6*sc,9*sc]);c.beginPath();c.moveTo(x,y);c.lineTo((tx+x)*.5,y*.48+ty*.52+18);c.lineTo(tx,ty);c.stroke();c.setLineDash([]);
 }
 for(const a of group){
   const [x,y]=loc(a);c.save();c.translate(x,y);c.scale(sc,sc);
   c.shadowColor='#111';c.shadowBlur=6;
   c.lineWidth=2.4;
   if(a===target||a.kind==='exit'||a.kind==='gate'){
     c.rotate(Math.PI/4);c.fillStyle=a===target?'#ffce67':'#0d2427';c.strokeStyle=a===target?'#fff4be':'#dbfff8';
     c.fillRect(-8,-8,16,16);c.strokeRect(-8,-8,16,16);
     if(a===target){c.fillStyle='#9d621f';c.fillRect(-3,-3,6,6)}
   }else{
    c.fillStyle=a.kind==='extra'?'#acc6b8':'#fffdf0';c.beginPath();c.arc(0,0,a.kind==='extra'?4:6,0,TAU);c.fill();
   }
   c.restore()
 }
 if(z===state.area){
   const [x,y]=loc(hero);c.save();c.translate(x,y);
   c.scale(sc,sc);c.rotate(-hero.yaw);
   const g=c.createLinearGradient(0,0,0,-94);g.addColorStop(0,'#adfff995');g.addColorStop(1,'#80f7e800');
   c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(-60,-103);c.lineTo(60,-103);c.fill();
   c.fillStyle='#acfff3';c.strokeStyle='#174341';c.lineWidth=2;c.beginPath();c.moveTo(0,-22);c.lineTo(15,16);c.lineTo(0,9);c.lineTo(-15,16);c.closePath();c.stroke();c.fill();c.restore()
 }
}
function drawMap(){
 if(!charts.length)return;
 const c=$('minimap').getContext('2d'),[x,y]=loc(hero);
 c.save();c.clearRect(0,0,360,360);c.translate(180,180);
 c.save();c.beginPath();c.arc(0,0,153,0,TAU);c.clip();c.fillStyle='#172324';c.fillRect(-180,-180,360,360);
 c.save();c.scale(.76,.76);c.rotate(-.124);c.translate(-clamp(x,200,520),-clamp(y,198,242));plot(c,state.area,true);c.restore();
 let grad=c.createRadialGradient(0,0,97,0,0,158);grad.addColorStop(0,'#15211d00');grad.addColorStop(1,'#07141499');c.fillStyle=grad;c.fillRect(-160,-160,320,320);c.restore();
 for(let r of [152,164,176]){
   c.strokeStyle=r===164?'#fcfff3de':'#fcfff388';c.lineWidth=r===164?2.2:1.15;
   c.beginPath();c.arc(0,0,r,r===176?.15:-1.36,r===176?1.84:4.49);c.stroke();
 }
 for(let i=0;i<72;i++){
  c.rotate(TAU/72);if(i>68||i<2)continue;
  c.fillStyle=i%9===8?'#fffdea':'#ffffff99';c.fillRect(-1,154,2.4,i%9===8?17:6)
 }
 c.restore();
}
function initCompass(){
 $('compass').width=920;$('compass').height=105;
 $('minimap').width=$('minimap').height=360;
}
function drawCompass(){
 const c=$('compass').getContext('2d'),angle=-hero.yaw*180/Math.PI;
 c.clearRect(0,0,920,105);c.save();c.translate(460,0);c.textAlign='center';
 c.font='bold 23px Arial';c.fillStyle='#fffef1';c.shadowColor='#121d23';c.shadowBlur=7;
 for(let i=-110;i<=110;i++){
   const d=Math.round(angle/5)*5+i*5,x=(d-angle)*7.4;
   if(Math.abs(x)>458)continue;
   const a=((d%360)+360)%360;
   c.globalAlpha=clamp((448-Math.abs(x))/180,0,.92);
   if(a%45===0)c.fillText(['N','NE','E','SE','S','SW','W','NW'][a/45],x,42);
   else c.fillRect(x-1,28,2.1,a%15?7:14)
 }
 c.globalAlpha=.83;c.beginPath();c.moveTo(-7,57);c.lineTo(7,57);c.lineTo(0,65);c.fill();c.restore()
}
function playFilm(z,replay=false){
 if(waitForArt([z?'past2':'past1'],()=>playFilm(z,replay)))return;
 closeUI();dropInput();mode='film';hideToast();roll={z,t:0,replay,paused:false,reel:rig?reel18(z):null};music.cue('portal');
 $('stage').classList.add('watching');$('film').hidden=false;
 $('film').innerHTML='<div class="filmWhen">◉　'+areas[z].memo+'　 /　回溯记录 0'+(z+1)+'</div><div id="sub"></div><div class="filmButtons"><button data-cmd="pause" id="pause">暂停</button><button data-cmd="skip">跳过　⟫</button></div><div id="timeline"></div>';
}
function stopFilm(){
 music.hush17();roll.reel?.dispose();const {z,replay}=roll;roll=null;mode='';$('stage').classList.remove('watching');$('film').hidden=true;
 if(replay){openMenu('tree',z);return}
 record(z);showQuestion(z)
}
function paintFilm(){
 const {z,t}=roll,frame=img[z?'past2':'past1'],a=areas[z];
 const shot=t<6.8?0:t<12?1:2,f=shot===0?ease((t-1)/5.8):ease((t-6.8)/10.4);
 const [x,y,rx,ry]=a.portal,m=ease(t/1.76),w=Math.max(W,H*1.25)*(1.01+.1*f);
 const base=shot===0?0:z===0?795:884,end=shot===0?(z===0?788:876):1757,h=w*(end-base)/894;
 ctx.save();
 if(m<1){
   const cx=mix(X(high()?a.gate[0]:x),W/2,m),cy=mix(Y(high()?a.gate[1]:y),H/2,m);
   ctx.beginPath();ctx.ellipse(cx,cy,mix(rx*cam.w,W*.92,m**2),mix(ry*cam.h,H*1.2,m**2),0,0,TAU);
   ctx.lineWidth=9;ctx.strokeStyle='#fff4c2';ctx.shadowBlur=34;ctx.shadowColor='#88fff0';ctx.stroke();ctx.clip();ctx.shadowBlur=0;
 }
 const yBias=shot===0?.54-f*.09:z===0?.455-.15*f:.2+.13*f;
 if(roll.reel)roll.reel.draw(t,shot,a.lines[shot][1]);
 else ctx.drawImage(frame,0,base,894,end-base,(W-w)*(.5+.09*f),Math.min(0,(H-h)*yBias),w,h);
 atmosphere(t,z,true);
 let flare=Math.max(1-Math.abs(t-1.22)/.55,1-Math.abs(t-6.8)/.52,0);
 ctx.fillStyle='rgba(255,244,203,'+flare*.79+')';ctx.fillRect(0,0,W,H);
 ctx.restore();
 if(roll.shot!==shot){
  roll.shot=shot;const line=a.lines[shot];music.speak17(31,line[1],$('film'));$('sub').innerHTML='<b>'+line[0]+'</b>'+line[1];
 }
 $('timeline').style.width=(t/17.5*100)+'%';
}


