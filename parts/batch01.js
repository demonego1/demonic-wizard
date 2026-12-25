// BATCH 01 — signature symbols from the reference posters
(function(){
const {add,shp,COL}=DW;const B=1;
// rounded polygon (corner radius r) as a Shp
const rpoly=(pts,r)=>{const s=shp(),n=pts.length;for(let i=0;i<n;i++){const p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n];
  const da=Math.hypot(a[0]-p[0],a[1]-p[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]);
  const p1=[p[0]+(a[0]-p[0])*r/da,p[1]+(a[1]-p[1])*r/da],p2=[p[0]+(b[0]-p[0])*r/db,p[1]+(b[1]-p[1])*r/db];
  i?s.lineTo(...p1):s.moveTo(...p1);s.quad(p[0],p[1],...p2)}return s};
DW.rpoly=rpoly;

add({id:'star5',batch:B,cat:'SYMBOL',name:'GOLD STAR',layers:[
 {shp:rpoly([...Array(10)].map((_,i)=>{const r=i%2?21:48,a=-Math.PI/2+i*Math.PI/5;return[Math.cos(a)*r,Math.sin(a)*r]}),3),col:COL.Y,base:1},
 {shp:shp().circle(0,4,10),col:COL.O}]});

const spark=(k)=>shp().moveTo(0,-49*k).quad(6*k,-6*k,49*k,0).quad(6*k,6*k,0,49*k).quad(-6*k,6*k,-49*k,0).quad(-6*k,-6*k,0,-49*k);
add({id:'sparkle4',batch:B,cat:'SYMBOL',name:'4-POINT SPARKLE',layers:[{shp:spark(1),col:'#ffa21f',base:1},{shp:spark(.5),col:'#ffe27a'}]});

add({id:'bolt',batch:B,cat:'SYMBOL',name:'LIGHTNING BOLT',layers:[
 {shp:rpoly([[14,-49],[-30,6],[-4,6],[-16,49],[32,-12],[6,-12],[24,-49]],2),col:COL.Y,base:1},
 {shp:shp().poly([[13,-40],[-17,1],[-10,1],[6,-21]]),col:'#fff27a'}]});

add({id:'pixbolt',batch:B,cat:'PIXEL',name:'PIXEL BOLT',bitmap:{size:100,map:{K:COL.K,Y:COL.Y,R:COL.R,B:COL.B},rows:[
 '......KKKK','.....KYRYK','....KRYBYK','...KYRYRK.','..KBYRYK..','.KYRYYYKKK','KRYRYBYRYK','KKKYRYRYK.','..KYRYBK..','.KYRYRK...','.KYBYK....','KYRYK.....','KYYK......','KKK.......']}});

const heart=(k,dy=0)=>shp().moveTo(0,44*k+dy).bez(-62*k,4*k+dy,-42*k,-56*k+dy,0,-22*k+dy).bez(42*k,-56*k+dy,62*k,4*k+dy,0,44*k+dy);
add({id:'heart',batch:B,cat:'SYMBOL',name:'RED HEART',layers:[{shp:heart(1),col:COL.R,base:1},{shp:heart(.55,-2),col:'#ff5a48'}]});

const flameO=shp().moveTo(0,48).bez(-40,48,-44,10,-26,-6).bez(-22,8,-14,8,-14,4).bez(-24,-20,-6,-36,4,-50).bez(2,-30,18,-26,22,-14).bez(24,-22,28,-28,30,-34).bez(46,-8,44,48,0,48);
const flameM=shp().moveTo(0,44).bez(-26,44,-28,16,-14,4).bez(-10,14,-2,14,-2,8).bez(-8,-6,4,-18,10,-26).bez(10,-8,30,-4,26,20).bez(24,38,14,44,0,44);
const flameI=shp().moveTo(0,42).bez(-14,42,-14,24,-4,14).bez(-2,22,6,22,6,8).bez(16,18,16,42,0,42);
add({id:'flame',batch:B,cat:'SYMBOL',name:'CARTOON FLAME',anim:true,layers:[{shp:flameO,col:COL.R,base:1},{shp:flameM,col:COL.O},{shp:flameI,col:COL.Y}],
 draw2d(g,t){[flameO,flameM,flameI].forEach((s,i)=>{g.save();g.translate(0,48);g.scale(1+Math.sin(t*8+i)*.03,1+Math.sin(t*9+i*2)*.06);g.translate(0,-48);
  const p=s.path2d();if(!i){g.lineWidth=DW.OUT*2;g.strokeStyle=COL.K;g.stroke(p)}g.fillStyle=[COL.R,COL.O,COL.Y][i];g.fill(p);g.restore()})},
 update3d(o,t){o.children.forEach((m,i)=>{const k=Math.max(0,i-1);m.scale.set(1+Math.sin(t*8+k)*.03,1+Math.sin(t*9+k*2)*.06,1);m.position.y=-48*(m.scale.y-1)})}});

add({id:'pixskull',batch:B,cat:'PIXEL',name:'PIXEL SKULL',bitmap:{size:84,zk:1.4,back:{w:100,h:100,col:COL.B},map:{K:COL.K,W:'#ffffff'},rows:[
 '...KKKKKK...','..KWWWWWWK..','.KWWWWWWWWK.','KWWWWWWWWWWK','KWKKKWWKKKWK','KWKKKWWKKKWK','KWKKKWWKKKWK','KWWWWKKWWWWK','.KWWWKKWWWK.','..KWWWWWWK..','..KWKWKWKK..','..KKWKWKWK..','...KKKKKK...']}});

add({id:'cursor',batch:B,cat:'DESKTOP',name:'PIXEL CURSOR',bitmap:{size:100,map:{K:COL.K,W:'#ffffff'},rows:[
 'K...........','KK..........','KWK.........','KWWK........','KWWWK.......','KWWWWK......','KWWWWWK.....','KWWWWWWK....','KWWWWWWWK...','KWWWWWWWWK..','KWWWWWWWWWK.','KWWWWWWKKKKK','KWWWKWWK....','KWWKKWWK....','KWK..KWWK...','KK...KWWK...','K.....KWWK..','......KWWK..','.......KK...']}});

// hourglass: real 3D (lathe glass, posts, sand that drains)
const glassProfile=[[22,-39],[21,-25],[15,-12],[5,-3],[4,0],[5,3],[15,12],[21,25],[22,39]];
add({id:'hourglass',batch:B,cat:'DESKTOP',name:'HOURGLASS',anim:true,
 draw2d(g,t){const k=(t*.25)%1;g.lineWidth=3;g.strokeStyle=COL.K;
  const glass=new Path2D();glassProfile.forEach(([x,y],i)=>i?glass.lineTo(-x,y):glass.moveTo(-x,y));[...glassProfile].reverse().forEach(([x,y])=>glass.lineTo(x,y));glass.closePath();
  g.fillStyle='#bcd8ff';g.fill(glass);g.save();g.clip(glass);g.fillStyle='#ff6a2a';const top=-2-(1-k)*30;g.fillRect(-25,top,50,-2-top);g.fillRect(-25,39-k*30,50,k*30);g.fillRect(-1,-2,2,40);g.restore();g.stroke(glass);
  g.fillStyle='#4c5266';[[-31,-39],[26,-39]].forEach(([x,y])=>{g.fillRect(x,y,5,78);g.strokeRect(x,y,5,78)});
  g.fillStyle='#262a36';[-49,39].forEach(y=>{g.fillRect(-36,y,72,10);g.strokeRect(-36,y,72,10)})},
 build3d(T){const G=new T.Group(),M=(c,o)=>DW.mat(T,c,o);
  const prof=glassProfile.map(([x,y])=>new T.Vector2(x,-y)).reverse();
  const glass=new T.Mesh(new T.LatheGeometry(prof,40),M('#bcd8ff',{transparent:true,opacity:.45,roughness:.1,side:T.DoubleSide,depthWrite:false}));glass.renderOrder=2;G.add(glass);
  const sandT=new T.Mesh(new T.ConeGeometry(18,30,32),M('#ff6a2a'));sandT.rotation.x=Math.PI;sandT.name='sandT';G.add(sandT);
  const sandB=new T.Mesh(new T.ConeGeometry(20,30,32),M('#ff6a2a'));sandB.name='sandB';G.add(sandB);
  const stream=new T.Mesh(new T.CylinderGeometry(1,1,38,8),M('#ff6a2a'));stream.position.y=-19;G.add(stream);
  [44,-44].forEach(y=>{const d=new T.Mesh(new T.CylinderGeometry(36,36,10,40),M('#262a36'));d.position.y=y;G.add(d)});
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2,p=new T.Mesh(new T.CylinderGeometry(3,3,78,12),M('#4c5266'));p.position.set(Math.cos(a)*29,0,Math.sin(a)*29);G.add(p)}
  return G},
 update3d(o,t){const k=(t*.25)%1,G=o.children[0],a=G.getObjectByName('sandT'),b=G.getObjectByName('sandB');
  const st=Math.max(.02,1-k);a.scale.set(st,st,st);a.position.y=2+15*st;const sb=Math.max(.02,k);b.scale.set(1,sb,1);b.position.y=-39+15*sb}});

const tri=rpoly([[0,-46],[50,42],[-50,42]],8);
add({id:'warn',batch:B,cat:'SIGN',name:'WARNING SIGN',layers:[
 {shp:tri,col:COL.Y,base:1},
 {shp:rpoly([[0,-30],[37,33],[-37,33]],4).hole(rpoly([[0,-20],[29,28],[-29,28]],3)),col:COL.K},
 {shp:shp().rect(-4,-10,8,24),col:COL.K},{shp:shp().circle(0,21,4.5),col:COL.K}]});
})();
