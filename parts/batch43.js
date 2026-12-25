// BATCH 43 — new emojis: own expressions + real 3D props (monocle, hat, disguise, bandage, thermometer…)
(function(){const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const {K,eye,arcEye,mouth,brows,blush}=DW.EMO;const {line,smile,grin,oMouth,blinkK,lidEye,pulse,DROP,SPARK,loop}=DW.EMX;
const shp=DW.shp,P=()=>new Path2D(),B=43,Y='#ffc21a',YL='#fff07a';
const add=e=>DW.addEmoji({batch:B,face:Y,light:YL,anim:true,...e});
const ph=(t,per)=>((t%per)+per)%per/per,ease=k=>k*k*(3-2*k);
const RING=(r,w)=>shp().circle(0,0,r).hole(shp().circle(0,0,r-w));
// 1 MONOCLE — one squinting eye, the other magnified behind a glinting monocle, brow lifts in judgement
add({id:'emo_monocle',name:'MONOCLE',bounds:[100,110],f(g,t){const k=ph(t,3),b=k<.2?ease(k/.2):k<.7?1:1-ease((k-.7)/.3);
 line(g,[[-26,-24],[-8,-24]],4.5);line(g,[[8,-26-b*6],[26,-28-b*8]],4.5);lidEye(g,-15,-8,5.5,8,.45);eye(g,16,-9,6.5+b,9.5+b*1.5);
 line(g,[[-12,20],[10,20-b*2]],4)},
 fx:[{n:1,depth:5,parts:[{shp:RING(14,3.2),col:'#e8b830'}],z:44,at:(i,t)=>({x:16,y:-9,r:S(t*2)*.05})},
  {n:1,depth:2,noline:1,parts:[{shp:shp().poly([[0,0],[1.5,0],[-14,46],[-15.5,46]]),col:'#c99a20'}],z:40,at:(i,t)=>({x:27,y:0,r:S(t*2)*.08})},
  {n:1,noline:1,depth:2,parts:[{shp:SPARK(6),col:'#ffffff'}],z:48,at:(i,t)=>{const k=ph(t,3);if(k<.35||k>.5)return null;const e=(k-.35)/.15;return{x:10,y:-16,s:S(e*PI)*1.2,r:e*2}}}]});
// 2 COWBOY — hat tips up and down, wink, wide grin. 2D: flat hat; 3D: a real hat (round brim + crown) sitting on the head
const tipK=t=>{const k=ph(t,2.6);return k>.35&&k<.65?S((k-.35)/.3*PI):0};
const HAT2=shp().moveTo(-56,0).bez(-48,10,48,10,56,0).bez(44,-4,30,-6,22,-6).lineTo(18,-30).bez(10,-36,4,-26,0,-28).bez(-4,-26,-10,-36,-18,-30).lineTo(-22,-6).bez(-30,-6,-44,-4,-56,0);
add({id:'emo_cowboy',name:'COWBOY',bounds:[118,118],f(g,t){const k=ph(t,2.6),w=k>.4&&k<.6;eye(g,-15,-2);if(w)arcEye(g,15,-2,7,false);else eye(g,15,-2);grin(g,24,12,12+(w?4:0))},
 front2d(g,t){const tp=tipK(t);g.save();g.translate(tp*4,-36-tp*8);g.rotate(-tp*.18);const p=HAT2.path2d();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.fillStyle='#a8682c';g.fill(p);
  g.fillStyle='#3a2210';g.fillRect(-20,-15,40,5);g.restore()},
 extra3d(T,G){const h=new T.Group();h.name='hat';const M=c=>DW.mat(T,c),O=DW.mat(T,K);
  const brim=new T.Mesh(new T.CylinderGeometry(58,56,4,40),M('#a8682c'));h.add(brim);const bo=new T.Mesh(new T.CylinderGeometry(60,58,2.6,40),O);bo.position.y=-.4;h.add(bo);
  const cr=new T.Mesh(new T.CylinderGeometry(21,26,30,32),M('#a8682c'));cr.position.y=16;cr.scale.z=.9;h.add(cr);
  const dent=new T.Mesh(new T.SphereGeometry(12,20,10),M('#8a5220'));dent.position.y=30;dent.scale.set(1,.25,.65);h.add(dent);
  const band=new T.Mesh(new T.CylinderGeometry(26.2,26.6,5,32),M('#3a2210'));band.position.y=4.5;band.scale.z=.9;h.add(band);
  h.position.set(0,47,0);h.rotation.x=.18;G.add(h)},
 update3d(o,t){const h=o.getObjectByName('hat');if(!h)return;const tp=tipK(t);h.position.set(tp*4,47+tp*8,0);h.rotation.z=tp*.18;h.rotation.x=.18-tp*.3}});
// 3 DISGUISE — thin black rim glasses (eyes visible through them), big fake nose and moustache; brows bounce, moustache wiggles
add({id:'emo_disguise',name:'DISGUISE',bounds:[100,96],f(g,t){const b=A(S(t*4)),lk=S(t*1.3)*2.5;brows(g,-2,-30-b*5);
 for(const s of[-1,1]){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(s*17,-8,10,0,7);g.fill();eye(g,s*17+lk,-8,4.5,6.5)}oMouth(g,0,32,6,3+b*2)},
 front2d(g){g.fillStyle=K;for(const s of[-1,1]){g.beginPath();g.moveTo(s*29,-10);g.lineTo(s*45,-13);g.lineTo(s*45,-10);g.lineTo(s*29,-7);g.fill()}},
 extra3d(T,G){for(const s of[-1,1]){const c=new T.CatmullRomCurve3([new T.Vector3(s*28.5,8,37),new T.Vector3(s*40,9,25),new T.Vector3(s*46.5,9,6),new T.Vector3(s*46.5,7,-10),new T.Vector3(s*44,1,-16)]);
  G.add(new T.Mesh(new T.TubeGeometry(c,24,1.4,8),DW.mat(T,K)))}},
 fx:[{n:2,depth:4,noline:1,parts:[{shp:RING(12,2.6),col:K}],z:44,at:i=>({x:i?17:-17,y:-8})},
  {n:1,depth:4,noline:1,parts:[{shp:shp().moveTo(-6,0).quad(0,-4,6,0).lineTo(6,2.4).quad(0,-1.6,-6,2.4),col:K}],z:44,at:()=>({x:0,y:-9})},
  {n:1,depth:12,parts:[{shp:shp().moveTo(-6,-14).bez(-4,-18,4,-18,6,-14).lineTo(9,4).bez(12,12,-12,12,-9,4),col:'#ffb0a0',puff:1.5}],z:50,at:(i,t)=>({x:0,y:6+S(t*4)*.6})},
  {n:1,depth:8,parts:[{shp:shp().moveTo(0,0).bez(-6,-5,-18,-6,-24,2).bez(-20,0,-16,6,-10,6).bez(-6,6,-2,4,0,2).bez(2,4,6,6,10,6).bez(16,6,20,0,24,2).bez(18,-6,6,-5,0,0),col:'#3a2210'}],z:48,at:(i,t)=>({x:0,y:22,sx:1+S(t*12)*.06,r:S(t*6)*.08})}]});
// 4 HEAD BANDAGE — wincing, eyes clench in throbbing pain; bandage with a red cross wraps the head (3D band)
add({id:'emo_bandage',name:'HEAD BANDAGE',bounds:[100,104],f(g,t){const th=pulse(t,1.2,.4);brows(g,-6-th*3,-14);
 if(th>.4){line(g,[[-22,-2],[-12,2],[-22,6]],4);line(g,[[22,-2],[12,2],[22,6]],4)}else{lidEye(g,-15,2,5,6,.7);lidEye(g,15,2,5,6,.7)}
 const m=P();m.moveTo(-14,26);m.quadraticCurveTo(0,16-th*4,14,26);g.lineWidth=4;g.strokeStyle=K;g.stroke(m)},
 front2d(g){const p=shp().moveTo(-47,-32).bez(-30,-44,30,-44,47,-32).lineTo(44,-20).bez(28,-31,-28,-31,-44,-20).path2d();g.save();g.beginPath();g.arc(0,0,47.5,0,7);g.clip();g.fillStyle='#f4f0e6';g.fill(p);g.lineWidth=3;g.strokeStyle=K;g.stroke(p);g.restore()},
 extra3d(T,G){const b=new T.Group();b.name='band';const m=new T.Mesh(new T.CylinderGeometry(36.5,45.5,15,48,1,true),DW.mat(T,'#f4f0e6'));m.material.side=T.DoubleSide;b.add(m);
  for(const y of[-7.5,7.5]){const r=y>0?36.5:45.5;const e=new T.Mesh(new T.TorusGeometry(r,1.1,8,48),DW.mat(T,K));e.rotation.x=PI/2;e.position.y=y;b.add(e)}
  b.position.y=26;b.rotation.x=.08;G.add(b)},
 fx:[
  {n:1,depth:9,parts:[{shp:shp().poly([[-11,-7],[11,-7],[11,7],[-11,7]]),col:'#ffffff'},{shp:shp().poly([[-2,-5],[2,-5],[2,-2],[5,-2],[5,2],[2,2],[2,5],[-2,5],[-2,2],[-5,2],[-5,-2],[-2,-2]]),col:'#ff2a2a'}],z:38,at:(i,t)=>({x:-18,y:-28,r:-.25,s:1+pulse(t,1.2,.4)*.12})}]});
// 5 THERMOMETER — feverish droopy eyes, sweat, thermometer bobs in the mouth while its red line climbs
add({id:'emo_thermo',name:'FEVER',face:'#ffa84a',light:'#ffd88a',bounds:[118,96],f(g,t){const d=.5+.5*S(t*1.5);brows(g,5,-24);lidEye(g,-15,-6,5,6.5,.45+d*.15);lidEye(g,15,-6,5,6.5,.45+d*.15);blush(g,.5+d*.2);
 oMouth(g,0,20,7,5.5)},
 front2d(g,t){const r=.55+S(t*1.5)*.08,lv=.15+.85*ph(t,3);g.save();g.translate(1,21);g.rotate(r);const p=new Path2D();p.moveTo(0,-3);p.lineTo(40,-3);p.bezierCurveTo(44,-3,44,3,40,3);p.lineTo(0,3);p.closePath();
  g.lineWidth=DW.OUT*1.6;g.strokeStyle=K;g.stroke(p);g.fillStyle='#eef8ff';g.fill(p);g.fillStyle='#ff2a2a';g.fillRect(0,-1.5,38*lv,3);g.restore()},
 extra3d(T,G){const th=new T.Group();th.name='thermo';const gm=DW.mat(T,'#dff2ff').clone();gm.transparent=true;gm.opacity=.4;gm.depthWrite=false;const glass=new T.Mesh(new T.CylinderGeometry(2.8,2.8,40,16),gm);glass.renderOrder=2;glass.position.y=20;th.add(glass);
  const cap=new T.Mesh(new T.SphereGeometry(2.6,14,10),DW.mat(T,'#eef8ff'));cap.position.y=40;th.add(cap);const bulb=new T.Mesh(new T.SphereGeometry(3.4,14,10),DW.mat(T,'#ff2a2a'));th.add(bulb);
  const red=new T.Mesh(new T.CylinderGeometry(1.8,1.8,1,12),DW.mat(T,'#ff2a2a'));red.name='red';th.add(red);th.position.set(1,-21,38);G.add(th)},
 update3d(o,t){const th=o.getObjectByName('thermo');if(!th)return;th.rotation.set(PI/2-.5+S(t*1.5)*.06,0,-.25);const L=1+37*(.15+.85*ph(t,3));const r=th.getObjectByName('red');r.scale.y=L;r.position.y=L/2},
 fx:[
  {n:1,parts:[{shp:DROP(1),col:'#5ec8ff'}],z:34,at:(i,t)=>{const k=ph(t,1.8);return{x:-34,y:-24+k*20,s:.7,o:1-k}}}]});
// 6 WEARY — brows knit, eyes screwed shut, mouth trembles in a wail
add({id:'emo_weary',name:'WEARY',f(g,t){const w=S(t*16)*1.5,k=ph(t,2.4),sob=k<.4?S(k/.4*PI):0;brows(g,-7,-22);
 line(g,[[-24,-8],[-12,-4],[-24,0]],4);line(g,[[24,-8],[12,-4],[24,0]],4);
 const m=P();m.moveTo(-16,30);m.bezierCurveTo(-14,12-sob*6,14,12-sob*6,16,30);m.quadraticCurveTo(0,26+w,-16,30);mouth(g,m,'#7a1020')}});
// 7 SHAKING — the whole face vibrates hard, eyes rattle, motion lines on both sides (3D)
add({id:'emo_shake',name:'SHAKING',bounds:[124,96],f(g,t){const x=S(t*60)*4;g.translate(x,0);oMouth(g,0,20,9,6+A(S(t*30))*2);
 g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.arc(s*15,-8,8,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(s*15+S(t*45)*3,-8,3.5,0,7);g.fill();g.fillStyle='#fff'}},
 fx:[{n:4,noline:0,depth:3,parts:[{shp:shp().moveTo(0,-11).bez(-6,-4,-6,4,0,11).bez(-3,4,-3,-4,0,-11),col:K}],z:20,at:(i,t)=>{const s=i<2?-1:1,j=i%2;return{x:s*(54+j*8)+S(t*60)*2,y:0,s:(1-j*.3)*(.8+.2*S(t*30)),o:.9}}}]});
// 8 UNAMUSED — half-lidded side-eye that slowly rolls, flat sigh mouth
add({id:'emo_unamused',name:'UNAMUSED',f(g,t){const k=ph(t,4),roll=k>.5&&k<.8?S((k-.5)/.3*PI):0;const lx=8-roll*10,ly=-roll*6;
 for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(s*16,-8,10,6,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(s*16+lx*.6,-8+ly*.5+1,3.5,0,7);g.fill();
  g.fillStyle=Y;g.fillRect(s*16-11,-16,22,8-roll*2);line(g,[[s*16-11,-8-roll*2+1],[s*16+11,-8-roll*2+1]],3)}
 line(g,[[-12,20],[12,20+S(t*2)*1.5]],4)}});
// 9 HOLDING BACK TEARS — eyes well up, lip quivers, a tear finally escapes (3D)
add({id:'emo_holdtears',name:'HOLDING BACK TEARS',f(g,t){const k=ph(t,3.6),q=S(t*18)*1.2;brows(g,-5,-24);
 for(const s of[-1,1]){eye(g,s*15,-8,6+k*1.5,8+k*1.5);g.fillStyle='rgba(94,200,255,'+(.3+k*.5)+')';g.beginPath();g.ellipse(s*15,-2+k,7+k*2,3+k*3,0,0,PI);g.fill()}
 const m=P();m.moveTo(-14,24);m.quadraticCurveTo(-6,18+q,0,22);m.quadraticCurveTo(6,18-q,14,24);g.lineWidth=4;g.strokeStyle=K;g.stroke(m)},
 fx:[{n:1,parts:[{shp:DROP(.9),col:'#5ec8ff'}],z:40,at:(i,t)=>{const k=ph(t,3.6);if(k<.75)return null;const e=(k-.75)/.25;return{x:-20,y:2+e*30,s:.8,o:1-e*e}}}]});
// 10 SMILING WITH TEAR — warm smile, cheeks glow, one tear rolls down
add({id:'emo_smiletear',name:'SMILING WITH TEAR',f(g,t){const k=ph(t,3.2),sq=k<.2?S(k/.2*PI):0;arcEye(g,-16,-6+sq,8,false);arcEye(g,16,-6+sq,8,false);blush(g,.35+sq*.25);
 const m=smile(20,12,10+sq*3);mouth(g,m,'#7a1020')},
 fx:[{n:1,parts:[{shp:DROP(.85),col:'#5ec8ff'}],z:40,at:(i,t)=>{const k=ph(t,3.2);const e=cl((k-.15)/.7);if(k<.15)return null;return{x:23+S(e*4)*1.5,y:-2+e*34,s:.85,o:e>.85?(1-e)/.15:1}}}]});
})();
