(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 46 — travel & objects (animated)
const B=46;
// ANCHOR: swings on the rope
P('g_anchor','ANCHOR','OBJECT',[{shp:ring(0,-38,9,5),col:'#3a4a6a',base:1,name:'a'},{shp:rr(-4,-30,8,66,3),col:'#3a4a6a',base:1,name:'a'},{shp:rr(-20,-24,40,7,3),col:'#3a4a6a',base:1,name:'a'},
 {shp:wire([...ARC(0,4,34,PI*.15,PI*.85,14)],8),col:'#3a4a6a',base:1,name:'a'},{shp:poly([[26,22],[40,18],[34,32]]),col:'#3a4a6a',base:1,name:'a'},{shp:poly([[-26,22],[-40,18],[-34,32]]),col:'#3a4a6a',base:1,name:'a'}],
 (n,t)=>({r:S(t*1.8)*.25}),()=>[0,-46],{ar:.9});
// HOT AIR BALLOON: rises and falls, basket sways
P('g_hotair','HOT AIR BALLOON','OBJECT',[{shp:shp().moveTo(0,22).bez(-44,-6,-40,-50,0,-50).bez(40,-50,44,-6,0,22),col:'#ff3a3a',base:1,name:'bal'},
 {shp:shp().moveTo(0,22).bez(-18,-6,-16,-50,0,-50).bez(16,-50,18,-6,0,22),col:'#ffd000',name:'bal'},{shp:wire([[-10,18],[-8,34]],2),col:K,name:'bal'},{shp:wire([[10,18],[8,34]],2),col:K,name:'bal'},
 {shp:rr(-11,32,22,15,3),col:'#a8682c',base:1,name:'bas'}],
 (n,t)=>{const y=S(t*1.2)*7;return n==='bas'?{y,r:S(t*2)*.1}:{y,r:S(t*1.2)*.04}},n=>n==='bas'?[0,32]:[0,22],{ar:.9});
// PAPER PLANE: loops through the air
P('g_plane','PAPER PLANE','OBJECT',[{shp:poly([[-46,-4],[48,-24],[-14,10]]),col:'#ffffff',base:1,name:'p'},{shp:poly([[-14,10],[48,-24],[-2,28]]),col:'#cfe2ff',base:1,name:'p'},{shp:poly([[-14,10],[-2,28],[-6,12]]),col:'#9ab8e8',base:1,name:'p'}],
 (n,t)=>{const a=t*2;return{x:C(a)*14,y:S(a*2)*8,r:-S(a)*.2}},null,{ar:1.1});
// SAILBOAT: rocks on waves
P('g_sail','SAILBOAT','OBJECT',[{shp:poly([[2,-46],[2,14],[38,14]]),col:'#ffffff',base:1,name:'b'},{shp:poly([[-4,-36],[-4,14],[-30,14]]),col:'#ff6a4a',base:1,name:'b'},{shp:rr(-2,-48,4,64,1),col:'#6a4020',name:'b'},
 {shp:shp().moveTo(-40,16).lineTo(42,16).lineTo(30,32).lineTo(-30,32),col:'#2a5aa8',base:1,name:'b'},
 {shp:wire([...Array(17)].map((_,i)=>[-56+i*7,42+S(i*1.1)*3]),6),col:'#2fb0ff',base:1,name:'w'}],
 (n,t)=>n==='w'?{x:S(t*2)*5}:{r:S(t*2)*.12,y:S(t*2+1)*3},n=>n==='w'?[0,42]:[0,30],{ar:1.15});
// KITE: flutters with a wavy tail
P('g_kite','KITE','OBJECT',[{shp:wire([...Array(10)].map((_,i)=>[-4+i*-3,28+i*6]),2.5),col:K,name:'tail'},...[0,1,2].map(i=>({shp:poly([[-8-i*9,36+i*14],[-2-i*9,30+i*14],[-2-i*9,40+i*14]]),col:['#ff2f6e','#ffd000','#2fb0ff'][i],base:1,name:'tail'})),
 {shp:poly([[0,-46],[28,-10],[0,28],[-26,-10]]),col:'#ff2f6e',base:1,name:'k'},{shp:poly([[0,-46],[28,-10],[0,-10]]),col:'#ffd000',name:'k'},{shp:poly([[0,28],[-26,-10],[0,-10]]),col:'#2fb0ff',name:'k'}],
 (n,t)=>n==='tail'?{sx:1+S(t*5)*.3,r:S(t*3)*.15}:{r:S(t*2.5)*.15,x:S(t*1.3)*6,y:S(t*2)*4},n=>n==='tail'?[-4,28]:[0,-10],{ar:.8});
// ALARM CLOCK: rings and jumps, hammer hits bells
P('g_alarm','ALARM CLOCK','OBJECT',[{shp:shp().circle(-22,-30,12),col:'#ffd000',base:1,name:'c'},{shp:shp().circle(22,-30,12),col:'#ffd000',base:1,name:'c'},{shp:wire([[0,-44],[0,-36]],4),col:K,name:'hm'},{shp:shp().circle(0,-46,4),col:K,name:'hm'},
 {shp:shp().circle(0,4,36),col:'#ff3a3a',base:1,name:'c'},{shp:shp().circle(0,4,28),col:'#ffffff',name:'c'},{shp:wire([[0,4],[0,-16]],4),col:K,name:'mh'},{shp:wire([[0,4],[14,10]],4),col:K,name:'hh'},
 {shp:wire([[-20,38],[-28,48]],5),col:K,base:1,name:'c'},{shp:wire([[20,38],[28,48]],5),col:K,base:1,name:'c'}],
 (n,t)=>{const k=ph(t,2),ring=k<.6;const sh=ring?S(t*60)*.1:0,j=ring?-AB(S(t*30))*3:0;if(n==='hm')return{r:ring?S(t*60)*.8:0,y:j};if(n==='mh')return{r:t*6,y:j};if(n==='hh')return{r:t*.5,y:j};return{r:sh,y:j}},n=>n==='hm'?[0,-36]:[0,4]);
// LIGHTHOUSE: beam sweeps
P('g_lighthouse','LIGHTHOUSE','OBJECT',[{shp:poly([[0,-30],[70,-46],[70,-14]]),col:'#fff6a0',name:'beam'},{shp:poly([[-16,46],[16,46],[10,-24],[-10,-24]]),col:'#ffffff',base:1},{shp:poly([[-14,30],[14,30],[13,18],[-13,18]]),col:'#ff2a2a'},{shp:poly([[-12,6],[12,6],[11,-6],[-11,-6]]),col:'#ff2a2a'},
 {shp:rr(-13,-38,26,14,2),col:'#ffd000',base:1,name:'lamp'},{shp:poly([[-15,-38],[15,-38],[0,-50]]),col:'#ff2a2a',base:1}],
 (n,t)=>n==='beam'?{sx:C(t*2),o:.4+.6*AB(C(t*2))}:{o:.7+.3*AB(C(t*2))},()=>[0,-30],{ar:.8});
// WINDMILL: sails turn
P('g_windmill','WINDMILL','OBJECT',[{shp:poly([[-18,48],[18,48],[10,-16],[-10,-16]]),col:'#c88a4a',base:1},{shp:rr(-6,30,12,18,5),col:'#6a3a1a'},
 ...[0,1,2,3].map(i=>({shp:poly(rot([[-4,0],[4,0],[6,-44],[-6,-44]],i*PI/2)),col:'#ffffff',base:1,name:'s'})),{shp:shp().circle(0,0,5),col:'#6a3a1a',base:1,name:'s'}],
 (n,t)=>({r:t*2}),()=>[0,0]);
// ROLLER SKATE: wheels spin, rolls back and forth
P('g_skate','ROLLER SKATE','OBJECT',[{shp:shp().moveTo(-34,-40).lineTo(-4,-40).lineTo(-2,0).bez(24,0,40,8,40,20).lineTo(-36,20),col:'#ff6ac2',base:1,name:'b'},{shp:rr(-38,18,80,8,3),col:'#ffffff',base:1,name:'b'},
 ...[-24,22].flatMap((x,i)=>[{shp:shp().circle(x,36,10),col:'#ffd000',base:1,name:'w'+i},{shp:rr(x-1.5,28,3,16,1),col:'#ff8a00',name:'w'+i}]),
 ...[-30,-22].map(y=>({shp:wire([[-30,y],[-8,y+4]],3),col:'#ffffff',name:'b'}))],
 (n,t)=>{const x=S(t*1.5)*8;return n[0]==='w'?{x,r:C(t*1.5)*8}:{x,r:-C(t*1.5)*.04}},n=>n==='w0'?[-24,36]:n==='w1'?[22,36]:[0,30],{ar:1.05});
// POTION BOTTLE: bubbles inside, liquid sloshes
P('g_potion','POTION','OBJECT',[{shp:shp().moveTo(-10,-30).lineTo(-10,-14).bez(-38,-4,-38,44,0,44).bez(38,44,38,-4,10,-14).lineTo(10,-30),col:'#e8f4ff',base:1},
 {shp:shp().moveTo(-28,10).bez(-34,44,34,44,28,10).bez(14,16,-14,4,-28,10),col:'#a020ff',name:'liq'},...[0,1,2].map(i=>({shp:shp().circle(-8+i*8,30,3+i),col:'#e0a0ff',name:'bb'+i})),
 {shp:rr(-13,-44,26,14,4),col:'#8a5a2a',base:1}],
 (n,t)=>{if(n==='liq')return{r:S(t*2)*.12,sy:1+S(t*4)*.04};const i=+n[2],k=ph(t+i*.3,1.4);return{y:-k*24,s:1-k*.4,o:1-k}},n=>n==='liq'?[0,24]:[-8+8*+n[2],30],{ar:.8});
})();
