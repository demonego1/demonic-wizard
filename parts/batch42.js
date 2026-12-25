// BATCH 42 — new emojis: own expressions + real 3D extras (hands, nose, drips, steam…)
(function(){const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const {K,eye,arcEye,mouth,brows,blush}=DW.EMO;const {line,smile,grin,oMouth,blinkK,lidEye,pulse,tongue,DROP,PUFF,SPARK,loop}=DW.EMX;
const shp=DW.shp,P=()=>new Path2D(),B=42,Y='#ffc21a',YL='#fff07a',SKIN='#ffc21a',HAND='#ffb020';
const add=e=>DW.addEmoji({batch:B,face:Y,light:YL,anim:true,...e});
const ph=(t,per)=>((t%per)+per)%per/per; // 0..1 phase
const ease=k=>k*k*(3-2*k);
// a mitten hand (palm + thumb), centred, fingers up
const MIT=(k=1)=>shp().moveTo(-9*k,12*k).lineTo(-10*k,-6*k).bez(-10*k,-16*k,10*k,-16*k,10*k,-6*k).lineTo(9*k,12*k).bez(9*k,16*k,-9*k,16*k,-9*k,12*k);
const THUMB=(k=1,s=1)=>shp().moveTo(s*8*k,4*k).bez(s*16*k,0,s*19*k,-6*k,s*15*k,-9*k).bez(s*12*k,-11*k,s*9*k,-6*k,s*7*k,-3*k);
// open hand with 4 fingers (spread q 0..1)
const HANDO=(q=0)=>{const o=shp().moveTo(-11,14).lineTo(-12,0);const F=[-9,-3,3,9];F.forEach((x,i)=>{const a=(i-1.5)*.12*(1+q*2.2),L=i==0||i==3?13:16;const tx=x+S(a)*L,ty=-2-C(a)*L;o.lineTo(x-2.6+S(a)*3,-2).lineTo(tx-2.6,ty).bez(tx-2.6,ty-4,tx+2.6,ty-4,tx+2.6,ty).lineTo(x+2.6+S(a)*3,-2)});return o.lineTo(12,0).lineTo(11,14).bez(11,18,-11,18,-11,14)};
const L1=(s,col=HAND,ex={})=>[{shp:s,col,...ex}];
// 1 YAWNING — eyes squeeze, mouth stretches to a huge O, hand pats the mouth, a tear at the peak
const yk=t=>{const k=ph(t,3.6);return k<.25?ease(k/.25):k<.6?1:k<.8?1-ease((k-.6)/.2):0};
add({id:'emo_yawn',name:'YAWNING',f(g,t){const y=yk(t);brows(g,-2-y*4,-24+y*2);
 if(y>.35){arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false)}else{lidEye(g,-16,-8,5,7,1-y*2.2);lidEye(g,16,-8,5,7,1-y*2.2)}
 oMouth(g,0,20+y*3,6+y*12,3+y*17);if(y>.2){g.fillStyle='#ff5a7a';g.beginPath();g.ellipse(0,22+y*14,5+y*7,2+y*4,0,0,7);g.fill()}
 if(y>.8){const q=(y-.8)/.2;g.fillStyle='#5ec8ff';g.globalAlpha=q;g.beginPath();g.ellipse(-27,-4+q*6,3,4.5,0,0,7);g.fill();g.globalAlpha=1}},
 fx:[{n:1,depth:8,parts:[{shp:MIT(1.05),col:HAND},{shp:THUMB(1.05,-1),col:HAND}],z:42,at:(i,t)=>{const y=yk(t),k=ph(t,3.6);if(y<.55)return null;const pat=k>.3&&k<.6?S((k-.3)*40)*2.5:0;return{x:20-y*4,y:26+pat,s:.95,r:-.35,o:cl((y-.55)/.2)}}}]});
// 2 RELIEVED — closed calm eyes, brows lift, sighs out a breath cloud
add({id:'emo_relief',name:'RELIEVED',f(g,t){const k=ph(t,3.2),s=k<.3?S(k/.3*PI):0;brows(g,4+s*3,-26-s*3);arcEye(g,-16,-6,8,false);arcEye(g,16,-6,8,false);blush(g,.25+s*.2);
 if(s>.3)oMouth(g,4,18,4+s*2,4+s*3);else{const m=smile(18,12,6+.5*S(t*2));mouth(g,m,'#7a1020')}},
 fx:[{n:3,parts:[{shp:PUFF(.75),col:'#e8f6ff'}],z:34,at:(i,t)=>{const k=ph(t,3.2);const e=(k-.08-i*.05)/.6;if(e<0||e>1)return null;return{x:16+e*38,y:20-e*10+S(e*8+i)*2,s:.4+e*.8-i*.08,o:1-e}}}]});
// 3 HUGGING — two hands squeeze in, eyes happy, cheeks glow
add({id:'emo_hug',name:'HUGGING',bounds:[112,96],f(g,t){const q=.5+.5*S(t*3);arcEye(g,-16,-10,8);arcEye(g,16,-10,8);blush(g,.3+q*.35);grin(g,20,6,10+q*4)},
 fx:[{n:2,depth:9,parts:[{shp:HANDO(0),col:HAND}],z:40,at:(i,t)=>{const q=.5+.5*S(t*3),s=i?1:-1;return{x:s*(34-q*8),y:30-q*2,r:s*(.5-q*.25),s:.95}}}]});
// 4 SALUTING — hand snaps to the brow, chin up, firm mouth
const sk=t=>{const k=ph(t,3);return k<.12?ease(k/.12):k<.8?1:1-ease((k-.8)/.2)};
add({id:'emo_salute',name:'SALUTING',bounds:[110,100],f(g,t){const s=sk(t);brows(g,-3*s,-25);eye(g,-15,-8);eye(g,15,-8);
 line(g,[[-12,18-s*2],[12,18-s*2]],4);if(s>.9&&ph(t,3)<.2)line(g,[[-12,18],[-14,15]],3)},
 fx:[{n:1,depth:8,parts:[{shp:HANDO(0),col:HAND}],z:44,at:(i,t)=>{const s=sk(t);return{x:-40+s*8,y:30-s*58,r:-.2+s*1.45+(s>.95?S(t*30)*.02:0),s:.95}}}]});
// 5 MELTING — calm, resigned smile while the bottom of the head melts into a spreading puddle that merges with it;
// features slowly slide down, two drips run down the sides. Puddle + drips are real 3D pieces.
const mk=t=>{const k=ph(t,5);return k<.8?ease(k/.8):1-ease((k-.8)/.2)};
const DRIP=(w,h)=>shp().moveTo(-w,0).lineTo(-w*.8,h*.7).bez(-w*.9,h*1.05,w*.9,h*1.05,w*.8,h*.7).lineTo(w,0).bez(w*.4,-3,-w*.4,-3,-w,0);
const pool=(m,g)=>{const w=40+m*22,y=42-m*4,h=9+m*3;const p=new Path2D();p.moveTo(-w,y);p.bezierCurveTo(-w,y-h,-w*.55,y-h*1.4,-w*.3,y-h*1.6);p.lineTo(w*.3,y-h*1.6);
 p.bezierCurveTo(w*.55,y-h*1.4,w,y-h,w,y);p.bezierCurveTo(w,y+h*.9,w*.4,y+h,0,y+h);p.bezierCurveTo(-w*.4,y+h,-w,y+h*.9,-w,y);return p};
add({id:'emo_melt',name:'MELTING',bounds:[124,110],f(g,t){const m=mk(t);g.translate(0,m*8);
 arcEye(g,-15,-6,7,false);arcEye(g,15,-6+m*2,7,false);
 const p=P();p.moveTo(-18,12);p.bezierCurveTo(-8,22,8,20+m*3,18,9+m*4);g.lineWidth=4;g.lineCap='round';g.strokeStyle=K;g.stroke(p);},
 front2d(g,t){const m=mk(t),p=pool(m);g.save();const out=new Path2D();out.rect(-200,-200,400,400);out.arc(0,0,44,0,7);g.clip(out,'evenodd');g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.restore();
  g.fillStyle=Y;g.fill(p);
  for(const k of[-1,1]){const L=6+m*20+S(t*2+k)*1.5,x=k*42,y=8+m*6;const d=new Path2D();d.moveTo(x-4*k,y-6);d.lineTo(x-3.5*k,y+L);d.bezierCurveTo(x-4*k,y+L+5,x+3*k,y+L+5,x+2.5*k,y+L);d.lineTo(x+3*k,y-10);
   g.save();g.clip(out,'evenodd');g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(d);g.restore();g.fillStyle=Y;g.fill(d)}},
 extra3d(T,G){const q=new T.Group();q.name='pool';const a=new T.Mesh(new T.SphereGeometry(1,36,18),DW.mat(T,Y));q.add(a);const b=new T.Mesh(new T.SphereGeometry(1,36,18),DW.mat(T,K));b.scale.set(1.035,.9,1.035);b.position.y=-.14;q.add(b);G.add(q);
  for(const k of[-1,1]){const d=new T.Group();d.name='drip'+k;const c=new T.Mesh(new T.CylinderGeometry(3,3,1,16),DW.mat(T,Y));c.position.y=-.5;c.name='c';d.add(c);const e=new T.Mesh(new T.SphereGeometry(3.4,16,10),DW.mat(T,Y));e.name='e';d.add(e);G.add(d)}},
 update3d(o,t){const q=o.getObjectByName('pool');if(!q)return;const m=mk(t);q.position.set(0,-40+m*3,4);q.scale.set(40+m*22,8+m*2,30+m*14);
  for(const k of[-1,1]){const d=o.getObjectByName('drip'+k);const L=6+m*20+S(t*2+k)*1.5;d.position.set(k*41,-(8+m*6),14);d.getObjectByName('c').scale.y=L;d.getObjectByName('c').position.y=-L/2;d.getObjectByName('e').position.y=-L}},
 fx:[{n:1,depth:6,parts:[{shp:DROP(1.25),col:'#5ec8ff'}],z:34,at:(i,t)=>{const m=mk(t);return{x:-29,y:-22+m*12,s:1,r:.15}}}]});
// 6 PEEKING — hands over the eyes, fingers open to peek and close again
const pk=t=>{const k=ph(t,3.4);return k<.2?ease(k/.2):k<.65?1:k<.85?1-ease((k-.65)/.2):0};
add({id:'emo_peek',name:'PEEKING',bounds:[104,96],f(g,t){const q=pk(t),lk=S(t*4)*3*q;eye(g,-15+lk,-8);eye(g,15+lk,-8);oMouth(g,0,20,6+q*3,5+q*4)},
 fx:[{n:2,depth:8,parts:[{shp:HANDO(0),col:HAND}],z:42,at:(i,t)=>{const q=pk(t),s=i?1:-1;return{x:s*(14+q*5),y:-4,r:s*(.15+q*.25),sx:1-q*.2,s:1.05}}}]});
// 7 RAISED EYEBROW — one brow climbs, the other eye squints, mouth slides to the side
add({id:'emo_brow',name:'RAISED EYEBROW',f(g,t){const k=ph(t,2.8),b=k<.15?ease(k/.15):k<.7?1:1-ease((k-.7)/.3);
 line(g,[[-26,-24],[-8,-22]],4.5);g.strokeStyle=K;line(g,[[8,-24-b*10],[17,-30-b*12],[26,-26-b*8]],4.5);
 lidEye(g,-15,-8,5.5,8,.55);eye(g,15,-8-b*2,5.5,8+b*2);line(g,[[-14+b*6,18],[14+b*6,16-b*3]],4)}});
// 8 SNEEZING — ah… ah… (eyes squeeze, mouth opens) then CHOO: head jerk, droplets fly, tissue pops
const sn=t=>ph(t,3.4);
add({id:'emo_sneeze',name:'SNEEZING',bounds:[120,100],f(g,t){const k=sn(t);const up=k<.55?ease(k/.55):0,hit=k>=.55&&k<.75?1-(k-.55)/.2:0;
 g.translate(hit*-4,up*-3+hit*5);brows(g,-4+up*-4,-24);
 if(up>.5||hit){arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false)}else{lidEye(g,-16,-8,5,7,1-up*1.5);lidEye(g,16,-8,5,7,1-up*1.5)}
 if(hit)line(g,[[-14,18],[0,14],[14,18]],4);else oMouth(g,0,20,4+up*6,3+up*8);
 g.fillStyle='rgba(255,90,120,.45)';g.beginPath();g.ellipse(0,2,6,4,0,0,7);g.fill()},
 fx:[{n:7,noline:1,parts:[{shp:shp().circle(0,0,2.6),col:'#8fd8ff'}],z:36,at:(i,t)=>{const k=sn(t);if(k<.55||k>.85)return null;const e=(k-.55)/.3,a=-.6+i*.2;return{x:C(a)*(10+e*60),y:14+S(a)*(10+e*50)+e*e*10,s:1-e*.4,o:1-e}}},
  {n:1,depth:4,parts:[{shp:shp().poly([[-12,-10],[12,-12],[14,10],[-10,12]]),col:'#ffffff'}],z:44,at:(i,t)=>{const k=sn(t);if(k<.7)return null;const e=cl((k-.7)/.1);return{x:-30,y:22,s:e,r:-.3+S(t*6)*.05,o:k>.95?(1-k)/.05:1}}}]});
// 9 LYING — guilty side glance, crooked smile, nose grows step by step (real 3D nose)
const lie=t=>{const k=ph(t,4.2);return k<.75?Math.floor(k/.25+1)/3*ease(cl((k%.25)/.08)):1-ease((k-.75)/.25)};
add({id:'emo_liar',name:'LYING',bounds:[120,96],f(g,t){const n=ph(t,4.2);const lk=n<.75?5:2;eye(g,-15+lk,-8);eye(g,15+lk,-8);line(g,[[-26,-22],[-8,-26]],4);line(g,[[8,-26],[26,-22]],4);
 const m=P();m.moveTo(-14,18);m.quadraticCurveTo(4,28,16,14);g.lineWidth=4;g.strokeStyle=K;g.stroke(m);if(n<.75)DW.EMO.blush(g,.25)},
 front2d(g,t){const L=lie(t);const p=shp().moveTo(0,-5).lineTo(30*(.25+L*1.3),-3.5).bez(30*(.25+L*1.3)+5,-3.5,30*(.25+L*1.3)+5,3.5,30*(.25+L*1.3),3.5).lineTo(0,5).path2d();
  g.save();g.translate(2,4);g.lineWidth=DW.OUT*1.6;g.strokeStyle=K;g.stroke(p);g.fillStyle='#ffb347';g.fill(p);g.restore()},
 extra3d(T,G){const n=new T.Group();n.name='nose';const m=new T.Mesh(new T.CylinderGeometry(3.6,5,1,20),DW.mat(T,'#ffb347'));m.rotation.x=PI/2;m.position.z=.5;n.add(m);
  const tip=new T.Mesh(new T.SphereGeometry(3.6,16,12),DW.mat(T,'#ffb347'));tip.name='tip';G.add(tip);n.position.set(2,-4,42);G.add(n)},
 update3d(o,t){const n=o.getObjectByName('nose'),tp=o.getObjectByName('tip');if(!n)return;const len=4+lie(t)*44;n.scale.z=len;tp.position.set(2,-4,42+len)}});
// 10 TRIUMPH — proud frown, nostrils flare, steam puffs blast out both sides
add({id:'emo_triumph',name:'TRIUMPH',bounds:[124,96],f(g,t){const k=ph(t,1.6),b=k<.25?S(k/.25*PI):0;brows(g,6+b*2,-22);
 arcEye(g,-16,-6,8,false);arcEye(g,16,-6,8,false);g.fillStyle=K;g.beginPath();g.ellipse(-5,6,2+b,2.5+b,0,0,7);g.ellipse(5,6,2+b,2.5+b,0,0,7);g.fill();
 const m=P();m.moveTo(-16,26);m.quadraticCurveTo(0,16-b*3,16,26);g.lineWidth=4;g.strokeStyle=K;g.stroke(m)},
 fx:[{n:4,parts:[{shp:PUFF(.7),col:'#f4f4f4'}],z:30,at:(i,t)=>{const s=i%2?1:-1,e=ph(t-(i>>1)*.25,1.6)/.7;if(e>1)return null;return{x:s*(10+e*42),y:10+e*6,s:.35+e*.8,o:1-e*e}}}]});
})();
