'use strict';
// Anticipation, settle, contact hold and slower recovery. Shared with live pickups.
function motionEase(t){t=Math.max(0,Math.min(t,1));return t*t*t*(10+t*(-15+6*t))}
function gather(u){return motionEase((u-.022)/.428)*(1-motionEase((u-.535)/.465))}
const portraitAtlas=document.createElement('canvas');
portraitAtlas.width=196;portraitAtlas.height=228;
portraitAtlas.getContext('2d').putImageData(new ImageData(Uint8ClampedArray.from(atob(sourcePortrait),b=>b.charCodeAt(0)),196,228),0,0);
// Shared clip descriptions drive the model viewer and exported glTF tracks.
const linClips=[
 ['Idle','待机',5],['Walk','行走',1],['Scan','扫描',2],['Run','奔跑',.75],['Retrieve','拾取',1.65],
 ['Decode','读档',3],['Dispatch','投递',2],['Greet','致意',2.45],['Carry','负重',1.25],['Brace','稳住',2],['Listen','监听',2.6],['Leap','起跳',1.25],['Tow','悬索',2.5],['Land','落地',1.25],['Drift','滑翔',2.5],['Surge','踏浪',1.24],['Chime','击钟',1.5],['Attune','共鸣',3.2],['Pivot','转身',1.94],['Ladder','攀爬',1.6],['Patch','接线',2.4],['Shelter','搀扶',2.8]
];
function clipFrame(id,u){
 const q=Math.min(1,Math.sin(Math.PI*u)**2*1.64),walk=[1,3,8].includes(id)?1:0;
 const act={};if(id>2&&id<=10)act[['run','pick','read','reach','wave','carry','brace','listen'][id-3]]=walk||q;
 if(id===4)act.pick=gather(u);
 if(id===11){act.land=gather(u*2.35)*.52;act.jump=motionEase((u-.31)*3.7)*(1-motionEase((u-.72)*3.59))}
 if(id===12)act.hang=q;
 if(id===13)act.land=gather(u);
 if(id===14){act.hang=q*.47;act.jump=q*.53;act.lean=Math.sin(Math.PI*2*u)*.29*q}

 if(id===15){act.burst=motionEase(u*4)*(1-motionEase((u-.48)*3.1));act.land=.58*gather((u-.67)*3.1)}
 if(id===16){act.conduct=Math.sin(Math.PI*u)**2;act.rest=.65*q}
 if(id===17){act.rest=q;act.conduct=q*Math.max(0,Math.sin(6*Math.PI*u))}
 if(id===18){act.twist=Math.sin(Math.PI*2*u)*q;act.lean=act.twist*.56;act.listen=q*.5}
 if(id===19)act.climb=1;
 if(id===20)act.patch=q;
 if(id===21)act.hold=q;
 return {t:(1-Math.cos(2*Math.PI*u))*linClips[id][2]*.5,phase:Math.PI*2*u,walk,scan:id===2?q:0,act}
}
