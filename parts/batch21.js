// BATCH 21 — party (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,petal,drop}=DW.KIT;const B=21,K=COL.K,C='DECOR',S=Math.sin,PI=Math.PI;
A(add({id:'balloon',batch:B,cat:C,name:'BALLOON',ar:.7,layers:[{shp:wire([[0,22],[-4,32],[4,40],[-2,50]],2.5),col:K,name:'str'},{shp:poly([[-5,26],[5,26],[0,18]]),col:COL.R,base:1,name:'b0'},
 {shp:shp().moveTo(0,22).bez(-34,10,-34,-50,0,-50).bez(34,-50,34,10,0,22),col:COL.R,base:1,name:'b1'},{shp:ell(-12,-28,6,11,.3),col:'#ff9a9a',name:'b2'}]}),
 (n,t)=>n==='str'?{r:S(t*2)*.08}:{y:S(t*2)*4,r:S(t*1.6)*.06},n=>n==='str'?[0,22]:[0,22]);
const conf=[...Array(14)].map((_,i)=>{const a=i/14*PI*2,r=20+(i%3)*12;return[Math.cos(a)*r,Math.sin(a)*r,['#ff1e12','#ffe500','#2fb0ff','#7dff2e','#ff7ad9'][i%5],i]});
A(add({id:'confetti',batch:B,cat:C,name:'CONFETTI BURST',layers:conf.map(([x,y,c,i])=>({shp:i%2?rr(x-5,y-2.5,10,5,1):shp().circle(x,y,4),col:c,base:1,name:'c'+i}))}),
 (n,t)=>{const i=+n.slice(1),k=(t*.7)%1;const c=conf[i];return{x:c[0]*k*.6,y:c[1]*k*.6+k*k*10,o:1-k*k,r:t*4*(i%2?1:-1)}},n=>{const c=conf[+n.slice(1)];return[c[0],c[1]]});
add({id:'gift',batch:B,cat:C,name:'GIFT BOX',layers:[{shp:rr(-36,-6,72,50,3),col:'#2f4bff',base:1},{shp:shp().rect(-6,-6,12,50),col:COL.Y},
 {shp:rr(-42,-22,84,18,3),col:'#4a68ff',base:1,name:'lid'},{shp:shp().rect(-6,-22,12,18),col:COL.Y,name:'lid2'},
 {shp:shp().moveTo(0,-22).bez(-30,-48,-34,-20,0,-22),col:COL.Y,base:1,name:'bw1'},{shp:shp().moveTo(0,-22).bez(30,-48,34,-20,0,-22),col:COL.Y,base:1,name:'bw2'}]});
const gp=DW.byId.gift;A(gp,(n,t)=>['lid','lid2','bw1','bw2'].includes(n)?(()=>{const on=Math.floor(t*5/PI)%3===0;return{y:on?-Math.abs(S(t*5))*9:0,r:on?S(t*10)*.05:0}})():null,()=>[0,-6]);
A(add({id:'popper',batch:B,cat:C,name:'PARTY POPPER',layers:[...[0,1,2,3,4].map(i=>{const a=-Math.PI*.6+i*Math.PI*.13,c=Math.cos(a),sn=Math.sin(a),nx=-sn,ny=c;return{shp:wire([0,1,2,3].map(j=>{const d=6+j*14,w=(j%2?5:-5);return[5+c*d+nx*w,3+sn*d+ny*w]}),3.5),col:['#ff1e12','#ffe500','#2fb0ff','#7dff2e','#ff7ad9'][i],name:'s'+i}}),
 {shp:poly([[-40,44],[-4,-6],[10,10]]),col:'#ff7ad9',base:1},{shp:poly([[-28,28],[-16,12],[-8,22],[-20,36]]),col:COL.Y}]}),
 (n,t)=>{if(n[0]!=='s')return null;const i=+n[1],k=(t*.9+i*.07)%1;return{s:.2+k*1,o:k<.7?1:(1-k)/.3}},()=>[5,3]);
A(add({id:'discoball',batch:B,cat:C,name:'DISCO BALL',ar:.8,layers:[{shp:shp().rect(-1.5,-54,3,12),col:K,base:1},{shp:shp().circle(0,0,42),col:'#c9ccd6',base:1,m:{metalness:.6,roughness:.15}},
 ...[...Array(5)].flatMap((_,j)=>[...Array(5)].map((_,i)=>{const x=-28+i*14,y=-28+j*14;return Math.hypot(x,y)<36?{shp:rr(x-5,y-5,10,10,1),col:(i+j)%2?'#ffffff':'#8a90a6',name:'t'+i+j}:null}).filter(Boolean)),
 ...[0,1,2].map(i=>({shp:starAt([-30,26,6][i],[-30,-24,30][i],4,9,2.5),col:'#ffffff',name:'sp'+i}))]}),
 (n,t)=>n.startsWith('sp')?{s:Math.max(0,S(t*6+ +n[2]*2.1)),o:1}:n[0]==='t'?{o:.55+.45*S(t*8+(+n[1])*1.3+(+n[2])*.7)}:null,n=>n.startsWith('sp')?[[-30,26,6][+n[2]],[-30,-24,30][+n[2]]]:[0,0]);
A(add({id:'firework',batch:B,cat:C,name:'FIREWORK',layers:[...[...Array(12)].map((_,i)=>{const a=i*PI/6,c=Math.cos(a),s=Math.sin(a);return{shp:wire([[c*8,s*8],[c*30,s*30]],5),col:i%2?'#ffe500':'#ff7ad9',name:'r'+i}}),
 ...[...Array(12)].map((_,i)=>{const a=i*PI/6+PI/12;return{shp:shp().circle(Math.cos(a)*42,Math.sin(a)*42,4),col:'#2fb0ff',name:'d'+i}})]}),
 (n,t)=>{const k=(t*.8)%1;return n[0]==='r'?{s:.2+k*1.1,o:1-k}:{s:.3+k*.9,o:k<.2?0:1-k}},()=>[0,0]);
A(add({id:'candle',batch:B,cat:C,name:'CANDLE',ar:.5,layers:[{shp:rr(-12,-10,24,58,3),col:'#ff7ad9',base:1},...[0,1,2].map(i=>({shp:poly([[-12,2+i*16],[12,-6+i*16],[12,0+i*16],[-12,8+i*16]]),col:'#ffffff'})),
 {shp:wire([[0,-10],[0,-18]],2.5),col:K},{shp:drop(0,-30,1.3),col:'#ff8a00',base:1,name:'f1'},{shp:drop(0,-27,.7),col:COL.Y,name:'f2'}]}),
 (n,t)=>({sx:1+.12*S(t*13),sy:1+.18*S(t*9+(n==='f2'?1:0)),r:S(t*7)*.12}),()=>[0,-16]);
A(add({id:'cake',batch:B,cat:C,name:'BIRTHDAY CAKE',ar:1.1,layers:[{shp:rr(-46,6,92,40,5),col:'#ffd6ea',base:1},{shp:shp().moveTo(-46,10).lineTo(46,10).lineTo(46,18).bez(38,26,32,14,24,20).bez(16,28,8,14,0,20).bez(-8,28,-16,14,-24,20).bez(-32,28,-38,14,-46,18).lineTo(-46,10),col:'#ff7ad9'},
 ...[-24,0,24].flatMap((x,i)=>[{shp:rr(x-4,-16,8,22,2),col:['#2fb0ff','#ffe500','#7dff2e'][i],base:1},{shp:drop(x,-26,.8),col:'#ff8a00',base:1,name:'f'+i}])]}),
 (n,t)=>{if(n[0]!=='f')return null;const i=+n[1];return{sx:1+.14*S(t*12+i),sy:1+.2*S(t*9+i*2),r:S(t*6+i)*.14}},n=>[[-24,0,24][+n[1]],-16]);
A(add({id:'champagne',batch:B,cat:C,name:'CHAMPAGNE GLASS',ar:.6,layers:[{shp:rr(-20,44,40,6,3),col:'#dfe4ef',base:1},{shp:shp().rect(-2,8,4,38),col:'#dfe4ef',base:1},
 {shp:shp().moveTo(-24,-48).lineTo(24,-48).bez(24,-10,14,10,0,10).bez(-14,10,-24,-10,-24,-48),col:'#dfe8f5',base:1},{shp:shp().moveTo(-22,-30).lineTo(22,-30).bez(20,-6,12,6,0,6).bez(-12,6,-20,-6,-22,-30),col:'#ffd84a'},
 ...[0,1,2,3].map(i=>({shp:shp().circle([-8,4,10,-2][i],0,2.5),col:'#ffffff',name:'b'+i}))]}),
 (n,t)=>{if(n[0]!=='b')return null;const i=+n[1],k=(t*.9+i*.27)%1;return{y:-k*28,x:S(t*5+i)*2,o:k<.85?1:0}},n=>[[-8,4,10,-2][+n[1]],0]);
A(add({id:'wand',batch:B,cat:C,name:'MAGIC WAND',layers:[{shp:wire([[-38,40],[6,-4]],7),col:K,base:1},{shp:wire([[-38,40],[-28,30]],7),col:'#ffffff'},
 {shp:starAt(14,-14,5,22,10),col:COL.Y,base:1,name:'st'},...[0,1,2].map(i=>({shp:starAt([34,40,10][i],[-40,0,-44][i],4,7,2),col:['#ff7ad9','#2fb0ff','#7dff2e'][i],name:'p'+i}))]}),
 (n,t)=>n==='st'?{r:S(t*3)*.25,s:1+.08*S(t*6)}:{s:Math.max(0,S(t*5+ +n[1]*2.1)),r:t*2},n=>n==='st'?[14,-14]:[[34,40,10][+n[1]],[-40,0,-44][+n[1]]]);
})();
