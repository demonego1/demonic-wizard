// BATCH 19 — Y2K decor shapes
(function(){const {add,shp,ell,COL,wire}=DW;const {rr,starAt,ring,band,poly,petal}=DW.KIT;const B=19,K=COL.K,C='DECOR';
(0)&&add({id:'blob',batch:B,cat:C,name:'BLOB',layers:[{shp:shp().moveTo(0,-44).bez(30,-50,52,-24,40,0).bez(30,22,50,42,20,46).bez(-6,50,-16,30,-34,36).bez(-56,40,-50,8,-40,-6).bez(-30,-24,-30,-40,0,-44),col:'#7dff2e',base:1},{shp:ell(-14,-26,10,5,-.4),col:'#e0ffc8'}]});
add({id:'squiggle',batch:B,cat:C,name:'SQUIGGLE',ar:1.6,layers:[{shp:wire([...Array(25)].map((_,i)=>[-70+i*140/24,Math.sin(i*Math.PI/4)*22]),10),col:'#ff2fa8',base:1}]});
add({id:'zigzag',batch:B,cat:C,name:'ZIGZAG',ar:1.6,layers:[{shp:wire([...Array(9)].map((_,i)=>[-68+i*17,i%2?-22:22]),11),col:'#2fb0ff',base:1}]});
add({id:'target',batch:B,cat:C,name:'TARGET RINGS',layers:[{shp:ring(0,0,48,38),col:COL.R,base:1},{shp:ring(0,0,38,28),col:'#ffffff'},{shp:ring(0,0,28,18),col:COL.R},{shp:ring(0,0,18,8),col:'#ffffff'},{shp:shp().circle(0,0,8),col:COL.R}]});
const sp=[];for(let i=0;i<=90;i++){const a=i*.16,r=3+i*.48;sp.push([Math.cos(a)*r,Math.sin(a)*r])}
add({id:'swirl',batch:B,cat:C,name:'HYPNO SWIRL',layers:[{shp:shp().circle(0,0,48),col:'#ffffff',base:1},{shp:wire(sp,6),col:'#8a5cff'}]});
add({id:'halftone',batch:B,cat:C,name:'HALFTONE DOTS',bitmap:null,layers:[...[...Array(7)].flatMap((_,j)=>[...Array(7)].map((_,i)=>{const x=-42+i*14,y=-42+j*14,r=1.5+(i+j)*.45;return{shp:shp().circle(x,y,r),col:'#ff1e12'}}))]});
add({id:'asterisk',batch:B,cat:C,name:'ASTERISK',layers:[...[0,1,2,3].map(i=>{const a=i*Math.PI/4,c=Math.cos(a)*46,s=Math.sin(a)*46;return{shp:wire([[-c,-s],[c,s]],16),col:COL.Y,base:1}})]});
add({id:'flowerstar',batch:B,cat:C,name:'FLOWER STAR',layers:[...[...Array(6)].map((_,i)=>({shp:petal(0,0,i*Math.PI/3,48,20),col:'#ff7ad9',base:1})),{shp:shp().circle(0,0,14),col:'#ffffff',base:1},{shp:shp().circle(0,0,6),col:COL.Y}]});
add({id:'ringburst',batch:B,cat:C,name:'RING BURST',layers:[...[...Array(16)].map((_,i)=>{const a=i*Math.PI/8,c=Math.cos(a),s=Math.sin(a);return{shp:wire([[c*28,s*28],[c*48,s*48]],6),col:i%2?COL.Y:'#ff8a00',base:1}}),{shp:ring(0,0,20,12),col:'#2fb0ff',base:1}]});
add({id:'checkerwave',batch:B,cat:C,name:'WAVY STRIPES',ar:1.4,layers:[...[0,1,2,3,4].map(k=>{const top=[],bot=[];for(let i=0;i<=20;i++){const x=-66+i*6.6,w=Math.sin(i*.6)*8;top.push([x,-44+k*18+w]);bot.unshift([x,-44+k*18+10+w])}return{shp:poly([...top,...bot]),col:k%2?'#2f4bff':'#ff1e12',base:1}})]});
})();
