// BATCH 25 — space 2 (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop,petal}=DW.KIT;const B=25,K=COL.K,C='SPACE',S=Math.sin,PI=Math.PI;
A(add({id:'rocketfly',batch:B,cat:C,name:'ROCKET LAUNCH',ar:.7,layers:[{shp:drop(0,48,1.9),col:'#ff8a00',base:1,name:'f1'},{shp:drop(0,44,1.1),col:COL.Y,name:'f2'},
 {shp:poly([[-12,10],[-28,32],[-12,28]]),col:'#2f4bff',base:1,name:'r1'},{shp:poly([[12,10],[28,32],[12,28]]),col:'#2f4bff',base:1,name:'r2'},
 {shp:shp().moveTo(0,-50).bez(20,-30,16,10,12,30).lineTo(-12,30).bez(-16,10,-20,-30,0,-50),col:'#ffffff',base:1,name:'r3'},{shp:shp().circle(0,-10,7),col:'#ff2fa8',name:'r4'}]}),
 (n,t)=>n[0]==='f'?{sy:1.1+.35*S(t*18)*(n==='f2'?-1:1),sx:1+.1*S(t*23),y:S(t*7)*1.5}:{x:S(t*31)*.8,y:S(t*7)*1.5},n=>n[0]==='f'?[0,32]:[0,0]);
A(add({id:'blackhole',batch:B,cat:C,name:'BLACK HOLE',layers:[...[0,1,2].map(i=>({shp:band(0,0,46-i*10,38-i*10,0,PI*1.4,24),col:['#8a5cff','#ff7ad9','#ffb800'][i],base:i===0,name:'a'+i})),{shp:shp().circle(0,0,12),col:K,base:1}]}),
 (n,t)=>n[0]==='a'?{r:-t*(1.2+ +n[1]*.9)}:null,()=>[0,0]);
A(add({id:'satellite',batch:B,cat:C,name:'SATELLITE',ar:1.6,layers:[{shp:rr(-74,-14,44,28,2),col:'#2f4bff',base:1},{shp:rr(30,-14,44,28,2),col:'#2f4bff',base:1},{shp:shp().rect(-30,-2,60,4),col:'#8a90a0'},
 {shp:rr(-16,-20,32,40,4),col:'#c9ccd6',base:1},{shp:wire([[0,-20],[0,-34]],3),col:K},{shp:shp().circle(0,-38,5),col:COL.R,base:1,name:'led'},...[-58,-44,44,58].map(x=>({shp:shp().rect(x-1,-14,2,28),col:'#9fe8ff'}))]}),
 (n,t)=>n==='led'?{o:(t*2)%1<.5?1:.2}:null);
A(add({id:'shootstar',batch:B,cat:C,name:'SHOOTING STAR',ar:1.4,layers:[...[0,1,2].map(i=>({shp:wire([[-60,24-i*10+10],[0,0-i*10+10]],4-i),col:['#ff7ad9','#2fb0ff','#7dff2e'][i],name:'t'+i})),{shp:starAt(14,-6,5,22,10),col:COL.Y,base:1,name:'st'}]}),
 (n,t)=>{const k=(t*.6)%1;return n==='st'?{x:-20+k*40,y:10-k*20,r:t*4}:{x:-20+k*40,y:10-k*20,o:.4+.6*S(t*8),sx:1}},n=>n==='st'?[14,-6]:[0,0]);
A(add({id:'sunrays',batch:B,cat:C,name:'SPINNING SUN',layers:[{shp:starAt(0,0,10,50,30),col:'#ff8a00',base:1,name:'r'},{shp:shp().circle(0,0,28),col:COL.Y,base:1},{shp:ell(-10,-8,3,5),col:K},{shp:ell(10,-8,3,5),col:K},{shp:wire(DW.arcPts(0,4,12,.3,PI-.3,10),3.5),col:K}]}),
 (n,t)=>n==='r'?{r:t*1.2,s:1+.04*S(t*4)}:null,()=>[0,0]);
const gal=[];for(let i=0;i<=40;i++){const a=i*.2,r=4+i*1.05;gal.push([Math.cos(a)*r,Math.sin(a)*r*.75])}
A(add({id:'galaxy',batch:B,cat:C,name:'GALAXY',layers:[{shp:ell(0,0,48,36),col:'#1b1040',base:1,name:'bg'},{shp:wire(gal,6),col:'#8a5cff',name:'a'},{shp:wire(gal.map(([x,y])=>[-x,-y]),6),col:'#ff7ad9',name:'b'},{shp:shp().circle(0,0,8),col:'#ffffff',name:'c'}]}),
 (n,t)=>n==='bg'?null:{r:t*.8},()=>[0,0]);
A(add({id:'meteor',batch:B,cat:C,name:'FLAMING METEOR',ar:1.2,layers:[{shp:shp().moveTo(-56,-40).lineTo(4,-16).lineTo(-10,4).lineTo(-50,-6).lineTo(-20,-10).lineTo(-60,-20).lineTo(-26,-22).lineTo(-56,-40),col:'#ff3a2a',base:1,name:'f1'},
 {shp:poly([[-34,-24],[4,-10],[-8,2],[-30,-8]]),col:COL.Y,name:'f2'},{shp:shp().circle(14,8,22),col:'#7a5a40',base:1,name:'rk'},...[[6,2,5],[22,14,4],[16,-2,3]].map(([x,y,r])=>({shp:shp().circle(x,y,r),col:'#4a3020',name:'rk'+x}))]}),
 (n,t)=>n[0]==='f'?{sx:1+.18*S(t*16),sy:1+.1*S(t*21)}:null,()=>[0,-4]);
A(add({id:'sleepmoon',batch:B,cat:C,name:'SLEEPY MOON',layers:[{shp:shp().moveTo(6,-46).bez(-26,-44,-44,-18,-42,6).bez(-40,32,-14,48,14,44).bez(30,42,40,34,44,24).bez(10,30,-14,10,-12,-14).bez(-10,-32,-2,-40,6,-46),col:'#ffe27a',base:1,name:'m'},
 {shp:wire(DW.arcPts(-22,-2,6,.2,PI-.2,8),3),col:K,name:'m'},...[0,1].map(i=>({shp:wire([[20+i*14,-26-i*12],[30+i*14,-26-i*12],[20+i*14,-16-i*12],[30+i*14,-16-i*12]],3.5),col:'#2fb0ff',name:'z'+i}))]}),
 (n,t)=>n==='m'?{r:S(t*1.5)*.18}:{y:-((t*.6+ +n[1]*.5)%1)*14,o:S(((t*.6+ +n[1]*.5)%1)*PI)},()=>[0,0]);
A(add({id:'alienhead',batch:B,cat:C,name:'ALIEN ANTENNAE',ar:.8,layers:[...[-1,1].map(s=>({shp:wire([[s*10,-24],[s*20,-46]],3.5),col:'#3fd13a',name:'an'+s})),...[-1,1].map(s=>({shp:shp().circle(s*20,-48,6),col:'#ff2fa8',base:1,name:'ab'+s})),
 {shp:shp().moveTo(0,-34).bez(36,-34,40,10,0,46).bez(-40,10,-36,-34,0,-34),col:'#7dff2e',base:1},{shp:ell(-14,0,11,7,.5),col:K},{shp:ell(14,0,11,7,-.5),col:K}]}),
 (n,t)=>n.startsWith('an')||n.startsWith('ab')?{r:S(t*4+(n.endsWith('-1')?0:1.5))*.25}:null,n=>[n.endsWith('-1')?-10:10,-24]);
A(add({id:'starfield',batch:B,cat:C,name:'STAR FIELD',layers:[...Array(12)].map((_,i)=>{const x=(DW.hash(i)*2-1)*44,y=(DW.hash(i+40)*2-1)*44,r=4+DW.hash(i+80)*8;return{shp:starAt(x,y,4,r,r*.3),col:['#ffffff','#ffe500','#9fe8ff'][i%3],name:'s'+i}})}),
 (n,t)=>{const i=+n.slice(1);return{s:.3+.7*Math.abs(S(t*2+i*1.3))}},n=>{const i=+n.slice(1);return[(DW.hash(i)*2-1)*44,(DW.hash(i+40)*2-1)*44]});
})();
