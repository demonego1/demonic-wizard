// BATCH 10 — bubbles, stickers & desktop icons
(function(){
const {add,shp,rpoly,ell,COL}=DW;const B=10;const K=COL.K;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
const T=(txt,x,y,size,col,o={})=>({txt,x,y,size,col,...o});

add({id:'speech',batch:B,cat:'LABEL',name:'SPEECH BUBBLE',ar:1.3,layers:[
 {shp:shp().moveTo(-20,24).bez(-62,24,-64,-44,0,-44).bez(64,-44,62,24,20,24).lineTo(-12,46).lineTo(-6,24).lineTo(-20,24),col:'#ffffff',base:1},
 T('HELLO?',0,-10,22,K,{font:'Impact, "Arial Black", sans-serif',bold:false})]});

add({id:'burst',batch:B,cat:'LABEL',name:'BURST STICKER',layers:[{shp:DW.star(16,49,38),col:COL.R,base:1},{shp:DW.star(16,40,32),col:COL.Y},
 T('NEW!',0,2,26,COL.R,{font:'Impact, "Arial Black", sans-serif',bold:false})]});

add({id:'arrow',batch:B,cat:'SYMBOL',name:'BIG ARROW',ar:1.3,layers:[{shp:rpoly([[-62,-16],[10,-16],[10,-40],[62,0],[10,40],[10,16],[-62,16]],3),col:COL.G,base:1},{shp:shp().poly([[-56,-10],[14,-10],[14,-28],[44,-6],[14,-4]]),col:'#c8ff9a'}]});

add({id:'checkbox',batch:B,cat:'DESKTOP',name:'CHECKBOX',layers:[{shp:rr(-42,-42,84,84,8),col:'#ffffff',base:1},
 {shp:DW.wire([[-24,0],[-6,20],[30,-28]],13),col:'#1fb83a',base:1}]});

add({id:'closebtn',batch:B,cat:'DESKTOP',name:'CLOSE BUTTON',layers:[{shp:rr(-42,-42,84,84,10),col:COL.R,base:1},
 {shp:DW.wire([[-22,-22],[22,22]],12),col:'#ffffff'},{shp:DW.wire([[22,-22],[-22,22]],12),col:'#ffffff'}]});

const batt={x:-48,y:-22,w:90,h:44};
add({id:'battery',batch:B,cat:'DESKTOP',name:'LOW BATTERY',ar:1.2,anim:true,layers:[
 {shp:rr(-54,-28,102,56,7),col:'#2a2d3a',base:1},{shp:rr(48,-12,10,24,3),col:'#2a2d3a',base:1},
 {shp:shp().rect(batt.x,batt.y,batt.w,batt.h),col:'#ffffff'},{shp:shp().rect(batt.x+3,batt.y+3,24,batt.h-6),col:COL.R,name:'cell'}],
 draw2d(g,t){const on=(t*2)%2<1.2;for(const L of this.layers){if(L.name==='cell'&&!on)continue;const p=L.shp.path2d();if(L.base){g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p)}g.fillStyle=L.col;g.fill(p)}},
 update3d(o,t){const m=o.getObjectByName('cell');if(m)m.visible=(t*2)%2<1.2}});

add({id:'wifi',batch:B,cat:'DESKTOP',name:'WIFI SIGNAL',ar:1.2,anim:true,layers:[
 ...[1,2,3].map(i=>({shp:shp().moveTo(0,40).lineTo(Math.cos(-2.36)*i*20,40+Math.sin(-2.36)*i*20).bez(Math.cos(-2)*i*22,40+Math.sin(-2)*i*22,Math.cos(-1.14)*i*22,40+Math.sin(-1.14)*i*22,Math.cos(-.785)*i*20,40+Math.sin(-.785)*i*20).lineTo(0,40)
  .hole(shp().moveTo(0,40).lineTo(Math.cos(-2.36)*(i*20-9),40+Math.sin(-2.36)*(i*20-9)).bez(Math.cos(-2)*(i*22-10),40+Math.sin(-2)*(i*22-10),Math.cos(-1.14)*(i*22-10),40+Math.sin(-1.14)*(i*22-10),Math.cos(-.785)*(i*20-9),40+Math.sin(-.785)*(i*20-9)).lineTo(0,40)),col:i===1?COL.B:'#2fb0ff',base:1,name:'w'+i}))],
 draw2d(g,t){const n=Math.max(1,Math.floor(t*2.5)%4);this.layers.forEach((L,i)=>{if(i>=n)return;const p=L.shp.path2d();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.fillStyle=L.col;g.fill(p,'evenodd')})},
 update3d(o,t){const n=Math.max(1,Math.floor(t*2.5)%4);o.children.forEach(m=>{const i=+((m.name||'').match(/^w(\d)/)||[])[1];if(i)m.visible=i<=n})}});

add({id:'pixhand',batch:B,cat:'DESKTOP',name:'PIXEL HAND CURSOR',bitmap:{size:100,map:{K:K,W:'#ffffff'},rows:[
 '.....KK.......','....KWWK......','....KWWK......','....KWWK......','....KWWKKK....','....KWWKWWKK..','..KKKWWKWWKWK.','.KWWKWWWWWKWWK','.KWWKWWWWWWWWK','..KWWWWWWWWWWK','..KWWWWWWWWWWK','...KWWWWWWWWK.','...KWWWWWWWWK.','....KWWWWWWK..','....KWWWWWWK..','....KKKKKKKK..']}});

add({id:'spinner',batch:B,cat:'DESKTOP',name:'LOADING SPINNER',anim:true,layers:[...Array(8)].map((_,i)=>{const a=i/8*Math.PI*2;return{shp:shp().circle(Math.cos(a)*32,Math.sin(a)*32,9),col:COL.B,base:1,name:'s'+i}}),
 draw2d(g,t){const k=Math.floor(t*10)%8;this.layers.forEach((L,i)=>{const p=L.shp.path2d();g.globalAlpha=.25+.75*(((i-k+8)%8)/7);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.fillStyle=L.col;g.fill(p)});g.globalAlpha=1},
 update3d(o,t){const k=Math.floor(t*10)%8;o.children.forEach(m=>{const r=(m.name||'').match(/^s(\d)$/);if(!r)return;const i=+r[1];
  if(!m.userData.own){m.material=m.material.clone();m.userData.own=1}const f=((i-k+8)%8)/7;m.material.color.set('#2f4bff').lerp(new THREE.Color('#dfe6ff'),1-f);m.material.emissive.set('#2f4bff');m.material.emissiveIntensity=f*.6})}});

add({id:'mail',batch:B,cat:'DESKTOP',name:'ENVELOPE',ar:1.35,layers:[{shp:rr(-60,-40,120,80,6),col:'#ffffff',base:1},
 {shp:shp().poly([[-56,-36],[56,-36],[0,6]]),col:'#dfe4ef'},{shp:DW.wire([[-56,-36],[0,6],[56,-36]],4),col:K},
 {shp:shp().circle(42,26,12),col:COL.R,base:1},T('1',42,27,16,'#ffffff')]});
})();
