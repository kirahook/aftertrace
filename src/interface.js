'use strict';
function interfaceCmd(name,i){
 if(mode==='character'&&name==='animPlay'){mannequin.playing=!mannequin.playing;document.querySelector('[data-cmd=animPlay]').textContent=mannequin.playing?'暂停':'播放';return true}
 if(mode==='character'&&name==='animSpeed'){const m=mannequin;m.speed=m.speed===1?.5:m.speed===.5?.25:1;document.querySelector('[data-cmd=animSpeed]').textContent=m.speed+' ×';return true}
 if(atlas?.root.isConnected){
  switch(name){
   case 'map':if(i==null)return false;focusDistrict(i);return true;
   case 'railPin':focusDistrict(i);return true;
   case 'atlasBack':focusDistrict();return true;
   case 'recenter':atlas.reset();return true;
   case 'magnify':atlas.magnify(i*.28);return true
  }
 }
 if(name==='unseal'){finishUnseal();return true}
 if(name==='reopen'){animateLetter();return true}
 return false
}

// One common outline for the tear in the live image and the edge of a crossing.
// The luminous rim is layered with small, individually drifting elliptical grains.
function tearPath(x,y,r,t){
 const path=new Path2D(),edge=[];
 for(let j=0;j<224;j++){
  const a=j*TAU/224,d=r*(1+.059*Math.cos(a*3+t*1.4)+.052*Math.sin(5*a-t*.96)+.028*Math.sin(11*a+t*1.67)+.014*Math.sin(23*a-t*3.2)+.009*Math.cos(47*a+t*2.5));
  const dx=Math.cos(a)*d,dy=Math.sin(a)*d*1.064;
  path.lineTo(x+dx,y+dy);edge.push([dx,dy])
 }
 path.closePath();return {path,edge,x,y,r}
}
function shineThrough(c,tear,t,zoom=0,lit=true){
 const {path,edge,x,y,r}=tear;
 c.save();
 if(!lit){c.lineWidth=2;c.strokeStyle='#ccfff7';c.stroke(path);c.restore();return}
 const u=clamp(r*.006,1,3.7);
 const iris=c.createLinearGradient(x-r,y-r*.34,x+r,y+r*.34);
 ['#fe53ff','#935dff','#ff2b87','#724bff','#1bc5ff','#6bffed'].forEach((col,j)=>iris.addColorStop(j*.2,col));
 c.strokeStyle=iris;c.lineJoin='round';
 for(const [size,alpha] of [[37,.07],[19,.19],[9,.46],[4,1]]){
  c.lineWidth=size*u;c.globalAlpha=alpha;c.stroke(path)
 }
 c.globalCompositeOperation='lighter';c.globalAlpha=.96;c.strokeStyle='#ffedfd';c.lineWidth=u*2.35;c.stroke(path);
 c.fillStyle=iris;
 // Disperse much larger, softer fragments in the direction of travel.
 if(zoom>0){
  for(let j=0;j<170;j++){
   const k=j*71%224,p=(j*.618+t*.46)%1;
   const [dx,dy]=edge[k],size=u*(2+j%5)*Math.sin(p*Math.PI);
   const f=1+p*(.19+.5*zoom)*(j%3===0?-1:1);
   c.globalAlpha=.25*(1-p);c.beginPath();
   c.ellipse(x+dx*f,y+dy*f,size*(1+p*zoom*6),size*.57,k*TAU/224,0,TAU);c.fill()
  }
 }
 for(let j=0;j<520;j++){
  const f=(j*.618+t*.187)%1,k=(j*67+Math.floor(t*8*(j%3-1))+22400)%224;
  const [dx,dy]=edge[(k+224)%224],offset=1+f*f*(.061+.17*(j%19)/19)*(j%4===0?-.6:1)*(1+zoom);
  const px=x+dx*offset,py=y+dy*offset,sz=u*(.39+(j%11)*.131)*(1+.45*zoom);
  c.globalAlpha=(1-f*f)*.79;
  c.beginPath();c.ellipse(px,py,sz*(1+zoom*5*f),sz*.62,k*TAU/224,0,TAU);c.fill()
 }
 c.restore()
}
function drawPortalTravel(layer,prev,n,cx,cy){
 const g=layer.getContext('2d'),w=layer.width,h=layer.height,x=w*cx,y=h*cy,start=performance.now();
 const far=Math.hypot(Math.max(x,w-x),Math.max(y,h-y))*1.26;
 function step(ms){
  if(n!==wipeId)return;
  const u=clamp((ms-start)/1180,0,1),t=u*2.2;
  if(u>=1){layer.hidden=true;return}
  const float=ease(Math.min(1,u/.43)),rush=Math.pow(Math.max(0,(u-.36)/.64),2.6);
  const radius=1+Math.min(w,h)*.24*float+far*rush,tear=tearPath(x,y,radius,t);
  const scale=1+.04*float+.28*rush;
  g.clearRect(0,0,w,h);
  g.drawImage(prev,x*(1-scale),y*(1-scale),w*scale,h*scale);
  g.fillStyle='rgba(5,9,30,'+(.35*float)+')';g.fillRect(0,0,w,h);
  g.save();g.clip(tear.path);
  const push=1.115-.115*ease(u);
  g.drawImage(world,x*(1-push),y*(1-push),w*push,h*push);g.restore();
  shineThrough(g,tear,t,.23*float+rush*2);
  requestAnimationFrame(step)
 }
 step(start)
}
function crossLens(){
 if(!lens||lens.hold>=0)return;
 const progress=lensProgress(lens);
 lens.deep=!lens.deep;music.cue('portal');
 // Reverse in place even when F is pressed again during the previous crossing.
 lens.travel={at:performance.now(),from:progress};
 if(!$('crossing').hidden){wipeId++;$('crossing').hidden=true}
 scope.querySelector('[data-cmd="crossLens"] span').textContent=lens.deep?'退回':'穿越'
}
function lensProgress(s){
 const goal=+!!s.deep;
 if(!s.travel||!state.fx||gentleMotion())return goal;
 const u=clamp((performance.now()-s.travel.at)/1050,0,1);
 if(u>=1){s.travel=null;return goal}
 return mix(s.travel.from,goal,ease(u))
}
function renderTear(c,s,then,l,top,w,h,x,y,r,phase,accent){
 const lit=state.fx&&!gentleMotion(),p=lensProgress(s),surge=Math.sin(p*Math.PI);
 const far=Math.hypot(Math.max(x,W-x),Math.max(y,H-y))*1.32;
 r=mix(r,far,p*p);
 const tear=p<1?tearPath(x,y,r,lit?phase:0):null;
 c.save();
 if(tear)c.clip(tear.path);
 const zoom=1+.117*surge;
 c.drawImage(then,x+(l-x)*zoom,y+(top-y)*zoom,w*zoom,h*zoom);
 if(tear&&lit){
  const flare=c.createRadialGradient(x,y,r*.69,x,y,r*1.15);
  flare.addColorStop(0,'#ffd8ff00');flare.addColorStop(.75,'#9793ff24');flare.addColorStop(1,'#ffecff77');
  c.fillStyle=flare;c.fillRect(x-r*1.25,y-r*1.25,r*2.5,r*2.5)
 }
 c.restore();
 if(tear)shineThrough(c,tear,phase,surge*1.54,lit);
 c.save();c.translate(x,y);c.lineWidth=1.65;c.strokeStyle=accent;c.shadowColor='#102c33';c.shadowBlur=4;
 c.beginPath();c.arc(0,0,5,0,TAU);
 for(let i=0;i<4;i++){c.rotate(TAU/4);c.moveTo(0,10);c.lineTo(0,22);c.moveTo(24,33);c.lineTo(33,33);c.lineTo(33,24)}
 c.stroke();c.restore()
}


function presentParcel(id,part,upgrade=false,past=false){
 if(!past)trace12('cloud',.40,.50);
 const serial=(part?'M':'A')+'–'+pad(id+1),a=items[id],name=part?railParts[id][0]:a.name;
 const note=part?railParts[id][1]:a.text,station=part?stop().name:region().name;
 const status=part?(upgrade?'苔藓进化 · '+railForms[railLevel()]:'已装配　'+railBook().parts.length+' / 10'):a.type;
 const hint=part?(past?stop().past:rig?'转动零件，检查装配结构。':'装配完成。旧日位面还有另一件零件。'):a.tip;
 const art=part?'<canvas id="mechanism" width="500" height="380" aria-label="拖动旋转零件"></canvas>':card(id);
 const itemAction=part?cta('close','继续探索'):cta('nextItem',id===0?'启用回溯视界':'收进背包',id);
 const back='<div class="mailSleeve" aria-hidden="true"><div class="glassFlap"></div><div class="fold"></div><div class="bottomFold"></div><div class="postmark">07<em>夜班邮运</em></div></div>';
 const face='<div class="mailCard"><div class="plate"><div class="serial">AFTERTRACE　 /　'+serial+'</div><div class="illustration">'+art+'</div><div class="label">'+station+'　·　七号线</div><div class="frank">✳</div></div>'+
  '<article><div class="copyTag">'+(part?'机械零件':'现场遗物')+'　 /　'+status+'</div><h2>'+name+'</h2><p>'+note+'</p><blockquote><b>'+(past?'旧日':'苔藓')+'</b>'+hint+'</blockquote>'+(!part?markup('fold','翻开夹页　'+pageCount8(id)+' / 3　↗',id,'leafLink'):'')+itemAction+'</article><div class="band">夜班邮运　　 07　 ✳　 AFTERTRACE</div></div>';
 show('<section class="envelope">'+dismiss()+'<div class="stationery">'+back+face+'</div>'+markup('unseal','跳过拆封　›','','unseal')+markup('reopen','↺　重播拆封','','reopen')+'</section>',part?'railFound':'item','letterStage');
 modeData=id;
 if(part)drawMechanism(id,true);
 animateLetter()
}
function animateLetter(){
 const node=document.querySelector('.envelope');
 if(!node)return;
 node.classList.remove('opening','opened');
 if(gentleMotion()||!state.fx){finishUnseal();return}
 void node.offsetWidth;node.classList.add('opening');
 node.onanimationend=e=>{if(e.animationName==='drawCard')finishUnseal()};
 node.onpointerdown=e=>{if(!e.target.closest('button')&&!node.classList.contains('opened'))finishUnseal()}
}
function finishUnseal(){
 const node=document.querySelector('.envelope');
 if(!node)return;
 node.classList.remove('opening');node.classList.add('opened');
 node.onanimationend=node.onpointerdown=null
}
