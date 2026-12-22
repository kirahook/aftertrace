'use strict';
// Two reusable transition passes. Project a tiled room or an advected cluster in screen space.
let transit12=0;
function trace12(kind='fold',cx=.5,cy=.48){
 if(!state.fx||gentleMotion())return;
 const id=++transit12,old=$('transit12');old?.remove();
 const c=document.createElement('canvas');c.id='transit12';document.body.append(c);c.setAttribute('aria-hidden','true');
 const g=c.getContext('2d'),d=Math.min(1.45,devicePixelRatio,1630/innerWidth);
 const w=c.width=innerWidth*d,h=c.height=innerHeight*d,scale=Math.min(w,h),ink=kind==='cloud';
 const {sin:S,cos:C,PI}=Math,ease=t=>.5-C(PI*clamp(t,0,1))*.5;
 const dots=Array.from({length:ink?1420:0},(_,j)=>{
   const u=Math.random()*2-1,a=5.73*j,l=Math.sqrt(1-u*u)*(.72+.28*Math.random());
   return [C(a)*l,u,S(a)*l,Math.random()**2*3+.6,Math.random()]
 });
 const palette=['#1d151d','#120e19','#271621','#100f18','#a91f31','#df142f','#ff8194','#ffe2de','#fdfbf3'];
 let start;
 function go(now){
   if(id!==transit12){c.remove();return}
   start??=now;
   const t=(now-start)/(ink?1050:815);
   if(t>=1){c.remove();return}
   const q=ease(t*3.5)*(1-ease((t-.63)*2.71));
   g.clearRect(0,0,w,h);g.save();g.translate(w*cx,h*cy);g.globalAlpha=q;
   if(ink){
    const R=scale*.18,phase=t*5.8;
    const a=g.createRadialGradient(0,0,0,0,0,R*1.96);a.addColorStop(0,'#d5e4eab9');a.addColorStop(1,'#d3e6ef00');
    g.fillStyle=a;g.fillRect(-2*R,-2*R,R*4,R*4);
    const f=dots.map(([x,y,z,r,u],j)=>{
     const f=phase+2.13*y+S(t*8+z)*.86,b=x*C(f)-z*S(f),v=z*C(f)+x*S(f),k=1.5/(1.91-v*.58);
     const scatter=(1-ease(t*2.7))*(.28+u*1.87)+ease((t-.58)*2.41)*u*4;
     return [R*((b*.83+.7*S(3*y-phase))*k+scatter*x),R*(1.22*y*k+scatter*z),k,r*k*R/101,Math.floor((.55+.44*S(b*5+v*4+u*4+phase))*8.9),j]
    }).sort((a,b)=>a[2]-b[2]);
    for(const [x,y,k,r,index,j] of f){
      g.fillStyle=palette[index];g.beginPath();g.arc(x,y,r,0,6.29);g.fill();
      if(j%21===0){g.fillStyle='#fff9';g.fillRect(x-r*.6,y-r*.61,r*.51,r*.51)}
      if(j%167===0){g.strokeStyle='#f5fcffcf';g.strokeRect(x-6,y-6,12,12);g.fillStyle='#ffffff';g.font='10px monospace';g.fillText(String(j+10),x+9,y)}
    }
    g.strokeStyle='#f03657';g.strokeRect(-R*1.73,R*(t-.5)*2.12,R*3.46,1)
   }else{
    const size=Math.max(w/17,h/9),rise=scale*.24;
    g.fillStyle='#040c13a9';g.fillRect(-w,-h,w*2,h*2);
    for(let s=-13;s<=14;s++)for(let i=-7;i<=7;i++){
      const j=s-i;if(Math.abs(j)>7)continue;
      const a=ease((t-.012*(i+j+14))*4),b=ease((t-.42-.011*(i+j+14))*4);
      const u=a*(1-b),x=(i-j)*size,y=s*size*.52-rise*(1-a)+rise*b;
      if(u<=0)continue;
      const wall=((i===-3&&j<3)||(j===-3&&i<4)||(i===3&&j>1))&&s!==-3;
      const top=y-(wall?rise*.71*u:0);
      const face=(fill,...v)=>{
       g.beginPath();g.moveTo(v[0],v[1]);for(let v0=2;v0<v.length;v0+=2)g.lineTo(v[v0],v[v0+1]);
       g.closePath();g.fillStyle=fill;g.fill();g.stroke()
      };
      g.globalAlpha=q*u;g.strokeStyle='#98e7eaae';g.lineWidth=.83;
      face((i*j)%13===1?'#e97393b8':(i+j)%3?'#b2e6e55d':'#d8fffdbf',x,top-size*.52,x+size,top,x,top+size*.52,x-size,top);
      if(wall){
       face('#85bdb8be',x-size,top,x,top+size*.52,x,y+size*.52,x-size,y);
       face('#22323ceb',x+size,top,x,top+size*.52,x,y+size*.52,x+size,y)
      }
      g.fillStyle='#fff';g.fillRect(x-1,top-1,2,2)
    }
   }
   g.restore();requestAnimationFrame(go)
 }
 requestAnimationFrame(go)
}

// A lens pass on the scenery only. Cache a small optical print, keeping the action plane crisp.
// The moving frame and the cached detail share identical camera bounds.
let optical12;
function plate12(source,x,y,w,h,area){
 ctx.drawImage(source,x,y,w,h);
 if(!state.fx)return;
 if(optical12?.source!==source){
  const print=document.createElement('canvas'),g=print.getContext('2d'),rail=area>=7;
  const wide=print.width=rail?1344:1024,tall=print.height=Math.ceil(wide*source.height/source.width);
  const img=document.createElement('canvas'),v=img.getContext('2d');
  img.width=wide;img.height=tall;
  v.filter='blur(2.1px)';v.drawImage(source,-4,-4,wide+8,tall+8);
  const hues=['#708e93','#5882b0','#978286','#e0c69f','#8aa36c','#7598bc','#cb9d73','#947e76','#82c5ae','#7599c8','#99c5b1','#ac975e'];
  const tone=hues[area]||'#828ea2';
  g.drawImage(img,0,0);g.globalAlpha=.12;g.fillStyle=tone;g.fillRect(0,0,wide,tall);g.globalAlpha=1;
  const f=g.createLinearGradient(0,0,0,tall);
  f.addColorStop(0,'#0009');f.addColorStop(.28,'#0005');f.addColorStop(.46,'#0003');f.addColorStop(.63,'#0000');f.addColorStop(.84,'#0000');f.addColorStop(1,'#0008');
  g.globalCompositeOperation='destination-in';g.fillStyle=f;g.fillRect(0,0,wide,tall);
  g.globalCompositeOperation='source-over';
  const colour=['#fff4cd','#55d6bb','#f3a388','#73a6ff'];
  const glyphs=['+','∴','⊿','∟','⌁','×','○'];
  for(let i=0;i<115;i++){
    const a=(i*53%119)/119,b=.07+(i*131%73)/83;if(b>.36&&b<.88&&a>.15&&a<.85)continue;
    const px=a*wide,py=b*tall;
    g.fillStyle=colour[i%4];g.globalAlpha=.18;g.font=(4+i%5)+'px monospace';
    g.fillText(glyphs[i%7],px,py)
  }
  optical12={source,print}
 }
 ctx.drawImage(optical12.print,x,y,w,h)
}
