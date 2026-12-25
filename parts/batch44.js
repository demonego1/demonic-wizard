(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 44 — symbols & signs (animated)
const B=44;
// INFINITY: a bright dot races around the loop
const INF=[...Array(41)].map((_,i)=>{const a=i/40*PI*2;return[52*C(a)/(1+S(a)**2),34*S(a)*C(a)/(1+S(a)**2)]});
P('g_infinity','INFINITY','SYMBOL',[{shp:wire(INF,13),col:'#7a3cff',base:1},{shp:wire(INF,5),col:'#c9a8ff'},{shp:shp().circle(0,0,7),col:'#ffffff',base:1,name:'dot'}],
 (n,t)=>{const a=ph(t,2)*PI*2;return{x:52*C(a)/(1+S(a)**2),y:34*S(a)*C(a)/(1+S(a)**2)}},null,{ar:1.3});
// DNA HELIX: rungs twist (scale x by cos)
P('g_dna','DNA HELIX','SYMBOL',[...Array(9)].flatMap((_,i)=>{const y=-40+i*10;return[{shp:rr(-24,y-2,48,4,2),col:'#9aa3b8',name:'r'+i},{shp:shp().circle(-24,y,5),col:'#ff2f6e',base:1,name:'a'+i},{shp:shp().circle(24,y,5),col:'#2fb0ff',base:1,name:'b'+i}]}),
 (n,t)=>{const i=+n.slice(1),c=C(t*3+i*.7);return n[0]==='r'?{sx:c}:{x:(n[0]==='a'?1:-1)*(1-c)*24,s:.8+.25*(n[0]==='a'?S(t*3+i*.7):-S(t*3+i*.7))}},n=>{const i=+n.slice(1),y=-40+i*10;return n[0]==='r'?[0,y]:[n[0]==='a'?-24:24,y]},{ar:.8});
// SPIRAL: rotates and breathes
const SP=[...Array(80)].map((_,i)=>{const a=i*.22,r=3+i*.55;return[C(a)*r,S(a)*r]});
P('g_spiral','SPIRAL','SHAPE',[{shp:wire(SP,7),col:'#ff7a00',base:1,name:'s'}],(n,t)=>({r:t*2.5,s:1+.08*S(t*3)}));
// CROSSHAIR: ring shrinks to lock on, lines slide in
P('g_crosshair','CROSSHAIR','SYMBOL',[{shp:ring(0,0,40,34),col:'#ff1e12',base:1,name:'o'},{shp:ring(0,0,14,10),col:'#ff1e12',base:1,name:'i'},
 ...[[0,-48,0,-22],[0,22,0,48],[-48,0,-22,0],[22,0,48,0]].map(([a,b,c,d],j)=>({shp:wire([[a,b],[c,d]],5),col:K,name:'l'+j})),{shp:shp().circle(0,0,3),col:'#ff1e12',name:'d'}],
 (n,t)=>{const k=ph(t,2),lock=k<.5?ease(k/.5):1;if(n==='o')return{s:1.3-lock*.3,r:lock*PI/2};if(n==='i')return{s:lock>.99?1+.15*S(t*20):1};if(n==='d')return{o:lock>.99?1:0};const j=+n[1],d=(1-lock)*10;return{x:[0,0,-d,d][j],y:[-d,d,0,0][j]}});
// CHECK BADGE: badge spins in, tick draws
const BADGE=starAt(0,0,12,46,40,0);
P('g_checkbadge','CHECK BADGE','SYMBOL',[{shp:BADGE,col:'#1fae4b',base:1,name:'b'},{shp:wire([[-18,0],[-5,14],[20,-14]],8),col:'#ffffff',name:'c'}],
 (n,t)=>{const k=ph(t,2.4);if(n==='b')return{r:k<.25?(1-ease(k/.25))*-PI:S(t*2)*.05,s:k<.25?ease(k/.25):1};return{s:k<.3?0:k<.45?ease((k-.3)/.15)*1.2:1}},n=>n==='c'?[-5,14]:[0,0]);
// PLUS SIGNS: three pluses pop in turn
P('g_plus','PLUS SIGNS','SYMBOL',[[-30,10,22,'#ff2f6e'],[10,-20,16,'#2f4bff'],[32,24,12,'#ffd000']].map(([x,y,r,c],i)=>({shp:poly([[x-r*.3,y-r],[x+r*.3,y-r],[x+r*.3,y-r*.3],[x+r,y-r*.3],[x+r,y+r*.3],[x+r*.3,y+r*.3],[x+r*.3,y+r],[x-r*.3,y+r],[x-r*.3,y+r*.3],[x-r,y+r*.3],[x-r,y-r*.3],[x-r*.3,y-r*.3]]),col:c,base:1,name:'p'+i})),
 (n,t)=>{const i=+n[1],k=ph(t+i*.33,1.2);return{s:.75+.35*AB(S(k*PI)),r:k*PI/2}},n=>[[-30,10],[10,-20],[32,24]][+n[1]],{ar:1.1});
// EXCLAMATION: shakes alarmed, dot bounces
P('g_exclaim','EXCLAMATION','SYMBOL',[{shp:poly([[-10,-46],[10,-46],[6,16],[-6,16]]),col:'#ff1e12',base:1,name:'bar'},{shp:shp().circle(0,34,9),col:'#ff1e12',base:1,name:'dot'}],
 (n,t)=>{const k=ph(t,1.6),sh=k<.3?S(k*80)*.15:0;return n==='bar'?{r:sh}:{y:-AB(S(t*5))*6}},n=>n==='bar'?[0,16]:[0,34],{ar:.5});
// QUESTION MARK: a real bold '?' glyph; the hook tilts in wonder, the dot bounces
P('g_question','QUESTION MARK','SYMBOL',DW.traceDraw(160,200,g=>{g.font='900 190px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('?',80,108)},([x,y])=>[(x-80)*.5,(y-100)*.5])
 .map(q=>{let y=0,n=0;q.c.forEach(c=>{if(c.length>2){y+=c[c.length-1];n++}});return{shp:q,col:'#2f4bff',base:1,name:y/n>28?'d':'q'}}),
 (n,t)=>n==='q'?{r:S(t*1.8)*.18}:{y:-AB(S(t*4))*6},n=>n==='q'?[0,24]:[0,40],{ar:.6});
// HASHTAG: lines slide like a rack
P('g_hashtag','HASHTAG','SYMBOL',[{shp:poly([[-14,-44],[-6,-44],[-16,44],[-24,44]]),col:'#00b4c8',base:1,name:'v0'},{shp:poly([[14,-44],[22,-44],[12,44],[4,44]]),col:'#00b4c8',base:1,name:'v1'},
 {shp:rr(-40,-20,80,9,2),col:'#ff2fa8',base:1,name:'h0'},{shp:rr(-44,12,80,9,2),col:'#ff2fa8',base:1,name:'h1'}],
 (n,t)=>{const i=+n[1],s=i?-1:1;return n[0]==='v'?{y:S(t*3)*6*s}:{x:S(t*3+1)*6*s}});
// AT SIGN: the tail swirls round
P('g_at','AT SIGN','SYMBOL',[{shp:wire([[16,-4],...ARC(0,0,16,0,PI*2,18),[16,6],[22,14],...ARC(0,0,38,PI*.25,PI*2.1,30)],9),col:'#111118',base:1,name:'a'}],(n,t)=>({r:-t*1.5,s:1+.05*S(t*4)}));
})();
