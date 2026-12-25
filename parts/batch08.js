// BATCH 08 — face emojis 2 (own designs)
(function(){
const {addEmoji,EMO,COL}=DW;const {K,eye,arcEye,mouth,brows,blush}=EMO;const B=8;const Y='#ffc21a',YL='#fff07a';
const P=()=>new Path2D();
const smile=(w=24,y=10,d=20)=>{const p=P();p.moveTo(-w,y);p.quadraticCurveTo(0,y+d*2,w,y);p.quadraticCurveTo(0,y+d*.5,-w,y);return p};
const line=(g,pts,w=4)=>{g.strokeStyle=K;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const star=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill();g.lineWidth=2;g.strokeStyle='#b06a00';g.stroke()};

addEmoji({id:'emo_cry',batch:B,name:'CRYING',face:Y,light:YL,f(g){brows(g,-4,-24);arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);
 g.fillStyle='#5ec8ff';for(const s of[-1,1]){g.fillRect(s*16-4,-4,8,44)}
 const m=P();m.moveTo(-14,28);m.quadraticCurveTo(0,14,14,28);m.closePath();mouth(g,m,'#7a1020')}});

addEmoji({id:'emo_kiss',batch:B,name:'KISS',face:Y,light:YL,bounds:[100,100],f(g){eye(g,-15,-10);arcEye(g,16,-8,8,false);blush(g,.4);
 line(g,[[-2,14],[6,18],[-2,22],[6,26],[-2,30]],4);g.fillStyle='#ff2a4a';const p=P();const x=30,y=22,k=.8;p.moveTo(x,y+9*k);p.bezierCurveTo(x-14*k,y,x-9*k,y-12*k,x,y-5*k);p.bezierCurveTo(x+9*k,y-12*k,x+14*k,y,x,y+9*k);g.fill(p);g.lineWidth=2;g.strokeStyle=K;g.stroke(p)}});

addEmoji({id:'emo_money',batch:B,name:'MONEY EYES',face:Y,light:YL,f(g){g.font='bold 24px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1f9a3a';g.fillText('$',-16,-10);g.fillText('$',16,-10);
 mouth(g,smile(24,8,18),'#7a1020');g.save();g.clip(smile(24,8,18));g.fillStyle='#3fd13a';g.fillRect(-24,14,48,20);g.restore();g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(24,8,18))}});

addEmoji({id:'emo_stars',batch:B,name:'STAR STRUCK',face:Y,light:YL,f(g){star(g,-16,-12,12,'#ffe94a');star(g,16,-12,12,'#ffe94a');
 mouth(g,smile(24,10,18),'#7a1020');g.save();g.clip(smile(24,10,18));g.fillStyle='#fff';g.fillRect(-24,10,48,9);g.restore();g.lineWidth=3;g.strokeStyle=K;g.stroke(smile(24,10,18))}});

addEmoji({id:'emo_sick',batch:B,name:'SICK',face:'#9ad94a',light:'#e2ffb0',f(g){arcEye(g,-16,-10,8,false);arcEye(g,16,-10,8,false);
 line(g,[[-18,22],[-9,16],[0,22],[9,16],[18,22]],4);g.fillStyle='rgba(40,110,20,.35)';g.beginPath();g.ellipse(-28,6,7,4,0,0,7);g.ellipse(28,6,7,4,0,0,7);g.fill()}});

addEmoji({id:'emo_smirk',batch:B,name:'SMIRK',face:Y,light:YL,f(g){line(g,[[-26,-24],[-8,-20]],4);line(g,[[8,-22],[26,-28]],4);
 g.fillStyle=K;g.beginPath();g.ellipse(-12,-10,7,4,0,0,7);g.ellipse(20,-12,7,4,0,0,7);g.fill();
 g.fillStyle=Y;g.fillRect(-20,-16,16,5);g.fillRect(12,-18,16,5);line(g,[[-14,22],[6,22],[22,12]],4)}});

addEmoji({id:'emo_zip',batch:B,name:'ZIPPER MOUTH',face:Y,light:YL,f(g){eye(g,-15,-12);eye(g,15,-12);
 g.fillStyle='#c9ccd6';g.fillRect(-24,14,48,8);g.strokeStyle=K;g.lineWidth=2;g.strokeRect(-24,14,48,8);for(let x=-22;x<24;x+=5){g.beginPath();g.moveTo(x,14);g.lineTo(x,22);g.stroke()}
 g.fillStyle='#8a90a0';g.fillRect(22,11,8,16);g.strokeRect(22,11,8,16)}});

addEmoji({id:'emo_angel',batch:B,name:'ANGEL HALO',face:Y,light:YL,bounds:[100,116],
 back2d(g){g.strokeStyle='#5ec8ff';g.lineWidth=9;g.beginPath();g.ellipse(0,-54,30,8,0,0,7);g.stroke();g.strokeStyle=K;g.lineWidth=2;g.beginPath();g.ellipse(0,-54,35,12.5,0,0,7);g.ellipse(0,-54,25.5,3.5,0,0,7);g.stroke()},
 f(g){arcEye(g,-16,-8,8,false);arcEye(g,16,-8,8,false);blush(g,.4);line(g,[[-16,16],[0,26],[16,16]],4)},
 extra3d(T,G,R){const h=new T.Mesh(new T.TorusGeometry(28,4.5,16,48),DW.mat(T,'#5ec8ff',{emissive:'#5ec8ff',emissiveIntensity:.25}));h.rotation.x=Math.PI/2;h.position.y=R+10;G.add(h)}});

addEmoji({id:'emo_scream',batch:B,name:'SCREAM',face:'#ffe9a8',light:'#ffffff',f(g){g.save();g.beginPath();g.arc(0,0,45,0,7);g.clip();g.fillStyle='#5a6cff';g.globalAlpha=.25;g.fillRect(-46,-46,92,40);g.restore();
 g.fillStyle='#fff';for(const x of[-15,15]){g.beginPath();g.ellipse(x,-12,8,11,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()}g.fillStyle=K;g.beginPath();g.arc(-15,-10,3,0,7);g.arc(15,-10,3,0,7);g.fill();
 const m=P();m.ellipse(0,24,10,16,0,0,7);mouth(g,m,'#3a0008')}});

addEmoji({id:'emo_roll',batch:B,name:'EYE ROLL',face:Y,light:YL,f(g){g.fillStyle='#fff';for(const x of[-16,16]){g.beginPath();g.ellipse(x,-10,10,10,0,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke()}
 g.fillStyle=K;g.beginPath();g.arc(-14,-16,4.5,0,7);g.arc(18,-16,4.5,0,7);g.fill();line(g,[[-14,22],[14,20]],4)}});
})();
