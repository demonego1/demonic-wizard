// BATCH 09 — objects & icons
(function(){
const {add,shp,rpoly,ell,COL}=DW;const B=9;const K=COL.K;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);

add({id:'rocket',batch:B,cat:'OBJECT',name:'ROCKET',ar:.8,layers:[
 {shp:shp().poly([[-14,22],[-34,44],[-14,40]]),col:COL.R,base:1},{shp:shp().poly([[14,22],[34,44],[14,40]]),col:COL.R,base:1},
 {shp:shp().poly([[-8,38],[8,38],[0,52]]),col:COL.O,base:1},
 {shp:shp().moveTo(0,-50).bez(22,-30,20,10,14,40).lineTo(-14,40).bez(-20,10,-22,-30,0,-50),col:'#f2f3f7',base:1},
 {shp:shp().moveTo(0,-50).bez(10,-42,14,-34,15,-28).lineTo(-15,-28).bez(-14,-34,-10,-42,0,-50),col:COL.R},
 {shp:shp().circle(0,-6,9),col:'#2fb0ff'},{shp:shp().circle(-3,-9,3),col:'#ffffff'}]});

add({id:'planet',batch:B,cat:'SPACE',name:'RINGED PLANET',ar:1.5,
 draw2d(g){g.save();g.rotate(-.3);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.fillStyle='#ff8ad8';
  g.beginPath();g.ellipse(0,0,72,16,0,Math.PI,0);g.stroke();g.lineWidth=10;g.strokeStyle='#ffd400';g.stroke();g.restore();
  g.fillStyle='#8a5cff';g.beginPath();g.arc(0,0,36,0,7);g.fill();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.fillStyle='#b48cff';g.fillRect(-34,-8,68,8);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-14,-18,8,4,-.5,0,7);g.fill();
  g.save();g.rotate(-.3);g.beginPath();g.ellipse(0,0,72,16,0,0,Math.PI);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.lineWidth=10;g.strokeStyle='#ffd400';g.stroke();g.restore()},
 build3d(T){const G=new T.Group();const p=new T.Mesh(new T.SphereGeometry(36,48,32),DW.mat(T,'#8a5cff'));G.add(p);
  const band=new T.Mesh(new T.CylinderGeometry(36.4,36.4,8,48,1,true),DW.mat(T,'#b48cff',{side:2}));band.position.y=4;G.add(band);
  const r=new T.Mesh(new T.TorusGeometry(70,5,12,72),DW.mat(T,'#ffd400'));r.rotation.x=Math.PI/2-.25;r.rotation.y=.3;r.scale.z=.25;G.add(r);G.userData.bounds=[150,100];return G}});

const moon=shp().moveTo(10,-46).bez(-24,-46,-44,-20,-44,4).bez(-44,30,-20,48,8,48).bez(26,48,38,40,44,30).bez(10,36,-14,14,-12,-12).bez(-10,-32,0,-42,10,-46);
add({id:'moon',batch:B,cat:'SPACE',name:'CRESCENT MOON',layers:[{shp:moon,col:'#ffe27a',base:1},{shp:shp().circle(-26,10,5),col:'#f0c040'},{shp:shp().circle(-14,32,3.5),col:'#f0c040'}]});

// dice: real cube with pips on all 6 faces
const pips={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
add({id:'dice',batch:B,cat:'OBJECT',name:'DICE',layers:[{shp:rr(-40,-40,80,80,12),col:'#ffffff',base:1},...pips[5].map(([x,y])=>({shp:shp().circle(x*20,y*20,7),col:x===0?COL.R:K}))],
 build3d(T){const G=new T.Group(),S=72;const mats=[3,4,1,6,5,2].map(n=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,256,256);
  x.strokeStyle=K;x.lineWidth=10;x.strokeRect(5,5,246,246);x.fillStyle=n===1?COL.R:K;pips[n].forEach(([a,b])=>{x.beginPath();x.arc(128+a*64,128+b*64,22,0,7);x.fill()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:.3})});
  const geo=new T.BoxGeometry(S,S,S,1,1,1);G.add(new T.Mesh(geo,mats));G.userData.bounds=[S*1.15,S*1.15];return G}});

add({id:'cherries',batch:B,cat:'FOOD',name:'CHERRIES',layers:[
 {shp:DW.wire([[-18,22],[-12,-4],[2,-30],[10,-44]],4),col:'#3f8f2e',base:1},{shp:DW.wire([[20,16],[16,-10],[10,-44]],4),col:'#3f8f2e',base:1},
 {shp:ell(20,-44,14,7,-.4),col:'#4fbf3a',base:1},
 {shp:shp().circle(-20,28,17),col:'#e0102a',base:1},{shp:shp().circle(22,24,17),col:'#e0102a',base:1},
 {shp:ell(-26,22,5,3,-.6),col:'#ff8a9a'},{shp:ell(16,18,5,3,-.6),col:'#ff8a9a'}]});

const lipU=shp().moveTo(-48,4).bez(-34,-6,-22,-24,-10,-22).bez(-4,-21,-2,-16,0,-14).bez(2,-16,4,-21,10,-22).bez(22,-24,34,-6,48,4).bez(20,2,-20,2,-48,4);
const lipL=shp().moveTo(-48,6).bez(-20,6,20,6,48,6).bez(36,28,18,34,0,34).bez(-18,34,-36,28,-48,6);
add({id:'lips',batch:B,cat:'SYMBOL',name:'LIPS',ar:1.05,layers:[{shp:lipU,col:'#ff1e3c',base:1},{shp:lipL,col:'#ff1e3c',base:1},{shp:ell(-14,18,10,4),col:'#ff7a8c'}]});

add({id:'trophy',batch:B,cat:'OBJECT',name:'TROPHY',layers:[
 {shp:rr(-48,-38,22,30,10).hole(rr(-42,-32,12,18,5)),col:'#f0b628',base:1},{shp:rr(26,-38,22,30,10).hole(rr(30,-32,12,18,5)),col:'#f0b628',base:1},
 {shp:rr(-26,34,52,14,3),col:'#5a3a1a',base:1},{shp:shp().rect(-6,10,12,26),col:'#f0b628',base:1},
 {shp:shp().moveTo(-32,-46).lineTo(32,-46).bez(32,-6,20,14,0,14).bez(-20,14,-32,-6,-32,-46),col:COL.Y,base:1},
 {shp:DW.star(5,10,4.5).poly([]),col:'#ffffff'}]});

const frond=(a)=>{const c=Math.cos(a),s=Math.sin(a),P=(x,y)=>[x*c-y*s,-30+x*s+y*c];return shp().moveTo(...P(0,0)).bez(...P(14,-12),...P(34,-10),...P(46,6)).bez(...P(30,0),...P(14,2),...P(0,0))};
add({id:'palm',batch:B,cat:'NATURE',name:'PALM TREE',layers:[
 {shp:shp().moveTo(-4,-30).bez(-2,0,-8,30,-14,48).lineTo(2,48).bez(6,30,8,0,6,-30),col:'#a86a2c',base:1},
 ...[0,-.9,-2.2,-3.1,.9,3.6].map(a=>({shp:frond(a),col:'#2fbf3a',base:1})),
 {shp:shp().circle(-4,-24,5),col:'#6a3a12'},{shp:shp().circle(6,-22,5),col:'#6a3a12'}]});

add({id:'cassette',batch:B,cat:'MUSIC',name:'CASSETTE',ar:1.5,layers:[
 {shp:rr(-72,-46,144,92,8),col:'#2a2d3a',base:1},{shp:rr(-60,-36,120,50,4),col:'#ffd400'},
 {shp:rr(-40,-20,80,24,10),col:'#ffffff'},{shp:shp().circle(-24,-8,8).hole(shp().circle(-24,-8,4)),col:K},{shp:shp().circle(24,-8,8).hole(shp().circle(24,-8,4)),col:K},
 {shp:rpoly([[-44,46],[-34,24],[34,24],[44,46]],3),col:'#4a4e5e'},
 {shp:shp().circle(-22,36,4),col:K},{shp:shp().circle(22,36,4),col:K},{txt:'MIXTAPE',x:0,y:-28,size:10,col:K}]});

add({id:'mic',batch:B,cat:'MUSIC',name:'MICROPHONE',ar:.6,
 draw2d(g){g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.fillStyle='#2a2d3a';const p=new Path2D();p.moveTo(-9,-8);p.lineTo(9,-8);p.lineTo(6,48);p.lineTo(-6,48);p.closePath();g.stroke(p);g.fill(p);
  g.fillStyle='#c9ccd6';g.beginPath();g.arc(0,-28,22,0,7);g.stroke();g.fill();g.save();g.beginPath();g.arc(0,-28,21,0,7);g.clip();g.strokeStyle='#7a7f8e';g.lineWidth=1.5;for(let i=-18;i<=18;i+=6){g.beginPath();g.moveTo(i,-48);g.lineTo(i,-8);g.stroke();g.beginPath();g.moveTo(-22,-28+i);g.lineTo(22,-28+i);g.stroke()}g.restore();
  g.lineWidth=2.5;g.strokeStyle=K;g.beginPath();g.arc(0,-28,22,0,7);g.stroke();g.fillStyle='#8a90a0';g.fillRect(-12,-9,24,7);g.strokeRect(-12,-9,24,7)},
 build3d(T){const G=new T.Group();const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#c9ccd6';x.fillRect(0,0,256,256);x.strokeStyle='#6a6f7e';x.lineWidth=4;for(let i=0;i<256;i+=14){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.moveTo(0,i);x.lineTo(256,i);x.stroke()}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,2);
  const head=new T.Mesh(new T.SphereGeometry(22,40,30),new T.MeshStandardMaterial({map:t,roughness:.35,metalness:.3}));head.position.y=28;G.add(head);
  const ring=new T.Mesh(new T.CylinderGeometry(12,12,7,32),DW.mat(T,'#8a90a0'));ring.position.y=6;G.add(ring);
  const body=new T.Mesh(new T.CylinderGeometry(9,6,56,32),DW.mat(T,'#2a2d3a'));body.position.y=-20;G.add(body);G.userData.bounds=[60,100];return G}});
})();
