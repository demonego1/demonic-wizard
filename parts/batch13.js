// BATCH 13 — face emojis 3 (own designs)
(function(){const {addEmoji,EMO}=DW;const {K,eye,arcEye,mouth,brows,blush}=EMO;const B=13;const Y='#ffc21a',YL='#fff07a';const P=()=>new Path2D();
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};
const line=(g,pts,w=4,c=K)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const bigEye=(g,x,y)=>{g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,11,13,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle='#4a2a10';g.beginPath();g.arc(x,y+2,8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+3,y-2,3.2,0,7);g.arc(x-3,y+6,1.6,0,7);g.fill()};
addEmoji({id:'emo_upside',batch:B,name:'UPSIDE DOWN',face:Y,light:YL,f(g){g.rotate(Math.PI);eye(g,-15,-10);eye(g,15,-10);line(g,[[-20,16],[-10,24],[10,24],[20,16]],4.5)}});
(0)&&addEmoji({id:'emo_sweat',batch:B,name:'SWEAT SMILE',face:Y,light:YL,f(g){arcEye(g,-16,-8);arcEye(g,16,-8);mouth(g,smile(26,8,16),'#7a1020');
 g.fillStyle='#5ec8ff';const d=P();d.moveTo(30,-40);d.bezierCurveTo(40,-26,40,-16,32,-14);d.bezierCurveTo(24,-14,22,-24,30,-40);g.fill(d);g.lineWidth=2;g.strokeStyle='#1b6fbf';g.stroke(d)}});
addEmoji({id:'emo_meh',batch:B,name:'MEH',face:Y,light:YL,f(g){line(g,[[-26,-10],[-8,-10]],5);line(g,[[8,-10],[26,-10]],5);eye(g,-16,-4,4,4);eye(g,16,-4,4,4);line(g,[[-16,22],[16,22]],4.5)}});
addEmoji({id:'emo_sad',batch:B,name:'SAD',face:Y,light:YL,f(g){brows(g,-5,-24);eye(g,-15,-6);eye(g,15,-6);line(g,[[-18,28],[-8,20],[8,20],[18,28]],4.5)}});
addEmoji({id:'emo_hot',batch:B,name:'HOT FACE',face:'#ff5a2a',light:'#ffb070',f(g){arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);
 const m=P();m.moveTo(-14,16);m.quadraticCurveTo(0,30,14,16);m.closePath();mouth(g,m,'#7a1020');g.fillStyle='#ff7aa0';const t=P();t.moveTo(-8,20);t.lineTo(8,20);t.lineTo(8,34);t.quadraticCurveTo(0,42,-8,34);t.closePath();g.fill(t);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(t);
 }});
addEmoji({id:'emo_plead',batch:B,name:'PLEADING',face:Y,light:YL,f(g){bigEye(g,-15,-6);bigEye(g,15,-6);line(g,[[-26,-26],[-8,-22]],4);line(g,[[26,-26],[8,-22]],4);line(g,[[-8,26],[0,22],[8,26]],4)}});
addEmoji({id:'emo_yum',batch:B,name:'YUM',face:Y,light:YL,f(g){arcEye(g,-16,-8);arcEye(g,16,-8);mouth(g,smile(22,10,12),'#7a1020');
 g.fillStyle='#ff7aa0';const t=P();t.moveTo(4,16);t.quadraticCurveTo(24,14,22,28);t.quadraticCurveTo(16,36,8,26);t.closePath();g.fill(t);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(t)}});
addEmoji({id:'emo_side',batch:B,name:'SIDE EYE',face:Y,light:YL,f(g){for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(s*16,-8,11,7,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle=K;g.beginPath();g.arc(s*16+6,-8,4.5,0,7);g.fill()}
 line(g,[[-26,-22],[-6,-20]],4);line(g,[[6,-20],[26,-18]],4);line(g,[[-10,22],[14,18]],4.5)}});
addEmoji({id:'emo_mask',batch:B,name:'MEDICAL MASK',face:Y,light:YL,f(g){arcEye(g,-16,-12,8,false);arcEye(g,16,-12,8,false);
 const m=P();m.moveTo(-34,2);m.lineTo(34,2);m.quadraticCurveTo(32,34,0,38);m.quadraticCurveTo(-32,34,-34,2);m.closePath();g.fillStyle='#e8f4ff';g.fill(m);g.lineWidth=3;g.strokeStyle=K;g.stroke(m);
 line(g,[[-24,14],[24,14]],2,'#8ab4d6');line(g,[[-22,24],[22,24]],2,'#8ab4d6');line(g,[[-34,4],[-44,-6]],3);line(g,[[34,4],[44,-6]],3)}});
addEmoji({id:'emo_pirate',batch:B,name:'PIRATE',face:Y,light:YL,f(g){eye(g,16,-8);line(g,[[-45,-6],[-16,-18],[44,-26]],4);const pt=P();pt.moveTo(-31,-17);pt.lineTo(-1,-19);pt.quadraticCurveTo(2,4,-15,8);pt.quadraticCurveTo(-32,4,-31,-17);pt.closePath();g.fillStyle=K;g.fill(pt);g.lineWidth=2;g.strokeStyle=K;g.stroke(pt);g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-22,-11,4,2.2,-.3,0,7);g.fill();mouth(g,smile(22,12,12),'#7a1020')}});
})();
