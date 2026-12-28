'use strict';
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
const homes=[{id:1,type:'large',x:465,y:698},{id:2,type:'small',x:615,y:683},{id:3,type:'small',x:747,y:675},{id:4,type:'large',x:877,y:663},{id:5,type:'large',x:1026,y:660}];
const specs41={large:{price:260000,area:246,living:36.05,veranda:22.13,study:9.13},small:{price:220000,area:193,living:36.67,veranda:17.38}};
homes.forEach(h=>Object.assign(h,specs41[h.type],{status:null}));
let chosen41=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),portrait=matchMedia('(max-width: 760px)');
const home=()=>homes[selected-1],room=$('#interior'),plan=$('#plan-dialog'),gallery=$('#gallery'),model=$('#model-view');
let selected=1,floor=1,request=0,modelViewer=null,started=false,token=0,drag=null;
$('#houses').innerHTML=homes.map(h=>'<button data-house="'+h.id+'" aria-label="Дом '+h.id+'">'+pad(h.id)+'</button>').join('');
$('#pins').innerHTML=homes.map(h=>'<button class="pin" data-house="'+h.id+'" data-x="'+h.x+'" data-y="'+h.y+'" aria-label="Выбрать дом '+h.id+'"><span>'+pad(h.id)+'</span></button>').join('');
let side='front';
const src=n=>'assets/homes/'+side+n+'.webp';
async function select(id,animate=true){
 selected=(id+4)%5+1;const ticket=++token,n=selected;
 document.querySelectorAll('#houses button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.house===n)));
 const img=new Image();img.alt=t('house')+' '+n+', '+t(side);img.src=src(n);img.decoding='async';
 const copy=$('#copy'),motion=animate&&!reduced.matches;
 copy.getAnimations().forEach(a=>a.cancel());
 if(motion)copy.animate([{opacity:1},{opacity:.25,transform:'translateY(-5px)'}],{duration:170,fill:'forwards'});
 const delay=ms=>new Promise(r=>setTimeout(r,ms));
 const decoded=img.decode().catch(async()=>{await delay(150);img.src=src(n)+'&retry=1';return img.decode()}).catch(()=>{img.src='assets/photo/complex-v27.jpg?v=31';return img.decode().catch(()=>{})});
 await Promise.all([delay(motion?165:0),Promise.race([decoded,delay(450)])]);
 if(ticket!==token)return;
 if(chosen41&&!plan.open&&!room.open)history.replaceState(history.state,'',link39(n));
 $('#number').textContent='№'+n;$('#counter').textContent=pad(n);
 updateFacts();
 later39(n);
 copy.getAnimations().forEach(a=>a.cancel());
 if(motion){
  copy.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.2,.7,.25,1)'});
  for(const el of [$('#counter'),$('#number'),$('#living')])el.animate([{opacity:0,filter:'blur(3px)'},{opacity:1,filter:'none'}],{duration:520});
 }
 await decoded;if(ticket!==token)return;
 const shots=$('.shots');while(shots.children.length>1)shots.firstChild.remove();
 shots.style.setProperty("--back","url("+img.src+")");shots.append(img);requestAnimationFrame(()=>{if(ticket===token){img.className='current';setTimeout(()=>{if(ticket===token)while(shots.firstChild!==img)shots.firstChild.remove()},760)}});
}
function start(){if(!started){started=true;select(selected,false)}}
new IntersectionObserver(entries=>{if(entries[0].isIntersecting)start()},{rootMargin:'75% 0px'}).observe(gallery);
portrait.addEventListener('change',()=>{if(started)select(selected,false)});
function move(delta){chosen41=true;select(selected+delta)}
$('#prev').onclick=()=>move(-1);$('#next-home').onclick=()=>move(1);
gallery.addEventListener('pointerdown',e=>{if(e.target.closest('button,a')||e.button!==0)return;drag=[e.clientX,e.clientY];gallery.setPointerCapture(e.pointerId)});
gallery.addEventListener('pointerup',e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];drag=null;if(Math.abs(x)>Math.max(34,Math.abs(y)*1.25))move(x<0?1:-1)});
gallery.addEventListener('pointercancel',()=>drag=null);
let preview=1,noGL=false;
let view38='render';
function showPlan(n){
 if(!plan.open)view38='render';
 const site=view38==='site',drawing=view38==='drawing';
 plan.dataset.view=view38;
 for(const b of document.querySelectorAll('button[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view38));
 $('#expand38').hidden=!drawing;
 $('#site38').hidden=!site;
 if(site)drawSite38();
 preview=n;warm39(n);
 $('#rotate').hidden=noGL;

 $('#plan-house').textContent=t('house')+' №'+selected;
 $('#plan-title').textContent=site?t('site38'):t('floor'+n);
 $('#plan-image').src='assets/plans/'+home().type+'-'+n+(drawing?'.png':'.jpg?v=31');
 $('#plan-image').alt=$('#plan-title').textContent;
 document.querySelectorAll('[data-plan]').forEach(b=>{const on=Number(b.dataset.plan)===n;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
}
function flat(){
 if(!room.open)return;
 room.removeAttribute('aria-busy');$('#status').textContent=t('flat');noGL=true;
 showPlan(floor);if(!plan.open)plan.showModal();
}
async function loadFloor(n){
 const run=++request,entering=!room.open;floor=n;window.render41?.();
 if(entering){
  document.dispatchEvent(new Event('roomopen'));room.showModal();
  if(!reduced.matches)room.animate([{opacity:0,transform:'scale(.965)'},{opacity:1,transform:'none'}],{duration:470,easing:'cubic-bezier(.22,.7,.21,1)'});
 }
 $('#room-eyebrow').textContent=t('house')+' №'+selected;
 $('#room-name').textContent=t('floor'+n);
 $('#next').textContent=n<3?t('floor'+(n+1)):t('back');
 document.querySelectorAll('[data-floor]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.floor)===n);b.setAttribute('aria-pressed',String(Number(b.dataset.floor)===n))});
 if(entering)model.style.opacity='0';room.setAttribute('aria-busy','true');$('#status').textContent=t('loading');
 try{
  if(!modelViewer)modelViewer=new FloorViewer(model);noGL=false;
  if(entering)modelViewer.reset();
  const ready=modelViewer.load(home().type,n,async()=>{
   if(!entering&&!reduced.matches&&run===request){
    model.style.opacity='.13';await new Promise(r=>setTimeout(r,185));
   }
  });
  const ok=await ready;
  if(!ok||run!==request||!room.open)return;
  room.removeAttribute('aria-busy');modelViewer.draw();model.style.opacity='1';$('#status').textContent=t('drag');
 }catch{if(run===request)flat()}
}
model.addEventListener('modelerror',flat);
room.addEventListener('close',()=>{request++;if(modelViewer)modelViewer.run++;model.style.opacity='0'});
$('#enter').onclick=()=>loadFloor(1);$('#back').onclick=()=>room.close();
$('#next').onclick=()=>floor<3?loadFloor(floor+1):room.close();
$('#plans').onclick=()=>{showPlan(floor);plan.showModal()};$('#close-plan').onclick=()=>plan.close();
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.house){chosen41=true;
  started=true;
  if(!b.classList.contains('pin')){select(+b.dataset.house);return}
  // A direct selection skips the closing dolly to the leftmost frontage.
  const n=+b.dataset.house,section=$('#residences');
  const reveal=async()=>{
   await Promise.race([select(n,false),new Promise(resolve=>setTimeout(resolve,480))]);
   section.scrollIntoView({behavior:'instant'});
   if(!reduced.matches)gallery.animate([{transform:'scale(.96)',opacity:.35},{transform:'scale(1)',opacity:1}],{duration:570,easing:'ease-out'});
   section.focus({preventScroll:true});
  };
  if(!reduced.matches&&document.startViewTransition)document.startViewTransition(reveal);
  else reveal();
 }
 if(b.dataset.preview){showPlan(+b.dataset.preview);plan.showModal()}
 if(b.dataset.floor&&+b.dataset.floor!==floor)loadFloor(+b.dataset.floor);
 if(b.dataset.plan)showPlan(+b.dataset.plan);
});
document.addEventListener('keydown',e=>{
 if($('#schedule34').open||$('#box39').open||$('#schedule34').open||plan.open||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 const inc=e.key==='ArrowRight'?1:-1;
 if(room.open&&modelViewer){e.preventDefault();modelViewer.yaw+=inc*.2;modelViewer.draw()}
 else if($('#residences').getBoundingClientRect().bottom>innerHeight*.45&&gallery.getBoundingClientRect().top<innerHeight*.45){e.preventDefault();move(inc)}
});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
$('#rotate').onclick=()=>{if(room.open)plan.close();if(!room.open||preview!==floor)loadFloor(preview)};
plan.addEventListener('close',()=>{if(noGL&&room.open)room.close()});
$('#plus').onclick=()=>modelViewer?.zoom(.86);
$('#minus').onclick=()=>modelViewer?.zoom(1/.86);
const all=s=>[...document.querySelectorAll(s)];
function updateFacts(){
 window.render41?.();
 $('[data-t=bedFloor]').textContent=t(home().type==='large'?'flex34':'bedFloor');$('#bedsCount').textContent=home().type==='large'?'3 + 1':'3';
 $('#total31').textContent='≈ '+home().area+' м²';
 $('#position').textContent=t(selected===1?'left':selected===5?'right':'mid');
 $('#living').textContent=String(home().living).replace('.',',');
 $('#description').textContent=$('#more39 p').textContent=t(home().type);
 const en=locale==='en',cost=home().price;
 $('#amount').textContent=en?'€'+cost.toLocaleString('en-GB'):String(cost/1000)+' 000 €';
 $('#dimension').textContent=en?'3.30 × 5.50 m':'3,30 × 5,50 м';
 $('#unit').textContent=en?'m²':'м²';
 if(en){$('#living').textContent=$('#living').textContent.replace(',','.');$('#total31').textContent=$('#total31').textContent.replace('м²','m²')}
 for(const b of all('.previews [data-preview]')){
  const i=b.dataset.preview;
  b.querySelector('span').textContent=t('floor'+i);
  b.setAttribute('aria-label',t('scheme')+' · '+t('floor'+i));
  if(started)b.querySelector('img').src='assets/plans/'+home().type+'-'+i+'.webp?v=31';
 }
}
const buttons=[$('#lang'),$('#menu')];
function pop(active=null){
 for(const b of buttons){
  b.setAttribute('aria-expanded',String(b===active));
  document.getElementById(b.getAttribute('aria-controls')).hidden=b!==active;
 }
}
for(const b of buttons)b.onclick=()=>pop(b.getAttribute('aria-expanded')==='true'?null:b);
document.addEventListener('click',e=>{if(!e.target.closest('#lang,#menu'))pop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){buttons.find(b=>b.getAttribute('aria-expanded')==='true')?.focus();pop()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('.mast'))pop()});
let topic=0,sceneReady=false,revision=0;
function changeTopic(n){
 topic=(n+3)%3;
 const seq=++revision,i=[3,5,2][topic];
 $('#story-text').textContent=t('story'+topic);
 $('#picture-n').textContent=pad(topic+1)+' / 03';
 all('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.topic===topic)));
 if(!sceneReady)return;
 const img=new Image(),frame=$('#pictures');
 img.alt=t(['view','quiet','plot'][topic])+' · '+t('drone');
 img.style.objectPosition=['50% 1%','50% 26%','50% 70%'][topic];
 img.sizes='(max-width:740px) 100vw, 55vw';
 img.srcset='assets/place/'+i+'-800.webp 800w, assets/place/'+i+'-1680.webp 1680w';
 img.src='assets/place/'+i+'-800.webp';
 img.decode().catch(()=>{}).then(()=>{
  if(seq!==revision||!img.naturalWidth)return;
  frame.append(img);
  if(!reduced.matches&&frame.children.length>1)img.animate([{opacity:0,transform:'scale(1.025)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'});
  setTimeout(()=>{if(seq===revision)while(frame.firstChild!==img)frame.firstChild.remove()},560);
 });
}
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){sceneReady=true;changeTopic(topic);o.disconnect()}},{rootMargin:'65% 0px'}).observe($('#place'));
for(const b of all('[data-topic]'))b.onclick=()=>changeTopic(+b.dataset.topic);
$('#pic-prev').onclick=()=>changeTopic(topic-1);$('#pic-next').onclick=()=>changeTopic(topic+1);
let slide;
$('#scenery').onpointerdown=e=>{if(!e.target.closest('button')){slide=[e.clientX,e.clientY];$('#scenery').setPointerCapture(e.pointerId)}};
$('#scenery').onpointerup=e=>{if(!slide)return;const dx=e.clientX-slide[0],dy=e.clientY-slide[1];slide=null;if(Math.abs(dx)>Math.max(32,Math.abs(dy)))changeTopic(topic+(dx<0?1:-1))};
$('#scenery').onpointercancel=()=>slide=null;
function translate(code){
 locale=code;document.documentElement.lang=code;
 document.title=t('h1')+' '+t('h2')+' — '+t('place').replace('   /   ',', ');
 $('meta[name=description]').content=document.title+'. '+t('story2');
 $('#lang i').className='flag '+code;$('#lang span').textContent=code==='uk'?'UA':code.toUpperCase();
 for(const b of all('[data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===code));
 for(const b of all('[data-t]'))b.textContent=t(b.dataset.t);
 for(const b of all('[data-aria]'))b.setAttribute('aria-label',t(b.dataset.aria));
 for(const b of all('[data-alt]'))b.alt=t(b.dataset.alt);
 $('#sky').alt=t('sky');
 $('h1').innerHTML=t('h1')+'<br><em>'+t('h2')+'</em>';
 for(const [sel,key] of Object.entries({'.place':'place','.down span':'down','.map-note':'pick','.index .label':'homes','#plans':'scheme'}))$(sel).textContent=t(key);
 for(const [sel,key] of Object.entries({'#flight':'fly','#residences':'homes','#pins':'pick','.stepper':'homes','#houses':'choose','#prev':'prevHome','#next-home':'nextHome','#floors':'selectFloor','#plan-tabs':'selectFloor','#model-view':'model'}))$(sel).setAttribute('aria-label',t(key));
 for(const b of all('[data-house]'))b.setAttribute('aria-label',t('house')+' '+b.dataset.house);
 for(const b of all('[data-floor]'))b.querySelector('span').textContent=t('floor'+b.dataset.floor);
 for(const b of all('[data-plan]'))b.textContent=t('floor'+b.dataset.plan);
 for(const img of all('.shots img'))img.alt=t('house')+' '+selected+', '+t(side);
 updateFacts();changeTopic(topic);
}
for(const b of all('[data-lang]'))b.onclick=()=>{translate(b.dataset.lang);try{localStorage.setItem('varna.locale',locale)}catch{}pop();$('#lang').focus({preventScroll:true})};
translate(locale);
const mast=$('.mast');
let lastY=scrollY,near=false;
function compact(){
 const y=scrollY;
 mast.classList.toggle('compact',y>75);
 if(Math.abs(gallery.getBoundingClientRect().top)<10&&!near){mast.classList.add('away');return}
 if(y<75||near||y<lastY-3)mast.classList.remove('away');
 else if(y>lastY+3&&!mast.querySelector('[aria-expanded=true]'))mast.classList.add('away');
 if(Math.abs(y-lastY)>3)lastY=y;
}
addEventListener('scroll',compact,{passive:true});compact();
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 near=e.clientY<90||mast.contains(e.target);
 if(near)mast.classList.remove('away');
 else if(scrollY>75&&!mast.querySelector('[aria-expanded=true]'))mast.classList.add('away');
});
for(const b of all('.turn'))b.onclick=()=>{
 const n=((plan.open?preview:floor)+Number(b.dataset.dir)+2)%3+1;
 if(plan.open)showPlan(n);else loadFloor(n);
};
for(const button of all('[data-side]'))button.onclick=()=>{
 side=button.dataset.side;
 all('[data-side]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 select(selected,false);
};
// Each vertical swipe advances one scene. Leave ordinary scrolling below the cards.
let gesture=null;
const panel=$('#residences'),pan=$('#panorama');
document.addEventListener('touchstart',e=>{
 gesture=null;
 if(e.touches.length!==1||document.querySelector("dialog[open]")||room.open||plan.open||e.target.closest('.mast'))return;
 const {clientX:x,clientY:y}=e.touches[0],top=panel.getBoundingClientRect().top;
 if(top < -5||!e.target.closest('#flight,#residences'))return;
 gesture={x,y,top,card:e.target.closest('#residences'),step:top<=5?2:pan.getBoundingClientRect().top>innerHeight*.45?0:1};
},{passive:true});
document.addEventListener('touchmove',e=>{
 const g=gesture;if(!g||e.touches.length!==1){gesture=null;return}
 const a=e.touches[0],dx=a.clientX-g.x,dy=a.clientY-g.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
 if(g.step===2&&dy<0&&Math.abs(dy)>Math.abs(dx)&&panel.offsetHeight>innerHeight+8){gesture=null;return}
 if(e.cancelable)e.preventDefault();
},{passive:false});
document.addEventListener('touchcancel',()=>gesture=null);
document.addEventListener('touchend',e=>{
 const g=gesture;gesture=null;if(!g)return;
 const a=e.changedTouches[0],dx=a.clientX-g.x,dy=a.clientY-g.y;
 if(Math.abs(dx)>Math.abs(dy)){
  if(Math.abs(dx)>32&&g.card&&!gallery.contains(e.target))move(dx<0?1:-1);
  return;
 }
 if(Math.abs(dy)<27)return;
 if(!g.card&&scrollY>4&&pan.getBoundingClientRect().top>6){
  if(reduced.matches)(dy>0?$('#flight'):pan).scrollIntoView({behavior:'instant'});else glide34(dy>0);return;
 }
 const dest=[$('#flight'),pan,panel,$('#stats41')][Math.max(0,g.step+(dy<0?1:-1))];
 if(dest===panel){start();chosen41=true;render41()}
 if(dest===pan&&g.step===0&&!reduced.matches)glide34();
 else if(dest===$('#flight')&&!reduced.matches)glide34(true);
 else dest.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
},{passive:true});
let glideID=0;
function stopGlide(){cancelAnimationFrame(glideID)}
for(const ev of ['touchstart','pointerdown','wheel','keydown'])window.addEventListener(ev,stopGlide,{passive:true,capture:true});
function glide34(reverse=false){
 stopGlide();
 const from=scrollY,delta=reverse?-scrollY:pan.getBoundingClientRect().top,start=performance.now(),duration= Math.max(450,3100*Math.min(1,Math.abs(delta)/innerHeight));
 function tick(now){
  const u=Math.min(1,Math.max(0,(now-start)/duration));
  scrollTo({top:from+delta*(.5-.5*Math.cos(Math.PI*u)),behavior:'instant'});
  if(u<1)glideID=requestAnimationFrame(tick);
 }
 glideID=requestAnimationFrame(tick);
}
$('.down').onclick=e=>{if(!reduced.matches){e.preventDefault();glide34()}};
$('#houses').addEventListener('click',()=>{
 if(portrait.matches)panel.scrollIntoView({behavior:'instant',block:'start'});
});
const sheet35=$('#plan-image');
const surface37=$('.sheet37');
sheet35.draggable=false;
let start35=null;
surface37.addEventListener('pointerdown',e=>{
 if(e.target.closest('button'))return;
 start35=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
 if(start35)surface37.setPointerCapture(e.pointerId);
});
surface37.addEventListener('pointercancel',()=>start35=null);
surface37.addEventListener('pointerup',e=>{
 const a=start35;start35=null;
 if(!a||a.id!==e.pointerId)return;
 const dx=e.clientX-a.x;
 if(Math.abs(dx)<Math.max(32,1.4*Math.abs(e.clientY-a.y)))return;
 showPlan((preview+(dx<0?3:1))%3+1);
 if(!reduced.matches)sheet35.animate([{opacity:.55,transform:'translateX('+(dx<0?18:-18)+'px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
});
function drawSite38(){
 let x=0;
 const row=homes.map(h=>{
  const w=h.type==='large'?88.5:69.5,active=h.id===selected;
  const item=`<g transform="translate(${x} 0)"><rect width="${w}" height="124" fill="${active?'#a1b792':'#dde5d7'}" stroke="white"/><rect y="99" width="${w}" height="25" fill="#dfceba" stroke="white"/><rect y="124" width="${w}" height="67" fill="${active?'#20272e':'#c3c4c1'}" stroke="white"/><text x="${w/2}" y="165" fill="${active?'white':'#34383a'}" font-size="21">${h.id}</text></g>`;
  x+=w;return item;
 }).join('');
 $('#site38').innerHTML=`<svg viewBox="0 0 404.5 304" text-anchor="middle" role="img" aria-label="${t('house')} №${selected}"><rect width="405" height="304" fill="#eeebe5"/>${row}<text x="202" y="52" font-size="17">${t('gardens38')}</text><text x="202" y="225" font-size="16">${t('parking38')}</text>${Array.from({length:10},(_,i)=>`<rect x="${3+33*i+(i>=5?26:0)}" y="242" width="31" height="55" rx="2" fill="#c6c9cd"/>`).join('')}</svg><p>${t('note38')}</p>`;
}
for(const b of all('#views38 button'))b.onclick=()=>{view38=b.dataset.view;showPlan(preview)};
const zoom38=$('#zoom38'),pane38=$('#zoom38 div'),paper38=$('#zoom38 img');
function resize38(factor){
 const ratio=(pane38.scrollLeft+pane38.clientWidth/2)/paper38.clientWidth;
 const y=(pane38.scrollTop+pane38.clientHeight/2)/paper38.clientHeight;
 paper38.style.width=Math.max(pane38.clientWidth,Math.min(pane38.clientWidth*5,paper38.clientWidth*factor))+'px';
 pane38.scrollLeft=ratio*paper38.clientWidth-pane38.clientWidth/2;
 pane38.scrollTop=y*paper38.clientHeight-pane38.clientHeight/2;
}
$('#expand38').onclick=()=>{
 paper38.src=sheet35.src;paper38.alt=$('#plan-house').textContent+' · '+sheet35.alt;
 zoom38.showModal();paper38.style.width='100%';
 pane38.scrollTo(0,0);
};
$('#more38').onclick=()=>resize38(1.5);
$('#less38').onclick=()=>resize38(1/1.5);
$('#exit38').onclick=()=>zoom38.close();

// V39 — browsing and sharing
const box39=$('#box39'),body39=$('#body39');
const title39=(n=selected)=>t('house')+' №'+n;
const price39=(n=selected)=>new Intl.NumberFormat(locale,{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(homes[n-1].price);
const sqm39=n=>String(n).replace('.',locale==='en'?'.':',')+(locale==='en'?' m²':' м²');
function link39(n=selected,f=0){
 const url=new URL(location.pathname,location.origin);
 url.searchParams.set('house',n);url.searchParams.set('lang',locale);
 if(f)url.searchParams.set('floor',f);
 return url.href;
}
function open39(key,html){
 $('#heading39').textContent=t(key);body39.innerHTML=html;box39.showModal();box39.scrollTop=0;
}
$('#exit39').onclick=()=>box39.close();
let toastTimer39;
function toast39(text){
 const node=$('#toast39');node.textContent=text;node.hidden=false;clearTimeout(toastTimer39);
 toastTimer39=setTimeout(()=>node.hidden=true,2500);
}
async function send39(text,copy=false){
 try{
  if(!copy&&navigator.share){await navigator.share({title:title39(),...(text.startsWith('http')?{url:text}:{text})});return}
  await navigator.clipboard.writeText(text);
  if(box39.open)$('#feedback39').textContent=t('done39');else if(plan.open){$('#sendFloor39').textContent=t('done39');setTimeout(()=>$('#sendFloor39').textContent=t('share39'),1800)}else toast39(t('done39'));
 }catch(e){if(e.name!=='AbortError')window.prompt(t('copy39'),text)}
}
$('#share39').onclick=()=>send39(link39());
for(const b of all('[data-lang]'))b.addEventListener('click',()=>{if(chosen41)history.replaceState(history.state,'',link39(selected,plan.open?preview:room.open?floor:0));$('#pdf39').setAttribute('aria-label',t('print39'))});
function compare39(){
 const rows=[['price',price39(2),price39(1)],['area31',sqm39(homes[1].area),sqm39(homes[0].area)],['bedFloor',3,3],['study39','—',sqm39(homes[0].study)],['living',sqm39(homes[1].living),sqm39(homes[0].living)],['ver39',sqm39(homes[1].veranda),sqm39(homes[0].veranda)],['floor3',t('winter39'),t('attic39')],['parking',2,2]];
 open39('compare39','<table><thead><tr><th>'+t('house')+'</th><th>№ 2, 3</th><th>№ 1, 4, 5</th></tr></thead><tbody>'+rows.map(([k,a,b])=>'<tr><th>'+t(k)+'</th><td>'+a+'</td><td>'+b+'</td></tr>').join('')+'</tbody></table><p>'+t('estimate')+' '+t('provisional39')+'.</p><p>'+t('pick39')+'</p><div id="jump39">'+homes.map(h=>'<button aria-pressed="'+(selected===h.id)+'">№'+h.id+'</button>').join('')+'</div>');
 all('#jump39 button').forEach((b,i)=>{if(homes[i].status)b.textContent+=' · '+t(homes[i].status);b.onclick=()=>{box39.close();chosen41=true;started=true;select(i+1);panel.scrollIntoView({behavior:'instant'})}});
}
$('#compare39').onclick=compare39;
$('#pick39').onclick=()=>pan.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
new IntersectionObserver(([e],o)=>{
 if(!e.isIntersecting)return;
 o.disconnect();all('[data-tile]').forEach(node=>node.setAttribute('href',node.dataset.tile));
},{rootMargin:'320px'}).observe($('#location'));
const good39=()=>!navigator.connection?.saveData&&!['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType);
let neighbour39,pre39;
function later39(n){
 clearTimeout(neighbour39);
 neighbour39=setTimeout(()=>{
 if(!good39()||!started||selected!==n||panel.getBoundingClientRect().top>=innerHeight)return;
 for(const id of [(n%5)+1,(n+3)%5+1]){const img=new Image();img.fetchPriority='low';img.src=src(id)}
 },950);
}
function warm39(n){
 clearTimeout(pre39);
 pre39=setTimeout(()=>{
 if(!good39()||!plan.open||room.open||view38!=='render'||preview!==n)return;
 for(const ext of ['-light.jpg','-height.png']){const i=new Image();i.fetchPriority='low';i.src='assets/models/'+home().type+'-'+n+ext+'?v=31'}
 },800);
}
let hintSeen39=false;
new IntersectionObserver(([e],o)=>{
 if(!e.isIntersecting||hintSeen39)return;
 hintSeen39=true;o.disconnect();later39(selected);
 try{if(sessionStorage.getItem('hint39'))return;sessionStorage.setItem('hint39','1')}catch{}
 const tip=document.createElement('span');tip.id='hint39';tip.textContent=t('hint39');gallery.append(tip);setTimeout(()=>tip.remove(),2800);
},{threshold:.7}).observe(gallery);

function photos39(){
 let i=topic;
 open39('gallery39','<div id="photo39"><img draggable="false"></div><div class="photoNav39"><button data-step="-1" aria-label="'+t('prevPhoto')+'">←</button><span aria-live="polite"></span><button data-step="1" aria-label="'+t('nextPhoto')+'">→</button></div>');
 function next(d){
  i=(i+d+4)%4;
  const img=$('#photo39 img');img.alt=t(['view','quiet','plot','drone'][i]);img.src='assets/place/'+[3,5,2,1][i]+'-1680.webp';
  $('.photoNav39 span').textContent=img.alt+' · '+(i+1)+' / 4';
 }
 next(0);for(const b of all('[data-step]'))b.onclick=()=>next(+b.dataset.step);
 let origin;
 const frame=$('#photo39');
 frame.onpointerdown=e=>{origin=e.clientX;frame.setPointerCapture(e.pointerId)};
 frame.onpointerup=e=>{if(Math.abs(e.clientX-origin)>32)next(e.clientX<origin?1:-1)};
 frame.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')next(e.key==='ArrowRight'?1:-1)};
 frame.tabIndex=0;frame.focus();
}
$('#full39').onclick=photos39;
$('#pictures').onclick=photos39;
$('#sendFloor39').onclick=()=>send39(link39(selected,preview));
$('#footCompare39').onclick=compare39;
$('#footShare39').onclick=()=>send39(link39());
let tap39=0;
paper38.addEventListener('click',()=>{const now=Date.now();if(now-tap39<350){resize38(paper38.clientWidth>pane38.clientWidth?0.1:2);tap39=0}else tap39=now});
$('#pdf39').setAttribute('aria-label',t('print39'));
$('#pdf39').onclick=async()=>{
 const area=$('#print39'),n=selected,type=home().type;
 area.innerHTML='<section><h1>'+title39()+(home().hidePrice?'':' · '+price39(n))+'</h1><p>'+t('place')+' · '+t('provisional39')+'</p><img src="'+src(n)+'"><p>'+t(type)+'</p><p>'+t('area31')+' '+$('#total31').textContent+' · '+t('parking')+' 2</p><small>'+t('estimate')+' '+t('disclaimer')+'</small><p>'+link39(n)+'</p></section><article>'+roomList34(type)+'</article>'+[1,2,3].map(f=>'<section><h2>'+title39(n)+' · '+t('floor'+f)+'</h2><img src="assets/plans/'+type+'-'+f+'.png"><p>'+link39(n,f)+'</p></section>').join('');
 try{await Promise.all(all('#print39 img').map(i=>i.decode()));window.print()}catch{toast39(t('flat'))}
};
const startHome39=Number(params39.get('house')),startFloor39=Number(params39.get('floor'));
if(homes.some(h=>h.id===startHome39)){
 chosen41=true;started=true;select(startHome39,false);
 requestAnimationFrame(()=>{panel.scrollIntoView({behavior:'instant'});if([1,2,3].includes(startFloor39)){showPlan(startFloor39);plan.showModal()}});
}
