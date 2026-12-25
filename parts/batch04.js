// BATCH 04 — face emojis 1 (own designs)
(function(){
const {addEmoji,EMO}=DW;const {K,eye,arcEye,mouth,brows,blush}=EMO;const B=4;const Y='#ffc21a',YL='#fff07a';
const P=()=>new Path2D();
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};
const teeth=(g,w,y,d)=>{g.save();g.clip(smile(w,y,d));g.fillStyle='#fff';g.fillRect(-w,y,w*2,d*.55);g.restore()};
const tongue=(g,x,y,r=8)=>{g.fillStyle='#ff5a7a';g.beginPath();g.ellipse(x,y,r,r*1.1,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()};

addEmoji({id:'emo_grin',batch:B,name:'BIG GRIN',face:Y,light:YL,f(g){eye(g,-15,-12);eye(g,15,-12);mouth(g,smile(26,8,20),'#7a1020');teeth(g,26,8,20);g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(26,8,20))}});

addEmoji({id:'emo_lol',batch:B,name:'LOL TEARS',face:Y,light:YL,f(g){arcEye(g,-16,-12,9);arcEye(g,16,-12,9);mouth(g,smile(26,6,22),'#7a1020');teeth(g,26,6,22);g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(26,6,22));
 for(const s of[-1,1]){g.fillStyle='#5ec8ff';g.beginPath();g.moveTo(s*28,-8);g.quadraticCurveTo(s*44,4,s*36,14);g.quadraticCurveTo(s*26,14,s*28,-8);g.fill();g.lineWidth=2;g.strokeStyle='#1d7fd0';g.stroke()}}});

addEmoji({id:'emo_cool',batch:B,name:'COOL SHADES',face:Y,light:YL,f(g){
 const p=P();p.moveTo(-40,-20);p.lineTo(40,-20);p.lineTo(38,-14);p.lineTo(34,-14);p.quadraticCurveTo(32,4,16,4);p.quadraticCurveTo(4,4,4,-10);p.lineTo(-4,-10);p.quadraticCurveTo(-4,4,-16,4);p.quadraticCurveTo(-32,4,-34,-14);p.lineTo(-38,-14);p.closePath();
 g.fillStyle=K;g.fill(p);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(-28,-15,8,3);g.fillRect(12,-15,8,3);
 const m=P();m.moveTo(-14,22);m.quadraticCurveTo(4,30,18,18);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m)}});

const RED='#ff3b2a',RL='#ff9a7a';
addEmoji({id:'emo_devil',batch:B,name:'DEVIL GRIN',face:RED,light:RL,bounds:[104,124],
 back2d(g){for(const s of[-1,1]){const p=P();p.moveTo(s*22,-38);p.quadraticCurveTo(s*40,-50,s*36,-66);p.quadraticCurveTo(s*44,-46,s*38,-30);p.closePath();g.fillStyle='#b8101a';g.fill(p);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p);g.fill(p)}},
 f(g){brows(g,-5,-22);eye(g,-15,-8,5,6.5);eye(g,15,-8,5,6.5);mouth(g,smile(28,12,16),'#4a0008');teeth(g,28,12,16);g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(28,12,16))},
 extra3d(T,G,R){for(const s of[-1,1]){const h=new T.Mesh(new T.ConeGeometry(13,46,32),DW.mat(T,'#b8101a'));h.position.set(s*27,R*1.08,0);h.rotation.z=-s*.38;G.add(h)}}});

const heart=(x,y,k)=>{const p=P();p.moveTo(x,y+9*k);p.bezierCurveTo(x-14*k,y,x-9*k,y-12*k,x,y-5*k);p.bezierCurveTo(x+9*k,y-12*k,x+14*k,y,x,y+9*k);return p};
addEmoji({id:'emo_hearts',batch:B,name:'HEART EYES',face:Y,light:YL,f(g){for(const x of[-16,16]){const h=heart(x,-12,1.15);g.fillStyle='#ff2a4a';g.fill(h);g.lineWidth=2;g.strokeStyle='#a0001a';g.stroke(h)}
 mouth(g,smile(22,10,18),'#7a1020');teeth(g,22,10,18);g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(22,10,18))}});

addEmoji({id:'emo_wink',batch:B,name:'WINK TONGUE',face:Y,light:YL,f(g){eye(g,-15,-12);arcEye(g,16,-10,8,false);
 const m=P();m.moveTo(-20,14);m.quadraticCurveTo(0,30,22,12);g.lineWidth=4;g.strokeStyle=K;g.lineCap='round';g.stroke(m);tongue(g,8,26,8);blush(g,.35)}});

addEmoji({id:'emo_shock',batch:B,name:'SHOCKED',face:Y,light:YL,f(g){g.fillStyle='#fff';for(const x of[-16,16]){g.beginPath();g.ellipse(x,-12,9,11,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(x,-10,4.5,0,7);g.fill();g.fillStyle='#fff'}
 brows(g,-3,-30);const m=P();m.ellipse(0,22,9,12,0,0,7);mouth(g,m,'#4a0008')}});

addEmoji({id:'emo_dizzy',batch:B,name:'DIZZY X',face:Y,light:YL,f(g){g.strokeStyle=K;g.lineWidth=4.5;g.lineCap='round';for(const x of[-16,16]){g.beginPath();g.moveTo(x-7,-19);g.lineTo(x+7,-5);g.moveTo(x+7,-19);g.lineTo(x-7,-5);g.stroke()}
 const m=P();m.moveTo(-18,20);m.quadraticCurveTo(-9,12,0,20);m.quadraticCurveTo(9,28,18,20);g.stroke(m)}});

const RA='#ff5a1f';
addEmoji({id:'emo_angry',batch:B,name:'ANGRY',face:RA,light:'#ffb060',f(g){brows(g,6,-20);eye(g,-15,-6,5,5.5);eye(g,15,-6,5,5.5);
 const m=P();m.moveTo(-18,26);m.quadraticCurveTo(0,10,18,26);g.lineWidth=4.5;g.strokeStyle=K;g.lineCap='round';g.stroke(m);
 g.fillStyle='rgba(120,0,0,.25)';g.beginPath();g.ellipse(-28,10,8,5,0,0,7);g.ellipse(28,10,8,5,0,0,7);g.fill()}});

addEmoji({id:'emo_zany',batch:B,name:'ZANY',face:Y,light:YL,f(g){g.fillStyle='#fff';g.beginPath();g.arc(-17,-12,10,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(-13,-15,4,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(17,-10,6,0,7);g.fill();g.stroke();g.fillStyle=K;g.beginPath();g.arc(18,-8,3,0,7);g.fill();
 mouth(g,smile(24,8,18),'#7a1020');tongue(g,-8,24,9)}});
})();
