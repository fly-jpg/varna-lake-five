'use strict';
(()=>{
 const get=id=>document.getElementById(id),stage=get('stage'),flight=get('flight'),sky=get('sky'),cv=get('flight-view'),ctx=cv.getContext('2d',{alpha:false});
 const title=get('title'),down=stage.querySelector('.down'),pins=get('pins'),note=stage.querySelector('.map-note'),arrive=stage.querySelector('.arrive');
 const narrow=matchMedia('(max-aspect-ratio:4/5)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x),ramp=(x,a,b)=>ease(clamp((x-a)/(b-a)));
 const save=navigator.connection?.saveData,base='assets/motion/';
 let mobile,kind,still,bank,land,wide,width,height,range,raf=0,target=1,queue=[],busy=0,epoch=0,dir=1,firstError=false;
 const cache=new Map(),pending=new Set(),failed=new Set();
 const ready=a=>a&&a.complete&&a.naturalWidth;
 function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
 function image(src){const a=new Image();a.decoding='async';a.onload=schedule;a.src=src;return a}
 function clear(){for(const a of cache.values())a.close?.();cache.clear();queue=[]}
 function resize(){
  width=stage.clientWidth;height=stage.clientHeight;range=Math.max(1,flight.offsetHeight-height);
  let d=Math.min(devicePixelRatio||1,narrow.matches?2:1.5,Math.sqrt((narrow.matches?1450000:2500000)/(width*height)));
  const w=Math.round(d*width),h=Math.round(d*height);
  if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;ctx?.setTransform(w/width,0,0,h/height,0,0)}
  if(mobile!==narrow.matches){mobile=narrow.matches;kind=mobile?'m':'d';epoch++;clear();failed.clear();pending.clear();bank=land=wide=null;firstError=false}
  still=!ctx||calm.matches||save;get('panorama').style.top=range+'px';schedule()
 }
 function photo(p){
  const approach=still?1:ramp(p,.31,.632);
  const fw=Math.min(width*1.105,Math.max(width,height*1.25))*(1.015+.06*approach);
  const fx=width/2-(.462-.025*approach)*fw,fy=height*(.84-.324*approach)-fw*.28125;
  const bw=fw,bx=fx,by=fy-fw*.15875;
  const grad=ctx.createLinearGradient(0,0,0,height);grad.addColorStop(0,'#83adc7');grad.addColorStop(.33,'#c7d6de');grad.addColorStop(.45,'#aabcc0');grad.addColorStop(.76,'#414d3d');grad.addColorStop(1,'#23252a');
  ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);
  const img=wide;
  if(!ready(img))return;
  ctx.drawImage(img,bx,by,bw,.75*bw);
  if(by>0){
   const g=ctx.createLinearGradient(0,by-1,0,by+bw*.053);g.addColorStop(0,'#bbcedb');g.addColorStop(1,'#bbcedb00');
   ctx.fillStyle='#bbcedb';ctx.fillRect(0,0,width,by+1);ctx.fillStyle=g;ctx.fillRect(0,by-1,width,bw*.054+2);
  }
  const edge=Math.min(by+bw*.75,fy+fw*.5625+fw*.056);
  if(edge<height+6){
   let g=ctx.createLinearGradient(0,edge-bw*.084,0,edge);g.addColorStop(0,'#23252a00');g.addColorStop(1,'#23252a');
   ctx.fillStyle=g;ctx.fillRect(0,edge-bw*.084,width,height);
  }
  if(!pins.hidden)for(const el of pins.children){
   el.style.left=fx+Number(el.dataset.x)/1448*fw+'px';
   el.style.top=fy+(Number(el.dataset.y)-230)/1448*fw-Math.min(55,height*.04)-14+'px';
  }
 }
 let current=null,last=0;
 function draw(now){
  raf=0;if(document.hidden||document.querySelector("#interior").open)return;
  const goal=clamp(-flight.getBoundingClientRect().top/range)*(still?1:.655);
  const delta=Math.min(42,Math.max(1,now-last));last=now;
  if(current===null||still||Math.abs(goal-current)>.28||Math.abs(goal-current)<.00025)current=goal;
  else{current+=(goal-current)*(1-Math.exp(-delta/72));schedule()}
  const p=current;
  const t=still?(p>.45?1:0):ramp(p,0,.085);
  title.inert=t>.5;title.style.opacity=1-t;title.style.transform='translate3d(0,'+(-50-t*22)+'%,0) scale('+(1-.045*t)+')';
  down.style.opacity=1-ramp(p,0,.13);down.hidden=p>.14;
  pins.hidden=note.hidden=!(still?p>.45:p>=.615&&p<=.752);arrive.hidden=p<.615||!ready(wide);
  if(p>.001&&!still&&!bank)bank=image(base+kind+'-bank.webp');
  if((p>.012||still)&&!wide){wide=image('assets/photo/'+(mobile?'mobile':'overview')+'40.webp');wide.onerror=()=>{if(!firstError){firstError=true;wide.src='assets/photo/complex-v27.jpg?v=30'}}}

  if(!ctx){if(p>.45&&ready(wide)){sky.parentElement.style.visibility='hidden';stage.style.background='center / contain no-repeat url('+wide.src+')';pins.hidden=note.hidden=true;arrive.hidden=false}else{sky.parentElement.style.visibility='';stage.style.background=''}return}
  if(!ready(wide)){pins.hidden=note.hidden=true;if(p>.29){cv.classList.remove('live');arrive.hidden=p<.59;return}}
  if(!p||(!ready(sky)&&(!ready(wide)||p<.45))){cv.classList.remove('live');return}
  if(!ready(sky)){photo(.65);cv.classList.add('live');return}
  const reveal=ready(wide)?(still?Number(p>.45):Number(p>=.298)):0;
  if(reveal)photo(p);
  if(reveal<1){
   const a=still?0:ramp(p,.025,.32),z=1/(1-.49*a),w=sky.naturalWidth,h=sky.naturalHeight,b=Math.max(width/w,height/h)*z;
   ctx.globalAlpha=1-reveal;ctx.drawImage(sky,(width-w*b)/2,(height-h*b)*.55-height*.17*a,w*b,h*b);ctx.globalAlpha=1;
  }
  if(!still&&p<.64){
   // Perspective projection of near and far cloud banks on opposite sides of the flight path.
   const fog=ramp(p,.14,.275)*(1-ramp(p,.335,.50));
   ctx.globalAlpha=fog;ctx.fillStyle='#e3e3df';ctx.fillRect(0,0,width,height);
   if(ready(bank))for(const [side,depth,lift,offset] of [[1,1.48,.57,.45],[-1,1.19,.7,.33],[1,1,.95,.15]]){
    const v=ramp(p,.09,.55),z=1/(depth-.81*v),w=Math.max(width,height*.94)*1.44*z,h=w*bank.naturalHeight/bank.naturalWidth;
    ctx.save();ctx.globalAlpha=ramp(p,.08,.34)*(1-ramp(p,.34,.605))*.76;
    ctx.translate(width/2-side*width*offset*z,height*(lift-.41*v*z));ctx.scale(side,1);ctx.drawImage(bank,-w*.31,-h*.35,w,h);ctx.restore()
   }
   ctx.globalAlpha=1;
  }
  cv.classList.add('live');

 }
 new ResizeObserver(resize).observe(stage);calm.addEventListener('change',resize);narrow.addEventListener('change',resize);
 addEventListener('scroll',schedule,{passive:true});addEventListener('pageshow',resize);sky.addEventListener('load',schedule);
 document.addEventListener('visibilitychange',()=>document.hidden?clear():schedule());
 document.addEventListener('roomopen',clear);get('interior').addEventListener('close',schedule);
 resize();
})();
