// BATCH 26 — food 3 (animated where it fits)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop,petal}=DW.KIT;const B=26,K=COL.K,C='FOOD',S=Math.sin,PI=Math.PI;
const steam=(xs,y0)=>xs.map((x,i)=>({shp:wire([[x,y0],[x+5,y0-8],[x,y0-16],[x+5,y0-24]],4),col:'#dfe4ef',name:'s'+i}));
const steamF=(n,t)=>{if(n[0]!=='s')return null;const i=+n[1],k=(t*.8+i*.33)%1;return{y:-k*12,x:S(t*3+i)*2.5,o:S(k*PI)}};
A(add({id:'ramen',batch:B,cat:C,name:'RAMEN BOWL',ar:1.2,lvlStep:.2,layers:[...steam([-18,0,18],-14).map(L=>({...L,dk:.4})),
 {shp:shp().moveTo(-56,-6).lineTo(56,-6).bez(54,30,30,44,0,44).bez(-30,44,-54,30,-56,-6),col:'#ff1e12',base:1,dk:2.2},{shp:ell(0,-6,56,8),col:'#f0b060',base:1,dk:1.7},
 {shp:ring(-20,-6,7,3),col:'#ffffff',dk:1.9},{shp:shp().circle(16,-7,7),col:'#ffd84a',base:1,dk:1.9},{shp:rr(-30,14,60,6,3),col:'#ffffff',dk:2.4},
 {shp:wire([[-46,-34],[20,-2]],3.5),col:'#a86a2c',base:1,dk:.35},{shp:wire([[-40,-42],[26,-6]],3.5),col:'#a86a2c',base:1,dk:.35},
 ...[-14,-5,4,12].map((x,i)=>({shp:wire([[x,-4],[x+3,-10],[x-1,-16],[x+3,-22],[x-1,-28],[x+2,-32-i]],3.2),col:'#f6d860',base:1,dk:.5,name:'n'+i}))]}),
 (n,t)=>n[0]==='n'?{sy:1+.05*S(t*3+ +n[1]),y:S(t*3+ +n[1])*1.2}:steamF(n,t),n=>n[0]==='n'?[0,-4]:[0,0]);
const pops=[[-22,-30],[0,-40],[22,-30],[-10,-20],[12,-22]];
A(add({id:'popcorn',batch:B,cat:C,name:'POPCORN',ar:.8,layers:[...pops.map(([x,y],i)=>({shp:shp().circle(x,y,12),col:'#fff8dc',base:1,name:'p'+i})),
 {shp:poly([[-34,-18],[34,-18],[26,48],[-26,48]]),col:'#ffffff',base:1},...[-22,-8,6,20].map(x=>({shp:poly([[x-3,-18],[x+5,-18],[x+3,48],[x-3,48]]),col:COL.R}))]}),
 (n,t)=>{if(n[0]!=='p')return null;const i=+n[1],k=(t*1.1+i*.37)%1;return{y:k<.25?-S(k/.25*PI)*10:0,r:k<.25?S(k*20)*.3:0}},n=>pops[+n[1]]);
const bp=[[-16.0,41],[-7.5,41],[1.0,41],[9.5,41],[18.0,41],[-17.0,34],[-8.5,34],[0.0,34],[8.5,34],[17.0,34],[-15.0,27],[-8.2,27],[-1.4,27],[5.4,27],[12.2,27],[-12.0,20],[-2.9,20],[6.1,20],[15.2,20]];
A(add({id:'boba',batch:B,cat:C,name:'BUBBLE TEA',ar:.62,lvlStep:.12,layers:[{shp:wire([[6,-34],[14,-60]],7),col:'#ff2fa8',base:1,dk:.45},
 {shp:poly([[-27,-22],[27,-22],[21,48],[-21,48]]),col:'#eef4fb',base:1,dk:.55},{shp:poly([[-25.5,-12],[25.5,-12],[20.5,46],[-20.5,46]]),col:'#d9a878',dk:.6},{shp:poly([[-25.5,-12],[25.5,-12],[25,-6],[-25,-6]]),col:'#f0d2b0',dk:.6},
 ...bp.map(([x,y],i)=>({shp:shp().circle(x,y,4.2),col:'#2a160a',name:'b'+i,dk:.62})),{shp:poly([[14,-18],[19,-18],[15,44],[11,44]]),col:'#ffffff',dk:.6},
 {shp:rr(-30,-27,60,7,3),col:'#dfe8f5',base:1},{shp:shp().moveTo(-27,-27).bez(-27,-50,27,-50,27,-27),col:'#eef4fb',base:1}]}),
 (n,t)=>{if(n[0]!=='b')return null;const i=+n.slice(1);return{y:S(t*2+i*1.7)*2,x:S(t*1.3+i*2.3)*1.5}},n=>bp[+n.slice(1)]||[0,0]);
A(add({id:'sushi',batch:B,cat:C,name:'SUSHI',ar:1.3,layers:[{shp:rr(-50,0,100,30,14),col:'#ffffff',base:1},{shp:shp().moveTo(-56,2).bez(-50,-26,40,-34,56,0).bez(40,6,-40,10,-56,2),col:'#ff7a4a',base:1},
 ...[-30,-12,6,24].map(x=>({shp:wire([[x,-18],[x+10,2]],3),col:'#ffd0b0'})),{shp:shp().rect(-8,0,16,30),col:'#1a3a2a'}]}));
A(add({id:'icepop',batch:B,cat:C,name:'ICE POP',ar:.55,layers:[{shp:rr(-5,26,10,26,4),col:'#e0a050',base:1},{shp:rr(-24,-50,48,80,22),col:'#ff2fa8',base:1},{shp:shp().moveTo(-24,-6).lineTo(24,-6).lineTo(24,8).bez(24,21,15,30,2,30).lineTo(-2,30).bez(-15,30,-24,21,-24,8),col:'#2fb0ff'},
 {shp:rr(-14,-40,6,30,3),col:'#ff9ad6'},{shp:drop(16,40,.5),col:'#2fb0ff',name:'d'}]}),(n,t)=>{if(n!=='d')return null;const k=(t*.6)%1;return{y:k*14,o:k<.8?1:0,s:.5+k*.5}},()=>[16,34]);
A(add({id:'cookie',batch:B,cat:C,name:'COOKIE',layers:[{shp:shp().moveTo(0,-46).bez(20,-48,40,-34,45,-14).bez(50,6,42,30,26,40).bez(10,50,-14,49,-30,38).bez(-46,26,-50,2,-44,-18).bez(-38,-38,-20,-46,0,-46),col:'#b06a26',base:1},{shp:shp().moveTo(0,-38).bez(18,-40,36,-26,37,-8).bez(38,12,30,30,10,35).bez(-10,40,-30,30,-36,12).bez(-40,-6,-28,-36,0,-38),col:'#dca05a'},{shp:ell(-12,-20,12,7,-.4),col:'#f0c27a'},{shp:ell(18,18,10,6,.5),col:'#f0c27a'},{shp:ell(-20,20,7,4,.2),col:'#e8b46c'},...[[-18,-16],[14,-22],[22,8],[-6,4],[-22,20],[8,26]].map(([x,y])=>({shp:rr(x-5,y-4,10,8,3),col:'#4a2a10'}))]}));
A(add({id:'shake',batch:B,cat:C,name:'MILKSHAKE',ar:.65,layers:[{shp:wire([[6,-40],[14,-58]],6),col:'#ff1e12',base:1},{shp:shp().circle(10,-44,8),col:COL.R,base:1,name:'ch'},
 {shp:shp().moveTo(-28,-24).bez(-36,-40,-14,-48,0,-40).bez(14,-48,36,-40,28,-24).lineTo(-28,-24),col:'#ffffff',base:1},{shp:poly([[-28,-24],[28,-24],[20,48],[-20,48]]),col:'#ffb3e0',base:1},{shp:shp().rect(-26,-8,52,8),col:'#ff7ad9'}]}),
 (n,t)=>n==='ch'?{r:S(t*3)*.2}:null,()=>[6,-36]);
A(add({id:'chili',batch:B,cat:C,name:'CHILI PEPPER',ar:1.2,layers:[{shp:shp().moveTo(-36,-26).bez(-30,14,10,30,58,34).bez(30,52,-44,44,-54,-16).lineTo(-36,-26),col:'#ff1e12',base:1,name:'p'},{shp:wire([[-46,-20],[-52,-32],[-44,-40]],5),col:'#2f9a3a',base:1,name:'p'},
 ...[0,1,2].map(i=>({shp:drop(30+i*10,-10-i*6,.5),col:'#ff8a00',name:'f'+i}))]}),(n,t)=>n==='p'?{x:S(t*30)*.8}:{y:-((t+ +n[1]*.33)%1)*14,o:S(((t+ +n[1]*.33)%1)*PI)});
A(add({id:'avocado',batch:B,cat:C,name:'AVOCADO',ar:.8,layers:[{shp:shp().moveTo(0,-48).bez(20,-48,24,-20,32,6).bez(40,40,20,48,0,48).bez(-20,48,-40,40,-32,6).bez(-24,-20,-20,-48,0,-48),col:'#3a7a2a',base:1},
 {shp:shp().moveTo(0,-40).bez(14,-40,18,-16,24,6).bez(30,34,16,40,0,40).bez(-16,40,-30,34,-24,6).bez(-18,-16,-14,-40,0,-40),col:'#d8f0a0'},{shp:shp().circle(0,14,15),col:'#8a5a2a',base:1},{shp:ell(-5,8,4,6,-.4),col:'#b0805a'}]}));
A(add({id:'strawberry',batch:B,cat:C,name:'STRAWBERRY',ar:.9,layers:[{shp:shp().moveTo(0,48).bez(-40,24,-48,-20,-20,-26).bez(-8,-28,8,-28,20,-26).bez(48,-20,40,24,0,48),col:'#ff1e3c',base:1},
 ...[[-20,-8],[0,-12],[20,-8],[-12,10],[12,10],[0,28],[-24,-18],[24,-18]].map(([x,y])=>({shp:ell(x,y,2,3.5),col:'#ffe27a'})),
 {shp:poly([[-28,-30],[-8,-24],[0,-40],[8,-24],[28,-30],[14,-18],[0,-22],[-14,-18]]),col:'#3fbf4a',base:1}]}));
})();
