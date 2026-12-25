// BATCH 12 — weather
(function(){const {add,shp,ell,COL,wire}=DW;const {rr,starAt,ring,band,drop,cloud,poly}=DW.KIT;const B=12,K=COL.K,C='NATURE';
add({id:'sun',batch:B,cat:C,name:'SUN',layers:[{shp:starAt(0,0,12,49,33),col:'#ff8a00',base:1},{shp:shp().circle(0,0,30),col:COL.Y,base:1},{shp:ell(-11,-12,8,4,-.6),col:'#fff7b0'}]});
DW.animLayers(add({id:'raincloud',batch:B,cat:C,name:'RAIN CLOUD',ar:1.2,layers:[...[-24,0,24].map((x,i)=>({shp:drop(x,22,.9),col:'#2fb0ff',base:1,name:'d'+i})),{shp:cloud(0,-8),col:'#e8ecf5',base:1},{shp:ell(-24,-20,9,4,-.4),col:'#ffffff'}]}),Object.fromEntries([0,1,2].map(i=>['d'+i,t=>{const k=(t*1.3+i*.37)%1;return{y:k*30,o:k<.75?1:(1-k)*4}}])));
DW.animLayers(add({id:'stormcloud',batch:B,cat:C,name:'STORM CLOUD',ar:1.2,layers:[{shp:poly([[-2,4],[16,4],[6,22],[18,22],[-10,52],[-2,30],[-14,30]]),col:COL.Y,base:1,name:'bolt'},{shp:cloud(0,-10),col:'#5a5f74',base:1,name:'cl'},{shp:ell(-24,-22,9,4,-.4),col:'#8a90a6',name:'hl'}]}),
 {bolt:t=>{const k=t%1.6,on=k<.08||(k>.16&&k<.3);return{o:on?1:0,s:on?1+.08*Math.sin(t*60):1,x:on?Math.sin(t*90)*1.5:0}},cl:t=>{const k=t%1.6;return{y:(k<.3)?Math.sin(t*80)*1.2:0}},hl:t=>{const k=t%1.6;return{y:(k<.3)?Math.sin(t*80)*1.2:0}}},{bolt:[2,4]});
const flake=[];for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[u*c-v*s,u*s+v*c];flake.push(wire([P(0,0),P(44,0)],8),wire([P(24,0),P(36,-11)],7),wire([P(24,0),P(36,11)],7))}
add({id:'snowflake',batch:B,cat:C,name:'SNOWFLAKE',layers:[...flake.map(s=>({shp:s,col:'#bfe8ff',base:1})),{shp:shp().circle(0,0,9),col:'#ffffff',base:1}]});
const RBW=['#ff2a2a','#ff8a00','#ffd400','#3fd13a','#2fb0ff','#8a4dff'];
add({id:'rainbow',batch:B,cat:C,name:'RAINBOW',ar:1.6,layers:[...RBW.map((c,i)=>({shp:band(0,30,72-i*8,64-i*8,Math.PI,2*Math.PI),col:c,base:i===0})),{shp:cloud(-52,30,.5),col:'#ffffff',base:1},{shp:cloud(52,30,.5),col:'#ffffff',base:1}]});
add({id:'umbrella',batch:B,cat:C,name:'UMBRELLA',layers:[{shp:wire([[0,-10],[0,34],...DW.arcPts(9,34,9,Math.PI,0,10)],6),col:K,base:1},
 {shp:shp().moveTo(-48,0).bez(-48,-30,-24,-46,0,-46).bez(24,-46,48,-30,48,0).bez(40,-7,32,-7,24,0).bez(16,-7,8,-7,0,0).bez(-8,-7,-16,-7,-24,0).bez(-32,-7,-40,-7,-48,0),col:'#ff2fa8',base:1},
 {shp:shp().moveTo(0,-46).bez(12,-40,16,-20,12,-3).bez(8,-6,4,-6,0,0).bez(-4,-6,-8,-6,-12,-3).bez(-16,-20,-12,-40,0,-46),col:COL.Y}]});
add({id:'bigdrop',batch:B,cat:C,name:'WATER DROP',ar:.8,layers:[{shp:drop(0,4,4),col:'#2fb0ff',base:1},{shp:ell(-14,8,6,12,.3),col:'#bfe8ff'}]});
add({id:'thermo',batch:B,cat:C,name:'THERMOMETER',ar:.5,layers:[{shp:rr(-11,-48,22,74,11),col:'#ffffff',base:1},{shp:shp().circle(0,32,17),col:COL.R,base:1},{shp:rr(-5,-20,10,52,5),col:COL.R},
 ...[-38,-28,-18,-8,2].map(y=>({shp:shp().rect(3,y,7,2.5),col:K}))]});
/*removed*/(0)&&add({id:'tornado',batch:B,cat:C,name:'TORNADO',layers:[...[[-2,-36,44,10],[4,-18,34,9],[-4,-2,26,8],[6,14,18,7],[0,28,11,6],[8,40,6,5]].map(([x,y,rx,ry])=>({shp:ell(x,y,rx,ry),col:'#9aa3b8',base:1}))]});
add({id:'wind',batch:B,cat:C,name:'WIND GUST',ar:1.4,layers:[{shp:wire([[-60,-14],[30,-14],...DW.arcPts(30,-28,14,Math.PI/2,-Math.PI*.9,14)],7),col:'#9fe8ff',base:1},
 {shp:wire([[-66,4],[44,4],...DW.arcPts(44,20,16,-Math.PI/2,Math.PI*.9,14)],7),col:'#9fe8ff',base:1},{shp:wire([[-50,24],[6,24],...DW.arcPts(6,34,10,-Math.PI/2,Math.PI*.9,10)],6),col:'#9fe8ff',base:1}]});
})();
