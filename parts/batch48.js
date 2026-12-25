(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 48 — mystic & space (animated)
const B=48;
// CRYSTAL BALL: mist swirls inside, glow pulses
P('g_crystalball','CRYSTAL BALL','SPACE',[{shp:poly([[-26,46],[26,46],[18,28],[-18,28]]),col:'#7a4a1c',base:1},{shp:shp().circle(0,-6,36),col:'#7a3cff',base:1,name:'g'},
 {shp:wire([...Array(20)].map((_,i)=>{const a=i*.4,r=4+i*1.2;return[C(a)*r,-6+S(a)*r*.6]}),5),col:'#c9a8ff',name:'m'},{shp:ell(-14,-22,8,5,-.6),col:'#ffffff',name:'hl'}],
 (n,t)=>n==='m'?{r:t*1.5,o:.6+.4*S(t*2)}:n==='g'?{s:1+.03*S(t*3)}:{},n=>[0,-6]);
// ALL-SEEING EYE: eye looks around and blinks in a triangle
P('g_alleye','ALL-SEEING EYE','SPACE',[...[...Array(12)].map((_,i)=>({shp:poly(rot([[-3,-40],[3,-40],[0,-56]],i*PI/6,0,4)),col:'#ffd000',name:'ray'})),
 {shp:poly([[0,-42],[44,36],[-44,36]]),col:'#2a9a6a',base:1},{shp:shp().moveTo(-24,10).bez(-10,-10,10,-10,24,10).bez(10,28,-10,28,-24,10),col:'#ffffff',base:1,name:'lid'},
 {shp:shp().circle(0,10,9),col:'#2a5aa8',name:'iris'},{shp:shp().circle(0,10,4),col:K,name:'iris'}],
 (n,t)=>{if(n==='ray')return{r:t*.5,o:.6+.4*S(t*3)};const k=ph(t,3),b=k<.06?1-AB(k-.03)/.03:0;if(n==='lid')return{sy:1-b*.9};return{x:S(t*1.3)*8,sy:1-b*.9}},n=>n==='ray'?[0,4]:[0,10]);
// TAROT CARD: flips to reveal a sun
P('g_tarot','TAROT CARD','SPACE',[{shp:rr(-30,-46,60,92,6),col:'#1a1a4a',base:1,name:'c'},{shp:rr(-24,-40,48,80,4),col:'#2a2a7a',name:'c'},{shp:starAt(0,0,8,18,8),col:'#ffd000',name:'c'},
 {shp:ell(0,0,10,10),col:'#ffd000',name:'c'},{shp:rr(-20,30,40,6,2),col:'#ffd000',name:'c'}],(n,t)=>({sx:C(t*1.4)}),null,{ar:.7});
// MOON PHASES: shadow slides across the moon
P('g_moonphase','MOON PHASES','SPACE',[{shp:shp().circle(0,0,40),col:'#f4ecc0',base:1},{shp:shp().circle(-14,-10,8),col:'#d8cc9a'},{shp:shp().circle(12,14,6),col:'#d8cc9a'},
 {shp:shp().circle(0,0,40),col:'#2a2a4a',name:'sh'}],(n,t)=>{const k=ph(t,4);return{sx:C(k*PI*2),o:.92}});
// CONSTELLATION: stars twinkle, lines draw
const CS=[[-40,20],[-20,-10],[4,-2],[22,-30],[40,-14],[30,24]];
P('g_constellation','CONSTELLATION','SPACE',[...CS.slice(1).map((p,i)=>({shp:wire([CS[i],p],2.5),col:'#8ab8ff',name:'l'+i})),...CS.map(([x,y],i)=>({shp:starAt(x,y,4,8,2.5),col:'#ffffff',base:1,name:'s'+i}))],
 (n,t)=>{const i=+n.slice(1),k=ph(t,4);if(n[0]==='l')return{o:cl(k*6-i)};return{s:.7+.4*AB(S(t*3+i)),r:t+i}},n=>n[0]==='s'?CS[+n.slice(1)]:CS[+n.slice(1)],{ar:1.1});
// ASTRONAUT HELMET: white dome, neck ring, side lamps, big gold visor with moving reflection; floats
P('g_helmet','ASTRONAUT HELMET','SPACE',[{shp:rr(-48,-12,10,26,4),col:'#c9ccd6',base:1,name:'h'},{shp:rr(38,-12,10,26,4),col:'#c9ccd6',base:1,name:'h'},
 {shp:shp().moveTo(-40,26).bez(-50,-50,50,-50,40,26),col:'#f4f6fa',base:1,name:'h'},{shp:ell(-20,-30,10,5,-.5),col:'#ffffff',name:'h'},
 {shp:shp().moveTo(-30,8).bez(-36,-34,36,-34,30,8).bez(18,18,-18,18,-30,8),col:'#d89a18',base:1,name:'h'},{shp:shp().moveTo(-24,4).bez(-28,-26,28,-26,24,4).bez(14,12,-14,12,-24,4),col:'#2a1a4a',name:'h'},
 {shp:poly([[-18,-14],[-8,-20],[-18,2],[-24,-2]]),col:'#ffcf5a',name:'v'},{shp:poly([[-2,-20],[4,-22],[-10,4],[-14,2]]),col:'#ffcf5a',name:'v'},
 {shp:rr(-44,24,88,20,8),col:'#c9ccd6',base:1,name:'h'},{shp:rr(-44,30,88,6,3),col:'#8a90a8',name:'h'},{shp:shp().circle(-43,-2,4),col:'#ffd000',name:'lamp'},{shp:shp().circle(43,-2,4),col:'#ff2a2a',name:'lamp'}],
 (n,t)=>{const f={y:S(t*1.4)*5,r:S(t*.9)*.06};if(n==='v')return{...f,x:S(t*1.2)*14,o:.4+.6*AB(S(t*1.2))};if(n==='lamp')return{...f,o:S(t*6)>0?1:.3};return f},null,{ar:1.05});
// PORTAL: rings spin opposite ways
P('g_portal','PORTAL','SPACE',[{shp:ell(0,0,46,46),col:'#1a003a',base:1},...[0,1,2,3].map(i=>({shp:band(0,0,42-i*9,36-i*9,0,PI*1.4,20),col:['#00e0ff','#7a3cff','#ff2fa8','#ffffff'][i],name:'r'+i}))],
 (n,t)=>{const i=+n[1];return{r:(i%2?-1:1)*t*(2+i)}});
// ATOM: electrons orbit
P('g_atom','ATOM','SPACE',[...[0,1,2].map(i=>({shp:ring(0,0,44,40).constructor&&shp().moveTo(...rot([[-46,0]],i*PI/3)[0]),col:'#000000'}))].slice(0,0).concat(
 [0,1,2].map(i=>({shp:wire([...Array(41)].map((_,j)=>{const a=j/40*PI*2;return rot([[C(a)*46,S(a)*16]],i*PI/3)[0]}),3.5),col:'#2fb0ff',base:1})),
 [{shp:shp().circle(0,0,9),col:'#ff2f6e',base:1,name:'n'}],[0,1,2].map(i=>({shp:shp().circle(0,0,5),col:'#ffd000',base:1,name:'e'+i}))),
 (n,t)=>{if(n==='n')return{s:1+.1*S(t*6)};const i=+n[1],a=t*3+i*2.1,[x,y]=rot([[C(a)*46,S(a)*16]],i*PI/3)[0];return{x,y}},null,{ar:1.05});
// EVIL EYE BEAD: swings on a string
P('g_evileye','EVIL EYE','SPACE',[{shp:wire([[0,-50],[0,-30]],2.5),col:K},{shp:shp().circle(0,4,34),col:'#1a4ad0',base:1,name:'e'},{shp:shp().circle(0,4,24),col:'#ffffff',name:'e'},{shp:shp().circle(0,4,15),col:'#7ad0ff',name:'e'},
 {shp:shp().circle(0,4,7),col:K,name:'p'}],(n,t)=>n==='p'?{r:S(t*1.6)*.25,x:S(t*3)*3}:{r:S(t*1.6)*.25},()=>[0,-50]);
// SPELL BOOK: cover opens, sparkles leap out
P('g_spellbook','SPELL BOOK','SPACE',[{shp:rr(-44,-30,88,64,5),col:'#5a1a8a',base:1},{shp:rr(-40,-26,40,56,3),col:'#f4ecd0',name:'pg'},{shp:rr(0,-26,40,56,3),col:'#f4ecd0'},
 ...[-14,-4,6].map(y=>({shp:rr(6,y,28,3,1),col:'#c0b090'})),{shp:rr(-44,-30,44,64,5),col:'#7a2ab0',base:1,name:'cov'},{shp:starAt(-22,2,5,10,4),col:'#ffd000',name:'cov'},
 ...[0,1,2].map(i=>({shp:starAt(0,-30,4,7,2),col:'#ffe066',name:'sp'+i}))],
 (n,t)=>{const k=ph(t,3),o=k<.3?ease(k/.3):k<.75?1:1-ease((k-.75)/.25);if(n==='cov')return{sx:1-o*2,o:1};if(n==='pg')return{};const i=+n[2],e=ph(t*1.5+i*.33,1);return{x:(i-1)*20*e,y:-e*24,o:o*(1-e),r:e*3}},n=>n==='cov'?[0,0]:[0,-30],{ar:1.1});
})();
