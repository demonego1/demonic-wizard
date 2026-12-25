// BATCH 28 — desktop 3 (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop}=DW.KIT;const B=28,K=COL.K,C='DESKTOP',S=Math.sin,PI=Math.PI;
const gear=(n,ro,ri,h,cx=0,cy=0)=>{const p=[];for(let i=0;i<n;i++){const a=i*2*PI/n,d=PI/n*.5;[[a-d*1.2,ri],[a-d*.7,ro],[a+d*.7,ro],[a+d*1.2,ri],[a+PI/n,ri]].forEach(([b,r])=>p.push([cx+Math.cos(b)*r,cy+Math.sin(b)*r]))}return shp().poly(p).hole(shp().circle(cx,cy,h))};
A(add({id:'gear',batch:B,cat:C,name:'SPINNING GEAR',layers:[{shp:gear(10,48,38,14),col:'#8a90a0',base:1,name:'g'}]}),(n,t)=>({r:t*1.5}),()=>[0,0]);
A(add({id:'gears2',batch:B,cat:C,name:'TWIN GEARS',ar:1.3,layers:[{shp:gear(8,32,24,9,-26,-8),col:'#f0b628',base:1,name:'a'},{shp:gear(8,32,24,9,30,14),col:'#2fb0ff',base:1,name:'b'}]}),
 (n,t)=>n==='a'?{r:t*1.6}:{r:-t*1.6+PI/8},n=>n==='a'?[-26,-8]:[30,14]);
A(add({id:'playbtn',batch:B,cat:C,name:'PLAY BUTTON',layers:[{shp:shp().circle(0,0,46),col:COL.R,base:1,name:'c'},{shp:poly([[-12,-22],[24,0],[-12,22]]),col:'#ffffff',name:'c'}]}),(n,t)=>({s:1+.06*Math.max(0,S(t*4))}),()=>[0,0]);
A(add({id:'recdot',batch:B,cat:C,name:'REC',ar:1.6,layers:[{shp:rr(-74,-26,148,52,26),col:K,base:1},{shp:shp().circle(-44,0,14),col:'#ff1e12',name:'d'},{txt:'REC',x:16,y:1,size:30,col:'#ffffff'}]}),(n,t)=>({o:(t%1)<.6?1:.1}));
A(add({id:'volume',batch:B,cat:C,name:'VOLUME',ar:1.2,layers:[{shp:poly([[-50,-12],[-34,-12],[-12,-34],[-12,34],[-34,12],[-50,12]]),col:'#2a2d3a',base:1},...[0,1,2].map(i=>({shp:band(-8,0,18+i*14,12+i*14,-.8,.8,12),col:'#2fb0ff',base:1,name:'w'+i}))]}),
 (n,t)=>{const i=+n[1],k=Math.floor(t*3)%4;return{o:i<k?1:.15}});
A(add({id:'toggle',batch:B,cat:C,name:'TOGGLE SWITCH',ar:1.6,layers:[{shp:rr(-60,-28,120,56,28),col:'#3fd13a',base:1,name:'bg'},{shp:shp().circle(0,0,22),col:'#ffffff',base:1,name:'k'}]}),
 (n,t)=>{const k=t%2,v=k<1?Math.min(1,k*4):Math.max(0,1-(k-1)*4);return n==='k'?{x:-32+64*v}:{o:.45+.55*v}});
A(add({id:'magnifier',batch:B,cat:C,name:'MAGNIFIER',layers:[{shp:wire([[16,16],[42,42]],12),col:'#2a2d3a',base:1,name:'m'},{shp:ring(-8,-8,30,22),col:'#c9ccd6',base:1,name:'m'},{shp:shp().circle(-8,-8,22),col:'#9fe8ff',name:'m'},{shp:ell(-18,-18,7,4,-.7),col:'#ffffff',name:'m'}]}),
 (n,t)=>({x:S(t*1.6)*8,y:S(t*3.2)*4}));
A(add({id:'mouse',batch:B,cat:C,name:'COMPUTER MOUSE',ar:.75,layers:[{shp:wire([[0,-34],[0,-42],[10,-50],[24,-50]],3),col:K},{shp:shp().moveTo(-28,-4).bez(-28,-40,28,-40,28,-4).lineTo(28,20).bez(28,52,-28,52,-28,20).lineTo(-28,-4),col:'#e8ecf5',base:1},
 {shp:wire([[0,-34],[0,-4]],2.5),col:K},{shp:wire([[-28,-4],[28,-4]],2.5),col:K},{shp:shp().moveTo(-26,-6).bez(-24,-34,-6,-34,-2,-34).lineTo(-2,-6),col:'#2fb0ff',name:'lb'}]}),(n,t)=>({o:(t*1.2)%1<.2?1:0}));
A(add({id:'usb',batch:B,cat:C,name:'USB STICK',ar:.5,layers:[{shp:rr(-12,-50,24,22,2),col:'#c9ccd6',base:1},{shp:rr(-6,-44,4,6,1),col:K},{shp:rr(2,-44,4,6,1),col:K},{shp:rr(-20,-30,40,78,8),col:'#ff2fa8',base:1},{shp:shp().circle(0,32,5),col:'#7dff2e',name:'l'}]}),(n,t)=>({o:.25+.75*Math.abs(S(t*6))}));
A(add({id:'wifibars',batch:B,cat:C,name:'SIGNAL BARS',ar:1.2,layers:[0,1,2,3].map(i=>({shp:rr(-48+i*26,24-i*18,18,22+i*18,3),col:'#7dff2e',base:1,name:'b'+i}))}),(n,t)=>{const i=+n[1],k=Math.floor(t*3)%5;return{o:i<k?1:.15}});
})();
