// BATCH 29 — Y2K decor 2 (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop,petal}=DW.KIT;const B=29,K=COL.K,C='DECOR',S=Math.sin,PI=Math.PI;
A(add({id:'spinburst',batch:B,cat:C,name:'SPINNING BURST',layers:[{shp:starAt(0,0,14,50,36),col:'#ff1e12',base:1,name:'a'},{shp:starAt(0,0,14,38,26,-PI/2+PI/14),col:'#ffe500',base:1,name:'b'}]}),(n,t)=>({r:n==='a'?t*.8:-t*1.2}),()=>[0,0]);
A(add({id:'pulsering',batch:B,cat:C,name:'PULSE RINGS',layers:[0,1,2].map(i=>({shp:ring(0,0,46,40),col:['#ff7ad9','#2fb0ff','#7dff2e'][i],base:1,name:'r'+i}))}),(n,t)=>{const k=(t*.6+ +n[1]/3)%1;return{s:.15+k*.85,o:1-k*k}},()=>[0,0]);
A(add({id:'chevrons',batch:B,cat:C,name:'CHEVRON RUN',ar:1.6,layers:[0,1,2,3].map(i=>({shp:poly([[-62+i*30,-30],[-44+i*30,-30],[-22+i*30,0],[-44+i*30,30],[-62+i*30,30],[-40+i*30,0]]),col:'#ffe500',base:1,name:'c'+i}))}),(n,t)=>{const k=Math.floor(t*6)%4;return{o:+n[1]===k?1:.3}});
A(add({id:'pinwheel',batch:B,cat:C,name:'PINWHEEL',ar:.8,layers:[{shp:wire([[0,0],[0,50]],5),col:'#8a5a2a',base:1},...[0,1,2,3].map(i=>{const a=i*PI/2;const P=(u,v)=>[u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a)];return{shp:poly([P(0,0),P(40,0),P(0,-40)]),col:['#ff1e12','#ffe500','#2fb0ff','#7dff2e'][i],base:1,name:'w'}}),{shp:shp().circle(0,0,5),col:'#ffffff',base:1,name:'w'}]}),
 (n,t)=>({r:t*3}),()=>[0,0]);
A(add({id:'wiggle',batch:B,cat:C,name:'WIGGLE LINE',ar:1.6,layers:[...Array(16)].map((_,i)=>({shp:shp().circle(-66+i*8.8,0,6),col:i%2?'#ff2fa8':'#8a5cff',base:1,name:'d'+i}))}),(n,t)=>({y:S(t*5-(+n.slice(1))*.5)*20}));
A(add({id:'flagwave',batch:B,cat:C,name:'RACE FLAG',ar:1.2,lvlStep:.05,layers:[{shp:rr(-56,-46,7,96,3),col:'#2a2d3a',base:1},...[...Array(5)].flatMap((_,i)=>[...Array(4)].map((_,j)=>({shp:shp().rect(-49+i*20,-44+j*14,20,14),col:(i+j)%2?K:'#ffffff',base:0,dk:.22,name:'f'+i})))]}),
 (n,t)=>({y:S(t*4-(+n[1])*.8)*4*(+n[1])/4}));
A(add({id:'orbitdots',batch:B,cat:C,name:'ORBIT DOTS',layers:[{shp:ring(0,0,40,37),col:'#c9ccd6'},{shp:shp().circle(0,0,14),col:'#ff7ad9',base:1},...[0,1,2].map(i=>({shp:shp().circle(40,0,7),col:['#2fb0ff','#7dff2e','#ffe500'][i],base:1,name:'o'+i}))]}),(n,t)=>({r:t*2+ +n[1]*2*PI/3}),()=>[0,0]);
A(add({id:'equalizer',batch:B,cat:'MUSIC',name:'EQUALIZER',ar:1.3,layers:[...Array(7)].map((_,i)=>({shp:rr(-60+i*18,-40,12,88,2),col:['#ff1e12','#ff8a00','#ffe500','#7dff2e','#2fb0ff','#8a5cff','#ff7ad9'][i],base:1,name:'e'+i}))}),
 (n,t)=>{const i=+n[1];return{sy:.15+.85*Math.abs(S(t*(3+i*.7)+i))}},()=>[0,48]);
A(add({id:'sparkcluster',batch:B,cat:C,name:'GLITTER',layers:[...Array(9)].map((_,i)=>{const x=(DW.hash(i+3)*2-1)*40,y=(DW.hash(i+33)*2-1)*40,r=6+DW.hash(i+63)*12;return{shp:shp().moveTo(x,y-r).quad(x,y,x+r,y).quad(x,y,x,y+r).quad(x,y,x-r,y).quad(x,y,x,y-r),col:['#ffe500','#ffffff','#ff7ad9'][i%3],base:1,name:'s'+i}})}),
 (n,t)=>{const i=+n[1];return{s:Math.max(0,S(t*3+i*1.9))}},n=>{const i=+n[1];return[(DW.hash(i+3)*2-1)*40,(DW.hash(i+33)*2-1)*40]});
A(add({id:'spinflower',batch:B,cat:C,name:'SPINNING FLOWER',layers:[...[0,1,2,3,4,5,6,7].map(i=>({shp:petal(0,0,i*PI/4,48,14),col:i%2?'#ff7ad9':'#ffe500',base:1,name:'p'})),{shp:shp().circle(0,0,12),col:'#2f4bff',base:1,name:'p'}]}),(n,t)=>({r:t,s:1+.05*S(t*4)}),()=>[0,0]);
})();
