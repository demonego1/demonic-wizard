// BATCH 14 — food 2
(function(){const {add,shp,ell,COL,wire}=DW;const {rr,starAt,ring,band,poly,petal}=DW.KIT;const B=14,K=COL.K,C='FOOD';
add({id:'burger',batch:B,cat:C,name:'BURGER',ar:1.1,layers:[{shp:rr(-46,20,92,18,9),col:'#e0a050',base:1},{shp:rr(-48,10,96,12,6),col:'#6a3a1a',base:1},
 {shp:poly([[-44,6],[44,6],[46,14],[30,10],[20,16],[8,10],[-4,16],[-16,10],[-28,16],[-40,10],[-48,14]]),col:'#4fbf3a',base:1},{shp:poly([[-38,0],[40,0],[30,12],[-30,12]]),col:COL.Y,base:1},
 {shp:shp().moveTo(-48,2).bez(-48,-46,48,-46,48,2).lineTo(-48,2),col:'#f0a840',base:1},...[[-20,-22],[0,-30],[18,-20],[-6,-14],[30,-10]].map(([x,y])=>({shp:ell(x,y,3,1.6,.3),col:'#fff3c8'}))]});
add({id:'fries',batch:B,cat:C,name:'FRIES',ar:.8,layers:[...[-24,-14,-4,6,16,26].map((x,i)=>({shp:rr(x-5,-46+(i%3)*8,10,50,2),col:'#ffd23a',base:1})),
 {shp:shp().moveTo(-36,-6).lineTo(36,-6).lineTo(28,46).lineTo(-28,46).lineTo(-36,-6),col:COL.R,base:1},{shp:starAt(0,18,5,11,5),col:COL.Y}]});
add({id:'hotdog',batch:B,cat:C,name:'HOT DOG',ar:1.8,layers:[{shp:rr(-78,-14,156,28,14),col:'#c8442a',base:1},{shp:shp().moveTo(-70,0).bez(-70,30,70,30,70,0).lineTo(-70,0),col:'#f0b060',base:1},
 {shp:wire([[-56,-2],[-44,-10],[-32,-2],[-20,-10],[-8,-2],[4,-10],[16,-2],[28,-10],[40,-2],[52,-10]],4),col:COL.Y}]});
add({id:'taco',batch:B,cat:C,name:'TACO',ar:1.4,layers:[...[-30,-14,2,18,34].map((x,i)=>({shp:shp().circle(x,-20-(i%2)*6,12),col:i%2?'#ff3a2a':'#4fbf3a',base:1})),
 {shp:shp().moveTo(-62,24).bez(-62,-36,62,-36,62,24).lineTo(-62,24),col:'#ffcf4a',base:1},...[[-30,0],[0,-10],[28,2],[-12,14],[16,16]].map(([x,y])=>({shp:shp().circle(x,y,2.5),col:'#e09a2a'}))]});
add({id:'soda',batch:B,cat:C,name:'SODA CUP',ar:.7,layers:[{shp:wire([[6,-30],[16,-52],[26,-52]],5),col:'#ff2fa8',base:1},{shp:rr(-34,-34,68,10,4),col:'#ffffff',base:1},
 {shp:poly([[-30,-24],[30,-24],[22,48],[-22,48]]),col:COL.R,base:1},{shp:poly([[-27,-4],[27,-4],[25,14],[-25,14]]),col:'#ffffff'},{shp:starAt(0,5,5,8,3.5),col:COL.R}]});
add({id:'watermelon',batch:B,cat:C,name:'WATERMELON',ar:1.6,layers:[{shp:band(0,-24,74,0,0,Math.PI),col:'#2f9a3a',base:1},{shp:band(0,-24,66,0,0,Math.PI),col:'#e8ffd0'},{shp:band(0,-24,60,0,0,Math.PI),col:'#ff3a5a'},
 ...[[-30,0],[-12,10],[8,12],[26,4],[-20,-12],[14,-8],[38,-10],[-40,-14]].map(([x,y])=>({shp:ell(x,y,2.5,4.5),col:K}))]});
add({id:'banana',batch:B,cat:C,name:'BANANA',ar:1.2,layers:[{shp:shp().moveTo(-50,-30).bez(-44,20,10,44,52,8).bez(30,22,-26,14,-40,-30).lineTo(-50,-30),col:'#ffd400',base:1},{shp:rr(-54,-36,12,8,2),col:'#6a3a1a',base:1},{shp:shp().moveTo(-40,-22).bez(-30,8,0,22,30,16).bez(0,14,-28,4,-40,-22),col:'#fff07a'}]});
add({id:'egg',batch:B,cat:C,name:'FRIED EGG',ar:1.1,layers:[{shp:shp().moveTo(-10,-42).bez(30,-50,56,-20,44,6).bez(54,30,20,48,-8,40).bez(-46,46,-58,10,-44,-8).bez(-54,-34,-30,-40,-10,-42),col:'#ffffff',base:1},{shp:shp().circle(-2,0,18),col:'#ffb800',base:1},{shp:ell(-8,-7,5,3,-.6),col:'#fff3a0'}]});
add({id:'cupcake',batch:B,cat:C,name:'CUPCAKE',ar:.9,layers:[{shp:poly([[-34,4],[34,4],[26,46],[-26,46]]),col:'#2fb0ff',base:1},...[-18,-6,6,18].map(x=>({shp:shp().rect(x-1.5,8,3,36),col:'#1b80d6'})),
 {shp:shp().moveTo(-40,8).bez(-52,-6,-36,-22,-24,-18).bez(-24,-40,24,-40,24,-18).bez(36,-22,52,-6,40,8).lineTo(-40,8),col:'#ffb3e0',base:1},{shp:shp().circle(0,-38,8),col:COL.R,base:1},
 ...[[-20,-6,COL.Y],[8,-14,'#7dff2e'],[22,-2,'#ffffff'],[-6,-24,'#2fb0ff']].map(([x,y,c])=>({shp:rr(x-4,y-1.5,8,3,1.5),col:c}))]});
DW.animLayers(add({id:'coffee',batch:B,cat:C,name:'COFFEE CUP',layers:[{shp:ring(32,8,16,8),col:'#ffffff',base:1},{shp:shp().moveTo(-38,-18).lineTo(36,-18).lineTo(30,30).bez(28,44,-28,44,-30,30).lineTo(-38,-18),col:'#ffffff',base:1},
 {shp:ell(0,-18,37,7),col:'#6a3a1a',base:1},{shp:shp().rect(-34,0,66,12),col:COL.R},...[-14,0,14].map((x,i)=>({shp:wire([[x,-30],[x+5,-38],[x,-46],[x+5,-54]],4),col:'#c9ccd6',name:'s'+i}))]}),
 Object.fromEntries([0,1,2].map(i=>['s'+i,t=>{const k=(t*.8+i*.33)%1;return{y:-k*14,x:Math.sin(t*3+i)*2.5,o:Math.sin(k*Math.PI),sy:.8+k*.4}}])),{s0:[-14,-30],s1:[0,-30],s2:[14,-30]});
})();
