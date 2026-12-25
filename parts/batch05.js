// BATCH 05 — special-head emojis (own designs)
(function(){
const {add,addEmoji,EMO,shp,rpoly,ell,COL}=DW;const {K,eye,arcEye,mouth,brows,blush}=EMO;const B=5;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
const P=()=>new Path2D();
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};

// ---- extruded heads (vector layers) ----
const skull=shp().moveTo(0,-46).bez(30,-46,44,-28,42,-4).bez(41,10,34,16,28,20).lineTo(28,40).bez(28,46,22,48,16,48).lineTo(-16,48).bez(-22,48,-28,46,-28,40).lineTo(-28,20).bez(-34,16,-41,10,-42,-4).bez(-44,-28,-30,-46,0,-46);
add({id:'emo_skull',batch:B,cat:'EMOJI',name:'SKULL',layers:[{shp:skull,col:'#f4f1e8',base:1},
 {shp:ell(-17,-4,12,13),col:K},{shp:ell(17,-4,12,13),col:K},{shp:shp().poly([[0,12],[-6,24],[6,24]]),col:K},
 ...[-14,-5,4,13].map(x=>({shp:shp().rect(x,32,2.5,14),col:K}))]});

const ghost=shp().moveTo(-38,44).lineTo(-38,-6).bez(-38,-36,-20,-48,0,-48).bez(20,-48,38,-36,38,-6).lineTo(38,44)
 .quad(32,34,25,44).quad(19,54,13,44).quad(6,34,0,44).quad(-6,54,-13,44).quad(-19,34,-25,44).quad(-32,54,-38,44);
add({id:'emo_ghost',batch:B,cat:'EMOJI',name:'GHOST',layers:[{shp:ghost,col:'#ffffff',base:1},
 {shp:ell(-13,-14,6,9),col:K},{shp:ell(13,-14,6,9),col:K},{shp:ell(0,12,8,11),col:K},
 {shp:ell(-25,0,6,3.5),col:'#ffb3c6'},{shp:ell(25,0,6,3.5),col:'#ffb3c6'}]});

const alien=shp().moveTo(0,48).bez(-16,48,-40,20,-42,-8).bez(-44,-34,-24,-48,0,-48).bez(24,-48,44,-34,42,-8).bez(40,20,16,48,0,48);
add({id:'emo_alien',batch:B,cat:'EMOJI',name:'ALIEN',layers:[{shp:alien,col:'#8fe04a',base:1},
 {shp:ell(-18,-2,15,8,.55),col:K},{shp:ell(18,-2,15,8,-.55),col:K},
 {shp:ell(-22,-6,4,2.5,.55),col:'#ffffff'},{shp:ell(14,-6,4,2.5,-.55),col:'#ffffff'},{shp:ell(0,28,6,2.2),col:'#2f6a12'}]});

add({id:'emo_robot',batch:B,cat:'EMOJI',name:'ROBOT',ar:1.05,layers:[
 {shp:shp().rect(-2,-50,4,14),col:'#8a90a0',base:1},{shp:shp().circle(0,-52,6),col:COL.R,base:1},
 {shp:rr(-50,-8,10,20,3),col:'#8a90a0',base:1},{shp:rr(40,-8,10,20,3),col:'#8a90a0',base:1},
 {shp:rr(-42,-38,84,82,12),col:'#c3c8d4',base:1},
 {shp:rr(-32,-26,64,28,8),col:'#1a2040'},{shp:shp().circle(-15,-12,7),col:'#5ef0ff'},{shp:shp().circle(15,-12,7),col:'#5ef0ff'},
 {shp:rr(-22,14,44,18,4),col:'#3a4152'},...[-14,-5,4,13].map(x=>({shp:shp().rect(x,17,3,12),col:'#c3c8d4'}))]});

// ---- sphere emojis with real 3D extras ----
addEmoji({id:'emo_clown',batch:B,name:'CLOWN',face:'#fbf6ee',light:'#ffffff',bounds:[118,100],
 back2d(g){g.fillStyle='#ff3fb0';for(const s of[-1,1])for(const [x,y,r] of[[44,-14,13],[48,4,12],[40,-30,11]]){g.beginPath();g.arc(s*x,y,r,0,7);g.fill();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.fill()}},
 f(g){g.fillStyle='#3b7bff';for(const x of[-16,16]){g.beginPath();g.moveTo(x,-28);g.lineTo(x-6,-12);g.lineTo(x,2);g.lineTo(x+6,-12);g.closePath();g.fill()}
  eye(g,-16,-12,4.5,6);eye(g,16,-12,4.5,6);g.fillStyle='#ff2a2a';g.beginPath();g.ellipse(0,24,26,12,0,0,7);g.fill();
  const m=P();m.moveTo(-18,22);m.quadraticCurveTo(0,36,18,22);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m)},
 front2d(g){g.fillStyle='#ff1e1e';g.beginPath();g.arc(0,6,9,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(-3,3,2.5,0,7);g.fill()},
 extra3d(T,G,R){const nose=new T.Mesh(new T.SphereGeometry(10,32,24),DW.mat(T,'#ff1e1e'));nose.position.set(0,-6,R-2);G.add(nose);
  for(const s of[-1,1])for(const [x,y,r] of[[44,14,13],[48,-4,12],[40,30,11]]){const h=new T.Mesh(new T.SphereGeometry(r,24,18),DW.mat(T,'#ff3fb0'));h.position.set(s*x,y,0);G.add(h)}}});

addEmoji({id:'emo_pumpkin',batch:B,name:'PUMPKIN',face:'#ff8a1a',light:'#ffc070',bounds:[92,108],
 back2d(g){g.fillStyle='#3f8f2e';g.fillRect(-5,-58,10,16);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.strokeRect(-5,-58,10,16);g.fillRect(-5,-58,10,16)},
 f(g){g.fillStyle='#3a1500';for(const s of[-1,1]){g.beginPath();g.moveTo(s*8,-6);g.lineTo(s*26,-6);g.lineTo(s*17,-22);g.closePath();g.fill()}
  g.beginPath();g.moveTo(-28,12);g.lineTo(-18,14);g.lineTo(-14,22);g.lineTo(-6,14);g.lineTo(6,14);g.lineTo(14,22);g.lineTo(18,14);g.lineTo(28,12);g.quadraticCurveTo(0,44,-28,12);g.fill()},
 extra3d(T,G,R){const st=new T.Mesh(new T.CylinderGeometry(4.5,6,16,16),DW.mat(T,'#3f8f2e'));st.position.y=R+4;G.add(st)}});

addEmoji({id:'emo_nerd',batch:B,name:'NERD',face:'#ffc21a',light:'#fff07a',f(g){
 g.lineWidth=4;g.strokeStyle=K;g.fillStyle='rgba(255,255,255,.55)';for(const x of[-17,17]){g.beginPath();g.arc(x,-10,13,0,7);g.fill();g.stroke()}
 g.beginPath();g.moveTo(-4,-10);g.lineTo(4,-10);g.moveTo(-30,-12);g.lineTo(-44,-16);g.moveTo(30,-12);g.lineTo(44,-16);g.stroke();
 eye(g,-17,-10,4,5);eye(g,17,-10,4,5);const m=smile(18,14,14);mouth(g,m,'#7a1020');g.fillStyle='#fff';g.fillRect(-7,14,6,8);g.fillRect(1,14,6,8);g.lineWidth=1.5;g.strokeRect(-7,14,6,8);g.strokeRect(1,14,6,8)}});

const Z=(x,y,k)=>shp().poly([[x,y],[x+12*k,y],[x+12*k,y+3*k],[x+4*k,y+11*k],[x+12*k,y+11*k],[x+12*k,y+14*k],[x,y+14*k],[x,y+11*k],[x+8*k,y+3*k],[x,y+3*k]]);
addEmoji({id:'emo_sleepy',batch:B,name:'SLEEPY ZZZ',face:'#ffc21a',light:'#fff07a',bounds:[110,110],
 f(g){arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);const m=P();m.ellipse(0,22,6,4,0,0,7);mouth(g,m,'#7a1020');
  g.fillStyle='#8fd3ff';g.beginPath();g.ellipse(12,30,5,7,0,0,7);g.fill()},
 front2d(g){g.fillStyle=COL.B;for(const [x,y,k] of[[30,-40,1.1],[46,-56,.8],[56,-68,.6]]){const p=Z(x,y,k).path2d();g.lineWidth=3;g.strokeStyle=K;g.stroke(p);g.fill(p)}},
 extra3d(T,G,R){for(const [x,y,k] of[[30,-40,1.1],[46,-56,.8],[56,-68,.6]]){const s=Z(x,y,k).three(T);const geo=new T.ExtrudeGeometry(s,{depth:5,bevelEnabled:false});geo.translate(0,0,-2.5);G.add(new T.Mesh(geo,DW.mat(T,COL.B)))}}});

addEmoji({id:'emo_party',batch:B,name:'PARTY HAT',face:'#ffc21a',light:'#fff07a',bounds:[100,126],
 back2d(g){const p=P();p.moveTo(-24,-34);p.lineTo(6,-82);p.lineTo(24,-30);p.closePath();g.fillStyle='#ff3fb0';g.fill(p);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.fill(p);
  g.save();g.clip(p);g.fillStyle=COL.Y;for(let i=0;i<5;i++)g.fillRect(-30,-78+i*11,70,4);g.restore();g.fillStyle=COL.Y;g.beginPath();g.arc(6,-84,7,0,7);g.fill();g.lineWidth=2.5;g.stroke()},
 f(g){arcEye(g,-16,-10,8);arcEye(g,16,-10,8);mouth(g,smile(24,8,18),'#7a1020');},
 extra3d(T,G,R){const h=new T.Mesh(new T.ConeGeometry(23,54,32),DW.mat(T,'#ff3fb0'));h.position.set(5,R+18,0);h.rotation.z=-.3;G.add(h);
  const b=new T.Mesh(new T.SphereGeometry(6,20,16),DW.mat(T,COL.Y));b.position.set(13,R+44,0);G.add(b)}});

addEmoji({id:'emo_cold',batch:B,name:'FREEZING',face:'#6ec3ff',light:'#d9f2ff',f(g){
 brows(g,-3,-26,'#1a4a7a');eye(g,-15,-10,5,6.5);eye(g,15,-10,5,6.5);
 const m=P();m.rect(-20,12,40,16);g.fillStyle='#fff';g.fill(m);g.lineWidth=3;g.strokeStyle=K;g.stroke(m);g.beginPath();for(let x=-12;x<=12;x+=8){g.moveTo(x,12);g.lineTo(x,28)}g.moveTo(-20,20);g.lineTo(20,20);g.stroke();}});
})();
