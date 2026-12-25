// BATCH 24 — symbols (animated)
(function(){const {add,shp,ell,COL,wire,animLayers:A}=DW;const {rr,starAt,ring,band,poly,drop,petal}=DW.KIT;const B=24,K=COL.K,C='SYMBOL',S=Math.sin,PI=Math.PI;
const H=(x,y,k)=>shp().moveTo(x,y+40*k).bez(x-62*k,y-4*k,x-40*k,y-56*k,x,y-26*k).bez(x+40*k,y-56*k,x+62*k,y-4*k,x,y+40*k);
const beat=t=>{const k=t%1;return 1+.16*Math.max(0,S(k*PI*4))*(k<.5?1:0)};
A(add({id:'heartbeat2',batch:B,cat:C,name:'BEATING HEART',layers:[{shp:H(0,4,1),col:'#ff1e3c',base:1,name:'h'},{shp:ell(-20,-16,8,5,-.6),col:'#ff9aaa',name:'hl'}]}),(n,t)=>({s:beat(t)}),()=>[0,4]);
A(add({id:'brokenheart',batch:B,cat:C,name:'BROKEN HEART',layers:[{shp:shp().moveTo(0,44).bez(-62,0,-40,-52,0,-22).lineTo(-8,-6).lineTo(6,8).lineTo(-6,24).lineTo(0,44),col:'#ff1e3c',base:1,name:'L'},
 {shp:shp().moveTo(0,44).lineTo(-6,24).lineTo(6,8).lineTo(-8,-6).lineTo(0,-22).bez(40,-52,62,0,0,44),col:'#ff1e3c',base:1,name:'R'}]}),
 (n,t)=>{const k=(t*.8)%1,o=k<.5?S(k*2*PI)*.5+.5:0;return{x:(n==='L'?-1:1)*o*8,r:(n==='L'?-1:1)*o*.12}},()=>[0,44]);
A(add({id:'arrowheart',batch:B,cat:C,name:'CUPID HEART',ar:1.4,layers:[{shp:wire([[-66,30],[-30,14]],4),col:'#8a5a2a',base:1},{shp:poly([[-70,22],[-60,30],[-70,38],[-62,30]]),col:'#ffffff',base:1},
 {shp:H(0,4,.9),col:'#ff4a8a',base:1,name:'h'},{shp:wire([[24,-10],[54,-24]],4),col:'#8a5a2a',base:1},{shp:poly([[54,-32],[68,-30],[58,-18]]),col:'#c9ccd6',base:1}]}),(n,t)=>n==='h'?{s:beat(t)}:null,()=>[0,4]);
A(add({id:'twinkle',batch:B,cat:C,name:'TWINKLE STARS',layers:[[0,0,34],[30,-30,16],[-30,28,13]].map(([x,y,r],i)=>({shp:starAt(x,y,4,r,r*.28),col:['#ffe500','#ff7ad9','#2fb0ff'][i],base:1,name:'s'+i}))}),
 (n,t)=>{const i=+n[1];return{s:.55+.45*Math.abs(S(t*3+i*1.7)),r:S(t*1.5+i)*.3}},n=>[[0,0],[30,-30],[-30,28]][+n[1]]);
A(add({id:'notesfloat',batch:B,cat:'MUSIC',name:'FLOATING NOTES',layers:[0,1,2].flatMap(i=>{const x=[-26,8,34][i],y=[20,4,22][i],c=['#2f4bff','#ff1e12','#7dff2e'][i];return[{shp:poly([[x+1,y+18],[x+1,y-24],[x+12,y-18],[x+12,y-12],[x+4,y-16],[x+4,y+18]]),col:c,base:1,name:'n'+i},{shp:shp().circle(x-6,y+18,9),col:c,base:1,name:'n'+i}]})}),
 (n,t)=>{const i=+n[1],k=(t*.5+i*.33)%1;return{y:-k*30+15,x:S(t*3+i)*5,o:S(k*PI),r:S(t*2+i)*.2}},n=>[[-26,20],[8,4],[34,22]][+n[1]]);
A(add({id:'peace',batch:B,cat:C,name:'PEACE SIGN',layers:[{shp:ring(0,0,46,36),col:'#7dff2e',base:1,name:'r'},{shp:rr(-4,-36,8,72,1),col:'#7dff2e',name:'a'},{shp:wire([[0,4],[-24,26]],8),col:'#7dff2e',name:'b'},{shp:wire([[0,4],[24,26]],8),col:'#7dff2e',name:'c'}]}),
 (n,t)=>({r:S(t*1.5)*.2}),()=>[0,0]);
A(add({id:'yinyang',batch:B,cat:C,name:'YIN YANG',layers:[{shp:shp().circle(0,0,46),col:'#ffffff',base:1,name:'w'},
 {shp:shp().moveTo(0,-46).bez(26,-46,46,-26,46,0).bez(46,26,26,46,0,46).bez(-12,46,-23,35,-23,23).bez(-23,11,0,11,0,0).bez(0,-11,23,-11,23,-23).bez(23,-35,12,-46,0,-46),col:K,name:'k'},
 {shp:shp().circle(0,-23,6),col:K,name:'d1'},{shp:shp().circle(0,23,6),col:'#ffffff',name:'d2'}]}),(n,t)=>({r:t*1.4}),()=>[0,0]);
A(add({id:'eyeblink',batch:B,cat:C,name:'BLINKING EYE',ar:1.5,layers:[{shp:shp().moveTo(-66,0).bez(-30,-44,30,-44,66,0).bez(30,44,-30,44,-66,0),col:'#ffffff',base:1,name:'w'},{shp:shp().circle(0,0,22),col:'#2fb0ff',name:'i'},{shp:shp().circle(0,0,10),col:K,name:'p'},{shp:shp().circle(-6,-7,4),col:'#ffffff',name:'g'}]}),
 (n,t)=>{const k=t%2.5,c=k<.16?Math.max(.06,Math.abs(k-.08)/.08):1;const lx=S(t*1.2)*14;return n==='w'?{sy:c}:{sy:c,x:lx}},()=>[0,0]);
A(add({id:'sparkles3',batch:B,cat:C,name:'SPARKLE TRIO',layers:[[-14,6,30],[26,-24,17],[28,26,12]].map(([x,y,r],i)=>({shp:shp().moveTo(x,y-r).quad(x,y,x+r,y).quad(x,y,x,y+r).quad(x,y,x-r,y).quad(x,y,x,y-r),col:'#ffe500',base:1,name:'s'+i}))}),
 (n,t)=>{const i=+n[1];return{s:.4+.6*Math.abs(S(t*2.5+i*2))}},n=>[[-14,6],[26,-24],[28,26]][+n[1]]);
{const hd=(a,col,nm)=>{const c=Math.cos(a),s=Math.sin(a),tx=-s,ty=c,R=38;return{shp:poly([[c*(R+13),s*(R+13)],[c*(R-13),s*(R-13)],[c*R+tx*16,s*R+ty*16]]),col,base:1,name:nm}};
A(add({id:'infinity2',batch:B,cat:C,name:'LOOP ARROWS',layers:[{shp:band(0,0,44,32,PI*1.08,PI*1.82,26),col:'#ff7ad9',base:1,name:'a'},hd(PI*1.82,'#ff7ad9','a2'),
 {shp:band(0,0,44,32,PI*.08,PI*.82,26),col:'#2fb0ff',base:1,name:'b'},hd(PI*.82,'#2fb0ff','b2')]}),(n,t)=>({r:t*2}),()=>[0,0])}
})();
