'use strict';
// The two passes share a world coordinate system. The print pass removes camera depth.
function field8(kind,i,buttons,action,key){
 const s=scenes8[i],ctx=panel8('fGame '+kind,title8('0'+(i+1)+'　/　'+s.code,s.name,'街区图','map')+
 '<canvas class="fieldCanvas" id="field8"></canvas><div id="sObj"></div><div id="sMsg"></div><div id="sTools">'+buttons+'</div>',act,k=>{
   if(k==='escape')act('map');else key(k)
 });
 archive8.style.setProperty('--a',s.ink);
 function act(a,j){if(a==='map')route8(i);else action(a,j)}
 const cv=$('field8'),c=cv.getContext('2d'),pressed=ctx.held; let text='',stamp=-1;
 return Object.assign(ctx,{cv,c,pressed,screen(){
   let w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio,1.6);
   if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k);c.setTransform(k,0,0,k,0,0)}
   return [w,h]
 },hint(msg,time=0){
   if(!time&&performance.now()<stamp)return;
   if(time)stamp=performance.now()+time;
   if(text!==msg){text=msg;$('sMsg').textContent=msg}
 }})
}
function treeFilm8(i,color){
 const a=document.createElement('canvas');a.width=990;a.height=1000;const c=a.getContext('2d');
 let seed=1407+i*83;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 function branch(x,y,r,t,n){
  const u=x+r*Math.cos(t),v=y+r*Math.sin(t);
  c.strokeStyle=n>4?'#d6dada':'#ffffffbb';c.lineWidth=n>4?(n-4)**2*.95:.85;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2+r*.05,(y+v)/2,u,v);c.stroke();
  if(n>0){
   branch(u,v,r*(.66+.1*rnd()),t-.19-rnd()*.47,n-1);branch(u,v,r*(.65+.17*rnd()),t+.18+rnd()*.49,n-1);
   if(n>3&&rnd()>.58)branch(u,v,r*.64,t+rnd()*.38-.19,n-1)
  }else for(let j=0;j<16;j++){
   c.fillStyle=rnd()>.45?color:'#ffffff';c.globalAlpha=.18+rnd()*.79;
   c.fillRect(u+(rnd()-.5)*63,v+(rnd()-.5)*53,1+rnd()*5,1+rnd()*4)
  }
  c.globalAlpha=1
 }
 branch(490,938,238,-1.57,10);
 for(let j=0;j<50;j++){
  c.strokeStyle='#f8fffe63';c.beginPath();c.moveTo(481+rnd()*19,798+130*rnd());c.quadraticCurveTo(477,928,440+rnd()*115,930);c.lineTo(155+rnd()*670,930+rnd()*65);c.stroke()
 }
 return a
}
function street8(i){
 const s=scenes8[i],f=folio8(),low=gentleMotion()||!state.fx;
 const ctx=field8('printField',i,btn8('left','◀',0,'walk8','向左')+btn8('right','▶',0,'walk8','向右')+btn8('phase','压平　F')+btn8('act','引路　E'),act,k=>{
  if(k==='f'||k===' ')act('phase');if(k==='e'||k==='enter')act('act')
 });
 const {cv,c,pressed}=ctx;
 let p=f.codes[i]===3?2240:f.codes[i]&1?1110:110,goal=null,v=0,dir=1,angle=0,speed=0,camX=p,phase=0,flat=false,phaseT=0,stick=0,dragX=0,look=0,clock=0;
 const marks=[{x:590,flat:true,label:'纸面印记'},{x:1630,flat:false,label:'景深印记'},{x:2240,label:'索引终端'}],gaps=[[855,1075,true],[1830,2060,false]];
 const sheets=[0,1,2].map(k=>treeFilm8(k+i,s.ink));
 [s.bg,'unit'].forEach(k=>{if(!img[k])loadImage(k).catch(()=>ctx.hint('图像载入中断，返回街区图后重试。',3000))});
 const readyMark=j=>j===2||!(f.codes[i]&(1<<j));
 const next=()=>marks.findIndex((_,j)=>readyMark(j));
 function phaseChange(){
   const block=gaps.find(([l,r])=>p>l&&p<r);
   if(block){ctx.hint('走到桥的另一端再切换。',1300);return}
   flat=!flat;phaseT=1;music.cue('portal');
   archive8.querySelector('[data-a=phase]').textContent=flat?'展开　F':'压平　F'
 }
 function act(a){
   if(a==='phase')phaseChange();
   else if(a==='act'){
    const j=marks.findIndex((m,j)=>readyMark(j)&&Math.abs(p-m.x)<97);
    if(j===2&&next()===2){music.cue('spool');return roll8(i)}
    if(j>=0&&j<2){
     if(marks[j].flat!==flat){phaseChange();return}
     f.codes[i]|=1<<j;save();goal=null;music.cue('find');
     ctx.hint('已拓印　·　'+s.words[j]+'　／　'+(j===0?'沿平面过断桥':'去终端检索原文'),1900);return
    }
    const x=marks[next()].x;
    const gap=gaps.find(([l,r,q])=>q!==flat&&((x>p&&Math.abs(p-l)<22&&x>r)||(x<p&&Math.abs(p-r)<22&&x<l)));
    if(gap)phaseChange();
    goal=x
   }else if((a==='left'||a==='right')&&Math.abs(speed)<70)goal=clamp(p+(a==='left'?-1:1)*235,48,2320)
 }
 for(const el of archive8.querySelectorAll('.walk8')){
  ctx.add(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);stick=el.dataset.a==='left'?-1:1;goal=null});
  for(const k of ['pointerup','pointercancel'])ctx.add(el,k,()=>stick=0)
 }
 ctx.add(cv,'pointerdown',e=>{dragX=e.clientX;cv.setPointerCapture(e.pointerId)});
 ctx.add(cv,'pointermove',e=>{look=e.clientX/innerWidth-.5;if(cv.hasPointerCapture(e.pointerId)&&Math.abs(e.clientX-dragX)>17)stick=Math.sign(e.clientX-dragX)});
 ctx.add(cv,'pointercancel',()=>stick=0);
 ctx.add(cv,'pointerup',e=>{if(!stick){goal=clamp(camX+(e.clientX-innerWidth/2)/scale(),48,2320)}stick=0});
 ctx.add(window,'blur',()=>stick=0);
 const scale=()=>Math.min(innerHeight/700,innerWidth/540);
 function update(dt){
  let sign=stick||+(pressed.has('d')||pressed.has('arrowright'))- +(pressed.has('a')||pressed.has('arrowleft'));
  if(sign)goal=null;
  if(goal!=null){sign=Math.sign(goal-p);if(Math.abs(goal-p)<9){goal=null;sign=0}}
  speed=mix(speed,sign*350,1-Math.exp(-dt*13));
  const prior=p;p=clamp(p+speed*dt,48,2320);
  for(const [l,r,q] of gaps)if(flat!==q&&p>l&&p<r){p=prior<=l?l:r;goal=null;speed=0}
  dir=Math.abs(speed)>3?Math.sign(speed):dir;
  const old=angle;angle+=Math.abs(p-prior)*.035;
  if(Math.floor(old/Math.PI)!==Math.floor(angle/Math.PI))music.step(dir,i===1);
  const aim=clamp(p+dir*64,Math.min(innerWidth/scale()*.31,398),2400-Math.min(innerWidth/scale()*.31,398));
  camX=mix(camX,aim,1-Math.exp(-dt*7));phase=mix(phase,+flat,low?1:1-Math.exp(-dt*6.4));phaseT=Math.max(0,phaseT-dt*1.25);
  const hint=gaps.find(([l,r,q])=>q!==flat&&Math.min(Math.abs(l-p),Math.abs(r-p))<24);
  const j=marks.findIndex((m,j)=>readyMark(j)&&Math.abs(p-m.x)<97);
  let label='引路　E';
  if(hint){ctx.hint(hint[2]?'断桥　·　压平图纸把两岸接起来':'空缺　·　展开景深，沿旧桥通过');label='换路　E'}
  else if(j===2&&next()===2){ctx.hint('已对合　·　接入旧网页');label='接入　E'}
  else if(j>=0&&j<2){
   const ok=marks[j].flat===flat;ctx.hint(ok?'印记已对齐　·　按 E 拓印':j===0?'按 F 压平，找回纸面印记':'按 F 展开，找回景深印记');label=ok?'拓印　E':'切换　E'
  }else ctx.hint('前往'+marks[next()].label+'　·　A / D 移动　　F 切换视角');
  const button=archive8.querySelector('[data-a=act]');if(button.textContent!==label)button.textContent=label;
  const line=(flat?'2D　/　复写纸':'2.5D　/　实景')+'　　 印记　'+(+!!(f.codes[i]&1)+ +!!(f.codes[i]&2))+' / 2';
  if($('sObj').textContent!==line)$('sObj').textContent=line
 }
 ctx.animate((time,dt)=>{
  const [w,h]=ctx.screen();update(dt);clock+=low?0:dt;
  const k=scale(),floor=h*.737,drift=low?0:(1-phase)*look*44;
  c.fillStyle=['#102222','#1e151d','#110e21'][i];c.fillRect(0,0,w,h);
  const bg=img[s.bg]||img[region().bg];
  if(bg){const z=Math.max(w*1.25/bg.width,h*1.1/bg.height),bw=bg.width*z;
   c.globalAlpha=.81-.75*phase;c.drawImage(bg,-(bw-w)*clamp(camX/2420,.04,.97)+drift,-h*.06,bw,bg.height*z);c.globalAlpha=1}
  c.fillStyle='rgba(5,9,16,'+(.42+.45*phase)+')';c.fillRect(0,0,w,h);
  const g=c.createRadialGradient(w*.54,h*.42,0,w*.54,h*.42,w*.63);
  g.addColorStop(0,s.ink+'42');g.addColorStop(1,'#06080c55');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.save();c.translate(w/2,floor);c.scale(k,k);
  for(let j=-2;j<=8;j++){
   const x=(j*390-camX)*(.48+.52*phase)+drift*.45;
   c.strokeStyle=s.ink+'44';c.lineWidth=1.4;c.beginPath();
   if(i===0){c.moveTo(x,-12);c.lineTo(x,-362);c.bezierCurveTo(x,-560,x+390,-560,x+390,-362);c.lineTo(x+390,10)}
   if(i===1){c.moveTo(x,-22);c.lineTo(x,-445);c.lineTo(x+385,-260);c.lineTo(x+348,-260);c.lineTo(x+23,-384);c.lineTo(x+23,0);c.moveTo(x+300,-285);c.lineTo(x+300,-124)}
   if(i===2){c.moveTo(x-65,0);c.lineTo(x,-520);c.lineTo(x+65,0);for(let n=1;n<9;n++){c.moveTo(x-n*6,-520+n*57);c.lineTo(x+n*6,-463+n*57)}}
   c.stroke();c.beginPath();c.moveTo(x,-350);c.quadraticCurveTo(x+195,-250,x+390,-350);c.stroke()
  }
  for(let j=0;j<5;j++){
   const x=(j*600-camX)*(.72+.28*phase)+drift*.8+91;
   const size=j%2?620:475;if(Math.abs(x)>w/k*.5+size)continue;
   const a=sheets[j%3];c.globalAlpha=.72+.27*phase;
   for(let b=0;b<52;b++){
    const cut=Math.floor(b*1000/52),h1=Math.floor((b+1)*1000/52)-cut;
    const shift=Math.sin(b*65+j*18+clock*2)*(phaseT*99+phase*(b%6===1?29:1))*(low?0:1);
    const sway=Math.sin(clock*1.34+cut*.003+j)*Math.pow(1-cut*.001,2)*16*(1-phase);
    c.drawImage(a,0,cut,990,h1,x-size/2+shift+sway,-size*.94+cut*size/1000,size,h1*size/1000+.62)
   }
  }
  c.globalAlpha=1;
  if(phase>.005){
   c.globalAlpha=phase*.24;c.strokeStyle=s.ink;c.lineWidth=.7;c.beginPath();
   for(let x=-w/k;x<w/k;x+=33){const u=x-camX%33;c.moveTo(u,-h/k);c.lineTo(u,290)}
   for(let y=-Math.ceil(h/k/33)*33;y<300;y+=33){c.moveTo(-w/k,y);c.lineTo(w/k,y)}
   c.stroke();c.globalAlpha=1
  }
  for(let j=0;j<180;j++){
    const x=((j*217.1+clock*(6+j%9)-camX*(j%5*.19+.21)+22000)%2400)-1200,y=-(j*53+clock*17)%605;
    c.globalAlpha=.34+.31*Math.sin(j+clock);c.fillStyle=s.ink;c.fillRect(x,y,1+j%3,1+j%2)
  }
  c.globalAlpha=1;
  const main=c.createLinearGradient(0,-6,0,228);main.addColorStop(0,'#0a1114af');main.addColorStop(.75,'#090d12');c.fillStyle=main;c.fillRect(-w/k,0,2*w/k,h/k);
  for(const [start,end,yes] of [[-1000,855,1],[855,1075,phase],[1075,1830,1],[1830,2060,1-phase],[2060,3500,1]]){
   if(yes<.97){c.fillStyle='#040406';c.fillRect(start-camX,-2,end-start,125)}
   c.globalAlpha=yes;c.fillStyle=s.ink;c.fillRect(start-camX,-3,end-start,4);
   c.fillStyle='#737d805e';c.fillRect(start-camX,6,end-start,10);
   for(let x=start;x<end-12;x+=22)c.fillRect(x-camX,19,14,4);
   c.globalAlpha=1
  }
  for(const [j,m] of marks.entries()){
   if(!readyMark(j))continue;const x=m.x-camX;
   c.save();c.translate(x,-100+Math.sin(clock*2)*7);c.strokeStyle=s.ink;
   const sync=j===2?next()===2:j===0?phase>.87:phase<.1;
   c.lineWidth=2;c.shadowBlur=15;c.shadowColor=s.ink;
   for(const k of [1,-1]){
    c.beginPath();c.moveTo(k*(sync?0:24),-37);c.lineTo(k*(sync?27:51),0);c.lineTo(k*(sync?0:24),37);c.stroke()
   }
   c.fillStyle=sync?s.ink:'#eeeeed';c.font='bold 21px monospace';c.textAlign='center';c.fillText('0'+(j+1),0,7);
   c.shadowBlur=0;c.fillStyle='#0e1219ce';c.fillRect(-67,-92,134,34);c.fillStyle='white';c.font='17px Microsoft YaHei';c.fillText(m.label,0,-69);c.restore()
  }
  const px=p-camX;c.shadowColor=s.ink;c.shadowBlur=9;
  if(img.unit){
   const col=Math.abs(speed)>20?1+Math.floor(angle*4/Math.PI)%8:0;
   c.drawImage(img.unit,col*324,(dir>0?6:2)*324,324,324,px-124,-212,248,248)
  }else{c.fillStyle='white';c.fillRect(px-9,-124,18,124)}
  c.fillStyle=s.ink;c.fillRect(px-dir*52,-159+Math.sin(clock*3)*7,21,13);c.shadowBlur=0;c.restore();
  const len=Math.min(w*.44,670),u=w/2-len/2;c.fillStyle='#ffffff40';c.fillRect(u,h*.818,len,1);
  for(const m of marks){c.fillStyle='#fff';c.fillRect(u+len*m.x/2400,h*.818-3,2,7)}
  c.fillStyle=s.ink;c.fillRect(u+len*p/2400-4,h*.818-4,9,9)
 })
}

// A rolling index. The sphere carries the actual word strips with its angular motion.
function roll8(i,replay=false){
 const s=scenes8[i],f=folio8(),seen=replay?[]:f.words[i];
 if(!replay&&f.cleared.includes(i))return roll8(i,true);
 const data=[
  ['值班日历','接送单','南门','广播稿','轮休','叶脉','窗台','学前班','水务局','街坊会','招领','夜宵','换乘','车站','身高尺','蒲公英'],
  ['轮渡表','台风讯息','沿岸','跳板','转运','值班室','雨量','煤油灯','下游','缆绳','招领','货运','病房','救生衣','水线','家书'],
  ['气压表','频道','呼号','译码','屋顶','调频','训练集','停机','失物','值守','返修','耳鸣','登记','公报','纠错','轮班']
 ][i];
 const pos=[[454,444],[548,398],[661,417],[394,561],[825,480],[785,618],[404,728],[960,394],[1138,489],[1086,685],[987,812],[736,835],[1214,868],[1249,650],[249,350],[232,789],[640,566],[1272,344],[485,888]];
 if(i===1)pos.splice(0,19,[786,500],[498,487],[1124,522],[685,374],[274,604],[996,366],[968,660],[188,729],[740,739],[1296,889],[290,890],[1277,491],[368,389],[841,850],[532,908],[546,674],[1034,815],[316,500],[1280,375]);
 if(i===2)pos.splice(0,19,[1200,466],[732,400],[285,588],[538,629],[1048,550],[339,354],[650,796],[1128,801],[438,459],[887,722],[1275,628],[212,879],[479,819],[1330,898],[845,508],[812,880],[555,370],[299,719],[1066,386]);
 const objs=data.concat(s.words).map((word,j)=>({word,x:pos[j][0],y:pos[j][1],min:j<16?0:[[2,5,9],[3,6,10],[4,8,12]][i][j-16],key:j>=16,j}));
 const total=()=>seen.filter(n=>n>=16).length;
 if(total()===3)return proof8(i);
 const ctx=field8('oldWeb',i,btn8('loc','定位词条　E')+btn8('boost','加速　空格')+btn8('back','回街景'),act,k=>{
   if(k==='e'||k==='enter')act('loc');if(k===' ')act('boost')
 });
 archive8.querySelector('.fHead h2').textContent='滚动索引';
 const {cv,c,pressed}=ctx;
 const paper=document.createElement('canvas');paper.width=1550;paper.height=1100;
 const g=paper.getContext('2d');
 g.fillStyle='#ebe9df';g.fillRect(0,0,1550,1100);g.fillStyle=['#fdfaf0','#e4f3fb','#f0eaf6'][i];g.fillRect(100,69,1350,959);
 if(i){g.strokeStyle=i===1?'#367fb226':'#8e61c629';for(let x=160;x<1390;x+=30){g.beginPath();
  if(i===1){for(let z=0;z<131;z++)g.lineTo(130+z*10,300+(x-160)*.54+Math.cos(z*.21)*11)}
  else g.arc(750,581,x*.35,0,Math.PI*2);
  g.stroke()
 }}
 g.strokeStyle='#485567';g.strokeRect(100,69,1350,959);
 g.fillStyle='#1b3046';g.fillRect(100,69,1350,48);g.fillStyle='#fff';g.font='bold 19px monospace';
 g.fillText('<<<   七号线社区网   /   '+s.code+'      •      BBS 4.7       /       最后同步 '+s.date+'       /       OFFLINE MIRROR',138,101);
 g.textAlign='center';g.fillStyle=['#8a2e22','#0c5482','#572891'][i];g.font='900 69px SimSun';g.fillText(['白桦街互助报','渡线码头航讯','山顶接力周刊'][i],766,214);
 g.fillStyle='#172332';g.font='17px monospace';g.fillText('NO. 00013     /     LOCAL NETWORK     ☆     每周三更新     ☆     GUEST BOOK      /     访问量  00401',773,255);
 for(const y of [280,292,949,958])g.fillRect(154,y,1246,3);
 g.font='bold 22px SimSun';g.textAlign='left';
 ['本周公告','交换角 ◈ 互助信息','数据下载','夜班留言板'].forEach((label,k)=>{
   const x=[155,500,897,1190][k];g.fillText(label,x,326);g.strokeStyle='#181c3328';g.beginPath();g.moveTo(x-22,341);g.lineTo(x-22,939);g.stroke()
 });
 const im=img[s.bg]||img[region().bg];if(im){g.globalAlpha=.4;g.drawImage(im,...[[524,657,315,112],[530,528,219,105],[561,451,197,113]][i]);g.globalAlpha=1}
 g.fillStyle='#585a63';g.font='18px SimSun';g.fillText('你可以粘起带下划线的旧链接。词球越大，可读取的密文越长。',169,993);
 g.fillStyle='#822b24';g.fillText('◎ 三份证词待核实　　请勿覆写原件',1034,993);
 g.font='bold 31px monospace';g.fillStyle='#11121318';g.fillText('ARCHIVED  /  07',510,743);g.fillText('AD  /  2118',910,558);
 let x=seen.length?objs[seen.at(-1)].x:[368,1056,731][i],y=seen.length?objs[seen.at(-1)].y:[511,495,664][i],vx=0,vy=0,ang=0,aim=null,contact=false,boost=0,camX=x,camY=y,sc=1,ox=0,oy=0,stamp=-1,finished=false;
 const distTo=o=>Math.hypot(o.x-x,o.y-y);
 function target(){return objs.filter(o=>!seen.includes(o.j)&&seen.length>=o.min).sort((a,b)=>(+b.key- +a.key)||distTo(a)-distTo(b))[0]}
 function act(a){
  if(finished)return;
  if(a==='back')return street8(i);
  if(a==='loc'){aim=target();music.cue('tap')}
  if(a==='boost'&&boost<=0){if(!aim&&Math.hypot(vx,vy)<2)aim=target();boost=.58;music.cue('dash')}
 }
 function aimAt(e){aim={x:clamp((e.clientX-ox)/sc,130,1410),y:clamp((e.clientY-oy)/sc,150,965)}}
 ctx.add(cv,'pointerdown',e=>{contact=true;cv.setPointerCapture(e.pointerId);aimAt(e)});
 ctx.add(cv,'pointermove',e=>{if(contact)aimAt(e)});
 ctx.add(cv,'pointerup',()=>contact=false);ctx.add(cv,'pointercancel',()=>{contact=false;aim=null});
 const trails=[];
 ctx.animate((t,dt)=>{
   const [w,h]=ctx.screen(),start=seen.length,r=27+2.4*start;
   const axis=(a,b)=>+(pressed.has(a)||pressed.has(b));
   let dx=axis('arrowright','d')-axis('arrowleft','a'),dy=axis('arrowdown','s')-axis('arrowup','w');
   if(dx||dy)aim=null;
   let v=boost>0?658:354;boost-=dt;
   if(aim){
    dx=aim.x-x;dy=aim.y-y;const d=Math.hypot(dx,dy);v=Math.min(v,d*6);
    if(d<8&&!contact){aim=null;dx=0;dy=0}
   }
   const n=Math.hypot(dx,dy)||1;vx=mix(vx,v*dx/n,1-Math.exp(-11*dt));vy=mix(vy,v*dy/n,1-Math.exp(-11*dt));
   x=clamp(x+vx*dt,130,1410);y=clamp(y+vy*dt,136,965);
   ang+=Math.hypot(vx,vy)*dt/r*(vx<0?-1:1);
   sc=Math.max(.57,Math.min(1.26,w/990,h/743));
   const halfX=Math.min(775,w*.5/sc),halfY=Math.min(550,h*.5/sc);
   camX=clamp(mix(camX,x,1-Math.exp(-dt*8)),halfX,1550-halfX);camY=clamp(mix(camY,y,1-Math.exp(-dt*8)),halfY,1100-halfY);
   ox=w*.5-camX*sc;oy=h*.49-camY*sc;
   c.fillStyle='#dddcd4';c.fillRect(0,0,w,h);c.save();c.translate(ox,oy);c.scale(sc,sc);c.drawImage(paper,0,0);
   let lock=0;
   for(const o of objs){
    if(seen.includes(o.j))continue;
    const ok=seen.length>=o.min;
    if(!finished&&distTo(o)<r+28){
     if(ok){
      seen.push(o.j);if(!replay)save();
      if(aim===o)aim=null;
      music.chime(o.key?16:seen.length%9,0,clamp((x-camX)*sc/(w*.5),-1,1),o.key?.94:.48);
      trails.push({...o,t});
      if(o.key)ctx.hint('读取到「'+o.word+'」',1200);
      if(total()===3){finished=true;music.cue('find');let timeout=setTimeout(()=>proof8(i),740);ctx.end(()=>clearTimeout(timeout))}
      continue
     }else lock=o.min-seen.length
    }
    c.font=o.key?'bold 30px SimSun':'bold 24px SimSun';c.textAlign='center';
    const sz=c.measureText(o.word).width+12;
    c.fillStyle=o.key?(ok?'#fff09e':'#e4dde0'):'#fdfaf0';c.fillRect(o.x-sz*.5-4,o.y-26,sz+8,42);
    c.fillStyle=o.key?(ok?'#a42021':'#77666e'):'#161ca0';c.fillText(o.word,o.x,o.y+6);
    c.fillRect(o.x-sz/2,o.y+10,sz,1.8);
    if(o.key){c.font='15px monospace';c.fillText(ok?'◆ 可读取':'再粘 '+(o.min-seen.length)+' 词',o.x,o.y+35)}
   }
   for(const o of trails){
    const p=(t-o.t)*2;if(p>=1)continue;c.globalAlpha=1-p;c.strokeStyle='#e77f17';c.lineWidth=5;
    c.beginPath();c.arc(o.x,o.y,r+p*84,0,Math.PI*2);c.stroke();c.globalAlpha=1
   }
   if(aim){c.strokeStyle='#304e80';c.lineWidth=2;c.setLineDash([3,7]);c.beginPath();c.moveTo(x,y);c.lineTo(aim.x,aim.y);c.stroke();c.setLineDash([])}
   c.save();c.translate(x,y);
   const gradient=c.createRadialGradient(-r*.38,-r*.55,1,0,0,r);
   gradient.addColorStop(0,'#c2fdff');gradient.addColorStop(.38,'#488cde');gradient.addColorStop(1,'#091945');
   c.fillStyle=gradient;c.shadowBlur=20;c.shadowColor='#1314268c';c.shadowOffsetY=12;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.shadowBlur=c.shadowOffsetY=0;
   c.rotate(ang);c.lineWidth=2;c.strokeStyle='#fff8';
   for(let n=0;n<4;n++){c.rotate(.76);c.beginPath();c.ellipse(0,0,r*.34,r,0,0,Math.PI*2);c.stroke()}
   for(let k=0;k<seen.length;k++){
     c.rotate(2.4);const o=objs[seen[k]];c.font='bold 16px Microsoft YaHei';
     const len=c.measureText(o.word).width+8;
     c.fillStyle=o.key?'#ffe17b':['#eefff8','#1e42af','#fbfcff'][o.j%3];
     c.fillRect(-len*.5,-r*.85+k%3*13,len,22);c.fillStyle=o.j%3===1&&!o.key?'white':'#11194f';c.fillText(o.word,0,-r*.85+17+k%3*13)
   }
   c.restore();c.restore();
   if(stamp!==start){stamp=start;$('sObj').textContent='直径 '+(r*.4).toFixed(1)+' cm　／　'+seen.length+' 词　 ·　 密文 '+total()+'/3'}
   let dest=target();
   if(dest){
    const a=Math.atan2(dest.y-y,dest.x-x);
    c.save();c.translate(x*sc+ox,y*sc+oy);c.rotate(a);c.translate(sc*r+29,0);c.fillStyle='#ce4c18';c.beginPath();c.moveTo(8,0);c.lineTo(-8,-7);c.lineTo(-8,7);c.fill();c.restore();
    ctx.hint(lock?'还需粘起 '+lock+' 个词条':dest.key?'沿箭头粘取密文「'+dest.word+'」':'拖动或 WASD 滚动　·　粘取下划线词条')
   }
 })
}
function proof8(i){
 const s=scenes8[i],f=folio8();
 panel8('fRecord',title8('INDEX　/　'+s.code,'交叉核实','街区图','map')+'<article id="proof"></article>',act,k=>{if(k==='escape')route8(i);if(['1','2','3'].includes(k))archive8.querySelectorAll('[data-a=answer]')[+k-1]?.click()});
 archive8.style.setProperty('--a',s.ink);
 $('proof').innerHTML='<small>'+s.words.join('　/　')+'</small><h2>'+s.ask+'</h2>'+s.options.map((o,n)=>btn8('answer',(n+1)+'　'+o,n)).join('')+'<p id="proofHint"></p>';
 function act(a,n){
  if(a==='map')return route8(i);
  if(a==='next')return i===2?ending8():route8(i+1);
  if(n!==s.ans){music.cue('error');$('proofHint').textContent=['留意接班时如何核对两张票的叶脉。','想想水上能看得见、能被风吹动的东西。','在没有节目播出的时段，有人敲了几下？'][i];return}
  if(!f.cleared.includes(i)){f.cleared.push(i);save()}
  music.cue('find');
  $('proof').innerHTML='<small>取得道具　／　'+s.gift+'</small><h2>'+s.name+' · 底稿</h2><p>'+s.result+'</p><p>'+s.benefit+'</p>'+btn8('next',i===2?'为街区落款　→':'前往'+scenes8[i+1].name+'　→')+btn8('map','返回街区图')
 }
}
