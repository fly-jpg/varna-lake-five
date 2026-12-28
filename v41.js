'use strict';
const sheet41=$('#schedule34'), rows41=$('#rows34');
const state41=h=>['available','reserved','sold'].includes(h.status)?h.status:null;
const badge41=h=>state41(h)?'<span class="badge41 '+h.status+'">'+t(h.status)+'</span>':'';
const action41=h=>t(h.status==='sold'?'pickAlt41':h.status==='reserved'?'check41':'visit39');
function roomData41(){
 const temp=document.createElement('div');temp.innerHTML=roomList34(home().type);
 return Array.from(temp.children).filter(el=>el.tagName==='SECTION');
}
function render41(){
 if(room.open) renderFloor43();
 const h=home();
 $('#amount').hidden=!!h.hidePrice;
 $('#meta41').innerHTML=badge41(h)+'≈ '+sqm39(h.area)+' '+t('area31').replace('¹','');
 $('#summary41').innerHTML=t(h.type+'41')+'<br>'+t('out41');
 $('#visit39').textContent=$('#infoVisit').textContent=$('#ask41').textContent=action41(h);
 $('#contact39').textContent=chosen41?action41(h):t('visit39');
 $('#selected41').textContent=chosen41?title39()+'　·　'+t('change41'):t('pick39');
 $('#footLang').textContent={bg:'Български',ru:'Русский',uk:'Українська',en:'English'}[locale];
 $('#names41').textContent=t('rooms41')+'　+';
 $('#stats41').innerHTML=['houses41','levels','parking','minutes41'].map((k,i)=>'<div><strong>'+['05','03','02','≈14'][i]+'</strong>'+t(k)+'</div>').join('');
 all('.pin').forEach((b,i)=>{const s=state41(homes[i]);b.dataset.status=s||'';if(s)b.setAttribute('aria-label',title39(i+1)+' · '+t(s))});
 $('#details34 span').textContent=t('details34');
 $('#back').setAttribute('aria-label',t('close'));
 $('#go41').textContent=t('go41');
}
window.render41=render41;
render41();
function info41(){
 $('#unit34').textContent=title39()+'　/　'+t('levels42');
 $('#heading34').innerHTML='≈ '+sqm39(home().area)+' '+badge41(home());
 const sections=roomData41();
 rows41.innerHTML='<p>'+t('area42')+'</p>'+sections.map((s,i)=>{
 const n=i+1,key=home().type+n;
 return '<details><summary><i>0'+n+'</i>'+feature42(t(key+'Title'),t(key+'Note'))+'</summary><section><h4>'+t('floor'+n)+'</h4>'+s.innerHTML+'<div class="jump41"><button data-preview="'+n+'"><img src="assets/plans/'+home().type+'-'+n+'.webp?v=44" alt="">'+t('drawing38')+'</button><button data-model="'+n+'">'+t('rotate')+'</button></div></section></details>';
 }).join('')+'<details id="parking42"><summary><i>P</i>'+feature42(t('pair42')+' '+parkingPair42(selected),t('bay')+' · '+$('#dimension').textContent)+'</summary>'+lot42()+'</details>';
 for(const d of rows41.querySelectorAll('details'))d.ontoggle=()=>{if(d.open)for(const other of rows41.querySelectorAll('details'))if(other!==d)other.open=false};
 rows41.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>loadFloor(+b.dataset.model));
 rows41.querySelectorAll('[data-preview]').forEach(b=>b.onclick=e=>{e.stopPropagation();showPlan(+b.dataset.preview);plan.showModal();view38='drawing';showPlan(preview)});
 $('#parking42').addEventListener('toggle',e=>{if(e.target.open)requestAnimationFrame(()=>{rows41.scrollTop=rows41.scrollHeight})});
 $('#bottom41 strong').textContent=home().hidePrice?'':price39();
 sheet41.showModal();rows41.scrollTop=0;
}
$('#details34').onclick=info41;
$('#names41').onclick=()=>{
 const el=roomData41()[floor-1];el.querySelector('h3').remove();
 open39('floor'+floor,'<div class="dimensions41">'+el.innerHTML+'</div>');
};
$('#reset41').onclick=()=>{modelViewer?.reset();modelViewer?.draw()};
$('#back').innerHTML='<svg class="line36" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></svg>';
$('#room-eyebrow').insertAdjacentHTML('beforebegin','<svg class="logo" viewBox="0 0 70 40"><use href="#mark"/></svg>');
$('#navPlans').onclick=()=>{chosen41=true;loadFloor(1)};
$('#navVisit').onclick=()=>request41(!chosen41);
$('#contact39').onclick=()=>request41(!chosen41);
$('#visit39').onclick=$('#infoVisit').onclick=$('#ask41').onclick=()=>request41(false);
$('#selected41').onclick=()=>pan.scrollIntoView();
$('#footLang').onclick=()=>{mast.classList.remove('away');pop($('#lang'));$('#lang').focus({preventScroll:true})};
function request41(general=false){
 if(!general&&home().status==='sold'){compare39();return}
 const reserved=!general&&home().status==='reserved';
 const draft=general?[t('common41'),new URL('.',location.href).href]:[reserved?t('check41'):t('request39'),title39()+(home().hidePrice?'':' · '+price39()),link39()];
 open39('draft41','<p>'+t('notice39')+'</p><textarea rows="6" aria-label="'+t('draft41')+'"></textarea><div class="main39"><button id="copy39">'+t('copy39')+'</button><button class="gold39" id="send39">'+t('share39')+'</button></div><p role="status" id="feedback39"></p>');
 const field=$('#body39 textarea');field.value=draft.join('\n');
 $('#copy39').onclick=()=>send39(field.value,true);$('#send39').onclick=()=>send39(field.value);
}
const coords41='43.182740976000666,27.79065123249559';
function directions41(){
 const links=[['Google Maps','https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='],['Apple Maps','https://maps.apple.com/?dirflg=d&daddr='],['Waze','https://www.waze.com/ul?navigate=yes&ll=']];
 open39('go41',links.map(([name,url])=>'<a class="route41" target="_blank" rel="noopener" href="'+url+encodeURIComponent(coords41)+'">'+name+' <svg><use href="#arrow"/></svg></a>').join('')+'<button id="coord41">'+t('copy41')+'</button><span id="feedback39" role="status"></span>');
 $('#coord41').onclick=()=>send39(coords41,true);
}
$('#go41').onclick=$('#way41').onclick=directions41;
$('.map31').insertAdjacentHTML('beforeend','<span class="from41" data-t="from41">'+t('from41')+'</span><span class="to41" data-t="to41">'+t('to41')+'</span>');
const onView41=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)e.target.classList.add('seen41')},{threshold:.2});
for(const el of all('#stats41,.map31,#contact'))onView41.observe(el);
function header41(){
 const inCard=panel.getBoundingClientRect();
 mast.classList.toggle('over41',inCard.top<58&&inCard.bottom>58);
 mast.classList.toggle('light41',[$('#location'),$('#place'),$('#stats41')].some(el=>{const r=el.getBoundingClientRect();return r.top<=30&&r.bottom>30}));
}
addEventListener('scroll',header41,{passive:true});header41();
for(const dlg of [sheet41,box39]){
 let y=null;
 dlg.addEventListener('pointerdown',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)dlg.close()}
 if(e.target.closest('header')&&!e.target.closest('button')){y=e.clientY;dlg.setPointerCapture(e.pointerId)}});
 dlg.addEventListener('pointerup',e=>{if(y!==null&&e.clientY-y>65)dlg.close();y=null});
 dlg.addEventListener('pointercancel',()=>y=null);
}
// One history entry for each visible layer. Escape and native Back both unwind one layer.
const layers41=[];
const watch41=new MutationObserver(records=>{
 for(const {target:d} of records){
  const idx=layers41.indexOf(d);
  if(d.open&&idx<0){
   layers41.push(d);history.pushState({layer41:d.id},'',location.href);
  }else if(!d.open&&idx>=0){
   layers41.splice(idx,1);
   if(history.state?.layer41===d.id)history.back();
  }
 }
});
for(const dlg of all('dialog'))watch41.observe(dlg,{attributes:true,attributeFilter:['open']});
addEventListener('popstate',()=>{
 const top=layers41.at(-1);
 if(top&&history.state?.layer41!==top.id){layers41.pop();top.close()}
});
const originalCompare41=compare39;
$('#compare39').onclick=()=>{
 originalCompare41();
 if(homes.some(h=>h.status))$('#jump39').classList.add('statuses41');
};
for(const el of [$('#gallery'),$('#houses')])el.addEventListener('click',()=>{chosen41=true;render41()});
$('#links').addEventListener('click',()=>pop());
for(const a of all('a[href="#residences"]'))a.addEventListener('click',()=>{chosen41=true;start();render41()});
$('#enter').onclick=()=>{chosen41=true;loadFloor(1)};
$('#details34').onclick=()=>{chosen41=true;render41();info41()};
$('#pdf39').textContent='PDF';
$('#pdf39').title=t('print39');
$('#pdf39').insertAdjacentHTML('beforeend',' <svg class="line36" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>');

new IntersectionObserver(([e],observer)=>{
 if(!e.isIntersecting)return;
 e.target.style.setProperty('--sunset41','url(assets/photo/'+(portrait.matches?'mobile':'overview')+'40.webp)');
 observer.disconnect();
},{rootMargin:'500px'}).observe($('#contact'));

function feature42(heading,note){
 return '<span class="feature42">'+heading+'<small>'+note+'</small></span>';
}
function lot42(){
 const spaces=Array.from({length:10},(_,i)=>'<span class="'+(Math.ceil((i+1)/2)===selected?'mine42':'')+'">'+(i+1)+'</span>').join('');
 return '<div class="lot42"><div class="lotHouses">'+homes.map(h=>'<span class="'+(selected===h.id?'mine42':'')+'">'+h.id+'</span>').join('')+'</div><div class="bays42">'+spaces+'</div><small>'+t('road42')+'</small></div><p class="legend42">'+t('key42')+' · '+title39()+' · '+parkingPair42(selected)+'</p>';
}

function renderFloor43(){
 const list=$('#list43'), price=$('#price43');
 price.innerHTML='<small>'+title39()+'</small>'+(home().hidePrice?'':price39());
 list.replaceChildren();
 const section=roomData41()[floor-1];
 for(const [i,row] of [...section.querySelectorAll('div')].entries()){
  const entry=document.createElement('details'),dim=row.querySelector('small');
  if(dim)dim.remove();
  entry.innerHTML='<summary><i>'+String(i+1).padStart(2,'0')+'</i>'+row.innerHTML+'</summary>';
  if(dim)entry.append(dim);
  else entry.querySelector('summary').onclick=e=>e.preventDefault();
  list.append(entry);
 }
 list.scrollTop=0;
}
$('#list43').addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
$('#zoom').insertAdjacentHTML('afterbegin','<button id="expand43" aria-pressed="false" data-aria="expand43" aria-label="'+t('expand43')+'"><svg class="line36" viewBox="0 0 24 24"><path d="M4 13v7h7m2-16h7v7M4 20 20 4"/></svg></button>');
function enlarge43(on){
 room.classList.toggle('expanded43',on);
 $('#expand43').setAttribute('aria-pressed',String(on));
 requestAnimationFrame(()=>modelViewer?.draw());
}
$('#expand43').onclick=()=>enlarge43(!room.classList.contains('expanded43'));
room.addEventListener('close',()=>enlarge43(false));
const route43=$('.directions a:last-child').cloneNode(true);
route43.id='route43';
$('.map31').append(route43);
