// BATCH 18 — nature 2
(function(){const {add,shp,ell,COL,wire}=DW;const {rr,starAt,ring,band,poly,petal}=DW.KIT;const B=18,K=COL.K,C='NATURE';
add({id:'daisy',batch:B,cat:C,name:'DAISY',layers:[...[...Array(12)].map((_,i)=>({shp:petal(0,0,i*Math.PI/6,48,10),col:'#ffffff',base:1})),{shp:shp().circle(0,0,15),col:COL.Y,base:1}]});
add({id:'tulip',batch:B,cat:C,name:'TULIP',ar:.7,layers:[{shp:wire([[0,-4],[0,48]],6),col:'#2f9a3a',base:1},{shp:petal(0,46,-2.2,40,10),col:'#3fbf4a',base:1},
 {shp:shp().moveTo(-24,-34).lineTo(-12,-22).lineTo(0,-40).lineTo(12,-22).lineTo(24,-34).bez(28,-6,16,4,0,4).bez(-16,4,-28,-6,-24,-34),col:'#ff2f6a',base:1}]});
add({id:'mushroom',batch:B,cat:C,name:'MUSHROOM',layers:[{shp:rr(-16,-4,32,48,10),col:'#fff3dc',base:1},{shp:shp().moveTo(-48,2).bez(-50,-56,50,-56,48,2).bez(20,10,-20,10,-48,2),col:COL.R,base:1},
 ...[[-24,-18,8],[4,-30,9],[28,-12,7],[-4,-8,5]].map(([x,y,r])=>({shp:shp().circle(x,y,r),col:'#ffffff'}))]});
add({id:'leaf',batch:B,cat:C,name:'LEAF',layers:[{shp:shp().moveTo(-40,40).bez(-50,-10,-10,-48,44,-44).bez(48,10,10,50,-40,40),col:'#3fbf4a',base:1},{shp:wire([[-46,46],[-30,30],[34,-34]],3.5),col:'#1f7a2a'},
 ...[[-14,14,-8,-6],[2,-2,4,-20],[18,-18,26,-24],[-14,14,4,18],[2,-2,22,2]].map(([a,b,c,d])=>({shp:wire([[a,b],[c,d]],2.5),col:'#1f7a2a'}))]});
add({id:'pine',batch:B,cat:C,name:'PINE TREE',ar:.8,layers:[{shp:shp().rect(-7,34,14,14),col:'#8a5a2a',base:1},{shp:poly([[-40,38],[40,38],[18,8],[30,8],[10,-20],[20,-20],[0,-50],[-20,-20],[-10,-20],[-30,8],[-18,8]]),col:'#2f9a3a',base:1},
 {shp:starAt(0,-50,5,10,4.5),col:COL.Y,base:1},...[[-14,20,COL.R],[12,0,'#2fb0ff'],[-6,-14,COL.Y],[18,26,'#ff7ad9']].map(([x,y,c])=>({shp:shp().circle(x,y,4),col:c}))]});
const heartAt=(a)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[u*c-v*s,u*s+v*c];return shp().moveTo(...P(0,-2)).bez(...P(10,-6),...P(40,-12),...P(36,-28)).bez(...P(32,-42),...P(12,-36),...P(0,-2))};
add({id:'clover',batch:B,cat:C,name:'FOUR LEAF CLOVER',layers:[{shp:wire([[0,0],[10,28],[22,46]],5),col:'#1f7a2a',base:1},...[0,1,2,3].map(i=>({shp:heartAt(i*Math.PI/2+Math.PI/4),col:'#3fd13a',base:1}))]});
DW.animLayers(add({id:'comet',batch:B,cat:'SPACE',name:'COMET',ar:1.4,layers:[{shp:shp().moveTo(-70,-30).lineTo(20,-12).bez(40,-8,40,22,20,24).lineTo(-60,30).lineTo(-20,8).lineTo(-66,0).lineTo(-24,-6).lineTo(-70,-30),col:'#ff8a00',base:1,name:'t1'},
 {shp:shp().moveTo(-40,-14).lineTo(18,-4).lineTo(18,16).lineTo(-36,18).lineTo(-8,6).lineTo(-40,-14),col:COL.Y,name:'t2'},{shp:shp().circle(24,6,20),col:'#9fe8ff',base:1,name:'hd'},{shp:ell(18,0,6,3,-.5),col:'#ffffff',name:'hl'}]}),
 {t1:t=>({sx:.85+.15*Math.sin(t*11)+.05*Math.sin(t*29),sy:1+.06*Math.sin(t*13)}),t2:t=>({sx:.8+.2*Math.sin(t*15+1),sy:1+.1*Math.sin(t*17)}),hd:t=>({s:1+.05*Math.sin(t*9)}),hl:t=>({s:1+.05*Math.sin(t*9)})},{t1:[30,6],t2:[30,6],hd:[24,6],hl:[24,6]});
// shared: draw an equirect map canvas as a turning ball (pixel-exact orthographic projection)
DW.globe2d=(g,mc,R,lon0,tilt)=>{const N=160;if(!mc._px){mc._px=mc.getContext('2d').getImageData(0,0,mc.width,mc.height).data}const W=mc.width,H=mc.height,px=mc._px;
 const o=DW._gc||(DW._gc=document.createElement('canvas'));o.width=o.height=N;const x=o.getContext('2d'),im=x.createImageData(N,N),d=im.data,ct=Math.cos(tilt),st=Math.sin(tilt);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=(i+.5)/N*2-1,Y=-((j+.5)/N*2-1),r2=X*X+Y*Y;if(r2>1)continue;const Z=Math.sqrt(1-r2);
  const y=Y*ct+Z*st,z=-Y*st+Z*ct;const la=Math.asin(Math.max(-1,Math.min(1,y))),lo=Math.atan2(X,z)+lon0;
  let u=((lo/(2*Math.PI)+.5)%1+1)%1,v=.5-la/Math.PI;const si=((Math.min(H-1,v*H|0))*W+(u*W|0))*4,k=(j*N+i)*4;
  const sh=.75+.25*Z;d[k]=px[si]*sh;d[k+1]=px[si+1]*sh;d[k+2]=px[si+2]*sh;d[k+3]=255}
 x.putImageData(im,0,0);g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.imageSmoothingEnabled=true;g.drawImage(o,-R,-R,2*R,2*R);
 const gr=g.createRadialGradient(-R*.35,-R*.4,R*.08,0,0,R);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.6,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,30,.25)');g.fillStyle=gr;g.fillRect(-R,-R,2*R,2*R);g.restore()};
{// earth: real map (lon/lat outlines) printed on the ball; it turns. 2D = orthographic globe, 3D = textured sphere
const LAND=[[[-165,65],[-140,70],[-95,72],[-75,62],[-55,50],[-70,42],[-80,30],[-82,25],[-97,26],[-97,18],[-88,15],[-83,9],[-78,8],[-92,15],[-105,20],[-115,30],[-124,40],[-125,48],[-135,57],[-152,58],[-165,55]],
 [[-78,8],[-60,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-57,-36],[-65,-42],[-68,-52],[-72,-50],[-74,-40],[-71,-20],[-76,-12],[-81,-4],[-80,2]],
 [[-55,60],[-20,70],[-18,78],[-30,83],[-60,82],[-72,77],[-60,70]],
 [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[5,62],[15,69],[28,71],[42,67],[60,70],[80,73],[100,77],[120,73],[140,72],[170,70],[180,66],[170,60],[160,58],[142,52],[140,46],[130,42],[122,40],[122,30],[118,24],[108,20],[106,10],[100,6],[100,14],[94,18],[88,22],[80,15],[77,8],[72,20],[66,25],[57,26],[52,17],[44,12],[40,16],[34,28],[36,36],[27,37],[26,41],[22,37],[18,40],[12,44],[14,38],[8,44],[3,42],[-2,37]],
 [[-17,15],[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[34,28],[38,18],[43,12],[51,11],[48,4],[40,-10],[40,-16],[35,-24],[32,-28],[26,-34],[19,-35],[15,-26],[12,-17],[13,-6],[9,3],[5,5],[-4,5],[-8,4],[-13,9]],
 [[114,-22],[122,-17],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[144,-39],[138,-35],[130,-32],[115,-34],[114,-26]],
 [[44,-13],[50,-15],[50,-23],[45,-25],[44,-20]],[[-6,50],[-1,51],[1,53],[-3,58],[-6,57]],[[130,32],[136,34],[141,38],[142,44],[140,41],[135,35]],
 [[-180,-72],[180,-72],[180,-90],[-180,-90]]];
const PI=Math.PI,OCEAN='#2f7bff',GRN='#3fd13a',SP=.5,R=46,D=PI/180;
const lon0=t=>-t*SP;
const paintMap=(x,W,H)=>{x.fillStyle=OCEAN;x.fillRect(0,0,W,H);x.fillStyle=GRN;x.strokeStyle='#1f8a2a';x.lineWidth=W/400;
 for(const P of LAND){x.beginPath();P.forEach(([lo,la],k)=>{const px=(lo+180)/360*W,py=(90-la)/180*H;k?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fill();x.stroke()}
 x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,0,W,H*.035)};
let MAPC=null;const mapCanvas=()=>{if(!MAPC){MAPC=document.createElement('canvas');MAPC.width=1024;MAPC.height=512;paintMap(MAPC.getContext('2d'),1024,512)}return MAPC};
add({id:'earth',batch:B,cat:'SPACE',name:'EARTH',anim:true,
 draw2d(g,t){g.beginPath();g.arc(0,0,R,0,7);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();DW.globe2d(g,mapCanvas(),R,lon0(t),.25)},
 build3d(T){const G=new T.Group();const tex=new T.CanvasTexture(mapCanvas());tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
  const m=new T.Mesh(new T.SphereGeometry(R,64,48),new T.MeshStandardMaterial({map:tex,roughness:.45,metalness:.02}));m.name='globe';m.rotation.x=.25;G.add(m);G.userData.bounds=[92,92];return G},
 update3d(o,t){const m=o.getObjectByName('globe');if(m)m.rotation.y=-PI/2-lon0(t)}});}
add({id:'butterfly',batch:B,cat:C,name:'BUTTERFLY',ar:1.2,lvlStep:.3,layers:[{shp:shp().moveTo(0,-8).bez(-20,-46,-64,-44,-54,-12).bez(-48,4,-20,2,0,-2),col:'#ff2fa8',base:1},{shp:shp().moveTo(0,-8).bez(20,-46,64,-44,54,-12).bez(48,4,20,2,0,-2),col:'#ff2fa8',base:1},
 {shp:shp().moveTo(0,0).bez(-14,4,-46,16,-34,38).bez(-22,50,-6,30,0,4),col:'#8a5cff',base:1},{shp:shp().moveTo(0,0).bez(14,4,46,16,34,38).bez(22,50,6,30,0,4),col:'#8a5cff',base:1},
 {shp:rr(-4,-20,8,48,4),col:K,base:1},{shp:shp().circle(-30,-22,7),col:COL.Y},{shp:shp().circle(30,-22,7),col:COL.Y},{shp:wire([[-2,-20],[-10,-36]],2.5),col:K},{shp:wire([[2,-20],[10,-36]],2.5),col:K}]});
add({id:'sunflower',batch:B,cat:C,name:'SUNFLOWER',layers:[...[...Array(14)].map((_,i)=>({shp:petal(0,0,i*Math.PI/7,48,9),col:'#ffc21a',base:1})),{shp:shp().circle(0,0,22),col:'#6a3a1a',base:1},
 ...[[-8,-8],[6,-10],[10,4],[-4,8],[-12,4],[2,-2]].map(([x,y])=>({shp:shp().circle(x,y,2.5),col:'#3a1e08'}))]});
})();
