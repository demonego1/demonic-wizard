// DEMONIC WIZARD — part library core (real 3D)
// A part is described ONCE as vector layers or a pixel bitmap.
//  2D form: layers filled flat on a canvas (base layer gets a black sticker outline).
//  3D form: the same layers become real extruded three.js meshes (outline = bevelled black core),
//           bitmaps become voxel blocks. Lights live inside the spinning group, so colours are
//           identical at every angle, front and back.
// Part fields: {id,batch,cat,name, layers:[{shp,col,base?,z?}] | bitmap:{rows,map,size,back?} ,
//               draw2d?(g,t), build3d?(T,M)->Group, update3d?(group,t), anim?}
(function(){
const DW=window.DW=window.DW||{};
DW.parts=[];DW.byId={};
DW.COL={Y:'#ffd400',O:'#ff8a00',R:'#ff1e12',B:'#2f4bff',K:'#111118',W:'#ffffff',G:'#7dff2e',P:'#ff7ad9',S:'#c9ccd6',N:'#1b2fd6'};
DW.add=p=>{DW.parts.push(p);DW.byId[p.id]=p;return p};
DW.OUT=3.2;     // outline width (2D stroke half-width = 3D bevel size)
DW.DEPTH=14;    // base thickness of 3D parts

// ---------- Shp: one shape definition -> Path2D and THREE.Shape ----------
class Shp{constructor(){this.c=[];this.holes=[]}
 moveTo(x,y){this.c.push(['M',x,y]);return this}lineTo(x,y){this.c.push(['L',x,y]);return this}
 quad(cx,cy,x,y){this.c.push(['Q',cx,cy,x,y]);return this}
 bez(a,b,c,d,x,y){this.c.push(['C',a,b,c,d,x,y]);return this}
 circle(x,y,r){this.c.push(['O',x,y,r]);return this}
 hole(s){this.holes.push(s);return this}
 poly(pts){pts.forEach(([x,y],i)=>i?this.lineTo(x,y):this.moveTo(x,y));return this}
 rect(x,y,w,h){return this.poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]])}
 path2d(){const p=new Path2D();const add=(s,p)=>{for(const c of s.c){if(c[0]==='M')p.moveTo(c[1],c[2]);else if(c[0]==='L')p.lineTo(c[1],c[2]);
   else if(c[0]==='Q')p.quadraticCurveTo(c[1],c[2],c[3],c[4]);else if(c[0]==='C')p.bezierCurveTo(c[1],c[2],c[3],c[4],c[5],c[6]);
   else if(c[0]==='O'){p.moveTo(c[1]+c[3],c[2]);p.arc(c[1],c[2],c[3],0,Math.PI*2)}}p.closePath()};
  add(this,p);this.holes.forEach(h=>add(h,p));return p}
 three(T,isHole){const s=isHole?new T.Path():new T.Shape();
  for(const c of this.c){if(c[0]==='M')s.moveTo(c[1],-c[2]);else if(c[0]==='L')s.lineTo(c[1],-c[2]);
   else if(c[0]==='Q')s.quadraticCurveTo(c[1],-c[2],c[3],-c[4]);else if(c[0]==='C')s.bezierCurveTo(c[1],-c[2],c[3],-c[4],c[5],-c[6]);
   else if(c[0]==='O')s.absarc(c[1],-c[2],c[3],0,Math.PI*2,isHole)}
  if(!isHole)this.holes.forEach(h=>s.holes.push(h.three(T,true)));return s}}
DW.Shp=Shp;DW.shp=()=>new Shp();
DW.star=(n,ro,ri,rot=-Math.PI/2)=>{const s=new Shp();for(let i=0;i<n*2;i++){const r=i%2?ri:ro,a=rot+i*Math.PI/n;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return s};
DW.hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};

// ---------- 2D ----------
DW.draw2d=(g,p,h,t=0)=>{ // centred at (0,0), part box height h px
 g.save();g.scale(h/100,h/100);g.lineJoin='round';g.lineCap='round';
 if(p.draw2d)p.draw2d(g,t);else DW.drawBody(g,p,t);
 g.restore()};
DW.drawBody=(g,p,t)=>{
 if(p.bitmap){const b=p.bitmap,rows=b.rows,n=Math.max(rows.length,rows[0].length),c=(b.size||100)/n,x0=-rows[0].length*c/2,y0=-rows.length*c/2;
  if(b.back){g.fillStyle=b.back.col;g.fillRect(-b.back.w/2,-b.back.h/2,b.back.w,b.back.h)}
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(b.map[ch]){g.fillStyle=b.map[ch];g.fillRect(x0+i*c-.25,y0+j*c-.25,c+.5,c+.5)}}))}
 else for(const L of p.layers){if(L.txt!=null){DW.text2d(g,L);continue}const path=L.shp.path2d();
  if(L.base){g.lineWidth=DW.OUT*2;g.strokeStyle=DW.COL.K;g.stroke(path)}
  g.fillStyle=L.col;g.fill(path,'evenodd')}
};

// text layer: {txt,x,y,size,col,font?,align?('left'|'center'),bold?}
DW.font=L=>`${L.bold===false?'':'bold '}${L.size}px ${L.font||'Arial, Helvetica, sans-serif'}`;
DW.text2d=(g,L)=>{g.font=DW.font(L);g.fillStyle=L.col;g.textAlign=L.align||'center';g.textBaseline='middle';g.fillText(L.txt,L.x||0,L.y||0)};
function textPlane(T,L,z,back){const k=8,c=document.createElement('canvas'),x=c.getContext('2d');x.font=DW.font(L);
 const w=Math.ceil(x.measureText(L.txt).width)+4,h=Math.ceil(L.size*1.4);c.width=w*k;c.height=h*k;const y=c.getContext('2d');y.scale(k,k);
 y.font=DW.font(L);y.fillStyle=L.col;y.textBaseline='middle';y.textAlign='center';y.fillText(L.txt,w/2,h/2);
 const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,transparent:true,roughness:.4,depthWrite:false}));
 const cx=(L.align==='left'?(L.x||0)+w/2-2:(L.x||0));m.position.set(back?-cx:cx,-(L.y||0),z);if(back){m.rotation.y=Math.PI;m.position.x=cx;}return m}
// ---------- 3D ----------
const mats={};
DW.mat=(T,col,o={})=>{const k=col+JSON.stringify(o);return mats[k]||(mats[k]=new T.MeshStandardMaterial({color:col,roughness:col===DW.COL.K?.55:.3,metalness:.04,...o}))};
DW.build3d=(T,p)=>{const g=new T.Group();
 if(p.build3d)g.add(p.build3d(T));
 else if(p.bitmap){const b=p.bitmap,rows=b.rows,n=Math.max(rows.length,rows[0].length),c=(b.size||100)/n,x0=-rows[0].length*c/2,y0=-rows.length*c/2;
  const box=new T.BoxGeometry(c,c,c*(b.zk||1.6));const by={};
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(b.map[ch])(by[ch]=by[ch]||[]).push([x0+(i+.5)*c,-(y0+(j+.5)*c)])}));
  for(const ch in by){const m=new T.InstancedMesh(box,DW.mat(T,b.map[ch]),by[ch].length);const o=new T.Object3D();
   by[ch].forEach(([x,y],k)=>{o.position.set(x,y,0);o.updateMatrix();m.setMatrixAt(k,o.matrix)});g.add(m)}
  g.userData.bounds=[rows[0].length*c,rows.length*c];
  if(b.back){g.userData.bounds=[b.back.w,b.back.h];const bk=new T.Mesh(new T.BoxGeometry(b.back.w,b.back.h,c*(b.zk||1.6)*.7),DW.mat(T,b.back.col));g.add(bk)}}
 else{let lvl=0,top=0;const texts=[];for(const L of p.layers){if(L.txt!=null){texts.push(L);continue}const s=L.shp.three(T);const d=DW.DEPTH*(L.dk||1);const ex=(lvl++)*(p.lvlStep??1.2)+(L.z||0); // every layer sits a little higher than the one before: no coplanar faces, no flicker
  if(L.base){ // black outline = two thin bevelled plates at the front and back faces; the sides keep the part's own colour
   for(const z of [1,-1]){const pd=1.5,geo=new T.ExtrudeGeometry(s,{depth:pd,bevelEnabled:true,bevelSize:DW.OUT,bevelThickness:DW.OUT*.6,bevelSegments:3,curveSegments:24});
    geo.translate(0,0,z>0?d/2-pd+ex/2:-d/2-ex/2);const pm=new T.Mesh(geo,DW.mat(T,DW.COL.K));if(L.name)pm.name=L.name+'_o';g.add(pm)}}
  const dd=d+DW.OUT*1.2+.8+ex;
  const geo=L.puff?new T.ExtrudeGeometry(s,{depth:dd,bevelEnabled:true,bevelSize:L.puff*.45,bevelThickness:L.puff,bevelSegments:6,curveSegments:24}):new T.ExtrudeGeometry(s,{depth:dd,bevelEnabled:false,curveSegments:24});geo.translate(0,0,-dd/2);
  const m=new T.Mesh(geo,DW.mat(T,L.col,L.m||{}));m.userData.layer=L;if(L.name)m.name=L.name;g.add(m);top=Math.max(top,dd/2+(L.puff||0))}
  for(const L of texts){g.add(textPlane(T,L,top+.3,false));g.add(textPlane(T,L,-top-.3,true))}}
 return g};

// ---------- stage: renders many parts into many boxes with one WebGL canvas ----------
DW.Stage3D=class{constructor(canvas){const T=this.T=window.THREE;
  this.r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});this.r.setPixelRatio(devicePixelRatio||1);
  this.r.setClearColor(0,0);this.r.setScissorTest(true);if(T.ColorManagement)T.ColorManagement.legacyMode=false;this.r.outputEncoding=T.sRGBEncoding;this.items=[]}
 add(p,el){const T=this.T;const scene=new T.Scene();const pivot=new T.Group();scene.add(pivot);
  const spin=new T.Group();pivot.add(spin);const obj=DW.build3d(T,p);spin.add(obj);
  // lights inside the spinning group: same light on the object at every angle, mirrored front/back
  spin.add(new T.AmbientLight(0xffffff,.62));
  const l1=new T.DirectionalLight(0xffffff,.55);l1.position.set(.35,.6,1);spin.add(l1);
  const l2=new T.DirectionalLight(0xffffff,.55);l2.position.set(-.35,.6,-1);spin.add(l2);
  let R;if(obj.userData.bounds){R=Math.hypot(...obj.userData.bounds)/2}
  else{const bb=new T.Box3().setFromObject(obj);const sz=bb.getSize(new T.Vector3()),ct=bb.getCenter(new T.Vector3());obj.position.sub(ct);R=Math.hypot(sz.x,sz.y,sz.z)/2}
  const cam=new T.PerspectiveCamera(30,1,1,4000);
  this.items.push({p,el,scene,pivot,spin,obj,cam,R});return this.items.at(-1)}
 render(t,spinFn){const cv=this.r.domElement,W=cv.clientWidth,H=cv.clientHeight;
  const sz=this.r.getSize(new this.T.Vector2());if(sz.x!==W||sz.y!==H)this.r.setSize(W,H,false);
  this.r.setScissor(0,0,W,H);this.r.setViewport(0,0,W,H);this.r.clear();const cr=cv.getBoundingClientRect();
  for(const it of this.items){const b=it.el.getBoundingClientRect();const x=b.left-cr.left,y=cr.bottom-b.bottom;
   this.r.setViewport(x,y,b.width,b.height);this.r.setScissor(x,y,b.width,b.height);it.cam.aspect=b.width/b.height;it.cam.position.z=it.R*1.0/(Math.tan(15*Math.PI/180)*Math.min(1,it.cam.aspect));it.cam.updateProjectionMatrix();
   const m=(spinFn||(t=>({y:t*1.2})))(t)||{};it.spin.rotation.set(m.x||0,m.y||0,m.z||0,'XYZ');const pp=m.p||[0,0,0];it.pivot.position.set(pp[0],pp[1],pp[2]);it.pivot.scale.setScalar(m.s||1);if(it.p.update3d)it.p.update3d(it.obj,t);if(window.DBG3D){this.r.setClearColor(0xff0000,.25);this.r.clear();this.r.setClearColor(0,0)}this.r.render(it.scene,it.cam)}}};
})();

// ---------- 3D motions: each fn(t) -> {x,y,z} rotation (radians), optional p:[x,y,z] offset (part units), s scale ----------
(function(){const P=Math.PI,T2=P*2,S=Math.sin,ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
 const step=(t,per,ang)=>{const i=Math.floor(t/per),k=Math.min(1,(t/per-i)/.45);return(i+ease(k))*ang}; // move then hold
 const bounce=(t,per,ang)=>{const i=Math.floor(t/per),k=Math.min(1,(t/per-i)/.5);const e=1-Math.pow(1-k,3)*Math.cos(k*9);return(i+Math.min(e,1.08))*ang};
 DW.MOTION3D=[
  ['Y 360° SPIN',t=>({y:t*1.2})],['X 360° SPIN',t=>({x:t*1.2})],['Z 360° SPIN',t=>({z:t*1.2})],
  ['Y 360° REVERSE',t=>({y:-t*1.2})],['X 360° REVERSE',t=>({x:-t*1.2})],['Z 360° REVERSE',t=>({z:-t*1.2})],
  ['Y 90° STEPS',t=>({y:step(t,1.2,P/2)})],['X 90° STEPS',t=>({x:step(t,1.2,P/2)})],['Z 90° STEPS',t=>({z:step(t,1.2,P/2)})],
  ['Y 180° FLIPS',t=>({y:step(t,1.4,P)})],['X 180° FLIPS',t=>({x:step(t,1.4,P)})],['Z 180° FLIPS',t=>({z:step(t,1.4,P)})],
  ['Y 45° STEPS',t=>({y:step(t,.8,P/4)})],['Z 45° CLOCK',t=>({z:-step(t,.6,P/4)})],
  ['Y 90° BOUNCY',t=>({y:bounce(t,1.4,P/2)})],['X 90° BOUNCY',t=>({x:bounce(t,1.4,P/2)})],
  ['XY TUMBLE',t=>({x:t*.9,y:t*1.3})],['XZ TUMBLE',t=>({x:t*1.1,z:t*.7})],['YZ TUMBLE',t=>({y:t*1.2,z:t*.6})],['XYZ TUMBLE',t=>({x:t*.8,y:t*1.1,z:t*.5})],
  ['FAST Y SPIN',t=>({y:t*5})],['SLOW Y SPIN',t=>({y:t*.4})],['ACCEL SPIN',t=>{const k=t%4;return{y:k*k*1.2}}],
  ['Y SWING ±45°',t=>({y:S(t*2)*P/4})],['X NOD ±30°',t=>({x:S(t*2.4)*P/6})],['Z ROCK ±20°',t=>({z:S(t*2.4)*P/9})],
  ['WOBBLE 3D',t=>({x:S(t*2.1)*.35,y:S(t*1.7)*.45,z:S(t*2.9)*.15})],['PRECESSION',t=>({x:.45,y:t*1.4,z:S(t*1.4)*.2})],
  ['COIN TOSS',t=>{const k=t%2;return{x:k*T2*2,p:[0,Math.sin(k*P/2)*60,0]}}],['FLIP & HOLD',t=>({y:step(t,2,T2)})],
  ['DOUBLE SPIN Y',t=>({y:step(t,1.6,T2*2)})],['BARREL ROLL',t=>({z:step(t,1.8,T2),x:.25})],
  ['ORBIT SPIN',t=>({y:t*1.5,p:[Math.cos(t*1.5)*40,0,Math.sin(t*1.5)*40]})],['FLOAT + SPIN',t=>({y:t,p:[0,S(t*2)*10,0]})],
  ['DRILL Z',t=>({z:t*6,x:.35})],['TOP SPIN',t=>({x:-.5,y:t*4,z:S(t)*.1})],
  ['PENDULUM Z',t=>({z:S(t*2.5)*P/4})],['SHAKE 3D',t=>({x:S(t*41)*.08,y:S(t*37)*.12,z:S(t*29)*.06})],
  ['ZOOM SPIN',t=>({y:t*2,s:.7+.3*(.5+.5*S(t*2))})],['STATIC 3/4 VIEW',()=>({x:.25,y:.6})],
 ];})();

// ---------- offscreen 3D for the tool: one WebGL canvas, each part drawn into a viewport then copied onto the 2D stage ----------
(function(){const SZ=1536,PAD=1.9;
DW.Render3D=class{constructor(){this.cv=document.createElement('canvas');this.cv.width=this.cv.height=SZ;this.cache=new Map()}
 init(){if(this.r)return;const T=this.T=window.THREE;this.r=new T.WebGLRenderer({canvas:this.cv,antialias:true,alpha:true,preserveDrawingBuffer:true});
  this.r.setPixelRatio(1);this.r.setSize(SZ,SZ,false);this.r.setClearColor(0,0);this.r.setScissorTest(true);if(T.ColorManagement)T.ColorManagement.legacyMode=false;this.r.outputEncoding=T.sRGBEncoding}
 item(key,def){let it=this.cache.get(key);if(it&&it.def===def)return it;const T=this.T;if(it)this.dispose(it);
  const scene=new T.Scene(),pivot=new T.Group(),spin=new T.Group();scene.add(pivot);pivot.add(spin);const obj=DW.build3d(T,def);spin.add(obj);
  spin.add(new T.AmbientLight(0xffffff,.62));const l1=new T.DirectionalLight(0xffffff,.55);l1.position.set(.35,.6,1);spin.add(l1);const l2=new T.DirectionalLight(0xffffff,.55);l2.position.set(-.35,.6,-1);spin.add(l2);
  if(!obj.userData.bounds){const bb=new T.Box3().setFromObject(obj);obj.position.sub(bb.getCenter(new T.Vector3()))}
  it={def,scene,pivot,spin,obj,cam:new T.PerspectiveCamera(30,1,1,5000)};this.cache.set(key,it);return it}
 dispose(it){it.scene.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})})}
 drop(key){const it=this.cache.get(key);if(it){this.dispose(it);this.cache.delete(key)}}
 // draws part `def` (instance key) centred at 0,0 of ctx into a w×h box; m = motion result {x,y,z,p,s}
 draw(ctx,key,def,w,h,t,m){this.init();const it=this.item(key,def);const k=Math.min(1,SZ/(Math.max(w,h)*PAD));const cw=Math.max(2,Math.round(w*PAD*k)),ch=Math.max(2,Math.round(h*PAD*k));
  this.r.setViewport(0,0,cw,ch);this.r.setScissor(0,0,cw,ch);this.r.clear();
  it.cam.aspect=cw/ch;it.cam.position.set(0,0,50*PAD/Math.tan(15*Math.PI/180));it.cam.updateProjectionMatrix();
  m=m||{};it.spin.rotation.set(m.x||0,m.y||0,m.z||0,'XYZ');const pp=m.p||[0,0,0];it.pivot.position.set(pp[0],pp[1],pp[2]);it.pivot.scale.setScalar(m.s||1);
  if(def.update3d)def.update3d(it.obj,t);this.r.render(it.scene,it.cam);
  ctx.drawImage(this.cv,0,SZ-ch,cw,ch,-w*PAD/2,-h*PAD/2,w*PAD,h*PAD)}};
})();

// ---------- per-layer animation: map[layerName]=t=>({x,y,s,sx,sy,r,o}) around pivot [px,py] (2D units) — same motion in 2D and 3D ----------
DW.animLayers=(p,map,piv={})=>{if(!map)return p;p.anim=true;const MF=typeof map==='function'?map:(nm,t)=>map[nm]?map[nm](t):null,PV=typeof piv==='function'?piv:nm=>piv[nm];
 p.draw2d=function(g,t){for(const L of p.layers){const f=L.name?MF(L.name,t):null;g.save();
   if(f){const [px,py]=PV(L.name)||[0,0];g.globalAlpha*=f.o??1;g.translate(px+(f.x||0),py+(f.y||0));g.rotate(f.r||0);g.scale((f.s??1)*(f.sx??1),(f.s??1)*(f.sy??1));g.translate(-px,-py)}
   if(L.txt!=null)DW.text2d(g,L);else{const path=L.shp.path2d();if(L.base){g.lineWidth=DW.OUT*2;g.strokeStyle=DW.COL.K;g.stroke(path)}g.fillStyle=L.col;g.fill(path,'evenodd')}g.restore()}};
 p.update3d=function(o,t){o.traverse(m=>{if(!m.isMesh||!m.name)return;const nm=m.name.replace(/_o$/,'');const f=MF(nm,t);if(!f)return;const [px,py]=PV(nm)||[0,0];
   if(!m.userData.p0){m.userData.p0=m.position.clone();if(m.material){m.material=m.material.clone();m.material.transparent=true}}
   const sx=(f.s??1)*(f.sx??1),sy=(f.s??1)*(f.sy??1),r=f.r||0,c=Math.cos(-r),s=Math.sin(-r),X=px,Y=-py;
   // pivot transform in the 3D (y-up) frame
   m.scale.set(sx,sy,1);m.rotation.z=-r;const ox=-X*sx,oy=-Y*sy;m.position.set(m.userData.p0.x+X+(f.x||0)+(ox*c-oy*s),m.userData.p0.y+Y-(f.y||0)+(ox*s+oy*c),m.userData.p0.z);
   if(m.material)m.material.opacity=f.o??1})};
 return p};

// ---------- whole-part idle motion (any part type): fn(t)->{x,y,s,sx,sy,r} around pivot [px,py] — same in 2D and 3D ----------
DW.idle=(p,fn,piv=[0,0])=>{if(!p||p.anim)return p;p.anim=true;p.idleFn=fn;const old2=p.draw2d,old3=p.update3d;const [px,py]=piv;
 p.draw2d=function(g,t){const f=fn(t)||{};g.save();g.translate(px+(f.x||0),py+(f.y||0));g.rotate(f.r||0);g.scale((f.s??1)*(f.sx??1),(f.s??1)*(f.sy??1));g.translate(-px,-py);
  if(old2)old2.call(this,g,t);else DW.drawBody(g,this,t);g.restore()};
 p.update3d=function(o,t){if(old3)old3.call(this,o,t);const f=fn(t)||{};if(!o.userData.ip0)o.userData.ip0=o.position.clone();
  const sx=(f.s??1)*(f.sx??1),sy=(f.s??1)*(f.sy??1),r=f.r||0,c=Math.cos(-r),s=Math.sin(-r),X=px,Y=-py,ox=-X*sx,oy=-Y*sy;
  o.scale.set(sx,sy,(f.s??1));o.rotation.z=-r;const b=o.userData.ip0;
  o.position.set(b.x*sx*c-b.y*sy*s+X+(f.x||0)+(ox*c-oy*s),b.x*sx*s+b.y*sy*c+Y-(f.y||0)+(ox*s+oy*c),b.z)};
 if(p.withText){const w=p.withText;p.withText=txt=>DW.idle(w(txt),fn,piv)}
 return p};
