// BATCH 27 — nature 3 (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud}=DW.KIT;const B=27,K=COL.K,C='NATURE',S=Math.sin,PI=Math.PI;
const flame=(s,col)=>shp().moveTo(0,46*s).bez(-36*s,46*s,-40*s,10*s,-24*s,-12*s).bez(-18*s,6*s,-8*s,4*s,-8*s,-6*s).bez(-10*s,-30*s,4*s,-44*s,8*s,-50*s).bez(12*s,-30*s,40*s,-20*s,34*s,14*s).bez(30*s,40*s,16*s,46*s,0,46*s);
A(add({id:'fire',batch:B,cat:C,name:'FIRE',ar:.85,layers:[{shp:flame(1),col:'#ff3a1a',base:1,name:'f1'},{shp:flame(.65),col:'#ff8a00',name:'f2'},{shp:flame(.35),col:COL.Y,name:'f3'}]}),
 (n,t)=>{const i=+n[1];return{sx:1+.08*S(t*11+i),sy:1+.12*S(t*9+i*2),r:S(t*6+i)*.05}},()=>[0,46]);
A(add({id:'wave',batch:B,cat:C,name:'OCEAN WAVE',ar:1.3,layers:[{shp:shp().moveTo(-64,44).lineTo(-64,0).bez(-50,-20,-30,-20,-16,0).bez(-2,-50,46,-54,60,-14).bez(40,-30,24,-18,30,0).bez(36,10,50,10,64,4).lineTo(64,44).lineTo(-64,44),col:'#2f7bff',base:1,name:'w'},
 {shp:shp().moveTo(-10,-8).bez(4,-40,40,-46,56,-18).bez(36,-26,18,-14,22,4).bez(10,-4,0,-6,-10,-8),col:'#ffffff',name:'w2'},{shp:shp().moveTo(-64,26).bez(-30,16,10,36,64,22).lineTo(64,28).bez(10,42,-30,22,-64,32),col:'#9fe8ff',name:'w3'}]}),
 (n,t)=>({x:S(t*2)*4,sy:1+.05*S(t*2+(n==='w3'?1:0)),r:S(t*2)*.03}),()=>[0,44]);
A(add({id:'volcano',batch:B,cat:C,name:'VOLCANO',ar:1.2,layers:[...[0,1,2].map(i=>({shp:shp().circle(0,-30,10+i*3),col:'#8a90a6',base:1,name:'sm'+i})),
 {shp:poly([[-62,44],[-14,-22],[14,-22],[62,44]]),col:'#8a5a3a',base:1},{shp:poly([[-14,-22],[14,-22],[8,0],[0,-10],[-6,6],[-10,-8]]),col:'#ff3a1a'}]}),
 (n,t)=>{const i=+n[2],k=(t*.5+i*.33)%1;return{y:-k*24,x:S(t*2+i)*6,s:.5+k*.9,o:1-k}},()=>[0,-30]);
A(add({id:'snowman',batch:B,cat:C,name:'SNOWMAN',ar:.8,layers:[{shp:shp().circle(0,22,26),col:'#ffffff',base:1,name:'b'},{shp:shp().circle(0,-18,19),col:'#ffffff',base:1,name:'b'},
 {shp:rr(-16,-48,32,14,2),col:K,base:1,name:'b'},{shp:rr(-22,-36,44,5,2),col:K,name:'b'},{shp:shp().circle(-7,-22,2.5),col:K,name:'b'},{shp:shp().circle(7,-22,2.5),col:K,name:'b'},
 {shp:poly([[0,-16],[16,-13],[0,-11]]),col:'#ff8a00',name:'b'},{shp:rr(-20,-4,40,7,3),col:COL.R,name:'b'},...[0,12,24].map(y=>({shp:shp().circle(0,y+8,3),col:K,name:'b'}))]}),(n,t)=>({r:S(t*2.4)*.07}),()=>[0,48]);
const bub=[[-18,10,18],[16,-14,13],[22,22,9],[-10,-30,8]];
A(add({id:'bubbles',batch:B,cat:C,name:'SOAP BUBBLES',layers:bub.flatMap(([x,y,r],i)=>[{shp:ring(x,y,r,r-3),col:'#9fe8ff',base:1,name:'b'+i},{shp:ell(x-r*.4,y-r*.4,r*.25,r*.12,-.7),col:'#ffffff',name:'b'+i}])}),
 (n,t)=>{const i=+n[1];return{y:S(t*1.5+i)*5,x:S(t+i*2)*3,sx:1+.06*S(t*4+i),sy:1-.06*S(t*4+i)}},n=>bub[+n[1]].slice(0,2));
A(add({id:'mapleleaf',batch:B,cat:C,name:'MAPLE LEAF',layers:[{shp:poly([[0,-48],[10,-26],[24,-30],[20,-10],[44,-14],[34,4],[44,12],[18,18],[22,30],[4,22],[2,44],[-2,44],[-4,22],[-22,30],[-18,18],[-44,12],[-34,4],[-44,-14],[-20,-10],[-24,-30],[-10,-26]]),col:'#ff5a1a',base:1},
 {shp:wire([[0,44],[0,-30]],2.5),col:'#a83a0a'}]}),null);
{const p=DW.byId.mapleleaf;p.layers.forEach(L=>L.name='lf');A(p,(n,t)=>({r:S(t*1.8)*.3,x:S(t*1.8)*6,y:S(t*3.6)*2}),()=>[0,-10])}
A(add({id:'blossom',batch:B,cat:C,name:'CHERRY BLOSSOM',layers:[...[0,1,2,3,4].map(i=>({shp:petal(0,0,i*2*PI/5-PI/2,46,18),col:'#ffc0dc',base:1,name:'p'})),{shp:shp().circle(0,0,10),col:'#ff7ab0',base:1,name:'p'},...[0,1,2,3,4].map(i=>({shp:shp().circle(Math.cos(i*2*PI/5)*16,Math.sin(i*2*PI/5)*16,2.5),col:'#ff3a8a',name:'p'}))]}),
 (n,t)=>({r:t*.6,s:1+.04*S(t*3)}),()=>[0,0]);
A(add({id:'sprout',batch:B,cat:C,name:'SPROUT',ar:.8,layers:[{shp:poly([[-30,20],[30,20],[24,48],[-24,48]]),col:'#e0703a',base:1},{shp:wire([[0,20],[0,-14]],5),col:'#3fbf4a',base:1,name:'g'},
 {shp:petal(0,-12,-2.5,32,10),col:'#5ed13a',base:1,name:'g'},{shp:petal(0,-12,-.64,32,10),col:'#5ed13a',base:1,name:'g'}]}),(n,t)=>{const k=(t*.35)%1;return{sy:.4+.6*Math.min(1,k*2),s:1,r:S(t*2)*.08}},()=>[0,20]);
A(add({id:'crystal',batch:B,cat:C,name:'CRYSTAL',ar:.8,layers:[{shp:poly([[-34,44],[-40,-4],[-24,-20],[-10,-4],[-12,44]]),col:'#b48cff',base:1},{shp:poly([[-14,44],[-16,-24],[0,-48],[16,-24],[14,44]]),col:'#d8b8ff',base:1},
 {shp:poly([[12,44],[14,0],[28,-14],[40,2],[34,44]]),col:'#9a6cff',base:1},{shp:starAt(-4,-30,4,10,2.5),col:'#ffffff',name:'sp'},{shp:starAt(26,-4,4,7,2),col:'#ffffff',name:'sp2'}]}),
 (n,t)=>({s:Math.max(0,S(t*3+(n==='sp2'?2:0)))}),n=>n==='sp'?[-4,-30]:[26,-4]);
})();
