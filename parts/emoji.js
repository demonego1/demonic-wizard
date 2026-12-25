// DEMONIC WIZARD — own emoji system
// An emoji = face colour + feature painter f(g) drawn in a 100-box (face circle r=46 at 0,0).
// 2D: flat face with black outline + features.  3D: real sphere; the face is printed on the front
// hemisphere (planar projection), extras like horns are real 3D meshes. Back of the head is plain.
(function(){
const DW=window.DW;const K='#111118';
DW.EMO={K,
 eye:(g,x,y,rx=5.5,ry=8)=>{g.fillStyle=K;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+1.6,y-3,1.9,0,7);g.fill()},
 arcEye:(g,x,y,w=9,up=true)=>{g.strokeStyle=K;g.lineWidth=4;g.lineCap='round';g.beginPath();up?g.arc(x,y+4,w,-Math.PI*.85,-Math.PI*.15):g.arc(x,y-4,w,Math.PI*.15,Math.PI*.85);g.stroke()},
 mouth:(g,path,fill=K)=>{g.fillStyle=fill;g.fill(path);g.lineWidth=3;g.strokeStyle=K;g.stroke(path)},
 brows:(g,ang,y=-24,col=K)=>{g.strokeStyle=col;g.lineWidth=4.5;g.lineCap='round';g.beginPath();g.moveTo(-26,y-ang);g.lineTo(-8,y+ang);g.moveTo(26,y-ang);g.lineTo(8,y+ang);g.stroke()},
 blush:(g,a=.45)=>{g.fillStyle=`rgba(255,90,120,${a})`;g.beginPath();g.ellipse(-29,10,8,5,0,0,7);g.ellipse(29,10,8,5,0,0,7);g.fill()},
};
function paintFace(g,e,t,outline){
 const gr=g.createRadialGradient(-14,-18,4,0,0,48);gr.addColorStop(0,e.light||'#fff07a');gr.addColorStop(1,e.face);
 g.fillStyle=outline?e.face:gr;g.beginPath();g.arc(0,0,46,0,7);g.fill();
 if(outline){g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-20,-28,9,4.5,-.5,0,7);g.fill()}
 if(e.idle){g.save();const f=e.idle(t)||{};g.translate(f.x||0,f.y||0);e.f(g,t);g.restore()}else e.f(g,t)}
DW.emoRaw={};
// ---- emoji FX particles: same shapes + same motion in 2D (canvas) and 3D (real extruded meshes) ----
// e.fx=[{n, parts:[{shp,col}] (first one outlined), back?, z (3D depth), at:(i,t)=>{x,y,s,o,r}}]
function fx2d(g,e,t,back){if(!e.fx)return;for(const F of e.fx){if(!!F.back!==back)continue;for(let i=0;i<F.n;i++){const f=F.at(i,t);if(!f||(f.o??1)<=.01)continue;
 g.save();g.globalAlpha=Math.min(1,f.o??1);g.translate(f.x,f.y);g.rotate(f.r||0);g.scale((f.s??1)*(f.sx??1),(f.s??1)*(f.sy??1));
 if(!F.noline){g.lineWidth=DW.OUT*1.6/Math.max(.3,f.s??1);g.strokeStyle=K;F.parts.forEach(L=>{if(!L.noline)g.stroke(L.shp.path2d())})}F.parts.forEach(L=>{g.fillStyle=L.col;g.fill(L.shp.path2d(),'evenodd')});g.restore()}}}
function fx3d(T,G,e){if(!e.fx)return;e.fx.forEach((F,j)=>{for(let i=0;i<F.n;i++){const o=new T.Group();o.name='fx'+j+'_'+i;const d=F.depth||5;
 F.parts.forEach((L,k)=>{const sh=L.shp.three(T);const dd=d+k*1.6;
  if(!F.noline&&!L.noline){const ge=new T.ExtrudeGeometry(sh,{depth:dd-3,bevelEnabled:true,bevelSize:1.1,bevelThickness:.6,bevelSegments:2,curveSegments:16});ge.translate(0,0,-(dd-3)/2);
   const m=new T.Mesh(ge,DW.mat(T,K).clone());m.material.transparent=true;o.add(m)}
  const ge=new T.ExtrudeGeometry(sh,{depth:dd,bevelEnabled:!!L.puff,bevelSize:L.puff||0,bevelThickness:L.puff||0,bevelSegments:3,curveSegments:16});ge.translate(0,0,-dd/2);
  const mat=DW.mat(T,L.col,L.m||{}).clone();mat.transparent=true;o.add(new T.Mesh(ge,mat))});G.add(o)}})}
function fxUp(o,e,t){e.fx.forEach((F,j)=>{for(let i=0;i<F.n;i++){const m=o.getObjectByName('fx'+j+'_'+i);if(!m)continue;const f=F.at(i,t);const op=f?Math.min(1,f.o??1):0;
 m.visible=op>.01;if(!m.visible)continue;const z=typeof F.z==='function'?F.z(i,t):(F.z??(F.back?-6:30));m.position.set(f.x,-f.y,f.z??z);m.rotation.z=-(f.r||0);{const q=Math.max(.001,f.s??1);m.scale.set(Math.max(.001,q*(f.sx??1)),Math.max(.001,q*(f.sy??1)),q)}
 m.children.forEach(c=>c.material.opacity=op)}})}
DW.addEmoji=e=>(DW.emoRaw[e.id]=e,DW.add({...e,cat:'EMOJI',
 draw2d(g,t){fx2d(g,e,t,true);if(e.back2d)e.back2d(g,t);paintFace(g,e,t,true);if(e.front2d)e.front2d(g,t);fx2d(g,e,t,false)},
 build3d(T){const G=new T.Group(),R=46;
  const N=(e.anim||e.idle)?512:1024;const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle=e.face;x.fillRect(0,0,1024,1024);
  x.translate(N/2,N/2);x.scale(N/92,N/92);paintFace(x,e,0,false);
  const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
  const front=new T.SphereGeometry(R,64,48,0,Math.PI*2,0,Math.PI/2);front.rotateX(Math.PI/2); // hemisphere facing +z
  const pos=front.attributes.position,uv=front.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/(2*R)*(92/92)+.5,pos.getY(i)/(2*R)+.5);
  G.add(new T.Mesh(front,new T.MeshStandardMaterial({map:tex,roughness:.32,metalness:.03})));
  const back=new T.SphereGeometry(R,64,48,0,Math.PI*2,0,Math.PI/2);back.rotateX(-Math.PI/2);G.add(new T.Mesh(back,DW.mat(T,e.face)));
  if(e.extra3d)e.extra3d(T,G,R);fx3d(T,G,e);G.userData.bounds=e.bounds||[88,88];G.userData.face={x,tex};return G},
 anim:!!(e.anim||e.fx),update3d(o,t){const F=o.userData.face;if(F&&(e.anim||e.idle)){F.x.fillStyle=e.face;F.x.fillRect(-60,-60,120,120);F.x.save();paintFace(F.x,e,t,false);F.x.restore();F.tex.needsUpdate=true}if(e.fx)fxUp(o,e,t);if(e.update3d)e.update3d(o,t)}}));
})();
