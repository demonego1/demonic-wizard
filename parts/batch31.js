// BATCH 31 — planets: map printed on a turning ball (2D orthographic globe, 3D textured sphere)
(function(){const {add,COL}=DW;const B=31,K=COL.K,PI=Math.PI,D=PI/180,S=Math.sin,C=Math.cos;
// planet = {base, bands:[[lat0,lat1,col]], blobs:[[lon,lat,rLon,rLat,col,rim?]], cap:[lat,col]}
const globe=({id,name,R=46,spin=.5,tilt=-.2,pl,ring,ar=1})=>{
 const paint=(x,W,H)=>{x.fillStyle=pl.base;x.fillRect(0,0,W,H);
  for(const [a,b,c] of pl.bands||[]){x.fillStyle=c;x.fillRect(0,(90-b)/180*H,W,(b-a)/180*H)}
  for(const [lo,la,rl,ra,c,rim] of pl.blobs||[])for(const dx of[-W,0,W]){x.fillStyle=c;x.beginPath();x.ellipse((lo+180)/360*W+dx,(90-la)/180*H,rl/360*W,ra/180*H,0,0,7);x.fill();if(rim){x.lineWidth=W/300;x.strokeStyle=rim;x.stroke()}}
  if(pl.cap)for(const [la,c] of pl.cap){x.fillStyle=c;la>0?x.fillRect(0,0,W,(90-la)/180*H):x.fillRect(0,(90-la)/180*H,W,H)}};
 let MC=null;const map=()=>{if(!MC){MC=document.createElement('canvas');MC.width=1024;MC.height=512;paint(MC.getContext('2d'),1024,512)}return MC};
 const L0=t=>-t*spin;
 const pr=(lo,la,t)=>{const l=lo*D-L0(t),p=la*D;const x=C(p)*S(l),y=S(p),z=C(p)*C(l);return[x*R,-(y*C(tilt)-z*S(tilt))*R,y*S(tilt)+z*C(tilt)]};
 const ringDraw=(g,front)=>{if(!ring)return;g.save();g.beginPath();front?g.rect(-200,0,400,200):g.rect(-200,-200,400,200);g.clip();
  for(const [r0,r1,c] of ring.bands){g.beginPath();g.ellipse(0,0,r1,r1*ring.k,ring.rot,0,7);g.ellipse(0,0,r0,r0*ring.k,ring.rot,0,7,true);g.fillStyle=c;g.fill('evenodd')}
  const o=ring.bands[ring.bands.length-1][1],i=ring.bands[0][0];g.lineWidth=DW.OUT*1.4;g.strokeStyle=K;g.beginPath();g.ellipse(0,0,o,o*ring.k,ring.rot,0,7);g.stroke();g.beginPath();g.ellipse(0,0,i,i*ring.k,ring.rot,0,7);g.stroke();g.restore()};
 add({id,batch:B,cat:'SPACE',name,ar,anim:true,
  draw2d(g,t){ringDraw(g,false);g.beginPath();g.arc(0,0,R,0,7);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke();g.fillStyle=pl.base;g.fill();
   DW.globe2d(g,map(),R,L0(t),-tilt);ringDraw(g,true)},
  build3d(T){const G=new T.Group();const tex=new T.CanvasTexture(map());tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
   const m=new T.Mesh(new T.SphereGeometry(R,64,48),new T.MeshStandardMaterial({map:tex,roughness:.5,metalness:.02}));m.name='globe';m.rotation.x=-tilt;G.add(m);
   if(ring){const c=document.createElement('canvas');c.width=512;c.height=4;const x=c.getContext('2d');const o=ring.bands[ring.bands.length-1][1],i0=ring.bands[0][0];
    for(const [r0,r1,col] of ring.bands){x.fillStyle=col;x.fillRect((r0-i0)/(o-i0)*512,0,(r1-r0)/(o-i0)*512+1,4)}
    const rt=new T.CanvasTexture(c);rt.encoding=T.sRGBEncoding;const geo=new T.RingGeometry(i0,o,96,1);const pos=geo.attributes.position,uv=geo.attributes.uv;
    for(let k=0;k<pos.count;k++){const r=Math.hypot(pos.getX(k),pos.getY(k));uv.setXY(k,(r-i0)/(o-i0),.5)}
    const rm=new T.Mesh(geo,new T.MeshStandardMaterial({map:rt,side:T.DoubleSide,roughness:.6}));rm.rotation.x=-PI/2+Math.asin(ring.k);rm.rotation.y=0;rm.rotation.z=0;
    const rg=new T.Group();rg.rotation.z=-ring.rot;rg.add(rm);G.add(rg)}
   G.userData.bounds=ring?[ring.bands[ring.bands.length-1][1]*2,R*2.2]:[R*2,R*2];return G},
  update3d(o,t){const m=o.getObjectByName('globe');if(m)m.rotation.y=-PI/2-L0(t)}})};
globe({id:'jupiter',name:'JUPITER',spin:.8,pl:{base:'#e8c9a0',bands:[[60,90,'#b89070'],[28,42,'#c47a4a'],[14,22,'#e0a878'],[-6,6,'#f2dcc0'],[-24,-10,'#b8683e'],[-40,-30,'#d49a6c'],[-90,-58,'#a88060']],
 blobs:[[40,-20,18,8,'#d2442a','#8a2a18'],[-100,30,10,3,'#f6e6d0'],[150,-34,8,3,'#f6e6d0']]}});
globe({id:'mars',name:'MARS',spin:.45,pl:{base:'#d9622b',blobs:[[0,10,40,14,'#a8441f'],[-90,-15,30,18,'#b04a22'],[110,20,26,10,'#9a3c1a'],[60,-30,20,12,'#c05428'],[-150,40,16,8,'#a8441f']]}});
globe({id:'moon2',name:'MOON',spin:.3,pl:{base:'#c9c9cf',blobs:[[-20,20,28,16,'#9a9aa4'],[30,10,22,12,'#a2a2ac'],[10,-25,14,10,'#9a9aa4'],[-80,-10,18,14,'#a8a8b0'],
 [100,30,6,5,'#b4b4bc','#8a8a94'],[-50,-40,5,4,'#b4b4bc','#8a8a94'],[60,-45,8,6,'#b4b4bc','#8a8a94'],[-120,40,7,5,'#b4b4bc','#8a8a94'],[150,-10,9,7,'#b4b4bc','#8a8a94'],[-10,55,5,4,'#b4b4bc','#8a8a94'],[-160,-30,6,5,'#b4b4bc','#8a8a94']]}});
globe({id:'saturn',name:'SATURN',R:30,ar:1.7,spin:.6,tilt:-.35,pl:{base:'#e6cf96',bands:[[30,45,'#cfb070'],[10,18,'#d8bc80'],[-8,0,'#f2e2b4'],[-30,-16,'#c8a868'],[-90,-60,'#b89a62']]},
 ring:{k:.3,rot:-.25,bands:[[38,46,'#c9b388'],[46,56,'#e8d6a8'],[56,58,'#6a5a40'],[58,70,'#d8c294'],[70,76,'#b8a27a']]}});
})();
