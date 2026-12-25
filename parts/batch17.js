// BATCH 17 — animal emojis (own designs); ears are real 3D meshes
(function(){const {addEmoji,EMO}=DW;const {K,eye,arcEye,mouth,blush}=EMO;const B=17;const P=()=>new Path2D();
const line=(g,pts,w=4,c=K)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const out=(g,p,c)=>{g.fillStyle=c;g.fill(p);g.lineWidth=DW.OUT*2;g.strokeStyle=K;g.stroke(p)};
const circ=(x,y,r)=>{const p=P();p.arc(x,y,r,0,7);return p};
const tri=(pts)=>{const p=P();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
const nose=(g,x,y,c='#ff7aa0')=>{const p=tri([[x-6,y-3],[x+6,y-3],[x,y+4]]);g.fillStyle=c;g.fill(p);g.lineWidth=2;g.strokeStyle=K;g.stroke(p)};
// 3D helpers
const ball=(T,G,col,x,y,r,z=0)=>{const m=new T.Mesh(new T.SphereGeometry(r,24,18),DW.mat(T,col));m.position.set(x,y,z);G.add(m);return m};
const cone=(T,G,col,x,y,r,h,rz)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,24),DW.mat(T,col));m.position.set(x,y,0);m.rotation.z=rz;G.add(m);return m};
const roundEars=(col,inner,R=16,X=34,Yy=-34)=>({back2d(g){for(const s of[-1,1]){out(g,circ(s*X,Yy,R),col);g.fillStyle=inner;g.beginPath();g.arc(s*X,Yy,R*.55,0,7);g.fill()}},
 extra3d(T,G){for(const s of[-1,1]){const e=ball(T,G,col,s*X,-Yy,R,-4);e.scale.z=.6}},bounds:[120,110]});
const pointEars=(col,inner)=>({back2d(g){for(const s of[-1,1]){out(g,tri([[s*18,-40],[s*44,-56],[s*42,-20]]),col);g.fillStyle=inner;g.fill(tri([[s*24,-38],[s*40,-49],[s*39,-27]]))}},
 extra3d(T,G){for(const s of[-1,1])cone(T,G,col,s*32,40,13,30,-s*.55)},bounds:[104,124]});
addEmoji({id:'emo_cat',batch:B,name:'CAT',face:'#ffb03a',light:'#ffe0a0',...pointEars('#ffb03a','#ff9ac0'),f(g){eye(g,-16,-6,5,8);eye(g,16,-6,5,8);nose(g,0,8);line(g,[[-10,18],[0,14],[10,18]],3.5);
 [[-1,0],[-1,6],[1,0],[1,6]].forEach(([s,d])=>line(g,[[s*14,8+d],[s*40,4+d*1.6]],2))}});
addEmoji({id:'emo_frog',batch:B,name:'FROG',face:'#5ed13a',light:'#c8ff9a',back2d(g){for(const s of[-1,1])out(g,circ(s*22,-38,15),'#5ed13a')},
 extra3d(T,G){for(const s of[-1,1]){ball(T,G,'#5ed13a',s*22,36,15,22);ball(T,G,'#ffffff',s*22,38,9,33);ball(T,G,K,s*22,38,5,40)}},bounds:[100,120],
 front2d(g){for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.arc(s*22,-38,9,0,7);g.fill();g.fillStyle=K;g.beginPath();g.arc(s*22,-38,5,0,7);g.fill()}},
 f(g){ const m=P();m.moveTo(-32,6);m.quadraticCurveTo(0,40,32,6);m.quadraticCurveTo(0,22,-32,6);mouth(g,m,'#c0204a')}});
addEmoji({id:'emo_pig',batch:B,name:'PIG',face:'#ff9ac0',light:'#ffd6e6',...pointEars('#ff9ac0','#ff6a9a'),f(g){eye(g,-16,-12,4.5,6);eye(g,16,-12,4.5,6);
 const s=P();s.ellipse(0,10,16,11,0,0,7);g.fillStyle='#ff7aa8';g.fill(s);g.lineWidth=3;g.strokeStyle=K;g.stroke(s);g.fillStyle=K;g.beginPath();g.ellipse(-5,10,2.5,4,0,0,7);g.ellipse(5,10,2.5,4,0,0,7);g.fill();line(g,[[-8,30],[8,30]],3)}});
addEmoji({id:'emo_bear',batch:B,name:'BEAR',face:'#a8642a',light:'#e0a060',...roundEars('#a8642a','#e8b07a'),f(g){eye(g,-16,-10,4.5,6);eye(g,16,-10,4.5,6);
 g.fillStyle='#e8c090';g.beginPath();g.ellipse(0,14,18,14,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,8,7,5,0,0,7);g.fill();line(g,[[0,12],[0,18]],3);line(g,[[-7,22],[0,18],[7,22]],3)}});
addEmoji({id:'emo_panda',batch:B,name:'PANDA',face:'#ffffff',light:'#ffffff',...roundEars(K,'#333'),f(g){g.fillStyle=K;for(const s of[-1,1]){g.beginPath();g.ellipse(s*17,-6,10,13,s*.5,0,7);g.fill()}
 g.fillStyle='#fff';g.beginPath();g.arc(-15,-8,3.5,0,7);g.arc(19,-8,3.5,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(0,12,6,4,0,0,7);g.fill();line(g,[[-7,22],[0,18],[7,22]],3)}});
addEmoji({id:'emo_mouse',batch:B,name:'MOUSE',face:'#c9ccd6',light:'#f0f2f8',...roundEars('#c9ccd6','#ff9ac0',22,38,-36),f(g){eye(g,-15,-6);eye(g,15,-6);nose(g,0,12,'#ff6a9a');
 [[-1,0],[-1,6],[1,0],[1,6]].forEach(([s,d])=>line(g,[[s*12,12+d],[s*36,8+d*1.6]],2));line(g,[[-6,24],[0,20],[6,24]],3)}});
addEmoji({id:'emo_monkey',batch:B,name:'MONKEY',face:'#8a4a1a',light:'#c07a40',...roundEars('#8a4a1a','#f0c090',14,46,-4),f(g){
 const m=P();m.moveTo(0,-30);m.bezierCurveTo(-34,-34,-40,-4,-26,6);m.bezierCurveTo(-44,40,44,40,26,6);m.bezierCurveTo(40,-4,34,-34,0,-30);g.fillStyle='#f0c090';g.fill(m);
 eye(g,-12,-12,5,7);eye(g,12,-12,5,7);g.fillStyle=K;g.beginPath();g.arc(-4,8,2,0,7);g.arc(4,8,2,0,7);g.fill();line(g,[[-14,20],[0,26],[14,20]],3.5)}});
addEmoji({id:'emo_chick',batch:B,name:'CHICK',face:'#ffe23a',light:'#fff7b0',back2d(g){for(const [x,y,a] of [[-8,-50,-.45],[0,-54,0],[8,-50,.45]]){const p=P();p.ellipse(x,y,4.5,11,a,0,7);out(g,p,'#ffe23a')}},
 extra3d(T,G){const b=cone(T,G,'#ff9a1a',0,-4,9,16,0);b.rotation.x=Math.PI/2;b.position.set(0,-4,48);for(const [x,y,a] of [[-8,50,.45],[0,54,0],[8,50,-.45]]){const m=ball(T,G,'#ffe23a',x,y,4.5,0);m.scale.set(1,2.4,1);m.rotation.z=a}},bounds:[96,116],
 f(g){eye(g,-15,-12);eye(g,15,-12);const b=tri([[-10,0],[10,0],[0,12]]);g.fillStyle='#ff9a1a';g.fill(b);g.lineWidth=2.5;g.strokeStyle=K;g.stroke(b);blush(g,.4)}});
addEmoji({id:'emo_owl',batch:B,name:'OWL',face:'#8a5a3a',light:'#c08a60',...pointEars('#8a5a3a','#6a4028'),f(g){for(const s of[-1,1]){g.fillStyle='#fff3d0';g.beginPath();g.arc(s*17,-6,15,0,7);g.fill();g.lineWidth=2.5;g.strokeStyle=K;g.stroke();g.fillStyle='#ffb800';g.beginPath();g.arc(s*17,-6,9,0,7);g.fill();g.fillStyle=K;g.beginPath();g.arc(s*17,-6,5,0,7);g.fill()}
 const b=tri([[-6,8],[6,8],[0,22]]);g.fillStyle='#ff9a1a';g.fill(b);g.lineWidth=2;g.strokeStyle=K;g.stroke(b)}});
addEmoji({id:'emo_fox',batch:B,name:'FOX',face:'#ff7a1a',light:'#ffc080',...pointEars('#ff7a1a','#2a1a10'),f(g){const m=P();m.moveTo(-40,0);m.quadraticCurveTo(-20,10,0,4);m.quadraticCurveTo(20,10,40,0);m.quadraticCurveTo(36,40,0,46);m.quadraticCurveTo(-36,40,-40,0);g.fillStyle='#fff3e6';g.fill(m);
 arcEye(g,-16,-12,7);arcEye(g,16,-12,7);g.fillStyle=K;g.beginPath();g.ellipse(0,14,6,4,0,0,7);g.fill();line(g,[[-6,26],[0,22],[6,26]],3)}});
})();
