// BATCH 11 — everyday objects 2
(function(){
const {add,shp,rpoly,ell,COL}=DW;const B=11;const K=COL.K;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);

add({id:'shades',batch:B,cat:'OBJECT',name:'SUNGLASSES',ar:2,layers:[
 {shp:rr(-92,-20,184,8,3),col:K,base:1},
 {shp:shp().moveTo(-86,-16).lineTo(-10,-16).bez(-10,14,-22,26,-48,26).bez(-74,26,-86,14,-86,-16),col:'#ff2fa8',base:1},
 {shp:shp().moveTo(10,-16).lineTo(86,-16).bez(86,14,74,26,48,26).bez(22,26,10,14,10,-16),col:'#ff2fa8',base:1},
 {shp:shp().poly([[-74,-10],[-60,-10],[-76,10]]),col:'#ffb3e0'},{shp:shp().poly([[22,-10],[36,-10],[20,10]]),col:'#ffb3e0'}]});

add({id:'lollipop',batch:B,cat:'FOOD',name:'LOLLIPOP',ar:.6,layers:[
 {shp:rr(-4,0,8,52,3),col:'#ffffff',base:1},{shp:shp().circle(0,-18,30),col:'#ff2fa8',base:1},
 {shp:DW.wire(DW.arcPts?DW.arcPts(0,-18,20,0,Math.PI*1.6,24):[[0,-18],[20,-18]],6),col:'#ffffff'},{shp:shp().circle(0,-18,8),col:COL.Y}]});

add({id:'donut',batch:B,cat:'FOOD',name:'DONUT',layers:[
 {shp:shp().circle(0,0,46).hole(shp().circle(0,0,15)),col:'#e0a050',base:1},
 {shp:shp().moveTo(0,-40).bez(26,-42,42,-22,40,0).bez(44,10,34,14,36,24).bez(22,40,-18,44,-34,26).bez(-44,14,-40,6,-42,-6).bez(-40,-26,-24,-40,0,-40).hole(shp().circle(0,0,19)),col:'#ff7ad9'},
 ...[[-22,-22,.4,COL.Y],[18,-28,-.6,'#2fb0ff'],[28,8,1.2,'#7dff2e'],[-26,14,-1,'#ffffff'],[2,30,.2,COL.Y],[-4,-34,1.4,'#ffffff']].map(([x,y,a,c])=>({shp:rpoly([[x-6*Math.cos(a),y-6*Math.sin(a)],[x+6*Math.cos(a),y+6*Math.sin(a)],[x+6*Math.cos(a)-2.5*Math.sin(a),y+6*Math.sin(a)+2.5*Math.cos(a)],[x-6*Math.cos(a)-2.5*Math.sin(a),y-6*Math.sin(a)+2.5*Math.cos(a)]],1),col:c}))]});

add({id:'icecream',batch:B,cat:'FOOD',name:'ICE CREAM',ar:.7,layers:[
 {shp:shp().poly([[-24,0],[24,0],[0,50]]),col:'#e0a050',base:1},
 {shp:shp().moveTo(-28,2).bez(-40,-6,-34,-28,-18,-26).bez(-16,-48,16,-48,18,-26).bez(34,-28,40,-6,28,2).lineTo(-28,2),col:'#ffd6ea',base:1},
 {shp:shp().circle(4,-46,7),col:COL.R,base:1},{shp:ell(-10,-22,6,3,-.5),col:'#ffffff'}]});

add({id:'key',batch:B,cat:'OBJECT',name:'KEY',ar:1.6,layers:[
 {shp:shp().circle(-50,0,24).hole(shp().circle(-50,0,10)),col:'#f0b628',base:1},
 {shp:shp().poly([[-28,-7],[66,-7],[66,22],[56,22],[56,7],[46,7],[46,16],[36,16],[36,7],[-28,7]]),col:'#f0b628',base:1}]});

add({id:'padlock',batch:B,cat:'OBJECT',name:'PADLOCK',ar:.8,layers:[
 {shp:shp().moveTo(-26,0).lineTo(-26,-20).bez(-26,-52,26,-52,26,-20).lineTo(26,0).lineTo(15,0).lineTo(15,-20).bez(15,-38,-15,-38,-15,-20).lineTo(-15,0),col:'#c9ccd6',base:1},
 {shp:rr(-36,-4,72,54,8),col:'#f0b628',base:1},{shp:shp().circle(0,16,7),col:K},{shp:shp().poly([[-3,18],[3,18],[4,36],[-4,36]]),col:K}]});

DW.animLayers(add({id:'bomb',batch:B,cat:'OBJECT',name:'CARTOON BOMB',layers:[
 {shp:DW.wire([[16,-30],[26,-42],[22,-50],[34,-56]],4),col:'#a86a2c',base:1},
 {shp:rr(6,-38,18,14,2),col:'#4a4e5e',base:1},{shp:shp().circle(-4,6,38),col:'#2a2d3a',base:1},
 {shp:ell(-18,-10,9,5,-.7),col:'#8a90a0'},{shp:(()=>{const pts=[];for(let k=0;k<16;k++){const r=k%2?5:12,a=k*Math.PI/8;pts.push([34+Math.cos(a)*r,-58+Math.sin(a)*r])}return shp().poly(pts)})(),col:COL.Y,base:1,name:'spark'},{shp:shp().circle(34,-58,4),col:'#ff8a00',name:'core'}]}),
 {spark:t=>({s:.75+.45*Math.abs(Math.sin(t*14))+.15*Math.sin(t*37),r:t*6}),core:t=>({s:.6+.6*Math.abs(Math.sin(t*19+1)),o:.7+.3*Math.sin(t*23)})},{spark:[34,-58],core:[34,-58]});

add({id:'magnet',batch:B,cat:'OBJECT',name:'MAGNET',layers:[
 {shp:shp().moveTo(-42,-40).lineTo(-18,-40).lineTo(-18,4).bez(-18,22,18,22,18,4).lineTo(18,-40).lineTo(42,-40).lineTo(42,4).bez(42,54,-42,54,-42,4).lineTo(-42,-40),col:COL.R,base:1},
 {shp:shp().rect(-42,-40,24,16),col:'#dfe4ef',base:1},{shp:shp().rect(18,-40,24,16),col:'#dfe4ef',base:1}]});

add({id:'cactus',batch:B,cat:'NATURE',name:'CACTUS',ar:.8,layers:[
 {shp:shp().poly([[-28,24],[28,24],[22,50],[-22,50]]),col:'#e0703a',base:1},
 {shp:shp().moveTo(-12,24).lineTo(-12,-36).bez(-12,-54,12,-54,12,-36).lineTo(12,24),col:'#3fbf4a',base:1},
 {shp:shp().moveTo(-12,0).lineTo(-26,0).bez(-34,0,-36,-6,-36,-12).lineTo(-36,-26).bez(-36,-34,-26,-34,-26,-26).lineTo(-26,-12).lineTo(-12,-12),col:'#3fbf4a',base:1},
 {shp:shp().moveTo(12,8).lineTo(26,8).bez(34,8,36,2,36,-4).lineTo(36,-16).bez(36,-24,26,-24,26,-16).lineTo(26,-4).lineTo(12,-4),col:'#3fbf4a',base:1},
 {shp:shp().rect(-2,-40,4,58),col:'#2a9a36'},{shp:shp().circle(0,-48,5),col:'#ff2fa8'}]});

DW.animLayers(add({id:'ufo',batch:B,cat:'SPACE',name:'UFO',ar:1.5,layers:[
 {shp:shp().poly([[-20,10],[20,10],[44,50],[-44,50]]),col:'#7dff2e',base:1,m:{emissive:'#7dff2e',emissiveIntensity:.25},name:'beam'},
 {shp:ell(0,-14,26,24),col:'#9fe8ff',base:1},
 {shp:ell(0,2,70,18),col:'#c9ccd6',base:1},{shp:shp().circle(-40,2,4),col:COL.Y},{shp:shp().circle(0,8,4),col:COL.Y},{shp:shp().circle(40,2,4),col:COL.Y}]}),{beam:t=>({o:.45+.55*(.5+.5*Math.sin(t*5)),sx:.85+.15*(.5+.5*Math.sin(t*5))})},{beam:[0,10]});
})();
