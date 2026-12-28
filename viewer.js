'use strict';
class FloorViewer{
 constructor(canvas){this.canvas=canvas;this.gl=canvas.getContext('webgl',{antialias:true,alpha:true});this.yaw=-Math.PI/2;this.pitch=.95;this.distance=18;this.center=[4.4,3.8,.5];this.cache=new Map();this.run=0;this.drag=null;if(!this.gl)throw Error('WebGL недоступен');const g=this.gl;
 const compile=(type,source)=>{let s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));return s};const p=g.createProgram();g.attachShader(p,compile(g.VERTEX_SHADER,`
 attribute vec3 position,normal,color;
 attribute float finish;
 uniform mat4 mvp;
 varying vec3 P,N,C;
 varying float T;
 void main(){P=position/2048.;N=normal;C=color;T=finish;gl_Position=mvp*vec4(P,1.);}
 `));
 g.attachShader(p,compile(g.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 P,N,C;
 varying float T;
 uniform sampler2D lightMap,depthMap;
 uniform vec2 center;
 float depth(vec2 uv){return texture2D(depthMap,uv).r*3.642857-.3;}
 void main(){
   vec2 uv=vec2(.5)+(P.xy-center)*vec2(1.,-1.)/10.4;
   vec3 norm=normalize(N);
   float key=max(0.,dot(norm,normalize(vec3(-.6,-.65,1.))));
   float fill=max(0.,dot(norm,normalize(vec3(.8,.45,.65))));
   float light=(.59+.48*key+.20*fill)*(.71+.29*smoothstep(.0,.48,P.z));
   vec3 base=pow(max(C*light,vec3(.001)),vec3(.4545));
   if((T>.5&&T<2.5)||abs(T-4.)<.1){
     float grain=sin((P.y+P.z)*68.+2.*sin(P.x*3.+P.y*2.));
     base=mix(vec3(.82,.693,.55),vec3(.69,.53,.385),step(1.5,T))*(.77+.23*light+.018*grain);
   }
   if(abs(T-7.)<.1)base=mix(base,vec3(.47,.48,.455),.55);
   if(abs(T-6.)<.1)base*=vec3(1.,.992,.97);
   float d=depth(uv);
   float exposed=1.-smoothstep(.028,.081,abs(d-P.z));
   vec3 baked=texture2D(lightMap,uv).rgb;
   float ao=0.;
   for(int i=0;i<4;i++){
     vec2 o=(i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.));
     ao+=smoothstep(.015,.16,depth(uv+.007*o)-P.z);
   }
   base*=1.-.046*ao;
   vec3 color=mix(base,baked,exposed*smoothstep(.38,.93,norm.z)*.98);
   gl_FragColor=vec4(color,1.);
 }`));
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('Не удалось открыть модель');g.useProgram(p);this.program=p;this.mvp=g.getUniformLocation(p,'mvp');this.buffer=g.createBuffer();g.enable(g.DEPTH_TEST);
 // 14 bytes per vertex. Coordinates in 1/2048 metre units.
 g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
 for(const [name,offset,size,type,normalized] of [['position',0,3,g.SHORT,false],['normal',6,3,g.BYTE,true],['color',9,3,g.UNSIGNED_BYTE,true],['finish',12,1,g.UNSIGNED_BYTE,false]]){
  const a=g.getAttribLocation(p,name);g.enableVertexAttribArray(a);g.vertexAttribPointer(a,size,type,normalized,14,offset);
 }
 const points=new Map();
 const gap=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.addEventListener('pointerdown',e=>{e.stopPropagation();points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size>1){this.drag=null;canvas.setPointerCapture(e.pointerId);return}this.drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(points.has(e.pointerId)){
 const old=points.size===2?gap():0;
 if(old&&this.distance<1){const prev=points.get(e.pointerId);this.panX=Math.min(.65,Math.max(-.65,this.panX+(e.clientX-prev.x)/canvas.clientWidth));this.panY=Math.min(.65,Math.max(-.65,this.panY-(e.clientY-prev.y)/canvas.clientHeight))}points.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(old&&gap()){this.zoom(old/gap());return}
 }if(!this.drag||e.pointerId!==this.drag.id)return;e.stopPropagation();this.yaw-=(e.clientX-this.drag.x)*.009;this.pitch=Math.max(.6,Math.min(1.42,this.pitch+(e.clientY-this.drag.y)*.004));this.drag.x=e.clientX;this.drag.y=e.clientY;this.schedule()});for(const ev of ['pointerup','pointercancel'])canvas.addEventListener(ev,e=>{e.stopPropagation();points.delete(e.pointerId);this.drag=null});canvas.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();this.zoom(Math.exp(e.deltaY*.001))},{passive:false});canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.dispatchEvent(new CustomEvent('modelerror'))});window.addEventListener('resize',()=>this.draw());
 this.maps=['lightMap','depthMap'].map((name,i)=>{
  const tex=g.createTexture();g.uniform1i(g.getUniformLocation(p,name),i);return tex;
 });
 }
 async load(type,floor,beforeSwap){
  const run=++this.run,key=`${type}-${floor}`,base='assets/models/'+key;
  const image=async path=>{const el=new Image();el.src=base+path+'?v=44';await el.decode();return el};
  if(!this.cache.has(key)){
   const items=await Promise.all([fetch(base+'.mesh?v=44').then(r=>{if(!r.ok)throw Error('mesh');return r.arrayBuffer()}),image('-light.jpg'),image('-height.png')]);
   if(run!==this.run)return false;
   if(this.cache.size>=2)this.cache.delete(this.cache.keys().next().value);
   this.cache.set(key,items);
  }
  if(run!==this.run)return false;
  await beforeSwap();if(run!==this.run)return false;
  this.center=[type==='large'?4.425:3.475,floor===1?4.6:3.55,.47];
  const [buf,...images]=this.cache.get(key),g=this.gl;
  g.bindBuffer(g.ARRAY_BUFFER,this.buffer);g.bufferData(g.ARRAY_BUFFER,buf,g.STATIC_DRAW);this.count=buf.byteLength/14;
  g.uniform2f(g.getUniformLocation(this.program,'center'),this.center[0],this.center[1]);
  images.forEach((img,i)=>{
    g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.maps[i]);
    for(const a of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,a,g.LINEAR);
    for(const a of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);
  });
  return true;
 }
 reset(){this.panX=this.panY=0;this.yaw=-1.46;this.pitch=1.02;this.distance=.94}
 zoom(f){this.distance=Math.min(1.35,Math.max(.54,this.distance*f));if(this.distance>=1)this.panX=this.panY=0;this.schedule()}
  schedule(){if(!this.frame)this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw()})}
  draw(){if(!this.count)return;const c=this.canvas,g=this.gl,d=Math.min(devicePixelRatio||1,2),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(!w||!h)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.viewport(Math.round(w*(this.panX||0)),Math.round(h*(this.panY||0)),w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);const dist=this.distance*Math.max(17.2,17.1*h/w),center=this.center,cp=Math.cos(this.pitch),eye=[center[0]+dist*Math.cos(this.yaw)*cp,center[1]+dist*Math.sin(this.yaw)*cp,center[2]+dist*Math.sin(this.pitch)];const norm=a=>{let l=Math.hypot(...a);return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),z=norm(eye.map((v,i)=>v-center[i])),x=norm(cross([0,0,1],z)),y=cross(z,x);const v=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1],t=1/Math.tan(Math.PI/8),near=1.5,far=85,p=[t/(w/h),0,0,0,0,t,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0],m=new Float32Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)m[col*4+row]+=p[k*4+row]*v[col*4+k];g.uniformMatrix4fv(this.mvp,false,m);g.drawArrays(g.TRIANGLES,0,this.count)}
}
window.FloorViewer=FloorViewer;
