// shared drawing helpers for batches 12+
(function(){const {shp,rpoly}=DW;
const K=DW.KIT={
 rr:(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r),
 starAt:(x,y,n,ro,ri,rot=-Math.PI/2)=>{const p=[];for(let i=0;i<n*2;i++){const r=i%2?ri:ro,a=rot+i*Math.PI/n;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}return shp().poly(p)},
 ring:(x,y,r1,r0)=>shp().circle(x,y,r1).hole(shp().circle(x,y,r0)),
 band:(x,y,r1,r0,a0,a1,n=28)=>{const o=DW.arcPts(x,y,r1,a0,a1,n),i=DW.arcPts(x,y,r0,a1,a0,n);return shp().poly([...o,...i])},
 drop:(x,y,s=1)=>shp().moveTo(x,y-12*s).bez(x+9*s,y-2*s,x+9*s,y+10*s,x,y+10*s).bez(x-9*s,y+10*s,x-9*s,y-2*s,x,y-12*s),
 cloud:(x=0,y=0,s=1)=>{const P=(a,b)=>[x+a*s,y+b*s];return shp().moveTo(...P(-46,14)).bez(...P(-60,14),...P(-60,-10),...P(-40,-10)).bez(...P(-40,-32),...P(-12,-36),...P(-4,-20)).bez(...P(4,-42),...P(40,-38),...P(38,-12)).bez(...P(58,-14),...P(60,14),...P(44,14)).lineTo(...P(-46,14))},
 poly:pts=>shp().poly(pts),
 rot:(pts,a,cx=0,cy=0)=>pts.map(([x,y])=>[cx+(x-cx)*Math.cos(a)-(y-cy)*Math.sin(a),cy+(x-cx)*Math.sin(a)+(y-cy)*Math.cos(a)]),
 petal:(cx,cy,a,len,w)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[cx+u*c-v*s,cy+u*s+v*c];return shp().moveTo(...P(0,0)).bez(...P(len*.3,-w),...P(len*.9,-w),...P(len,0)).bez(...P(len*.9,w),...P(len*.3,w),...P(0,0))},
};})();
