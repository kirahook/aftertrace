'use strict';
const railFrame={w:1,left:0,zoom:1};
const railX=u=>railFrame.left+u*railFrame.w;
const railY=(u,lane=0)=>H*(.807+lane*.049+railFrame.rise-stop().step*clamp((u-ledge)/(landing-ledge),0,1));
function railCamera(dt){
 const f=railFrame,a=track;
 f.rise=a.flight&&!a.flight.jump?a.air*(.26+1.72*stop().step):0;
 const follow=mode==='teacher'?.32:a.x;
 a.pan=mix(a.pan,follow,1-Math.exp(-dt*6.85));
 const goal=mode==='teacher'?1.32:a.flight&&!a.flight.jump?.92:[1,1.16,.905][a.view];
 f.zoom=mix(f.zoom,goal,1-Math.exp(-dt*5.2));
 f.w=Math.max(H*5.7,W*2.85)*f.zoom;
 f.left=clamp(W*.454-a.pan*f.w,W-f.w,0);
 f.left=clamp(f.left,W*.105-a.x*f.w,W*.9-a.x*f.w);
 f.left=clamp(f.left,W-f.w,0)
}
function sceneFloor(t){
 const a=railX(ledge+.018),b=railX(landing-.018),l=railY(ledge),r=railY(landing),h=H*.094;
 const c=ctx;c.save();
 // An exposed service shaft with staggered side walls and distant lights.
 if(a<W&&b>0){
  const voidPaint=c.createLinearGradient(0,l-h,0,H);voidPaint.addColorStop(0,'#16252633');voidPaint.addColorStop(.28,'#1c3138ec');voidPaint.addColorStop(1,'#020812');
  c.fillStyle=voidPaint;c.beginPath();c.moveTo(a,l-h*.92);c.lineTo(b,r-h*.89);c.lineTo(b,H);c.lineTo(a,H);c.fill();
  for(let i=0;i<10;i++){
   let x=mix(a,b,.03+i*.105),y=mix(l,r,.03+i*.105);
   c.fillStyle='#15252bc5';c.fillRect(x,y-h*.14,h*.18,H-y+h*.14);c.fillStyle='#83918b77';c.fillRect(x,y-.014*H,2,H-y);
   if(i%3===1)glow(x,y+h*(.4+.22*Math.sin(i)),h*.18,h*.15,'#ff7043',.95)
  }
  for(let i=0;i<3;i++){
   c.strokeStyle='#0a151a';c.lineWidth=i+1;c.beginPath();c.moveTo(a,l+h*.1+i*7);c.quadraticCurveTo((a+b)/2,H*(.94+.09*i),b,r+h*.31+i*6);c.stroke()
  }
 }
 function deck(x,to,y,dir){
  if(to<0||x>W)return;
  const hi=stop().step&&dir<0;
  if(hi){
   const g=c.createLinearGradient(0,y-h*.94,0,y+h*.83);
   g.addColorStop(0,'#273637');g.addColorStop(.09,'#9da396');g.addColorStop(.17,'#6a7775');g.addColorStop(.88,'#344142');g.addColorStop(1,'#b1a78b');
   c.fillStyle=g;c.fillRect(x,y-h*.94,to-x,h*1.79);
   c.globalAlpha=.47;
   const src=img[stop().art];
   c.drawImage(src,0,src.height*.782,src.width,src.height*.183,x,y-h*.91,Math.max(H*2.8,to-x),h*1.71);
   c.globalAlpha=1;
   c.fillStyle='#ffd387ad';c.fillRect(x,y+h*.626,to-x,2);
   c.fillStyle='#10191f90';c.fillRect(x,y+h*.692,to-x,3);
   c.save();c.beginPath();c.rect(x,y-h*.88,to-x,h*1.7);c.clip();
   for(let i=0;i<64;i++){
    const px=x+i*h*.85;c.strokeStyle=i%4?'#23353299':'#b8ac8a82';c.lineWidth=i%4?1:2;c.beginPath();c.moveTo(px,y-h);c.lineTo(px+(px-W/2)*.107,y+h);c.stroke()
   }
   c.restore();
   c.fillStyle='#172329';c.fillRect(x,y+h*.84,to-x,H);
   for(let i=0;i<55;i++){const px=x+i*h*1.76;if(px>W)break;c.fillStyle='#334140';c.fillRect(px,y+h,1.61*h,h*.85);c.fillStyle='#111d22';c.fillRect(px+h*.08,y+h*1.06,1.43*h,h*.71);c.fillStyle='#a49062';c.fillRect(px+h*.29,y+h*1.2,h*.18,3)}
  }
  const end=dir>0?to:x;
  if(Math.abs(end-W/2)<W*.7){
   const e=end-dir*h*.8;
   c.fillStyle='#192624';c.fillRect(end-dir*h*.13,y-h,h*dir*.15,h*1.85);
   for(let i=0;i<8;i++){c.fillStyle=i%2?'#ebbd67':'#463c36';c.fillRect(e,y-h*.86+i*h*.194,dir*h*.28,h*.18)}
   c.strokeStyle='#192725';c.lineWidth=3;c.beginPath();c.moveTo(end,y-h);c.lineTo(end,y-h*1.72);c.stroke();
   glow(end,y-h*1.73,h*.276,h*.29,'#ffa641',.8+.15*Math.sin(4*t));
   c.fillStyle='#fff3bb';c.fillRect(end-3,y-h*1.73-3,6,6);
  }
 }
 deck(-1,a,l,1);deck(b,W+1,r,-1);
 if(a<W&&b>0){
  const s=railX(ledge),e=railX(landing);
  c.beginPath();c.moveTo(s,l);c.bezierCurveTo(s,H*.32,e,H*.32,e,r);c.setLineDash([3,7]);c.lineWidth=1.35;
  c.strokeStyle=railBook().answers[railBook().at]!=null?'#c9fff4cb':'#fffad94f';c.stroke();c.setLineDash([]);
  const f=track.flight;if(!railBook().rings.includes(railBook().at)){
   const x=(s+e)*.5,y=(l+r)*.5-H*.31,k=f&&!f.jump?.027:.017;
   glow(x,y,H*.064,H*.062,'#ffd682',.78);ellipse(x,y,H*k,H*k,'#fff6c6',1.3);
   star(x,y,H*.016,'#ffedb9',1)
  }
 }
 c.restore()
}
function oldLayer(t,phase){
 if(phase<.005)return;
 const c=ctx,j=railBook().at;
 c.save();c.globalAlpha=phase*.36;c.fillStyle=['#551e0c','#002d33','#111f53','#85461d','#163d39'][j];c.fillRect(0,0,W,H);
 c.globalCompositeOperation='screen';
 for(let i=0;i<28;i++){
  const seed=sparkleSeeds[i],x=railX(i/27),y=railY(i/27)-H*(.12+.065*seed[1]);
  if(x<-H*.11||x>W+.11*H)continue;
  c.globalAlpha=.24*phase;c.fillStyle=stop().light;c.fillRect(x,y-H*.17,H*.005,H*.16);
  glow(x,y-H*.17,H*.056,H*.08,stop().light,.49*phase);
  const r=H*(.095+.05*seed[0]),v=x+r*.31*Math.sin(t*.67+i);
  c.save();c.translate(v,y);c.scale(r,r);c.globalAlpha=phase*(.24+.18*Math.sin(i*77+t));
  c.fillStyle='#b3f6ff';c.beginPath();c.arc(0,-.932,.082,0,TAU);c.fill();c.beginPath();c.moveTo(-.12,-.79);c.lineTo(.09,-.8);c.lineTo(.16,-.32);c.lineTo(-.105,-.32);c.fill();c.fillRect(-.093,-.33,.065,.33);c.fillRect(.034,-.33,.065,.33);c.restore()
 }
 c.save();c.globalAlpha=phase*.51;c.lineWidth=1.2;c.strokeStyle=stop().light;
 // Memory traces follow the original signal, water, organ, greenhouse and clock.
 if(j===0){
  for(let k=0;k<19;k++){
    const x=railX(k/18);glow(x,H*.535,H*.067,H*.106,'#ffbb64',phase*(.28+.15*Math.sin(t*4+k)));
  }
 }else if(j===1){
  for(let k=0;k<13;k++){const f=(k/13+t*.19)%1;ellipse(railX(.65+.088*Math.sin(4*k)),H*(.66+.19*f),H*.24*f,20*f,'#bbffec')}
 }else if(j===2){
  for(let k=0;k<61;k++){const x=railX(k/60);c.fillStyle='#a5eeff';c.fillRect(x,H*.54,1,-H*(.1+.095*Math.sin(k*.22+t*3)))}
 }else if(j===3){
  for(let k=0;k<37;k++){const x=railX(k/36),u=(t*.135+sparkleSeeds[k][1])%1;
    c.beginPath();c.moveTo(x,H*.51);c.quadraticCurveTo(x-H*.05,H*.42,x+H*.03,H*.37);c.stroke();
    star(x+Math.sin(k+t)*35,H*(.57-.37*u),6,'#ffdf8a',phase)
  }
 }else{
  c.translate(railX(.72),H*.378);c.rotate(t*.16);
  ellipse(0,0,H*.24,H*.24,'#ffeab3',2);
  for(let k=0;k<60;k++){c.rotate(TAU/60);c.fillStyle='#fff8c4';c.fillRect(0,H*.211,1,k%5?H*.014:H*.037)}
  c.fillRect(0,-H*.204,2,H*.206)
 }
 c.restore();
 c.globalAlpha=.075*phase;c.fillStyle='#c2f7eb';for(let y=t*14%4;y<H;y+=4)c.fillRect(0,y,W,.8);
 c.restore()
}
function drawKeeper(t){
 const x=railX(.332),s=H*.361*railFrame.zoom,base=railY(.332)-H*.022+Math.sin(t*1.8)*H*.006;
 if(x<-s||x>W+s)return;
 ctx.save();glow(x,base,s*.38,s*.076,'#71ffdc',.6);
 glow(x,base-.56*s,s*.46,s*.77,'#6ad1d3',.35);
 ctx.globalAlpha=.97;
 const j=railBook().at;
 if(img.line10){
   const h=s*.78;
   const layer=railHolo10(j);
   const speaker=hologram11(j+12,t,true,track.x<.332);
   if(speaker)ctx.drawImage(speaker,x-s*.556,base-s*1.075,s*1.112,s*1.112);
   else ctx.drawImage(layer,x-h*.55,base-h*1.18,h*1.1,h*1.1);
   ctx.fillStyle='#8ff8ef';ctx.fillRect(x-s*.17,base-3,s*.34,3)
 }else ctx.drawImage(img.drifter,x-.275*s,base-s,s*2/3,s);
 ctx.filter='none';ctx.globalCompositeOperation='screen';
 for(let i=0;i<29;i++){
  const f=(t*.28+sparkleSeeds[i][0])%1;star(x+s*(sparkleSeeds[i][1]-.42)*.45,base-s*f,1.8+i%4,'#bafff6',.95*(1-f))
 }
 ctx.restore()
}
function railItems(t){
 const b=railBook(),a=track,obs=railObjects(),pins=$('linePins').children;
 for(let i=0;i<obs.length;i++){
  const p=obs[i],x=railX(p.x),y=railY(p.x),el=pins[i],r=H*(p.t==='guide'?.41:p.t==='exit'?.295:.16);
  if(el){
   el.hidden=x<15||x>W-15||!!a.flight||!!a.action||mode==='teacher';
   el.style.left=clamp(x,42,W-42)+'px';el.style.top=clamp(y-r,85,H-94)+'px'
  }
  if(x<-H*.3||x>W+H*.3)continue;
  if(p.t==='lift'){
   ctx.save();ctx.strokeStyle='#efc887';ctx.lineWidth=2;ctx.globalAlpha=.8;
   for(let j=1;j<=9;j++){ctx.beginPath();ctx.moveTo(x-11,y-H*j*.022);ctx.lineTo(x+11,y-H*j*.022);ctx.stroke()}
   for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x+11*s,y);ctx.lineTo(x+11*s,y-H*.22);ctx.stroke()}
   ctx.restore()
  }
  if(p.t==='part'){
   const ghost=p.past&&!bond13(2)?mix(.12,1,a.blend):1,fade=a.action?.p.id===p.id&&a.action.t>.69?0:1;
   const size=H*.104,cy=y-H*.04+Math.sin(t*2.4+i)*3;
   ctx.save();
   glow(x,y,size*.63,size*.15,'#030c0f',.72*fade);
   glow(x,cy,size*.76,size*.79,p.past?'#73fdfc':'#ffdb7c',ghost*fade*.74);
   ctx.globalAlpha=ghost*fade;
   const model=component(p.id);
   if(model)ctx.drawImage(model,x-size*.61,cy-size*.48,size*1.22,size*.96);
   else if(img.parts)ctx.drawImage(img.parts,p.id%5*250,Math.floor(p.id/5)*195,250,195,x-size*.61,cy-size*.48,size*1.22,size*.96);
   ctx.globalAlpha=fade*.9;ellipse(x,y,size*.55,size*.12,p.past?'#91ffe9':'#ffcc71',1.4);
   if(p.past)ellipse(x,y-3,size*.62,size*.16,'#f0fff2');
   ctx.restore()
  }
  if(p.t==='exit'){
   const s=H*.128;glow(x,y-s,s*.92,s*1.42,'#4cc6de',.53);ctx.save();
   ellipse(x,y-s,s*.52,s,'#f6fff1',2);ellipse(x,y-s,s*.47,s*.96,'#90ffe7',1);
   for(let j=0;j<16;j++){const q=t+j*TAU/16;star(x+Math.sin(q)*s*.53,y-s+Math.cos(q)*s,4,'#fffac1',.9)}
   ctx.restore()
  }
 }
}
function railPlayer(t){
 const a=track,f=a.flight,j=railBook().at,u=f?clamp(f.t/f.dur,0,1):0,hang=f&&!f.jump?ease(u/.21)*ease((1-u)/.21):0;
 const x=railX(a.x),base=railY(a.x,a.lane),y=base-H*a.air;
 const k=H*.19*railFrame.zoom*(1+a.lane*.055),s=2.64*k;
 const act={level:railLevel(),run:a.run,hang,jump:f?.jump?Math.sin(u*Math.PI):0,land:a.cool?Math.sin(a.cool/.38*Math.PI):0,pick:a.action?gather(a.action.t/1.45):0};
 if(rig)rig.pose(t,a.phase,a.walk,a.yaw,[0,4,1,3,6][j],0,0,1,0,act,{pitch:0,side:.17*(x/W-.5),eye:1.98,depth:6.5});
 const unit=rig?.canvas||img.unit,d=rig?.bot||img.drone;
 const col=a.walk<.24?0:1+Math.floor(a.phase*4/Math.PI)%8,row=(Math.round(a.yaw*4/Math.PI)%8+8)%8;
 const crop=rig?[0,0,unit.width,unit.height]:fallbackFrame(row,a.phase,act,[324*col,324*row,324,324]);
 const size=k*.83,lead=-Math.sin(a.yaw);
 const bx=clamp(x+k*mix(-.8*lead+.09*Math.sin(t*1.72),lead*.14,hang),size*.34,W-size*.34);
 const by=y-k*mix(1.56+Math.sin(t*2.31)*.075,2.55,hang);
 ctx.save();
 if(!hang){
  ctx.save();ctx.translate(x,base);ctx.scale(1,-.69);ctx.globalAlpha=.17;ctx.drawImage(unit,...crop,-s/2,-k*2.26,s,s);ctx.restore();
  glow(x,base,k*.65,k*.113,'#071019',.9-.63*a.air)
 }
 if(hang>0){
  for(let sign of [-1,1]){
   ctx.beginPath();ctx.moveTo(bx+sign*k*.115,by+.165*k);ctx.quadraticCurveTo(bx+sign*k*(.13+.19*(1-hang)),by+.66*k,x+sign*k*.12,y-k*1.45);
   ctx.lineWidth=3.2;ctx.strokeStyle='#10202c';ctx.stroke();ctx.lineWidth=1.15;ctx.strokeStyle='#a1f6e2';ctx.stroke()
  }
  glow(bx,by+k*.23,k*.21,k*.385,'#72ffea',hang*.84)
 }
 ctx.drawImage(unit,...crop,x-s/2,y-k*2.26,s,s);
 if(a.action&&a.action.t>.69){
  const p=a.action.p,v=ease((a.action.t-.69)/.24),size=k*.47;
  const [gx,gy]=rig?rig.palm():[.27*a.action.dir,-.23-.58*(1-act.pick)];
  const px=mix(railX(p.x),x+k*gx,v),py=mix(railY(p.x)-H*.04,y+k*gy,v);
  glow(px,py,size,size,'#ffed9d',.7);const model=component(p.id);
  if(model)ctx.drawImage(model,px-size*.56,py-size*.43,size*1.12,size*.86);
  else ctx.drawImage(img.parts,p.id%5*250,Math.floor(p.id/5)*195,250,195,px-size*.56,py-size*.43,size*1.12,size*.86);
 }
 drawCompanion(d,bx,by,size,t,act.level,hang);
 ctx.restore()
}
function frontTrack(t){
 const c=ctx,a=track,b=railBook(),f=railFrame;
 c.save();
 for(let i=0;i<45;i++){
   const x=railX(i/44)+(i/44-a.pan)*f.w*.28;
   if(x<-120||x>W+120)continue;
   const y=H*(.97+Math.sin(i*51.75)*.038);
   if(i%9===1){
    c.fillStyle='#0e1c20de';c.fillRect(x-7,y-H*.145,14,H*.27);c.fillRect(x-11,y-H*.15,22,8);
    c.fillStyle='#a37a4d';c.fillRect(x-5,y-H*.08,10,H*.02);
   }
   for(let j=0;j<8;j++){
    const q=i*8+j,l=H*(.035+.112*sparkleSeeds[q][1]);
    c.save();c.translate(x+Math.cos(q*7.33)*H*.066,y+.052*H);c.rotate(Math.sin(q*15)*.85+.069*Math.sin(t+q));c.fillStyle=['#081915ea','#182f20df','#28402bce','#17211cde'][q%4];
    c.beginPath();c.ellipse(0,-l*.46,l*.104,l*.56,0,0,TAU);c.fill();c.restore()
   }
 }
 if(state.fx)for(let i=0;i<106;i++){
  const [p,q,r]=sparkleSeeds[i];const x=((p+t*.014+1-a.pan*.4)%1)*W,y=((q+t*(.023+r*.02))%1)*H;
  c.save();c.translate(x,y);c.rotate(t*.6+i);c.fillStyle=i%4?stop().light:'#fff8e8';c.globalAlpha=.19+.38*r;c.beginPath();c.ellipse(0,0,i%9?1.6:5,.65+1.35*r,0,0,TAU);c.fill();c.restore()
 }
 c.restore()
}
function paintLine(dt){
 railCamera(dt);
 const a=track,f=railFrame,t=a.clock,b=railBook(),c=ctx,plate=img[stop().art];
 const h=Math.max(H*1.075,W/3)*Math.max(1,f.zoom),w=3*h;
 const l=(W-w)*clamp(-f.left/(f.w-W),0,1);
 plate12(plate,l,Math.min(0,(H-h)*.62+H*f.rise*.29),w,h,b.at+7);
 layers(t,b.at+7,a.pan-.5);oldLayer(t,a.blend);sceneFloor(t);scenery13(t,b.at+7);
 drawKeeper(t);railItems(t);railPlayer(t);frontTrack(t);
 const q=a.clock-a.scan;if(q<1.45)ellipse(railX(a.x),railY(a.x),W*q*.75,H*q*.48,'#b6ffef',1.6);
 $('lineCursor').style.left=a.x*100+'%';
 const near=railNearest(),p=a.flight,u=p?p.t/p.dur:0;
 $('railAction').textContent=a.action?'正在装配':p&&!p.jump?u>.29&&u<.73&&!p.bonus?'再按一次 · 收回工时':p.bonus?'工时已同步':'牵引中':near?.n||'追踪目标';
 $('flyAction').textContent=p&&!p.jump?'脉冲':Math.min(Math.abs(a.x-ledge),Math.abs(a.x-landing))<.045?'牵引':'跳跃'
}

function drawCompanion(d,x,y,size,t,level,hang){
 const s=size*(rig&&level?1.168:1);
 ctx.save();ctx.translate(x,y);
 if(!rig&&level){
  ctx.lineWidth=Math.max(1,size*.025);ctx.strokeStyle='#c3fff6';
  if(level>=4)ellipse(0,0,size*.34,size*.34,'#ffd581',2);
  for(let sign of [-1,1]){
   const w=size*(level>1?.408:.32);
   ctx.fillStyle=level>1?'#e7e1cc':'#df8b42';ctx.fillRect(sign*size*.17,-size*.07,sign*(w-size*.17),size*.125);
   ellipse(sign*w,-size*.08,size*.13,.032*size,'#adfff5',2);
   if(level>2)glow(sign*w,size*.047,size*.06,size*.24,'#6cffee',.94)
  }
 }
 if(hang>.1||level>=3)for(let sign of [-1,1])glow(sign*size*.31,size*.12,.086*size,size*(.16+hang*.28),'#7de9e4',.38+.27*hang);
 ctx.drawImage(d,-s/2,-s/2,s,s);
 if(state.tide?.end>=0)moonOrbit(size,t);
 ctx.restore()
}
