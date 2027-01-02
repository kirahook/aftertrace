'use strict';
// The title is deliberately still. No tape, audio or clock until the player confirms.
function cover10(callback,site,continuing){
 const gate=$('loading'),button=$('confirm10');
 gate.hidden=false;button.disabled=false;
 $('poster10').querySelector('footer div:last-child small').textContent=site+'　　'+(continuing?'续行':'始发');
 button.querySelector('b').textContent='进入章节';
 function proceed(){
  if(button.disabled)return;
  button.disabled=true;window.removeEventListener('keydown',key,true);
  music.sound();music.cue('spool');
  openDeck(0,callback,site,continuing);gate.hidden=true
 }
 function key(e){
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||!['Enter',' '].includes(e.key))return;
  e.preventDefault();e.stopImmediatePropagation();proceed()
 }
 button.onclick=proceed;window.addEventListener('keydown',key,true);
 gate.classList.add('prepared','reveal')
}
function tab10([name,en,bg,s],i,rows){
 const [x,y]=count8(rows);
 return btn8('pick','<img src="'+tapeJackets[bg]+'" alt=""><i class="corners10"></i><em>'+pad(i+1)+'　/　'+en+'</em>'+
  stamp8(s)+'<span>'+(i?name:'主线调查')+' <i>»</i></span><b>'+pad(x)+'<small> / '+pad(y)+'</small></b>',i,'dTab',name)
}

// Camera, speaking character, choice rail and subtitles share one layout in every chapter.
function portrait10(sheet,id,cls=''){
 const source=source9(sheet+'10');
 return '<div aria-hidden="true" data-cast="'+faceId11(sheet,id)+'" class="actor10 '+sheet+' '+cls+'" style="--pose:url('+source+');--x:'+id%3*50+'%;--y:'+Math.floor(id/3)*100+'%;--turn:'+(
   sheet==='line'&&[0,3].includes(id)||sheet==='voices'&&[1,4].includes(id)||sheet==='cistern'&&[0,3].includes(id)?-1:1)+'"><div></div></div>'
}
function scene10({art,focus='50% 50%',sheet,id=0,who,detail,words,actions,page='',shot=0,cls='',lead=false,close=false,tag='档案回声',hint=''}) {
 const motion=lead?shot%4:(id+shot)%4;
 return '<section data-set="'+art+'" data-beat="'+shot+'" class="stage10 '+cls+(lead?' lead10':'')+' shot'+shot%3+'">'+
 '<img alt="" class="place10" style="object-position:'+focus+'" src="'+source9(art)+'"><div class="wash10"></div>'+
 '<div class="rim10"></div><div class="slate10">'+stamp8(0)+'<div>'+tag+'<small>'+detail+'</small></div></div>'+
 (page?'<div class="count10">'+page+'</div>':'')+(close?dismiss():'')+
 (sheet?portrait10(sheet,id):'')+
 (who.startsWith('苔藓')?'<img src="'+source9('drone')+'" class="mos10" alt="">':'')+
 '<div class="rin10" style="--still:url('+source9('rin10')+');--rp:'+motion*100/3+'%"><canvas width="800" height="800" data-perform="'+motion+'" data-lead="'+Number(lead)+'"></canvas></div>'+
 '<div class="dialog10"><div class="speechText10"><b>'+who+'</b><p>'+words+'</p>'+(hint?'<div class="foot10">'+hint+'</div>':'')+'</div></div>'+
 '<div class="answers10">'+actions+'</div></section>'
}
// The same skinned mesh performs the close-up. Keep the baked view until the first live frame lands.
function play10(host,inScene=false){
 const shot=host.querySelector('.stage10');if(!shot)return;
 const fit=()=>{
   const subtitle=shot.querySelector('.speechText10'),choices=shot.querySelector('.answers10');
   if(!shot.isConnected||!subtitle)return;
   const bottom=innerHeight-subtitle.getBoundingClientRect().top;
   shot.style.setProperty('--choice10',Math.min(innerHeight-choices.offsetHeight-34,bottom+Math.max(16,innerHeight*.05))+'px')
 };
 const portrait=shot.querySelector('[data-cast]');
 if(state.audio&&state.volume&&!state.voiceOff&&!shot.classList.contains('silent13')){
   const rewind=document.createElement('button');
   rewind.type='button';rewind.textContent='↺  重听';rewind.className='rewind18';
   rewind.setAttribute('aria-label','重新播放这句中文配音');
   shot.querySelector('.speechText10>b')?.append(rewind)
 }
 const speaker=portrait?+portrait.dataset.cast:shot.querySelector('.mos10')?30:29;
 const stop17=shot.querySelector('.duty13')?null:music.speak17(speaker,shot.querySelector('.speechText10 p').textContent,shot);
 const stopSet=!inScene&&rig?backdrop18(shot):null;
 const observer=new ResizeObserver(fit);observer.observe(shot);observer.observe(shot.querySelector('.speechText10'));
 const detach=new MutationObserver(()=>{if(!shot.isConnected||host.hidden){stop17?.();stopSet?.();observer.disconnect();detach.disconnect()}});
 detach.observe(host,{childList:true,attributes:true,attributeFilter:['hidden']});
 if(host.id==='transcript')detach.observe($('scope'),{childList:true});fit();
 if(inScene)return;
 film11(shot,+shot.dataset.beat,shot.querySelector('.speechText10 p').textContent);
 const cv=shot.querySelector('.rin10 canvas'),c=cv.getContext('2d'),lead=+cv.dataset.lead,pose=+cv.dataset.perform;
 const low=gentleMotion()||!state.fx,origin=performance.now();let last=-100;
 if(!rig)return;
 const bot=shot.querySelector('.mos10'),visor=bot?document.createElement('canvas'):null;
 if(visor){visor.width=visor.height=420;visor.className='mos10';bot.replaceWith(visor)}
 function render(now){
   if(!cv.isConnected||host.hidden||!cv.getClientRects().length)return;
   if(now-last>=1000/25){
    last=now;
    const t=low?1.4:(now-origin)*.001,signal=motionEase(t*1.48),rise=signal*(.86+.08*Math.sin(1.9*t));
    const act={zoom:lead?1.88:1.79,elevation:.377};
    if(lead){
     if(pose===0)act.listen=rise*.76;
     if(pose===1)act.read=rise*.62;
     if(pose===2)act.reach=rise*.45;
     if(pose===3)act.rest=.36*rise
    }else{
     act.listen=pose===0?.71*rise:0;act.read=pose===1?.33*rise:0;act.hold=pose===2?.22*rise:0
    }
    const yaw=lead?Math.PI+.37+.18*signal:1.15+.57*signal+.16*pose;
    if(!lead&&pose===0)act.listen=rise*.48;
    rig.pose(t+.42,t*.71,0,yaw,0,.012,0,1,1,act);
    c.clearRect(0,0,800,800);c.drawImage(rig.canvas,0,0,800,800);
    if(visor){
      rig.showMoss11(t,rank11(),true);const g=visor.getContext('2d');g.clearRect(0,0,420,420);g.drawImage(rig.canvas,0,0,420,420)
    }
    cv.parentNode.classList.add('live10');lastRigFrame=-1
   }
   if(!low)requestAnimationFrame(render)
 }
 requestAnimationFrame(render)
}
// Keep the original commands, save rules, and conversation locks intact.
function present10(kind,root){
 if(root.querySelector('.stage10')){play10(root);return}
 if(!['talk','teacher','letter','seal','receipt','decision','result'].includes(kind))return;
 const node=root.firstElementChild;
 const all=s=>[...node.querySelectorAll(s)];
 const buttons=all('button:not(.dismiss)');
 if(!buttons.length)return;
 const a={art:region().bg,tag:region().name,who:'凛',detail:'K–07　 /　仿生巡检员',lead:true,
  words:all('p:not(.muted)').map(p=>p.innerHTML).join('<br>'),hint:node.querySelector('p.muted')?.textContent,
  close:!!node.querySelector('.dismiss'),actions:buttons.map(b=>b.outerHTML).join(''),shot:1};
 if(kind==='teacher'){
   const s=stop(),j=railBook().at,p=speech.page;
   Object.assign(a,{art:s.art,tag:s.title,who:s.guide,detail:s.role+'　/　'+s.era,sheet:'line',id:j,lead:false,
     page:pad(p+1)+'　/　06',shot:p,cls:'teaching10',hint:'时空流质者　·　传授结束后恢复移动'})
 }else if(kind==='talk'){
   Object.assign(a,{who:'苔藓',tag:'随行智能　/　MOSS',detail:region().name,shot:0,cls:'radio10'})
 }else if(['letter','seal','receipt'].includes(kind)){
   const j=letters.findIndex(l=>l.title===node.querySelector('h2').textContent);if(j<0)return;
   const l=letters[j],i=kind==='letter'?l.from:l.to;
   Object.assign(a,{tag:l.title,detail:kind==='letter'?'寄件委托　/　'+l.mass+' kg':kind==='seal'?'接收签名':'签收回执',
    sheet:'voices',id:i,who:names[i],lead:false,shot:kind==='letter'?0:1,cls:'mail10'})
 }else{
   Object.assign(a,{who:node.querySelector('h2').textContent,tag:kind==='result'?'记忆已接续':'七号支线',detail:kind==='result'?region().memo:'11.7 MHz',shot:kind==='result'?1:3,cls:'inquiry10'})
 }
 root.className='cinema10';root.innerHTML=scene10(a);play10(root)
}
function echo10(id,title,speaker,msg,footer){
 const tile=$('transcript'),i=[0,1,2,3,4,5,0,0,5,4,2,3][id];
 tile.innerHTML=scene10({art:region().bg+'Echo',sheet:'voices',id:i,who:names[i],tag:title,detail:speaker,words:msg,shot:id%3,
  hint:footer,actions:markup('continueLens','继续观察','','primary')+markup('close','返回遗址','','plain')});
 play10(tile)
}
function reunion10(speaker,txt,final,n,total){
 const old=speaker.startsWith('林遥'),remote=speaker.startsWith('周禾');
 $('overlay').className='cinema10';$('overlay').innerHTML=scene10({
  art:'haven',tag:'七号支线　 /　2118.09.05',detail:'海风月台　·　重逢',who:speaker,words:txt,close:true,
  sheet:old?'line':remote?'voices':null,id:remote?3:5,lead:!old&&!remote,page:pad(n+1)+'　/　'+pad(total),shot:n,cls:'homecoming10',
  actions:cta('nextLine',final?'返回月台':'继续')
 });play10($('overlay'))
}
function witness10(j,step,done,actions){
 const [name,role,title,x,y]=people9[j];
 return scene10({art:'well9',focus:'50% '+[100,55,0][j%3]+'%',sheet:done||step?'gesture':'cistern',id:j,who:name,tag:title,
   detail:'0'+(j%3+1)+' F　／　'+role,words:done?aid9[j-3][1]:step?y:x,page:done?'已交付':(step?'02':'01')+'　/　02',
   shot:step+Number(done),actions,cls:'speech9plus'})
}
function sceneKeys10(e){
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;
 if(e.target?.classList?.contains('rewind18')&&['Enter',' '].includes(e.key)){
  e.preventDefault();e.stopImmediatePropagation();e.target.click();return
 }
 const box=document.querySelector('.stage10 .answers10');
 if(!box||!box.getClientRects().length)return;
 const btns=[...box.querySelectorAll('button')],k=e.key.toLowerCase();
 let chosen;
 if(['arrowup','arrowdown','arrowright','arrowleft'].includes(k)){
  const d=['arrowup','arrowleft'].includes(k)?-1:1,at=btns.indexOf(document.activeElement);
  const id=at<0?(d>0?0:btns.length-1):(at+d+btns.length)%btns.length;
  btns[id]?.focus({preventScroll:true})
 }else if(/^[1-4]$/.test(k))chosen=btns[+k-1];
 else if(['enter',' ','e'].includes(k)){
   if(e.target?.closest?.('button.dismiss'))return;
   if(!btns.includes(e.target)&&btns.length>1&&(box.querySelector('[data-a=answer]')||mode==='seal'||mode==='decision'||(mode==='teacher'&&speech.page===3&&speech.decision==null))){
    btns[0].focus({preventScroll:true})
   }else chosen=btns.includes(e.target)?e.target:btns.find(b=>b.classList.contains('primary')||b.classList.contains('go9'))||btns[0]
 }else return;
 e.stopImmediatePropagation();e.preventDefault();chosen?.click()
}
window.addEventListener('keydown',sceneKeys10,true);


const holos10=new Map();
function railHolo10(j){
 if(holos10.has(j))return holos10.get(j);
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');g.drawImage(img.line10,j%3*512,Math.floor(j/3)*512,512,512,0,0,512,512);
 g.globalCompositeOperation='source-atop';g.fillStyle='#9df9f722';
 for(let k=0;k<512;k+=7)g.fillRect(0,k,512,2);
 g.globalCompositeOperation='destination-in';const f=g.createLinearGradient(0,205,0,430);
 f.addColorStop(0,'#fff');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,512,512);
 holos10.set(j,c);return c
}
