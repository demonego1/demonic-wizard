(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 47 — food (animated)
const B=47;
// CROISSANT: crescent of layered rolls, puffs gently, steam rises
const CRS=[-2,-1,0,1,2].map(i=>{const a=-PI/2+i*.5,x=S(i*.5)*34,y=-C(i*.5)*-10+AB(i)*AB(i)*4;return[i,x,y]});
P('g_croissant','CROISSANT','FOOD',[...CRS.filter(([i])=>AB(i)===2).concat(CRS.filter(([i])=>AB(i)===1),CRS.filter(([i])=>i===0)).map(([i,x,y])=>({shp:ell(x,y+6,AB(i)==2?11:AB(i)==1?15:18,AB(i)==2?18:AB(i)==1?24:28,i*.35),col:i%2?'#d88a2a':'#f0b04a',base:1,name:'c'})),
 ...CRS.map(([i,x,y])=>({shp:wire([[x-6,y-6],[x+6,y+16]].map(([a,b])=>rot([[a,b]],i*.35,x,y)[0]),2.5),col:'#b06a1a',name:'c'})),
 ...[0,1].map(i=>({shp:wire([[-8+i*16,-26],[-12+i*16,-34],[-6+i*16,-42]],3),col:'#c9ccd6',name:'s'+i}))],
 (n,t)=>{if(n==='c')return{s:1+.04*S(t*3)};const i=+n[1],k=ph(t+i*.5,1.6);return{y:-k*10,o:S(k*PI)}},n=>n==='c'?[0,10]:[0,-26],{ar:1.2});
// CHEESE: holes wobble, mouse-bite... cheese wedge wiggles
P('g_cheese','CHEESE','FOOD',[{shp:poly([[-46,30],[46,30],[46,-4],[-46,6]]),col:'#ffc21a',base:1,name:'w'},{shp:poly([[-46,6],[46,-4],[30,-30]]),col:'#ffe066',base:1,name:'w'},
 ...[[-26,18,6],[2,12,8],[30,18,5],[16,-12,4]].map(([x,y,r],i)=>({shp:shp().circle(x,y,r),col:'#e0a000',name:'h'+i}))],
 (n,t)=>n==='w'?{sy:1+.03*S(t*5),r:S(t*2)*.03}:{s:.8+.3*AB(S(t*2+ +n[1]))},n=>n==='w'?[0,30]:[[-26,18],[2,12],[30,18],[16,-12]][+n[1]],{ar:1.15});
// PINEAPPLE: leaves flick, body bounces
P('g_pineapple','PINEAPPLE','FOOD',[...[-.6,-.3,0,.3,.6].map((a,i)=>({shp:petal(0,-16,-PI/2+a,30-AB(a)*16,6),col:'#2aa83a',base:1,name:'l'+i})),
 {shp:ell(0,16,26,32),col:'#ffb000',base:1,name:'b'},...[[-12,4],[6,4],[-12,24],[6,24],[-3,14],[15,14],[-21,14]].map(([x,y])=>({shp:poly([[x,y-6],[x+5,y],[x,y+6],[x-5,y]]),col:'#e08a00',name:'b'}))],
 (n,t)=>{const j=AB(S(t*4))*-4;if(n==='b')return{y:j,sy:1-.04*AB(C(t*4))};return{y:j,r:S(t*6+ +n[1])*.15}},n=>n==='b'?[0,48]:[0,-16],{ar:.8});
// LEMON (classic emoji look): full tilted oval, small nub at each end, short stem with a leaf on the upper nub; bounces with squash
const LM=[[-46,4],[-44,-14,-30,-30,-4,-30],[22,-30,40,-18,44,-6],[48,-6,50,-2,47,2],[44,18,24,30,-2,30],[-30,30,-44,20,-46,10],[-50,10,-50,4,-46,4]];
const lemonShp=()=>{const o=shp().moveTo(...LM[0]);LM.slice(1).forEach(c=>c.length===6?o.bez(...c):o.lineTo(...c));return o};
P('g_lemon','LEMON','FOOD',[{shp:petal(44,-6,-1.2,22,7),col:'#3ac24a',base:1,name:'l'},{shp:wire([[44,-5],[49,-12]],3),col:'#6a4a1a',name:'l'},
 {shp:lemonShp(),col:'#ffe01a',base:1,name:'l'},{shp:ell(-14,-14,16,6,-.15),col:'#fff7a8',name:'l'},{shp:ell(6,16,22,6,.05),col:'#f0c400',name:'l'},
 ...[[-22,4],[-4,8],[14,-2],[24,10],[-32,-6],[4,-14]].map(([x,y])=>({shp:shp().circle(x,y,1.3),col:'#d8a800',name:'l'}))],
 (n,t)=>{const k=ph(t,1.4),b=AB(S(k*PI));return{y:-b*12,sx:1+(1-b)*.08*(k<.1||k>.9?1:0),sy:1-(1-b)*.08*(k<.1||k>.9?1:0),r:-.3+S(t*2)*.06}},()=>[0,30],{ar:1.15});
// GRAPES: grapes jiggle one by one
const GR=[[-16,-14],[0,-16],[16,-14],[-8,0],[8,0],[-16,14],[0,14],[16,14],[-8,28],[8,28],[0,42]];
P('g_grapes','GRAPES','FOOD',[{shp:wire([[0,-26],[2,-44]],4),col:'#6a3a1a',base:1},{shp:petal(2,-36,-.5,24,9),col:'#3ac24a',base:1},
 ...GR.map(([x,y],i)=>({shp:shp().circle(x,y,9),col:i%3?'#8a2ad0':'#a24ae8',base:1,name:'g'+i})),...GR.map(([x,y],i)=>({shp:shp().circle(x-3,y-3,2.5),col:'#e0c0ff',name:'g'+i}))],
 (n,t)=>{const i=+n.slice(1);return{s:1+.1*Math.max(0,S(t*5-i*.6))}},n=>GR[+n.slice(1)],{ar:.75});
// CARROT: pops up out of the soil
P('g_carrot','CARROT','FOOD',[...[-.4,0,.4].map((a,i)=>({shp:petal(0,-26,-PI/2+a,24,7),col:'#3ac24a',base:1,name:'c'})),
 {shp:shp().moveTo(-16,-26).bez(-16,0,-4,40,0,46).bez(4,40,16,0,16,-26),col:'#ff7a00',base:1,name:'c'},...[-12,0,14].map((y,i)=>({shp:wire([[-10+i*3,y],[-2+i*3,y+2]],2.5),col:'#c04a00',name:'c'})),
 {shp:shp().moveTo(-42,50).lineTo(-42,30).bez(-30,14,30,14,42,30).lineTo(42,50),col:'#6a3a1a',base:1}],
 (n,t)=>{const k=ph(t,2.2),u=k<.3?ease(k/.3):k<.7?1:1-ease((k-.7)/.3);return{y:4-u*28,r:S(t*6)*.05*u}},()=>[0,46],{ar:.85});
// ORANGE SLICE: spins like a wheel
P('g_orange','ORANGE SLICE','FOOD',[{shp:shp().circle(0,0,44),col:'#ff8a00',base:1,name:'o'},{shp:shp().circle(0,0,38),col:'#fff0c0',name:'o'},
 ...[...Array(8)].map((_,i)=>({shp:petal(0,0,i*PI/4+PI/8,33,9),col:'#ffa820',name:'o'})),{shp:shp().circle(0,0,4),col:'#fff0c0',name:'o'}],(n,t)=>({r:t*1.4}));
// TOAST: pops up from the toaster
P('g_toast','TOAST','FOOD',[{shp:shp().moveTo(-24,20).lineTo(-24,-20).bez(-36,-24,-34,-46,-14,-44).bez(-6,-52,6,-52,14,-44).bez(34,-46,36,-24,24,-20).lineTo(24,20),col:'#e0a050',base:1,name:'t'},
 {shp:shp().moveTo(-18,16).lineTo(-18,-20).bez(-28,-26,-24,-40,-12,-38).bez(-4,-46,4,-46,12,-38).bez(24,-40,28,-26,18,-20).lineTo(18,16),col:'#ffe0a0',name:'t'},
 {shp:rr(-40,0,80,46,10),col:'#c9ccd6',base:1},{shp:rr(-28,4,56,5,2),col:K},{shp:rr(34,14,10,6,2),col:K,name:'lev'}],
 (n,t)=>{const k=ph(t,2),u=k<.15?ease(k/.15):k<.6?1-.08*S((k-.15)*20):k<.8?1-ease((k-.6)/.2):0;return n==='lev'?{y:(1-u)*14}:{y:16-u*30}},null,{ar:1});
// PANCAKES: syrup drips, butter slides
P('g_pancakes','PANCAKES','FOOD',[...[0,1,2].map(i=>({shp:rr(-42,28-i*16,84,15,7),col:'#e8a050',base:1})),{shp:rr(-46,40,92,8,4),col:'#ffffff',base:1},
 {shp:shp().moveTo(-38,-12).bez(-38,-22,38,-22,38,-12).lineTo(30,-6).bez(26,10,22,10,22,-4).lineTo(-12,-4).bez(-16,14,-20,14,-22,-4).lineTo(-38,-6),col:'#a0500a',name:'syr'},
 {shp:rr(-10,-26,20,12,3),col:'#fff07a',base:1,name:'but'}],
 (n,t)=>n==='syr'?{sy:1+.15*S(t*2)}:{x:S(t*1.2)*8,r:S(t*1.2)*.08},n=>n==='syr'?[0,-16]:[0,-14],{ar:1.05});
// CANDY: wrapper twists
P('g_candy','CANDY','FOOD',[{shp:poly([[-26,0],[-50,-18],[-44,0],[-50,18]]),col:'#ff6ac2',base:1,name:'L'},{shp:poly([[26,0],[50,-18],[44,0],[50,18]]),col:'#ff6ac2',base:1,name:'R'},
 {shp:shp().circle(0,0,28),col:'#ff2f8a',base:1,name:'c'},...[-12,0,12].map(x=>({shp:wire([[x-8,-20],[x+8,20]],4),col:'#ffffff',name:'c'}))],
 (n,t)=>n==='c'?{r:S(t*3)*.4}:{sy:.6+.4*AB(C(t*3)),r:(n==='L'?1:-1)*S(t*3)*.1},n=>n==='L'?[-26,0]:n==='R'?[26,0]:[0,0],{ar:1.15});
})();
