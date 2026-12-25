// BATCH 22 — animated face emojis (the face moves in 2D and on the 3D sphere)
(function(){const {addEmoji,EMO}=DW;const {K,eye,arcEye,mouth,brows,blush}=EMO;const B=22;const Y='#ffc21a',YL='#fff07a',S=Math.sin,PI=Math.PI;const P=()=>new Path2D();
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};
const line=(g,pts,w=4,c=K)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const heart=(g,x,y,k,col)=>{const p=P();p.moveTo(x,y+9*k);p.bezierCurveTo(x-14*k,y,x-9*k,y-12*k,x,y-5*k);p.bezierCurveTo(x+9*k,y-12*k,x+14*k,y,x,y+9*k);g.fillStyle=col;g.fill(p);g.lineWidth=2;g.strokeStyle=K;g.stroke(p)};
const blinkEye=(g,x,y,t,ph=0)=>{const k=(t+ph)%3;const c=k<.12?Math.abs(k-.06)/.06:1;if(c<.25){line(g,[[x-6,y],[x+6,y]],4)}else{g.save();g.translate(x,y);g.scale(1,c);eye(g,0,0);g.restore()}};
addEmoji({id:'emo_blink',batch:B,name:'BLINKING',anim:true,face:Y,light:YL,f(g,t){blinkEye(g,-15,-8,t);blinkEye(g,15,-8,t);mouth(g,smile(22,10,12),'#7a1020')}});
addEmoji({id:'emo_lovebeat',batch:B,name:'HEART EYES BEAT',anim:true,face:Y,light:YL,f(g,t){const k=1+.22*Math.max(0,S(t*8))*(S(t*4)>0?1:.4);heart(g,-16,-8,1.15*k,'#ff1e3c');heart(g,16,-8,1.15*k,'#ff1e3c');mouth(g,smile(24,12,14),'#7a1020')}});
addEmoji({id:'emo_laughcry',batch:B,name:'CRY LAUGHING',anim:true,face:Y,light:YL,f(g,t){const sh=S(t*30)*1.2;g.translate(0,sh);arcEye(g,-16,-8);arcEye(g,16,-8);
 const m=P();m.moveTo(-28,8);m.quadraticCurveTo(0,52,28,8);m.closePath();mouth(g,m,'#7a1020');g.fillStyle='#fff';g.fillRect(-22,9,44,6);
 for(const s of[-1,1]){const k=(t*1.2+(s>0?.5:0))%1;g.fillStyle='#5ec8ff';g.globalAlpha=1-k;g.beginPath();g.ellipse(s*(30+k*8),-4+k*26,4.5,7,0,0,7);g.fill();g.globalAlpha=1}}});
addEmoji({id:'emo_drool',batch:B,name:'DROOLING',anim:true,face:Y,light:YL,f(g,t){arcEye(g,-16,-6,8,false);arcEye(g,16,-6,8,false);mouth(g,smile(20,12,8),'#7a1020');
 const k=(t*.7)%1;g.fillStyle='#8fd8ff';g.beginPath();g.ellipse(12,22+k*16,3.5,4+k*6,0,0,7);g.fill();g.lineWidth=1.5;g.strokeStyle='#2a8acc';g.stroke()}});
// mind blown: real 3D blast puffs above an opened head (not painted on the texture)
const BL=[[-26,-44,14],[0,-54,19],[26,-44,14],[-14,-70,11],[14,-72,12],[0,-86,9]];
const blastK=t=>{const k=(t*.8)%1;return k<.18?k/.18:1-.25*((k-.18)/.82)};
addEmoji({id:'emo_mind',batch:B,name:'MIND BLOWN',anim:true,face:Y,light:YL,bounds:[110,150],
 back2d(g,t){const k=blastK(t),w=S(t*9)*.06;BL.forEach(([x,y,r],i)=>{const rr=r*(.55+.45*k)*(1+w*(i%2?1:-1));g.fillStyle='#ff6a1a';g.beginPath();g.arc(x*(.7+.3*k),-30+(y+30)*k,rr,0,7);g.fill();g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke()});
  BL.forEach(([x,y,r])=>{g.fillStyle='#ffd23a';g.beginPath();g.arc(x*(.7+.3*k),-30+(y+30)*k,r*(.55+.45*k)*.55,0,7);g.fill()})},
 f(g,t){g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.arc(s*16,0,10,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(s*16,1,4,0,7);g.fill();g.fillStyle='#fff'}
  const o=1+.15*S(t*6);const m=P();m.ellipse(0,26,9*o,11*o,0,0,7);mouth(g,m,'#7a1020');
  g.fillStyle='#8a5a1a';g.beginPath();g.ellipse(0,-40,22,5,0,0,7);g.fill()},
 extra3d(T,G,R){const grp=new T.Group();grp.name='blast';BL.forEach(([x,y,r],i)=>{const o=new T.Mesh(new T.SphereGeometry(r,20,14),DW.mat(T,'#ff6a1a'));o.position.set(x,-y,-4+(i%2)*6);grp.add(o);
  const c=new T.Mesh(new T.SphereGeometry(r*.6,16,12),DW.mat(T,'#ffd23a',{emissive:'#ffb000',emissiveIntensity:.3}));c.position.set(x,-y,-4+(i%2)*6+r*.55);grp.add(c)});G.add(grp)},
 update3d(o,t){const g=o.getObjectByName('blast');if(!g)return;const k=blastK(t);g.position.y=-30*(1-k);g.scale.setScalar(.55+.45*k);g.children.forEach((m,i)=>m.scale.setScalar(1+S(t*9+i)*.06))}});
addEmoji({id:'emo_shush',batch:B,name:'SHUSHING',anim:true,face:Y,light:YL,f(g,t){eye(g,-15,-8);blinkEye(g,15,-8,t,1.3);line(g,[[-8,22],[8,22]],4);
 g.save();g.translate(0,S(t*3)*2);g.fillStyle='#ffb347';const p=P();p.roundRect(-5,4,10,34,5);g.fill(p);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(p);g.restore()}});
addEmoji({id:'emo_think',batch:B,name:'THINKING',anim:true,face:Y,light:YL,f(g,t){const b=S(t*2)*3;line(g,[[-26,-24-b],[-8,-22]],4);line(g,[[8,-28+b],[26,-26]],4);eye(g,-15,-8);eye(g,15,-8);line(g,[[-12,18],[14,14]],4);
 g.save();g.translate(-4,S(t*2)*1.5);g.fillStyle='#ffb347';const p=P();p.moveTo(-26,40);p.quadraticCurveTo(-22,22,-6,24);p.lineTo(8,22);p.quadraticCurveTo(14,24,8,30);p.lineTo(-4,32);p.quadraticCurveTo(-6,40,-14,44);p.closePath();g.fill(p);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(p);g.restore()}});
addEmoji({id:'emo_nervous',batch:B,name:'NERVOUS',anim:true,face:Y,light:YL,f(g,t){const j=S(t*40)*.8;brows(g,-4,-24);eye(g,-15+j,-6,5,7);eye(g,15+j,-6,5,7);
 line(g,[[-18,22],[-12,18],[-6,22],[0,18],[6,22],[12,18],[18,22]],3.5);const k=(t*.6)%1;g.fillStyle='#5ec8ff';g.globalAlpha=k<.8?1:(1-k)*5;g.beginPath();g.ellipse(32,-34+k*30,4,6,0,0,7);g.fill();g.globalAlpha=1}});
addEmoji({id:'emo_dizzy2',batch:B,name:'SPINNING EYES',anim:true,face:Y,light:YL,f(g,t){for(const s of[-1,1]){g.save();g.translate(s*16,-8);g.fillStyle='#fff';g.beginPath();g.arc(0,0,12,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();
  g.rotate(t*5*s);g.lineWidth=1.4;g.lineCap='round';g.beginPath();for(let i=0;i<=120;i++){const a=i*.21,r=.6+i*.085;g.lineTo(Math.cos(a)*r*s,Math.sin(a)*r)}g.stroke();g.restore()}
 const m=P();m.ellipse(0,26,9,6,S(t*3)*.3,0,7);mouth(g,m,'#7a1020')}});
addEmoji({id:'emo_sing',batch:B,name:'SINGING',anim:true,face:Y,light:YL,f(g,t){arcEye(g,-16,-8);arcEye(g,16,-8);const o=.5+.5*Math.abs(S(t*5));const m=P();m.ellipse(0,20,10,4+10*o,0,0,7);mouth(g,m,'#7a1020');blush(g,.4);
 const k=(t*.6)%1;g.globalAlpha=1-k;g.fillStyle=K;g.font='bold 18px Arial';g.fillText('♪',22+k*10,-14-k*22);g.globalAlpha=1}});
})();
