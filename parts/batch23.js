// BATCH 23 — signals & desktop (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop}=DW.KIT;const B=23,K=COL.K,C='DESKTOP',S=Math.sin,PI=Math.PI;
A(add({id:'bell',batch:B,cat:C,name:'NOTIFICATION BELL',layers:[{shp:shp().circle(0,38,8),col:'#f0b628',base:1,name:'cl'},{shp:shp().moveTo(-36,30).bez(-26,20,-28,-34,0,-36).bez(28,-34,26,20,36,30).lineTo(-36,30),col:COL.Y,base:1,name:'bd'},
 {shp:shp().circle(0,-40,5),col:COL.Y,base:1,name:'tp'},{shp:shp().circle(30,-30,12),col:COL.R,base:1,name:'bd2'}]}),
 (n,t)=>{const k=t%2,a=k<.8?S(k*PI*5)*.35*(1-k/.8):0;return n==='cl'?{r:a*1.4}:{r:a}},()=>[0,-40]);
A(add({id:'typing',batch:B,cat:C,name:'TYPING BUBBLE',ar:1.4,layers:[{shp:shp().moveTo(-44,-26).lineTo(44,-26).bez(60,-26,60,22,44,22).lineTo(-30,22).lineTo(-46,36).lineTo(-40,20).bez(-60,16,-58,-26,-44,-26),col:'#ffffff',base:1},
 ...[0,1,2].map(i=>({shp:shp().circle(-22+i*22,-2,8),col:'#8a90a6',name:'d'+i}))]}),
 (n,t)=>{if(n[0]!=='d')return null;const k=(t*1.6-(+n[1])*.18)%1;const u=k<.35?S(k/.35*PI):0;return{y:-u*9,o:.5+.5*u}});
A(add({id:'siren',batch:B,cat:C,name:'SIREN LIGHT',ar:.9,layers:[{shp:rr(-38,28,76,16,3),col:'#2a2d3a',base:1},{shp:shp().moveTo(-28,28).lineTo(-28,-6).bez(-28,-44,28,-44,28,-6).lineTo(28,28).lineTo(-28,28),col:'#ff3a2a',base:1,name:'dome'},
 {shp:rr(-8,-24,16,40,6),col:'#ffd0c8',name:'glow'},...[0,1].map(i=>({shp:poly([[0,-4],[i?-60:60,-34],[i?-60:60,24]]),col:'#ffe23a',name:'ray'+i}))]}),
 (n,t)=>{const k=(t*2)%1;if(n==='glow')return{x:S(t*2*PI)*16,sx:.5+.5*Math.abs(Math.cos(t*2*PI))};if(n==='dome')return{o:.85+.15*S(t*2*PI*2)};if(n.startsWith('ray'))return{o:(n==='ray0')===(S(t*2*PI)>0)?.7:0};return null},()=>[0,-4]);
A(add({id:'traffic',batch:B,cat:C,name:'TRAFFIC LIGHT',ar:.5,layers:[{shp:rr(-20,-50,40,100,8),col:'#2a2d3a',base:1},...['#ff2a2a','#ffd400','#3fd13a'].map((c,i)=>({shp:shp().circle(0,-30+i*30,11),col:c,name:'l'+i}))]}),
 (n,t)=>{const st=Math.floor(t/1.2)%3;const on=[0,1,2][2-st]===+n[1];return{o:on?1:.22}});
const ekg=[[-60,0],[-30,0],[-24,-6],[-18,0],[-10,0],[-4,18],[4,-34],[12,10],[18,0],[34,0],[40,-8],[48,0],[60,0]];
A(add({id:'heartbeat',batch:B,cat:C,name:'HEARTBEAT MONITOR',ar:1.4,layers:[{shp:rr(-68,-40,136,80,8),col:'#0b2a14',base:1},...ekg.slice(1).map((p,i)=>({shp:wire([ekg[i],p],4),col:'#7dff2e',name:'e'+i}))]}),
 (n,t)=>{if(n[0]!=='e')return null;const i=+n.slice(1),k=(t*.8)%1,pos=k*13;const d=(pos-i+13)%13;return{o:d<0||d>6?.15:1-d/7}});
A(add({id:'radar',batch:B,cat:C,name:'RADAR',layers:[{shp:shp().circle(0,0,46),col:'#0b2a14',base:1},{shp:ring(0,0,30,28),col:'#2f9a3a'},{shp:ring(0,0,15,13),col:'#2f9a3a'},{shp:shp().rect(-44,-1,88,2),col:'#2f9a3a'},{shp:shp().rect(-1,-44,2,88),col:'#2f9a3a'},
 {shp:band(0,0,43,0,-.6,0,10),col:'#7dff2e',name:'sw'},{shp:shp().circle(18,-20,4),col:'#7dff2e',name:'bl'}]}),
 (n,t)=>n==='sw'?{r:t*2.5}:n==='bl'?{o:Math.max(0,1-(((t*2.5-(-0.84))%(2*PI)+2*PI)%(2*PI))/3)}:null,n=>n==='bl'?[18,-20]:[0,0]);
A(add({id:'powerbtn',batch:B,cat:C,name:'POWER BUTTON',layers:[{shp:shp().circle(0,0,46),col:'#2a2d3a',base:1},{shp:ring(0,0,40,34),col:'#2fb0ff',name:'gl'},
 {shp:band(0,4,22,14,-PI*.32,PI*1.32,24),col:'#2fb0ff',name:'ic'},{shp:rr(-4,-26,8,26,4),col:'#2fb0ff',name:'ic2'}]}),
 (n,t)=>({o:.45+.55*(.5+.5*S(t*3)),s:n==='gl'?1+.03*S(t*3):1}));
A(add({id:'recycle',batch:B,cat:C,name:'TRASH BIN',ar:.8,layers:[{shp:poly([[-30,-16],[30,-16],[24,46],[-24,46]]),col:'#c9ccd6',base:1},...[-12,0,12].map(x=>({shp:rr(x-2,-6,4,44,2),col:'#8a90a6'})),
 {shp:rr(-36,-30,72,12,3),col:'#dfe4ef',base:1,name:'lid'},{shp:rr(-10,-38,20,10,3),col:'#dfe4ef',base:1,name:'lid2'}]}),
 (n,t)=>{const k=t%2;const a=k<.6?-S(k/.6*PI)*.6:0;return{r:a}},()=>[-36,-24]);
A(add({id:'cursorclick',batch:B,cat:C,name:'CLICKING CURSOR',layers:[...[0,1,2].map(i=>{const a=-PI/2-.9+i*.6;return{shp:wire([[Math.cos(a)*16-10,Math.sin(a)*16-16],[Math.cos(a)*28-10,Math.sin(a)*28-16]],4),col:K,name:'c'+i}}),
 {shp:poly([[-10,-16],[-10,40],[2,28],[12,48],[20,44],[10,24],[26,24]]),col:'#ffffff',base:1,name:'ar'}]}),
 (n,t)=>{const k=(t*1.2)%1;if(n==='ar')return{s:k<.15?.85:1};return{o:k<.15||k>.4?0:1,s:.6+k}},n=>n==='ar'?[-10,-16]:[-10,-16]);
A(add({id:'download',batch:B,cat:C,name:'DOWNLOAD ARROW',layers:[{shp:rr(-40,30,80,14,4),col:'#2a2d3a',base:1},{shp:poly([[-12,-46],[12,-46],[12,-6],[30,-6],[0,22],[-30,-6],[-12,-6]]),col:'#3fd13a',base:1,name:'ar'}]}),
 (n,t)=>n==='ar'?{y:Math.abs(S(t*4))*8}:null);
})();
