// BATCH 07 — poster textures & icons
(function(){
const {add,shp,rpoly,ell,COL,hash}=DW;const B=7;const K=COL.K;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);

// checkerboard tile (voxel)
add({id:'checker',batch:B,cat:'PATTERN',name:'CHECKERBOARD',bitmap:{size:96,zk:.5,map:{K:K,W:'#ffffff'},rows:[...Array(8)].map((_,j)=>[...Array(8)].map((_,i)=>(i+j)%2?'K':'W').join(''))}});

// pixel mosaic (random poster colours, voxel)
const MP={R:COL.R,Y:COL.Y,B:COL.B,G:COL.G,P:COL.P,O:COL.O,W:'#ffffff',K:K,C:'#5ef0ff'};const mk=Object.keys(MP);
add({id:'mosaic',batch:B,cat:'PATTERN',name:'PIXEL MOSAIC',bitmap:{size:96,zk:.6,map:MP,rows:[...Array(8)].map((_,j)=>[...Array(8)].map((_,i)=>mk[Math.floor(hash(i*13+j*7+3)*mk.length)]).join(''))}});

// TV colour test bars
const bars=['#ffffff','#ffd400','#2fe0ff','#3fd13a','#ff3fd0','#ff2a2a','#2f4bff'];
add({id:'testbars',batch:B,cat:'PATTERN',name:'COLOUR BARS',ar:1.4,layers:[{shp:rr(-70,-46,140,92,2),col:K,base:1},
 ...bars.map((c,i)=>({shp:shp().rect(-66+i*132/7,-42,132/7+.3,60),col:c})),
 ...['#2f4bff',K,'#ff3fd0',K,'#2fe0ff',K,'#ffffff'].map((c,i)=>({shp:shp().rect(-66+i*132/7,18,132/7+.3,8),col:c})),
 {shp:shp().rect(-66,26,40,16),col:'#0a1f6a'},{shp:shp().rect(-26,26,40,16),col:'#ffffff'},{shp:shp().rect(14,26,52,16),col:'#30105a'}]});

// chrome spiky star (8 points, faceted look via 2 layers)
add({id:'spikestar',batch:B,cat:'SYMBOL',name:'CHROME SPIKE STAR',layers:[{shp:DW.star(8,48,16),col:'#d4d9e6',base:1,m:{metalness:.5,roughness:.15}},{shp:DW.star(8,26,9,-Math.PI/2+Math.PI/8),col:'#ffffff',m:{metalness:.5,roughness:.1}}]});

// glossy marble / orb (real sphere with swirl band)
add({id:'orb',batch:B,cat:'3D',name:'GLOSSY ORB',
 draw2d(g){const gr=g.createRadialGradient(-16,-18,3,0,0,48);gr.addColorStop(0,'#ffffff');gr.addColorStop(.25,'#ff8ad8');gr.addColorStop(.7,'#2f4bff');gr.addColorStop(1,'#101a60');
  g.fillStyle=gr;g.beginPath();g.arc(0,0,46,0,7);g.fill();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(-18,-22,10,5,-.6,0,7);g.fill()},
 build3d(T){const G=new T.Group();const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#ff8ad8');gr.addColorStop(.5,'#2f4bff');gr.addColorStop(1,'#101a60');x.fillStyle=gr;x.fillRect(0,0,512,256);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=10;x.beginPath();for(let i=0;i<=512;i+=8)x.lineTo(i,128+Math.sin(i/512*Math.PI*4)*40);x.stroke();
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;G.add(new T.Mesh(new T.SphereGeometry(46,64,48),new T.MeshStandardMaterial({map:t,roughness:.08,metalness:.1})));G.userData.bounds=[92,92];return G}});

// pixel sun (voxel)
add({id:'pixsun',batch:B,cat:'PIXEL',name:'PIXEL SUN',bitmap:{size:96,map:{K:K,Y:COL.Y,O:COL.O,R:COL.R},rows:[
 '.....K..K.....','..K..KYYK..K..','...K.KYYK.K...','.....KKKK.....','K.KKKYYYYKKK.K','.KKYYYYYYYYKK.','.KYYYKYYKYYYK.','KKYYYYYYYYYYKK','KYYRYYYYYYRYYK','KKYYYKKKKYYYKK','.KYYYYYYYYYYK.','.KKYYYYYYYYKK.','K.KKKYYYYKKK.K','.....KKKK.....']}});

// pixel heart (voxel)
add({id:'pixheart',batch:B,cat:'PIXEL',name:'PIXEL HEART',bitmap:{size:96,map:{K:K,R:COL.R,W:'#ffffff',D:'#b0000e'},rows:[
 '..KKK...KKK..','.KRRRK.KRRRK.','KRWWRRKRRRRRK','KRWRRRRRRRRRK','KRRRRRRRRRRDK','KRRRRRRRRRRDK','.KRRRRRRRRDK.','..KRRRRRRDK..','...KRRRRDK...','....KRRDK....','.....KDK.....','......K......']}});

// cartoon cloud
const cloud=shp().moveTo(-40,26).bez(-58,26,-58,0,-40,-2).bez(-44,-26,-16,-34,-6,-18).bez(4,-44,40,-38,36,-12).bez(58,-14,60,26,40,26).lineTo(-40,26);
add({id:'cloud',batch:B,cat:'SYMBOL',name:'CLOUD',ar:1.2,layers:[{shp:cloud,col:'#ffffff',base:1},{shp:ell(-18,4,10,6,-.3),col:'#d8e8ff'}]});

// crown
add({id:'crown',batch:B,cat:'SYMBOL',name:'GOLD CROWN',layers:[
 {shp:rpoly([[-46,34],[-46,-24],[-24,0],[0,-40],[24,0],[46,-24],[46,34]],3),col:COL.Y,base:1},
 {shp:shp().rect(-46,20,92,14),col:'#f0a000'},
 ...[[-22,27],[0,27],[22,27]].map(([x,y],i)=>({shp:shp().circle(x,y,5),col:[COL.R,COL.B,COL.G][i]})),
 ...[[-46,-28],[0,-44],[46,-28]].map(([x,y])=>({shp:shp().circle(x,y,6),col:'#ffffff',base:1}))]});

// diamond / gem
add({id:'gem',batch:B,cat:'SYMBOL',name:'DIAMOND',ar:1.1,layers:[
 {shp:shp().poly([[-30,-34],[30,-34],[52,-10],[0,46],[-52,-10]]),col:'#5ef0ff',base:1,m:{roughness:.05,metalness:.2}},
 {shp:shp().poly([[-30,-34],[30,-34],[16,-10],[-16,-10]]),col:'#c9fbff'},
 {shp:shp().poly([[-16,-10],[16,-10],[0,40]]),col:'#2fc6e8'},
 {shp:shp().poly([[-52,-10],[-16,-10],[0,40]]),col:'#7ff4ff'}]});
})();
