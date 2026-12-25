// EMOJI MOTION — every emoji changes its expression over time; things outside the face (hearts, stars, smoke…)
// are FX particles: drawn in 2D and built as real 3D meshes that move the same way.
(function(){const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const {K,eye,arcEye,mouth,brows,blush}=DW.EMO;const P=()=>new Path2D(),shp=DW.shp;
const line=(g,pts,w=4,c=K)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};
const teeth=(g,w,y,d)=>{g.save();g.clip(smile(w,y,d));g.fillStyle='#fff';g.fillRect(-w,y,w*2,d*.55);g.restore()};
const grin=(g,w,y,d,col='#7a1020',th=true)=>{mouth(g,smile(w,y,d),col);if(th)teeth(g,w,y,d);g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(w,y,d))};
const oMouth=(g,x,y,rx,ry,col='#7a1020')=>{const m=P();m.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),0,0,7);mouth(g,m,col)};
const blinkK=(t,per=3.2,ph=0)=>{const k=((t+ph)%per);return k<.16?A(k-.08)/.08:1};
const lidEye=(g,x,y,rx,ry,c)=>{if(c<.2){line(g,[[x-rx,y],[x+rx,y]],3.5);return}g.save();g.translate(x,y);g.scale(1,c);eye(g,0,0,rx,ry);g.restore()};
const pulse=(t,per,len=.35)=>{const k=(t%per)/len;return k<1?S(k*PI):0};
const tongue=(g,x,y,r,sy=1)=>{g.fillStyle='#ff5a7a';g.beginPath();g.ellipse(x,y,r,r*1.1*sy,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()};
// ---- FX shapes (centred at 0,0) ----
const HEART=k=>shp().moveTo(0,9*k).bez(-14*k,0,-9*k,-12*k,0,-5*k).bez(9*k,-12*k,14*k,0,0,9*k);
const STAR=(r,ir=.45)=>shp().poly([...Array(10)].map((_,i)=>{const a=-PI/2+i*PI/5,q=i%2?r*ir:r;return[C(a)*q,S(a)*q]}));
const SPARK=r=>shp().poly([...Array(8)].map((_,i)=>{const a=-PI/2+i*PI/4,q=i%2?r*.28:r;return[C(a)*q,S(a)*q]}));
const DROP=k=>shp().moveTo(0,-9*k).bez(5*k,-3*k,7*k,1*k,7*k,4*k).bez(7*k,9*k,-7*k,9*k,-7*k,4*k).bez(-7*k,1*k,-5*k,-3*k,0,-9*k);
const PUFF=k=>shp().moveTo(-10*k,6*k).bez(-17*k,6*k,-17*k,-3*k,-10*k,-4*k).bez(-11*k,-12*k,-1*k,-14*k,1*k,-8*k).bez(5*k,-15*k,16*k,-10*k,12*k,-3*k).bez(18*k,-2*k,17*k,7*k,10*k,6*k).lineTo(-10*k,6*k);
const FLAME=(w,h)=>shp().moveTo(0,-h).bez(w*.25,-h*.55,w,-h*.35,w,h*.15).bez(w,h*.62,w*.5,h*.85,0,h*.85).bez(-w*.5,h*.85,-w,h*.62,-w,h*.15).bez(-w,-h*.2,-w*.35,-h*.35,-w*.12,-h*.62).bez(-w*.05,-h*.4,w*.1,-h*.5,0,-h);
const ZED=k=>shp().poly([[-6,-7],[6,-7],[6,-4],[-1.5,4],[6,4],[6,7],[-6,7],[-6,4],[1.5,-4],[-6,-4]].map(([x,y])=>[x*k,y*k]));
const NOTE=k=>[{shp:shp().moveTo(-1*k,4*k).bez(-1*k,8.5*k,-9*k,8.5*k,-9*k,4.5*k).bez(-9*k,0,-2*k,-.5*k,-1*k,1*k).lineTo(-1*k,-12*k).lineTo(7*k,-9*k).lineTo(7*k,-6*k).lineTo(1.2*k,-8*k).lineTo(1.2*k,4*k),col:K}];
const WAVE=(h,amp,w)=>{const L=[],R=[];for(let j=0;j<=12;j++){const y=h/2-j*h/12,x=S(j*.9)*amp;L.push([x-w,y]);R.push([x+w,y])}return shp().poly([...L,...R.reverse()])};
const DOLLAR=(()=>{let c=null;return()=>c||(c=DW.textShapes('$','900 {S}px Arial').glyphs[0].shps)})();
const loop=(t,sp,i,n)=>((t*sp+i/n)%1+1)%1;
const E={};
// ===== batch 04 =====
E.emo_grin={f(g,t){const k=pulse(t,2.4,.6);lidEye(g,-15,-12,5.5,8-k*2,blinkK(t));lidEye(g,15,-12,5.5,8-k*2,blinkK(t));grin(g,26+k*3,8-k*2,20+k*4)}};
E.emo_lol={f(g,t){const h=A(S(t*14));const sq=.5+.5*S(t*1.3);arcEye(g,-16,-12+h,9+sq);arcEye(g,16,-12+h,9+sq);grin(g,26,6+h,20+h*3+sq*3)},
 fx:[{n:4,parts:[{shp:DROP(1),col:'#5ec8ff'}],z:28,at:(i,t)=>{const s=i%2?1:-1,k=loop(t,1.1,i>>1,2);return{x:s*(32+k*18),y:-6+k*12-S(k*PI)*14,s:.7+k*.4,o:1-k*k,r:s*(.3+k)}}}]};
E.emo_cool={f(g,t){const p=P();p.moveTo(-40,-20);p.lineTo(40,-20);p.lineTo(38,-14);p.lineTo(34,-14);p.quadraticCurveTo(32,4,16,4);p.quadraticCurveTo(4,4,4,-10);p.lineTo(-4,-10);p.quadraticCurveTo(-4,4,-16,4);p.quadraticCurveTo(-32,4,-34,-14);p.lineTo(-38,-14);p.closePath();
 g.fillStyle=K;g.fill(p);g.save();g.clip(p);const k=(t*.6)%1;if(k<.5){const x=-60+k/.5*120;g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.moveTo(x,-22);g.lineTo(x+9,-22);g.lineTo(x-3,6);g.lineTo(x-12,6);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x+12,-22,4,30)}g.restore();
 const r=pulse(t,3,.8);const m=P();m.moveTo(-14,22-r*2);m.quadraticCurveTo(4,30+r*2,18+r*2,18-r*4);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m)}};
E.emo_devil={f(g,t){const k=.5+.5*S(t*1.6);brows(g,-5-k*3,-22);eye(g,-15+S(t*1.6)*2,-8,5,6.5-k*1.5);eye(g,15+S(t*1.6)*2,-8,5,6.5-k*1.5);grin(g,26+k*4,12-k*2,14+k*5,'#4a0008')}};
E.emo_hearts={f(g,t){const b=1+.22*Math.max(0,S(t*7))*Math.max(0,S(t*7));for(const x of[-16,16]){const h=HEART(1.15*b).path2d();g.save();g.translate(x,-12);g.fillStyle='#ff2a4a';g.fill(h);g.lineWidth=2;g.strokeStyle='#a0001a';g.stroke(h);g.restore()}
 const o=.5+.5*S(t*1.3);grin(g,22+o*3,10,15+o*6);blush(g,.25+o*.25)},
 fx:[{n:3,parts:[{shp:HEART(1),col:'#ff2a6a'},{shp:shp().circle(-3.5,-2.5,1.6),col:'#ffffff',noline:1}],z:10,at:(i,t)=>{const k=loop(t,.45,i,3);return{x:[-30,6,32][i]+S(t*3+i*2)*5,y:-38-k*34,s:.6+k*.5,o:k<.15?k/.15:1-((k-.15)/.85)**2,r:S(t*2+i)*.25}}}]};
E.emo_wink={f(g,t){const w=(t%2.6)<1.2;eye(g,-15,-12);if(w)arcEye(g,16,-10,8,false);else lidEye(g,15,-12,5.5,8,1);
 const m=P();m.moveTo(-20,14);m.quadraticCurveTo(0,30,22,12);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m);tongue(g,8+S(t*4)*3,24+A(S(t*4))*3,8,1+.2*A(S(t*4)));blush(g,w?.45:.25)}};
E.emo_shock={f(g,t){const k=pulse(t,2.2,.5);for(const x of[-16,16]){const rx=9+k*3,ry=11+k*3;g.fillStyle='#fff';g.beginPath();g.ellipse(x,-12-k*2,rx,ry,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(x,-10-k*2,4.5-k*2,0,7);g.fill()}
 brows(g,-3-k*3,-30-k*5);oMouth(g,0,22+k*2,9+k*3,12+k*6,'#4a0008')}};
E.emo_dizzy={f(g,t){g.strokeStyle=K;g.lineWidth=4.5;g.lineCap='round';for(const [x,s] of[[-16,1],[16,-1]]){g.save();g.translate(x,-12);g.rotate(s*t*3);g.beginPath();g.moveTo(-7,-7);g.lineTo(7,7);g.moveTo(7,-7);g.lineTo(-7,7);g.stroke();g.restore()}
 const m=P();const w=S(t*4)*4;m.moveTo(-18,20);m.quadraticCurveTo(-9,12+w,0,20);m.quadraticCurveTo(9,28-w,18,20);g.stroke(m)},
 fx:[{n:4,parts:[{shp:STAR(7),col:'#ffe23a'}],z:(i,t)=>0,at:(i,t)=>{const a=t*2.6+i*PI/2;return{x:C(a)*34,y:-52+S(a)*7,z:S(a)*22,s:.85+.25*S(a),r:t*3+i,o:1}}}]};
E.emo_angry={f(g,t){const k=pulse(t,1.6,.9),j=S(t*40)*k;brows(g,6+k*3,-20+k*2);eye(g,-15+j,-6,5,5.5-k*1.5);eye(g,15+j,-6,5,5.5-k*1.5);
 const m=P();m.moveTo(-18,26);m.quadraticCurveTo(0,10-k*4,18,26);if(k>.3){m.closePath();mouth(g,m,'#4a0008');g.save();g.clip(m);g.fillStyle='#fff';g.fillRect(-18,10,36,6);g.restore()}else{g.lineWidth=4.5;g.strokeStyle=K;g.lineCap='round';g.stroke(m)}
 g.fillStyle=`rgba(120,0,0,${.2+k*.2})`;g.beginPath();g.ellipse(-28,10,8,5,0,0,7);g.ellipse(28,10,8,5,0,0,7);g.fill()},
 fx:[{n:6,parts:[{shp:PUFF(1),col:'#eef0f6'},{shp:shp().circle(-4,-3,3),col:'#ffffff',noline:1}],z:4,at:(i,t)=>{const s=i%2?1:-1,k=loop(t,.9,i>>1,3);const e=1-(1-k)**2;return{x:s*(30+e*22),y:-32-e*30,s:.35+e*.85,o:k<.1?k/.1:(1-k)**.7,r:s*e*.6}}}]};
E.emo_zany={f(g,t){const a=t*2.2;g.fillStyle='#fff';g.beginPath();g.arc(-17,-12,10+S(a)*2,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(-17+C(a*1.7)*4,-12+S(a*1.7)*4,4,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(17,-10,6-S(a)*1.5,0,7);g.fill();g.stroke();g.fillStyle=K;g.beginPath();g.arc(17+C(-a*2.3)*2.5,-10+S(-a*2.3)*2.5,3,0,7);g.fill();
 grin(g,24,8,18,'#7a1020',false);tongue(g,-8+S(t*3)*6,24+A(S(t*3))*2,9,1+.25*A(S(t*6)))}};
// ===== batch 05 =====
E.emo_clown={f(g,t){const h=pulse(t,1.8,.9);g.fillStyle='#3b7bff';for(const x of[-16,16]){g.beginPath();g.moveTo(x,-28-h*3);g.lineTo(x-6,-12);g.lineTo(x,2);g.lineTo(x+6,-12);g.closePath();g.fill()}
 if(h>.4){arcEye(g,-16,-12,7);arcEye(g,16,-12,7)}else{lidEye(g,-16,-12,4.5,6,blinkK(t));lidEye(g,16,-12,4.5,6,blinkK(t))}g.fillStyle='#ff2a2a';g.beginPath();g.ellipse(0,24,26+h*2,12+h*3,0,0,7);g.fill();
 if(h>.3)grin(g,18,20,8+h*6,'#7a1020');else{const m=P();m.moveTo(-18,22);m.quadraticCurveTo(0,36,18,22);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m)}}};
E.emo_pumpkin={f(g,t){const fl=.65+.35*A(S(t*13)*S(t*7.3)),glow=`rgb(${255},${Math.round(150+100*fl)},${Math.round(40*fl)})`;const k=pulse(t,3,1.2);
 g.fillStyle=glow;for(const s of[-1,1]){g.beginPath();g.moveTo(s*8,-6);g.lineTo(s*26,-6-k*2);g.lineTo(s*17,-22+k*4);g.closePath();g.fill()}
 g.beginPath();g.moveTo(-28,12);g.lineTo(-18,14);g.lineTo(-14,22);g.lineTo(-6,14);g.lineTo(6,14);g.lineTo(14,22);g.lineTo(18,14);g.lineTo(28,12);g.quadraticCurveTo(0,44+k*8,-28,12);g.fill()}};
E.emo_nerd={f(g,t){const r=pulse(t,2.8,.8);g.lineWidth=4;g.strokeStyle=K;g.fillStyle='rgba(255,255,255,.55)';for(const x of[-17,17]){g.beginPath();g.arc(x,-10-r*3,13,0,7);g.fill();g.stroke()}
 g.beginPath();g.moveTo(-4,-10-r*3);g.lineTo(4,-10-r*3);g.moveTo(-30,-12-r*3);g.lineTo(-44,-16);g.moveTo(30,-12-r*3);g.lineTo(44,-16);g.stroke();
 const k=(t*.5)%1;if(k<.25){g.save();g.globalAlpha=.8;g.fillStyle='#fff';for(const x of[-17,17]){g.beginPath();g.arc(x-6+k*48,-16-r*3,2.5,0,7);g.fill()}g.restore()}
 const b=blinkK(t,2.8,.3);lidEye(g,-17,-10-r*3,4,5,b);lidEye(g,17,-10-r*3,4,5,b);const o=.5+.5*S(t*2);const m=smile(18,14,10+o*6);mouth(g,m,'#7a1020');g.fillStyle='#fff';g.fillRect(-7,14,6,8);g.fillRect(1,14,6,8);g.lineWidth=1.5;g.strokeRect(-7,14,6,8);g.strokeRect(1,14,6,8)}};
E.emo_sleepy={f(g,t){const br=.5+.5*S(t*1.6);arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);oMouth(g,0,22,4+br*4,2+br*4);
 const k=(t*.35)%1;g.fillStyle='#8fd3ff';g.beginPath();g.ellipse(12,28+k*4,4+k*3,5+k*5,0,0,7);g.fill();g.lineWidth=1.5;g.strokeStyle='#2a8acc';g.stroke()},
 front2d:null,extra3d:null,
 fx:[{n:3,parts:[{shp:ZED(1.1),col:'#2f6bff'}],z:6,at:(i,t)=>{const k=loop(t,.35,i,3);return{x:28+k*26+S(k*9)*3,y:-30-k*40,s:.5+k*.9,o:S(k*PI),r:S(k*6)*.2}}}]};
E.emo_party={f(g,t){const h=pulse(t,1.5,.7);if(h>.3){arcEye(g,-16,-10,8);arcEye(g,16,-10,8)}else{lidEye(g,-16,-10,5,7,1);lidEye(g,16,-10,5,7,1)}grin(g,24,8,12+h*10)},
 fx:[{n:8,parts:[{shp:shp().rect(-3,-1.5,6,3),col:'#ff1e12'}],noline:1,z:20,at:(i,t)=>{const k=loop(t,.6,i,8);return{x:-40+((i*37)%80)+S(t*3+i)*6,y:-70+k*100,s:1.3,o:k<.85?1:(1-k)/.15,r:t*6+i}}},
  {n:6,parts:[{shp:shp().rect(-2.5,-1.5,5,3),col:'#2fb0ff'}],noline:1,z:24,at:(i,t)=>{const k=loop(t,.55,i+.5,6);return{x:-34+((i*29)%70)+S(t*4+i)*5,y:-70+k*100,s:1.3,o:k<.85?1:(1-k)/.15,r:-t*5+i}}},
  {n:6,parts:[{shp:shp().rect(-2.5,-1.5,5,3),col:'#7dff2e'}],noline:1,z:16,at:(i,t)=>{const k=loop(t,.5,i+.3,6);return{x:-38+((i*41)%76),y:-70+k*100,s:1.3,o:k<.85?1:(1-k)/.15,r:t*4+i*2}}}]};
E.emo_cold={f(g,t){const c=S(t*50)*1.2;brows(g,-3,-26,'#1a4a7a');lidEye(g,-15,-10,5,6.5,blinkK(t,2));lidEye(g,15,-10,5,6.5,blinkK(t,2));
 const m=P();m.rect(-20,12+c,40,16);g.fillStyle='#fff';g.fill(m);g.lineWidth=3;g.strokeStyle=K;g.stroke(m);g.beginPath();for(let x=-12;x<=12;x+=8){g.moveTo(x,12+c);g.lineTo(x,28+c)}g.moveTo(-20,20+c);g.lineTo(20,20+c);g.stroke()},
 fx:[{n:4,parts:[{shp:SPARK(6),col:'#dff4ff'}],z:30,at:(i,t)=>{const k=loop(t,.4,i,4);return{x:[-38,40,-30,34][i],y:[-30,-26,30,34][i],s:S(k*PI)*1.1,o:S(k*PI),r:k*2}}}]};
// ===== batch 08 =====
E.emo_cry={f(g,t){const sob=pulse(t,1.2,.5);brows(g,-4-sob*2,-24);arcEye(g,-16,-8+sob,8,false);arcEye(g,16,-8+sob,8,false);
 g.fillStyle='#5ec8ff';for(const s of[-1,1]){const w=(t*30+s*7)%8;g.fillRect(s*16-4,-4,8,44);g.fillStyle='rgba(255,255,255,.6)';for(let y=-4+w;y<40;y+=8)g.fillRect(s*16-2,y,2,3);g.fillStyle='#5ec8ff'}
 const m=P();m.moveTo(-14-sob*3,28);m.quadraticCurveTo(0,12-sob*6,14+sob*3,28);m.closePath();mouth(g,m,'#7a1020')},
 fx:[{n:4,parts:[{shp:DROP(.8),col:'#5ec8ff'}],z:30,at:(i,t)=>{const s=i%2?1:-1,k=loop(t,1,i>>1,2);return{x:s*(16+(i>>1?6:-2)*k),y:40+k*16,s:.8,o:1-k}}}]};
E.emo_kiss={f(g,t){const k=(t*.6)%1;const pk=k<.3?S(k/.3*PI):0;lidEye(g,-15,-10,5.5,8,k<.3?.2:blinkK(t));arcEye(g,16,-8,8,false);blush(g,.3+pk*.3);
 line(g,[[-2+pk*-3,14],[6+pk*2,18],[-2,22],[6+pk*2,26],[-2+pk*-3,30]],4)},
 fx:[{n:1,parts:[{shp:HEART(1),col:'#ff2a4a'}],z:30,at:(i,t)=>{const k=(t*.6)%1;if(k<.25)return null;const e=(k-.25)/.75;return{x:14+e*32,y:22-e*48-S(e*PI)*6,s:.5+e*.7,o:1-e*e,r:S(e*8)*.3}}}]};
E.emo_money={f(g,t){const k=(t*1.6)%1;g.save();for(const x of[-16,16]){g.save();g.translate(x,-10);g.scale(C(k*PI*2),1);g.font='bold 24px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1f9a3a';g.fillText('$',0,0);g.restore()}g.restore();
 const o=.5+.5*S(t*2);mouth(g,smile(24,8,14+o*6),'#7a1020');g.save();g.clip(smile(24,8,14+o*6));g.fillStyle='#3fd13a';g.fillRect(-24,14,48,20);g.restore();g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(24,8,14+o*6))},
 fx:[{n:4,parts:[{shp:shp().rect(-11,-6,22,12),col:'#5fd16a'},{shp:shp().circle(0,0,3.8),col:'#1f8a3a',noline:1},{shp:shp().rect(-9,-4,3,8),col:'#1f8a3a',noline:1},{shp:shp().rect(6,-4,3,8),col:'#1f8a3a',noline:1}],z:14,at:(i,t)=>{const k=loop(t,.55,i,4);return{x:[-36,36,-18,20][i]+S(t*2+i)*6,y:-36-k*36,s:.7+k*.3,o:S(k*PI),r:S(t*3+i)*.5}}}]};
E.emo_stars={f(g,t){for(const [x,p] of[[-16,0],[16,.5]]){const s=1+.25*S(t*7+p*6);const sh=STAR(12*s).path2d();g.save();g.translate(x,-12);g.rotate(S(t*3+p)*.25);g.fillStyle='#ffe94a';g.fill(sh);g.lineWidth=2;g.strokeStyle='#b06a00';g.stroke(sh);g.restore()}
 const o=.5+.5*S(t*2.2);mouth(g,smile(24,10,14+o*6),'#7a1020');g.save();g.clip(smile(24,10,14+o*6));g.fillStyle='#fff';g.fillRect(-24,10,48,9);g.restore();g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(24,10,14+o*6))},
 fx:[{n:5,parts:[{shp:SPARK(8),col:'#fff36a'}],z:(i)=>i%2?24:6,at:(i,t)=>{const k=loop(t,.7,i,5);const a=-PI/2+(i-2)*.55;return{x:C(a)*(48+k*14),y:-6+S(a)*(48+k*14),s:S(k*PI)*1.2,o:S(k*PI),r:k*3}}}]};
E.emo_sick={f(g,t){const w=pulse(t,2.4,1.1);arcEye(g,-16,-10+w*2,8,false);arcEye(g,16,-10+w*2,8,false);
 if(w>.25){oMouth(g,0,22,9+w*3,5+w*6,'#4a8a20');g.fillStyle='#7ac83a';g.beginPath();g.ellipse(0,26+w*2,6,4,0,0,7);g.fill()}else line(g,[[-18,22],[-9,16+S(t*6)*2],[0,22],[9,16-S(t*6)*2],[18,22]],4);
 g.fillStyle=`rgba(40,110,20,${.3+w*.3})`;g.beginPath();g.ellipse(-28,6,7+w*2,4+w,0,0,7);g.ellipse(28,6,7+w*2,4+w,0,0,7);g.fill()}};
E.emo_smirk={f(g,t){const k=.5+.5*S(t*1.4);line(g,[[-26,-24],[-8,-20]],4);line(g,[[8,-22-k*4],[26,-28-k*6]],4);
 g.fillStyle=K;g.beginPath();g.ellipse(-12+k*3,-10,7,4,0,0,7);g.ellipse(20+k*3,-12,7,4,0,0,7);g.fill();g.fillStyle='#ffc21a';g.fillRect(-20,-16,16,5+k);g.fillRect(12,-18,16,5+k);line(g,[[-14,22],[6,22-k*2],[22,12-k*6]],4)}};
E.emo_zip={f(g,t){const k=(t*.45)%1,z=k<.5?k/.5:1-(k-.5)/.5,x=-22+z*44;const b=blinkK(t,2.4);lidEye(g,-15,-12,5.5,8,b);lidEye(g,15,-12,5.5,8,b);
 g.fillStyle='#c9ccd6';g.fillRect(-24,14,48,8);g.strokeStyle=K;g.lineWidth=2;g.strokeRect(-24,14,48,8);for(let xx=-22;xx<24;xx+=5){g.beginPath();g.moveTo(xx,14);g.lineTo(xx,22);g.stroke()}
 if(x>-20){g.fillStyle='#7a1020';g.beginPath();g.ellipse((-24+x)/2,18,(x+24)/2,2.5+z*2,0,0,7);g.fill()}g.fillStyle='#8a90a0';g.fillRect(x-4,11,8,16);g.strokeRect(x-4,11,8,16)}};
E.emo_angel={f(g,t){const k=.5+.5*S(t*1.2);arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);blush(g,.3+k*.2);line(g,[[-16,16],[0,22+k*6],[16,16]],4)},
 fx:[{n:3,parts:[{shp:SPARK(6),col:'#fff7b0'}],z:12,at:(i,t)=>{const k=loop(t,.5,i,3);return{x:[-40,38,30][i],y:[-48,-52,-70][i],s:S(k*PI)*1.2,o:S(k*PI),r:k*2}}}]};
E.emo_scream={f(g,t){const k=pulse(t,2,1);g.save();g.beginPath();g.arc(0,0,45,0,7);g.clip();g.fillStyle='#5a6cff';g.globalAlpha=.2+k*.15;g.fillRect(-46,-46,92,40+k*14);g.restore();
 g.fillStyle='#fff';for(const x of[-15,15]){g.beginPath();g.ellipse(x,-12,8+k*2,11+k*3,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()}g.fillStyle=K;g.beginPath();g.arc(-15,-10,3-k,0,7);g.arc(15,-10,3-k,0,7);g.fill();
 oMouth(g,S(t*40)*k,24+k*2,10-k*2,16+k*6,'#3a0008')}};
E.emo_roll={f(g,t){const k=(t*.5)%1,a=k<.6?-PI/2+(k/.6)*PI*1.2:-PI/2+PI*1.2;const up=k<.6?1:1-(k-.6)/.4;
 g.fillStyle='#fff';for(const x of[-16,16]){g.beginPath();g.ellipse(x,-10,10,10,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()}
 g.fillStyle=K;g.beginPath();for(const x of[-16,16]){const px=x+C(a)*5.5*up,py=-10+S(a)*5.5*up;g.moveTo(px+4.5,py);g.arc(px,py,4.5,0,7)}g.fill();
 g.fillStyle='#ffc21a';g.fillRect(-27,-22,22,5*(1-up)+1);g.fillRect(5,-22,22,5*(1-up)+1);line(g,[[-14,22],[14,20-up*3]],4)}};
// ===== batch 13 =====
E.emo_upside={f(g,t){const k=.5+.5*S(t*1.5);g.save();g.rotate(PI);lidEye(g,-15,-10,5.5,8,blinkK(t));lidEye(g,15,-10,5.5,8,blinkK(t));line(g,[[-20,16-k*3],[-10,24],[10,24],[20,16-k*3]],4.5);g.restore()}};
E.emo_meh={f(g,t){const k=(t%4),x=k<2?-3:3;const sigh=pulse(t,4,.8);line(g,[[-26,-10+sigh*2],[-8,-10+sigh*2]],5);line(g,[[8,-10+sigh*2],[26,-10+sigh*2]],5);eye(g,-16+x,-4+sigh,4,4);eye(g,16+x,-4+sigh,4,4);
 if(sigh>.2)oMouth(g,6,22,6,2+sigh*3);else line(g,[[-16,22],[16,22]],4.5)}};
E.emo_sad={f(g,t){const k=.5+.5*S(t*.9);brows(g,-5-k*3,-24);lidEye(g,-15,-6+k*2,5.5,8-k*2,blinkK(t,3.6));lidEye(g,15,-6+k*2,5.5,8-k*2,blinkK(t,3.6));line(g,[[-18,28],[-8,20+k*2],[8,20+k*2],[18,28]],4.5)},
 fx:[{n:1,parts:[{shp:DROP(.7),col:'#5ec8ff'}],z:44,at:(i,t)=>{const k=(t*.45)%1;return{x:-15,y:4+k*30,s:.5+k*.5,o:k<.8?1:(1-k)*5}}}]};
E.emo_hot={f(g,t){const p=.5+.5*S(t*5);arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);
 const m=P();m.moveTo(-14,16);m.quadraticCurveTo(0,30+p*4,14,16);m.closePath();mouth(g,m,'#7a1020');g.fillStyle='#ff7aa0';const tg=P();tg.moveTo(-8,20);tg.lineTo(8,20);tg.lineTo(8,32+p*6);tg.quadraticCurveTo(0,40+p*6,-8,32+p*6);tg.closePath();g.fill(tg);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(tg)},
 fx:[{n:3,parts:[{shp:WAVE(30,4,2.6),col:'#ff9a3a'}],z:8,at:(i,t)=>{const k=loop(t,.6,i,3);return{x:[-24,0,24][i]+S(t*5+i)*3,y:-52-k*22,s:.8+k*.3,o:S(k*PI),r:S(t*4+i)*.12}}}]};
E.emo_plead={f(g,t){const w=.5+.5*S(t*2.2),q=S(t*9)*.6*w;for(const x of[-15,15]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,-6,11+w,13+w,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle='#4a2a10';g.beginPath();g.arc(x,-4+q,8+w,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+3,-8,3.2+w,0,7);g.arc(x-3,0,1.6,0,7);g.fill();
  g.fillStyle='rgba(120,200,255,.7)';g.beginPath();g.ellipse(x,6+w,8*w,2*w,0,0,7);g.fill()}
 line(g,[[-26,-26-w*3],[-8,-22]],4);line(g,[[26,-26-w*3],[8,-22]],4);line(g,[[-8,26],[0,22+q],[8,26]],4)}};
E.emo_yum={f(g,t){const a=t*3;arcEye(g,-16,-8);arcEye(g,16,-8);mouth(g,smile(22,10,12),'#7a1020');
 g.fillStyle='#ff7aa0';const x=C(a)*10,tg=P();tg.moveTo(x-6,16);tg.quadraticCurveTo(x+14,14+S(a)*3,x+12,28);tg.quadraticCurveTo(x+6,36,x-2,26);tg.closePath();g.fill(tg);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(tg);blush(g,.3)}};
E.emo_side={f(g,t){const k=t%4,s=k<1.6?1:k<2?1-(k-1.6)/.4*2:k<3.6?-1:-1+(k-3.6)/.4*2;for(const x of[-16,16]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,-8,11,7,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(x+6*s,-8,4.5,0,7);g.fill()}
 line(g,[[-26,-22+s*2],[-6,-20]],4);line(g,[[6,-20],[26,-18-s*2]],4);line(g,[[-10,22+s*2],[14,18-s*2]],4.5)}};
E.emo_mask={f(g,t){const c=pulse(t,2.6,.5);const b=c>.2?.15:blinkK(t);g.save();g.translate(0,-12);g.scale(1,1);arcEye(g,-16,0,8,false);arcEye(g,16,0,8,false);g.restore();
 g.save();g.translate(0,c*3);g.scale(1+c*.05,1-c*.06);const m=P();m.moveTo(-34,2);m.lineTo(34,2);m.quadraticCurveTo(32,34,0,38);m.quadraticCurveTo(-32,34,-34,2);m.closePath();g.fillStyle='#e8f4ff';g.fill(m);g.lineWidth=3;g.strokeStyle=K;g.stroke(m);
 line(g,[[-24,14],[24,14]],2,'#8ab4d6');line(g,[[-22,24],[22,24]],2,'#8ab4d6');g.restore();line(g,[[-34,4],[-44,-6]],3);line(g,[[34,4],[44,-6]],3);if(c>.1){brows(g,-4,-26)}},
 fx:[{n:3,parts:[{shp:PUFF(.5),col:'#ffffff'}],z:44,at:(i,t)=>{const k=(t%2.6);if(k<.2||k>1.1)return null;const e=(k-.2)/.9;return{x:(i-1)*10+e*(i-1)*14,y:40+e*14,s:.5+e,o:1-e}}}]};
E.emo_pirate={f(g,t){const k=pulse(t,2.4,1);const b=blinkK(t,3.5);lidEye(g,16,-8,5.5,8-k*3,b);line(g,[[-45,-6],[-16,-18],[44,-26]],4);const pt=P();pt.moveTo(-31,-17);pt.lineTo(-1,-19);pt.quadraticCurveTo(2,4,-15,8);pt.quadraticCurveTo(-32,4,-31,-17);pt.closePath();g.fillStyle=K;g.fill(pt);g.lineWidth=2;g.strokeStyle=K;g.stroke(pt);
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-22,-11,4,2.2,-.3,0,7);g.fill();line(g,[[6,-22-k*4],[26,-20-k*2]],4);
 const m=P();m.moveTo(-22,12);m.quadraticCurveTo(0,24+k*10,22,12-k*4);m.quadraticCurveTo(0,18,-22,12);mouth(g,m,'#7a1020');if(k>.2){g.save();g.clip(m);g.fillStyle='#ffe27a';g.fillRect(4,10,6,6);g.restore()}}};
// ===== batch 17 animals =====
E.emo_cat={f(g,t){const k=(t%3.2),slit=k>1.5&&k<2.4?Math.min(1,(k-1.5)/.2,(2.4-k)/.2):0,b=blinkK(t,3.2,.5);for(const x of[-16,16]){g.save();g.translate(x,-6);g.scale(1,b);g.fillStyle='#bfe85a';g.beginPath();g.ellipse(0,0,7,9,0,0,7);g.fill();g.lineWidth=2;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.ellipse(0,0,4.5-slit*3,8,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(2,-3,1.6,0,7);g.fill();g.restore()}
 const n=S(t*7)*.8;g.fillStyle='#ff7aa0';const p=P();p.moveTo(-6,5+n);p.lineTo(6,5+n);p.lineTo(0,12+n);p.closePath();g.fill(p);g.lineWidth=2;g.strokeStyle=K;g.stroke(p);
 const mw=pulse(t,3.2,.7);if(mw>.2){oMouth(g,0,20,5,3+mw*5)}else line(g,[[-10,18],[0,14],[10,18]],3.5);
 const w=S(t*4)*2;[[-1,0],[-1,6],[1,0],[1,6]].forEach(([s,d])=>line(g,[[s*14,8+d],[s*40,4+d*1.6+w*s]],2))}};
E.emo_frog={f(g,t){const k=t%1.6,c=k<.5?S(k/.5*PI):0;const m=P();m.moveTo(-32,6);m.quadraticCurveTo(0,40+c*10,32,6);m.quadraticCurveTo(0,22-c*6,-32,6);mouth(g,m,'#c0204a');
 if(c>.1){g.fillStyle='#ffd0e0';g.beginPath();g.ellipse(0,38+c*2,14*c,10*c,0,0,7);g.fill();g.lineWidth=2;g.strokeStyle=K;g.stroke()}},
 front2d(g,t){const b=blinkK(t,2.6);for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(s*22,-38,9,9*b,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(s*22+S(t)*2,-38,5,5*b,0,0,7);g.fill()}},
 update3d(o,t){const b=blinkK(t,2.6);o.traverse(m=>{if(m.isMesh&&m.geometry.parameters&&(m.geometry.parameters.radius===9||m.geometry.parameters.radius===5))m.scale.y=Math.max(.08,b)})}};
E.emo_pig={f(g,t){const sn=pulse(t,2,.3);const b=blinkK(t,3);lidEye(g,-16,-12,4.5,6,b);lidEye(g,16,-12,4.5,6,b);
 g.save();g.translate(0,10);g.scale(1+sn*.12,1-sn*.1);const s=P();s.ellipse(0,0,16,11,0,0,7);g.fillStyle='#ff7aa8';g.fill(s);g.lineWidth=3;g.strokeStyle=K;g.stroke(s);g.fillStyle=K;g.beginPath();g.ellipse(-5,0,2.5+sn,4,0,0,7);g.ellipse(5,0,2.5+sn,4,0,0,7);g.fill();g.restore();
 const sm=.5+.5*S(t*1.3);line(g,[[-8,30-sm*2],[0,30+sm*2],[8,30-sm*2]],3)}};
E.emo_bear={f(g,t){const y=pulse(t,3.5,1.2);lidEye(g,-16,-10,4.5,6,y>.3?.15:blinkK(t));lidEye(g,16,-10,4.5,6,y>.3?.15:blinkK(t));
 g.fillStyle='#e8c090';g.beginPath();g.ellipse(0,14+y*3,18,14+y*4,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,8,7,5,0,0,7);g.fill();
 if(y>.2)oMouth(g,0,24,6*y+1,7*y+1);else{line(g,[[0,12],[0,18]],3);line(g,[[-7,22],[0,18],[7,22]],3)}}};
E.emo_panda={f(g,t){const k=(t*.7)%1,chew=S(t*8)*.5+.5;g.fillStyle=K;for(const s of[-1,1]){g.beginPath();g.ellipse(s*17,-6,10,13,s*.5,0,7);g.fill()}
 const b=blinkK(t,2.8);g.fillStyle='#fff';g.beginPath();g.ellipse(-15,-8,3.5,3.5*b,0,0,7);g.ellipse(19,-8,3.5,3.5*b,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,12,6,4,0,0,7);g.fill();
 g.fillStyle='#4fbf3a';g.save();g.translate(4,24);g.rotate(-.3);g.fillRect(-14+chew*4,-2.5,26,5);g.strokeStyle=K;g.lineWidth=1.5;g.strokeRect(-14+chew*4,-2.5,26,5);g.restore();oMouth(g,0,23,6,2+chew*2)}};
E.emo_mouse={f(g,t){const b=blinkK(t,2.2),n=S(t*18)*1.5;lidEye(g,-15,-6,5.5,8,b);lidEye(g,15,-6,5.5,8,b);g.fillStyle='#ff6a9a';const p=P();p.moveTo(-6,9+n*.3);p.lineTo(6,9+n*.3);p.lineTo(0,16+n*.3);p.closePath();g.fill(p);g.lineWidth=2;g.strokeStyle=K;g.stroke(p);
 [[-1,0],[-1,6],[1,0],[1,6]].forEach(([s,d])=>line(g,[[s*12,12+d],[s*36,8+d*1.6+n*s]],2));const ch=pulse(t,1.4,.5);if(ch>.2){g.fillStyle='#fff';g.fillRect(-4,20,8,6+ch*2);g.strokeRect(-4,20,8,6+ch*2)}line(g,[[-6,24],[0,20],[6,24]],3)}};
E.emo_monkey={f(g,t){const h=pulse(t,1.6,.8);const m=P();m.moveTo(0,-30);m.bezierCurveTo(-34,-34,-40,-4,-26,6);m.bezierCurveTo(-44,40,44,40,26,6);m.bezierCurveTo(40,-4,34,-34,0,-30);g.fillStyle='#f0c090';g.fill(m);
 if(h>.3){arcEye(g,-12,-12,6);arcEye(g,12,-12,6)}else{lidEye(g,-12,-12,5,7,blinkK(t));lidEye(g,12,-12,5,7,blinkK(t))}g.fillStyle=K;g.beginPath();g.arc(-4,8,2,0,7);g.arc(4,8,2,0,7);g.fill();
 if(h>.2)grin(g,14,16,6+h*8);else line(g,[[-14,20],[0,26],[14,20]],3.5)}};
E.emo_chick={f(g,t){const k=(t%1.4),ch=k<.35?S(k/.35*PI):0,b=blinkK(t,2.5);lidEye(g,-15,-12,5.5,8,b);lidEye(g,15,-12,5.5,8,b);
 g.fillStyle='#ff9a1a';const u=P();u.moveTo(-10,0);u.lineTo(10,0);u.lineTo(0,8-ch*3);u.closePath();g.fill(u);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(u);const d=P();d.moveTo(-9,2+ch*4);d.lineTo(9,2+ch*4);d.lineTo(0,13+ch*4);d.closePath();g.fill(d);g.stroke(d);blush(g,.3+ch*.2)}};
E.emo_owl={f(g,t){const k=t%3,b=k>2.2&&k<2.5?A(k-2.35)/.15:1,lk=S(t*.9)*4;for(const s of[-1,1]){g.fillStyle='#fff3d0';g.beginPath();g.arc(s*17,-6,15,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();
  g.save();g.translate(s*17,-6);g.scale(1,s<0?b:(k>.8&&k<1.1?A(k-.95)/.15:1));g.fillStyle='#ffb800';g.beginPath();g.arc(lk,0,9,0,7);g.fill();g.fillStyle=K;g.beginPath();g.arc(lk,0,5,0,7);g.fill();g.restore()}
 const h=pulse(t,2,.4);const bk=P();bk.moveTo(-6,8);bk.lineTo(6,8);bk.lineTo(0,22-h*4);bk.closePath();g.fillStyle='#ff9a1a';g.fill(bk);g.lineWidth=2;g.strokeStyle=K;g.stroke(bk);if(h>.2){const l=P();l.moveTo(-5,14);l.lineTo(5,14);l.lineTo(0,22);l.closePath();g.fill(l);g.stroke(l)}}};
E.emo_fox={f(g,t){const m=P();m.moveTo(-40,0);m.quadraticCurveTo(-20,10,0,4);m.quadraticCurveTo(20,10,40,0);m.quadraticCurveTo(36,40,0,46);m.quadraticCurveTo(-36,40,-40,0);g.fillStyle='#fff3e6';g.fill(m);
 const k=t%4,sly=k>2;if(sly){g.fillStyle=K;g.beginPath();g.ellipse(-16,-12,6,3,0,0,7);g.ellipse(16,-12,6,3,0,0,7);g.fill();line(g,[[-24,-20],[-8,-16]],3);line(g,[[24,-20],[8,-16]],3)}else{arcEye(g,-16,-12,7);arcEye(g,16,-12,7)}
 g.fillStyle=K;g.beginPath();g.ellipse(0,14,6,4,0,0,7);g.fill();if(sly)line(g,[[-10,24],[0,26],[12,20]],3);else line(g,[[-6,26],[0,22],[6,26]],3)}};
// ===== batch 22 updates =====
E.emo_mind={back2d:null,extra3d:null,update3d:null,f(g,t){const k=pulse(t,1.8,1.2);for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.arc(s*16,0,10+k*2,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(s*16,1,4-k*1.5,0,7);g.fill()}
  oMouth(g,0,26,8+k*3,10+k*5);g.fillStyle='#5a2a0a';g.beginPath();g.ellipse(0,-38,26,7,0,0,7);g.fill()},
 fx:[{n:5,back:1,z:(i)=>i===2?2:-2,depth:7,parts:[{shp:FLAME(13,30),col:'#ff4a12'},{shp:shp().moveTo(0,-14).bez(6,-6,8,0,8,6).bez(8,14,-8,14,-8,6).bez(-8,0,-5,-6,0,-14),col:'#ffd23a'}],
  at:(i,t)=>{const x=[-24,-12,0,12,24][i],h=[.7,1,1.25,1,.7][i];const fl=.85+.15*S(t*13+i*2)+.1*S(t*21+i);return{x:x+S(t*9+i)*1.5,y:-42-14*h*fl,s:h*fl*.9,r:x*.015+S(t*7+i)*.08}}}]};
E.emo_nervous={f(g,t){const j=S(t*40)*.8;brows(g,-4,-24);eye(g,-15+j,-6,5,7);eye(g,15+j,-6,5,7);line(g,[[-18,22],[-12,18],[-6,22],[0,18],[6,22],[12,18],[18,22]],3.5)},
 fx:[{n:1,parts:[{shp:DROP(.9),col:'#5ec8ff'}],z:30,at:(i,t)=>{const k=(t*.6)%1;return{x:34,y:-34+k*30,s:.8,o:k<.8?1:(1-k)*5}}}]};
E.emo_sing={f(g,t){arcEye(g,-16,-8);arcEye(g,16,-8);const o=.5+.5*A(S(t*5));oMouth(g,0,20,10,4+10*o);blush(g,.4)},
 fx:[{n:3,get parts(){return NOTE(1.1)},z:20,at:(i,t)=>{const k=loop(t,.5,i,3);return{x:30+k*20+S(k*8+i)*4,y:-10-k*44,s:.6+k*.5,o:S(k*PI),r:S(k*6)*.25}}}]};
E.emo_lovebeat={f(g,t){const o=.5+.5*S(t*2);grin(g,24,12,10+o*6);blush(g,.2+o*.25)},
 fx:[{n:2,depth:7,parts:[{shp:HEART(1.15),col:'#ff1e3c'},{shp:shp().circle(-4,-3,2),col:'#ffffff',noline:1}],z:(i)=>44,at:(i,t)=>{const k=1+.22*Math.max(0,S(t*8))*(S(t*4)>0?1:.4);return{x:i?16:-16,y:-8,s:k}}}]};
E.emo_laughcry={f(g,t){const sh=S(t*30)*1.2,o=.5+.5*S(t*1.7);arcEye(g,-16,-8+sh,8+o*2);arcEye(g,16,-8+sh,8+o*2);grin(g,26,8+sh,16+o*6)},
 fx:[{n:4,parts:[{shp:DROP(1),col:'#5ec8ff'},{shp:shp().circle(-2,1,1.8),col:'#ffffff',noline:1}],z:36,at:(i,t)=>{const s=i%2?1:-1,k=loop(t,1,i>>1,2);return{x:s*(30+k*16),y:-6+k*14-S(k*PI)*10,s:.7+k*.4,o:1-k*k,r:s*(.3+k)}}}]};
E.emo_drool={f(g,t){const o=.5+.5*S(t*1.2);arcEye(g,-16,-6,8,false);arcEye(g,16,-6,8,false);oMouth(g,0,20,12+o*3,4+o*5);blush(g,.2)},
 fx:[{n:1,depth:6,parts:[{shp:DROP(1),col:'#8fd8ff'},{shp:shp().circle(-2,1,1.6),col:'#ffffff',noline:1}],z:40,at:(i,t)=>{const k=(t*.6)%1;return{x:10,y:27+k*18,s:.55+k*.45,o:k<.85?1:(1-k)/.15}}}]};
E.emo_think={f(g,t){const b=S(t*2)*3,k=(t%4);const lk=k<2?-3:3;line(g,[[-26,-24-b],[-8,-22]],4);line(g,[[8,-28+b],[26,-26]],4);eye(g,-15+lk,-8-A(b)*.5);eye(g,15+lk,-8-A(b)*.5);line(g,[[-12,18],[14,14+b*.6]],4)},
 fx:[{n:1,depth:9,parts:[{shp:shp().moveTo(-22,16).quad(-18,-2,-2,0).lineTo(12,-2).quad(18,0,12,6).lineTo(0,8).quad(-2,16,-10,20).lineTo(-22,16),col:'#ffb347'}],z:40,at:(i,t)=>({x:-4+S(t*1.5)*1.5,y:24+S(t*2)*2,r:S(t*2)*.08})}]};
for(const id in E){const e=DW.emoRaw[id],p=DW.byId[id];if(!e||!p)continue;const d=E[id];for(const k in d){if(d[k]===null)delete e[k];else Object.defineProperty(e,k,Object.getOwnPropertyDescriptor(d,k))}e.anim=true;p.anim=true;delete e.idle}
DW.EMX={line,smile,teeth,grin,oMouth,blinkK,lidEye,pulse,tongue,HEART,STAR,SPARK,DROP,PUFF,FLAME,ZED,NOTE,WAVE,loop};
// shushing removed
const sh=DW.parts.findIndex(p=>p.id==='emo_shush');if(sh>=0)DW.parts.splice(sh,1);
})();
