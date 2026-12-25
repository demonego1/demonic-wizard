(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 45 — little creatures & nature (animated)
const B=45;
// SNAIL: body stretches as it crawls, eye stalks sway
P('g_snail','SNAIL','NATURE',[{shp:shp().moveTo(-50,30).lineTo(40,30).bez(52,30,54,10,40,10).lineTo(-40,22).bez(-50,24,-52,30,-50,30),col:'#b6e36a',base:1,name:'body'},
 {shp:wire([[34,12],[38,-10]],4),col:'#b6e36a',base:1,name:'e0'},{shp:wire([[42,12],[50,-8]],4),col:'#b6e36a',base:1,name:'e1'},{shp:shp().circle(38,-12,4),col:K,name:'e0'},{shp:shp().circle(50,-10,4),col:K,name:'e1'},
 {shp:shp().circle(-6,0,28),col:'#c46a2c',base:1,name:'shell'},{shp:wire([...Array(30)].map((_,i)=>{const a=i*.38,r=2+i*.75;return[-6+C(a)*r,S(a)*r]}),4),col:'#7a3a10',name:'shell'}],
 (n,t)=>{const k=S(t*2);if(n==='body')return{sx:1+.06*k};if(n==='shell')return{x:k*2,y:-AB(k)*1.5};const i=+n[1];return{r:S(t*3+i)*.2}},n=>n==='body'?[-50,30]:n[0]==='e'?[38+8*+n[1],12]:[-6,0],{ar:1.2});
// FISH: fins behind the body, round eye, smile, a gill arc behind the head, scales; tail flaps, bubbles rise
P('g_fish','FISH','NATURE',[{shp:shp().moveTo(28,0).bez(40,-6,50,-22,56,-24).bez(52,-8,52,8,56,24).bez(50,22,40,6,28,0),col:'#ff8a00',base:1,name:'tail'},
 {shp:shp().moveTo(-14,-18).bez(-6,-36,14,-36,20,-14),col:'#ff6a00',base:1,name:'body'},{shp:shp().moveTo(-2,18).bez(2,30,12,30,14,16),col:'#ff6a00',base:1,name:'body'},
 {shp:shp().moveTo(-38,0).bez(-38,-22,-10,-26,10,-22).bez(28,-18,34,-6,34,0).bez(34,6,28,18,10,22).bez(-10,26,-38,22,-38,0),col:'#ffa020',base:1,name:'body'},
 ...[[0,-6],[12,2],[0,10],[12,-14]].map(([x,y])=>({shp:wire(ARC(x,y,6,-.9,.9,8),2),col:'#e07000',name:'body'})),
 {shp:wire(ARC(-36,0,20,-.8,.8,12),2.6),col:'#c85a00',name:'body'},
 {shp:shp().circle(-24,-6,6.5),col:'#ffffff',base:1,name:'body'},{shp:shp().circle(-25,-6,3.2),col:K,name:'body'},{shp:wire([[-37,5],[-32,8],[-28,6]],2),col:K,name:'body'},
 ...[0,1,2].map(i=>({shp:ring(-46,-10,4,2.5),col:'#7fd0ff',name:'b'+i}))],
 (n,t)=>{if(n==='tail')return{sy:1-.25*AB(S(t*8)),r:S(t*8)*.25};if(n==='body')return{r:S(t*4)*.05,y:S(t*2)*3};const i=+n[1],k=ph(t+i*.33,1.5);return{y:-k*40,x:S(k*8)*3,s:.6+k*.8,o:1-k}},n=>n==='tail'?[28,0]:n==='body'?[0,0]:[-46,-10],{ar:1.15});
// BEE: wings buzz, flies in a figure eight
P('g_bee','BEE','NATURE',[{shp:ell(-10,-30,13,18,-.4),col:'#e8f6ff',base:1,name:'w0'},{shp:ell(10,-30,13,18,.4),col:'#e8f6ff',base:1,name:'w1'},{shp:ell(0,4,30,22),col:'#ffd000',base:1,name:'bd'},
 {shp:rr(-12,-16,8,40,3),col:K,name:'bd'},{shp:rr(6,-16,8,40,3),col:K,name:'bd'},{shp:poly([[30,0],[42,4],[30,8]]),col:K,name:'bd'},{shp:shp().circle(-22,0,4),col:K,name:'bd'}],
 (n,t)=>{const f={x:S(t*2)*10,y:S(t*4)*5};if(n[0]==='w'){const i=+n[1];return{...f,sy:.3+.7*AB(S(t*40)),r:(i?1:-1)*.1}}return{...f,r:S(t*2)*.1}},n=>n==='w0'?[-4,-8]:n==='w1'?[6,-8]:[0,4]);
// LADYBUG: shell opens, wings flutter
P('g_ladybug','LADYBUG','NATURE',[{shp:ell(-10,6,14,30,-.3),col:'#e8f6ff',name:'f0',dk:.3},{shp:ell(10,6,14,30,.3),col:'#e8f6ff',name:'f1',dk:.3},{shp:shp().circle(0,-30,14),col:K,base:1,name:'hd'},
 {shp:shp().moveTo(0,-22).bez(-36,-22,-36,40,0,40).lineTo(0,-22),col:'#ff1e12',base:1,name:'L'},{shp:shp().moveTo(0,-22).bez(36,-22,36,40,0,40).lineTo(0,-22),col:'#ff1e12',base:1,name:'R'},
 ...[[-14,0,6,'L'],[-18,20,5,'L'],[-8,30,4,'L'],[14,0,6,'R'],[18,20,5,'R'],[8,30,4,'R']].map(([x,y,r,s])=>({shp:shp().circle(x,y,r),col:K,name:s}))],
 (n,t)=>{const k=ph(t,3),o=k>.5&&k<.9?S((k-.5)/.4*PI):0;if(n==='L'||n==='R')return{r:(n==='L'?-1:1)*o*.6};if(n[0]==='f')return{o:o>.1?1:0,sy:.6+.4*AB(S(t*30)),r:(n==='f0'?-1:1)*o*.5};return{}},n=>[0,-22],{ar:.9,lvlStep:.6});
// FEATHER: floats down swaying
P('g_feather','FEATHER','NATURE',[{shp:shp().moveTo(0,46).bez(-22,10,-18,-30,0,-48).bez(18,-30,22,10,0,46),col:'#5ad0ff',base:1,name:'f'},{shp:wire([[0,50],[0,-44]],3),col:'#1a4a7a',name:'f'},
 ...[-30,-14,2,18].flatMap(y=>[{shp:wire([[0,y],[-12,y-8]],2),col:'#1a4a7a',name:'f'},{shp:wire([[0,y],[12,y-8]],2),col:'#1a4a7a',name:'f'}])],
 (n,t)=>{const k=ph(t,3);return{x:S(k*PI*4)*14,y:-14+k*28,r:S(k*PI*4)*.45}},()=>[0,-40],{ar:.6});
// SEASHELL: opens and a pearl shines
P('g_shell','SEASHELL','NATURE',[{shp:shp().moveTo(-40,0).bez(-40,-48,40,-48,40,0).lineTo(0,10),col:'#ffc2d6',base:1,name:'top'},
 ...[-24,-12,0,12,24].map(x=>({shp:wire([[0,6],[x,-32+AB(x)*.3]],2.5),col:'#e07a9e',name:'top'})),
 {shp:shp().circle(0,8,9),col:'#ffffff',base:1,name:'pearl'},{shp:shp().moveTo(-40,10).bez(-40,40,40,40,40,10).lineTo(0,10),col:'#ffb0c8',base:1,name:'bot'}],
 (n,t)=>{const k=ph(t,3),o=k<.4?ease(k/.4):k<.7?1:1-ease((k-.7)/.3);if(n==='top')return{y:-o*16,sy:1-o*.35};if(n==='pearl')return{s:o*(1+.08*S(t*10)),o:o};return{}},n=>n==='top'?[0,6]:[0,8],{ar:1});
// ACORN: wobbles and the cap pops
P('g_acorn','ACORN','NATURE',[{shp:shp().moveTo(-28,-4).bez(-30,36,-4,46,0,48).bez(4,46,30,36,28,-4),col:'#c47a2c',base:1,name:'nut'},{shp:ell(-10,16,4,10,.2),col:'#e8a860',name:'nut'},
 {shp:shp().moveTo(-34,-2).bez(-36,-30,36,-30,34,-2).bez(20,4,-20,4,-34,-2),col:'#7a4a1c',base:1,name:'cap'},{shp:wire([[0,-24],[4,-38],[10,-42]],5),col:'#5a3010',base:1,name:'cap'}],
 (n,t)=>{const k=ph(t,2.4),p=k<.2?S(k/.2*PI):0;return n==='cap'?{y:-p*14,r:p*.3}:{r:S(t*4)*.06}},n=>n==='cap'?[0,-4]:[0,48],{ar:.8});
// ROSE: petals bloom open and close
const RP=[0,1,2,3,4,5].map(i=>petal(0,-6,i*PI/3+.3,30,14));
P('g_rose','ROSE','NATURE',[{shp:wire([[0,4],[2,48]],6),col:'#2a9a3a',base:1},{shp:petal(2,30,-.6,24,9),col:'#3ac24a',base:1},
 ...RP.map((s,i)=>({shp:s,col:'#e0103a',base:1,name:'p'+i})),{shp:shp().circle(0,-6,12),col:'#ff2a52',base:1,name:'c'},{shp:wire([...Array(14)].map((_,i)=>{const a=i*.5,r=1+i*.6;return[C(a)*r,-6+S(a)*r]}),2.5),col:'#9a0024',name:'c'}],
 (n,t)=>n==='c'?{r:S(t)*.2}:{s:.75+.25*(.5+.5*S(t*1.6)),r:S(t*1.6)*.08},()=>[0,-6]);
// BAMBOO: stalks sway, leaves flutter
P('g_bamboo','BAMBOO','NATURE',[...[-20,0,20].flatMap((x,i)=>{const h=[80,96,70][i];return[{shp:rr(x-6,48-h,12,h,4),col:'#5ac24a',base:1,name:'s'+i},...[1,2,3].filter(j=>j*24<h).map(j=>({shp:rr(x-7,48-j*24,14,3,1),col:'#2a7a2a',name:'s'+i})),
 {shp:petal(x+4,52-h,-.6,22,5),col:'#3aa83a',base:1,name:'s'+i}]})],
 (n,t)=>{const i=+n[1];return{r:S(t*1.6+i)*.07}},n=>[[-20,48],[0,48],[20,48]][+n[1]],{ar:.8});
// JELLYFISH: bell pulses, tentacles wave, drifts up
P('g_jelly','JELLYFISH','NATURE',[...[-18,-6,6,18].map((x,i)=>({shp:wire([...Array(9)].map((_,j)=>[x+S(j*.8+i)*4,4+j*5]),3.5),col:'#ff9ad6',name:'t'+i})),
 {shp:shp().moveTo(-30,6).bez(-32,-36,32,-36,30,6).bez(20,2,10,8,0,4).bez(-10,8,-20,2,-30,6),col:'#ff6ac2',base:1,name:'bell'},{shp:ell(-10,-16,7,4,-.4),col:'#ffd0ee',name:'bell'}],
 (n,t)=>{const b=.5+.5*S(t*4),y=-ph(t,4)*0+S(t*2)*6;if(n==='bell')return{sx:1+b*.12,sy:1-b*.1,y};const i=+n[1];return{sx:1+S(t*4+i)*.25,sy:1-b*.15,y,r:S(t*3+i)*.12}},n=>n==='bell'?[0,4]:[[-18,4],[-6,4],[6,4],[18,4]][+n[1]],{ar:.8});
})();
