// BATCH 03 — flyer decorations & objects
(function(){
const {add,shp,COL,rpoly}=DW;const B=3;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
// ellipse as 4 beziers (rotated)
const ell=(cx,cy,rx,ry,rot=0,s=shp())=>{const k=.5523,c=Math.cos(rot),sn=Math.sin(rot),P=(x,y)=>[cx+x*c-y*sn,cy+x*sn+y*c];
 s.moveTo(...P(rx,0));s.bez(...P(rx,ry*k),...P(rx*k,ry),...P(0,ry));s.bez(...P(-rx*k,ry),...P(-rx,ry*k),...P(-rx,0));
 s.bez(...P(-rx,-ry*k),...P(-rx*k,-ry),...P(0,-ry));s.bez(...P(rx*k,-ry),...P(rx,-ry*k),...P(rx,0));return s};
DW.ell=ell;

add({id:'note',batch:B,cat:'MUSIC',name:'MUSIC NOTE',layers:[
 {shp:ell(-14,32,18,13,-.4),col:COL.K,base:1},
 {shp:shp().poly([[0,28],[0,-46],[8,-46],[8,28]]),col:COL.K,base:1},
 {shp:shp().moveTo(8,-46).bez(22,-36,36,-26,30,-4).bez(28,-18,18,-24,8,-26),col:COL.K,base:1},
 {shp:ell(-20,28,6,3,-.5),col:'#5a5a6a'}]});

add({id:'note2',batch:B,cat:'MUSIC',name:'DOUBLE NOTE',ar:1.1,layers:[
 {shp:shp().poly([[-30,-34],[40,-48],[40,-34],[-30,-20]]),col:COL.B,base:1},
 {shp:shp().rect(-30,-30,7,62),col:COL.B,base:1},{shp:shp().rect(33,-44,7,62),col:COL.B,base:1},
 {shp:ell(-38,32,15,11,-.4),col:COL.B,base:1},{shp:ell(25,18,15,11,-.4),col:COL.B,base:1},
 {shp:ell(-43,29,5,2.5,-.5),col:'#7f95ff'},{shp:ell(20,15,5,2.5,-.5),col:'#7f95ff'}]});

const almond=(k)=>shp().moveTo(-50*k,0).bez(-24*k,-34*k,24*k,-34*k,50*k,0).bez(24*k,34*k,-24*k,34*k,-50*k,0);
const lash=(x,a)=>{const c=Math.cos(a),s=Math.sin(a);return shp().poly([[x-3*c,-22],[x+3*c,-22],[x+18*s,-40],[x+16*s,-41]])};
add({id:'eye',batch:B,cat:'SYMBOL',name:'LASH EYE',ar:1.1,layers:[
 ...[-30,-15,0,15,30].map((x,i)=>({shp:lash(x*1.05,(i-2)*.3),col:COL.K,base:1})),
 {shp:almond(1.05),col:'#ffffff',base:1},{shp:shp().circle(0,0,19),col:'#3d7bff'},{shp:shp().circle(0,0,13),col:'#1b3fa8'},
 {shp:shp().circle(0,0,8),col:COL.K},{shp:shp().circle(5,-6,4),col:'#ffffff'}]});

add({id:'eyeball',batch:B,cat:'SYMBOL',name:'EYEBALL',layers:[
 {shp:shp().circle(0,0,46),col:'#f6f3ee',base:1},
 ...[[0,1],[1.6,.8],[3.3,1.1],[4.7,.9]].map(([a,l])=>({shp:shp().poly([[Math.cos(a)*44,Math.sin(a)*44],[Math.cos(a+.05)*44,Math.sin(a+.05)*44],[Math.cos(a+.2)*(44-22*l),Math.sin(a+.2)*(44-22*l)]]),col:'#e0434a'})),
 {shp:shp().circle(0,0,20),col:'#2e9b5c'},{shp:shp().circle(0,0,10),col:COL.K},{shp:shp().circle(6,-7,4),col:'#ffffff'}],
 build3d(T){const G=new T.Group(),M=c=>DW.mat(T,c);
  G.add(new T.Mesh(new T.SphereGeometry(46,48,32),M('#f6f3ee')));
  for(const side of [1,-1]){const z=side*46;
   const iris=new T.Mesh(new T.SphereGeometry(46.3,48,32,0,Math.PI*2,0,.45),M('#2e9b5c'));iris.rotation.x=side*Math.PI/2;G.add(iris);
   const pup=new T.Mesh(new T.SphereGeometry(46.6,48,32,0,Math.PI*2,0,.22),M(COL.K));pup.rotation.x=side*Math.PI/2;G.add(pup);
   const hl=new T.Mesh(new T.SphereGeometry(4,16,12),M('#ffffff'));hl.position.set(6,7,z*.985);G.add(hl)}
  return G}});

add({id:'safetypin',batch:B,cat:'OBJECT',name:'SAFETY PIN',ar:.6,layers:[
 {shp:rr(-14,-48,28,90,14).hole(rr(-9,-43,18,80,9)),col:'#c9ccd6',base:1},
 {shp:shp().circle(0,36,11).hole(shp().circle(0,36,6)),col:'#c9ccd6',base:1},
 {shp:rr(-16,-50,32,22,6),col:'#a9adb8',base:1},{shp:rr(-10,-46,10,5,2),col:'#ffffff'}]});

// wire: thick polyline (centre points) -> closed outline Shp
const arc=(cx,cy,r,a0,a1,n=14)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
const wire=(pts,w)=>{const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 L.push([p[0]-dy*w/2,p[1]+dx*w/2]);R.push([p[0]+dy*w/2,p[1]-dx*w/2])});const s=shp().poly([...L,...R.reverse()]);return s};
DW.wire=wire;DW.arcPts=arc;
const PI=Math.PI;
const clip=[[-7,-4],[-7,22],...arc(3,22,10,PI,0),[13,-30],...arc(-3.5,-30,16.5,0,-PI),[-20,28],...arc(3,28,23,PI,0),[26,-20]]; // gem clip: inner leg, small bottom U, top U, big bottom U, outer leg
add({id:'paperclip',batch:B,cat:'OBJECT',name:'PAPERCLIP',ar:.5,layers:[{shp:wire(clip,4.5),col:COL.R,base:1}]});

const tri=(x,w)=>shp().poly([[x,-30],[x+w,-30],[x+w/2,34]]);
add({id:'bunting',batch:B,cat:'DECOR',name:'BUNTING FLAGS',ar:2.6,layers:[
 {shp:rr(-130,-38,260,8,4),col:'#ffffff',base:1},
 ...[-120,-72,-24,24,72].map((x,i)=>({shp:tri(x,46),col:[COL.B,'#ffffff',COL.R,COL.Y,COL.G][i],base:1})),
 ...[-120,-24,72].map(x=>({shp:shp().poly([[x+14,-22],[x+32,-22],[x+23,-4]]),col:'#ffffff'}))]});

add({id:'pizza',batch:B,cat:'FOOD',name:'PIZZA SLICE',layers:[
 {shp:rpoly([[-44,-36],[44,-36],[0,48]],5),col:'#ffc83d',base:1},
 {shp:rpoly([[-48,-46],[48,-46],[46,-32],[-46,-32]],6),col:'#d98a2b',base:1},
 ...[[-18,-18,9],[16,-14,9],[0,10,8],[-4,30,5]].map(([x,y,r])=>({shp:shp().circle(x,y,r),col:'#d8282b'})),
 ...[[-26,-26],[6,-24],[22,-4],[-10,0],[10,20]].map(([x,y])=>({shp:shp().circle(x,y,2.5),col:'#3f8f2e'}))]});

const foam=shp().moveTo(-38,-22).bez(-50,-26,-46,-46,-28,-42).bez(-24,-56,-4,-54,0,-44).bez(8,-56,30,-52,30,-40).bez(46,-44,48,-24,34,-22).lineTo(-38,-22);
add({id:'beer',batch:B,cat:'FOOD',name:'BEER MUG',ar:1.05,layers:[
 {shp:rr(26,-22,26,52,12).hole(rr(32,-14,13,36,6)),col:'#cfd8e6',base:1},
 {shp:rr(-38,-30,68,78,6),col:'#ffb21a',base:1},
 {shp:foam,col:'#ffffff',base:1},
 ...[-24,-6,12].map(x=>({shp:rr(x,-16,6,56,3),col:'#ffd86a'}))]});

const pretzel=shp().moveTo(0,-14).bez(14,-46,52,-40,46,-4).bez(42,26,14,42,0,44).bez(-14,42,-42,26,-46,-4).bez(-52,-40,-14,-46,0,-14)
 .hole(ell(-22,-14,12,13,.3)).hole(ell(22,-14,12,13,-.3)).hole(shp().poly([[-12,14],[12,14],[0,32]]));
add({id:'pretzel',batch:B,cat:'FOOD',name:'PRETZEL',layers:[{shp:pretzel,col:'#b5651d',base:1},
 ...[[-34,4],[30,8],[-6,-34],[10,26],[-20,24],[38,-24],[-40,-22]].map(([x,y])=>({shp:rr(x,y,5,4,1),col:'#ffffff'}))]});
})();
